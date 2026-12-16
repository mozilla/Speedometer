import { flags } from "./flags.js";
import { encodeMessage, toBase64Url } from "./proto.js";
import { Priority, scheduler } from "./scheduler.js";

// Client logging, modeled on what large media sites send: every rendered item
// is a "visual element" grafted under its parent, an impression is logged
// once the element is half visible, and interactions are logged with the
// element they hit. Events are batched, serialized and checksummed before
// being sent.

let nextVeCounter = 1;

class VisualElement {
    constructor(tracking, type, parent) {
        this.id = nextVeCounter++;
        this.tracking = tracking;
        this.type = type;
        this.parentId = parent ? parent.id : 0;
        this.impressed = false;
        this.grafted = false;
    }
}

const CRC_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++)
            c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        table[n] = c >>> 0;
    }
    return table;
})();

export function crc32(bytes) {
    let crc = 0xffffffff;
    for (let i = 0; i < bytes.length; i++)
        crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
}

const VE_SCHEMA = {
    veId: [1, "uint"],
    parentId: [2, "uint"],
    type: [3, "string"],
    tracking: [4, "string"],
};

const EVENT_SCHEMA = {
    sequence: [1, "uint"],
    clientTime: [2, "uint"],
    screenCreated: [3, { pageType: [1, "string"], veId: [2, "uint"], tracking: [3, "string"] }],
    graft: [4, { screenVeId: [1, "uint"], children: [2, [VE_SCHEMA]] }],
    impressions: [5, [{ veId: [1, "uint"], tracking: [2, "string"], ratio: [3, "uint"] }]],
    interaction: [6, { veId: [1, "uint"], type: [2, "string"], tracking: [3, "string"], kind: [4, "string"], command: [5, "string"] }],
    timing: [7, { name: [1, "string"], length: [2, "uint"], count: [3, "uint"], bytes: [4, "uint"] }],
};

const CLIENT_SCHEMA = {
    clientName: [1, "string"],
    clientVersion: [2, "string"],
    screenWidth: [3, "uint"],
    screenHeight: [4, "uint"],
    pixelRatio: [5, "double"],
    experiments: [6, ["uint"]],
};

const BATCH_SCHEMA = {
    client: [1, CLIENT_SCHEMA],
    events: [2, [EVENT_SCHEMA]],
    screen: [3, "uint"],
    batchSequence: [4, "uint"],
};

const EXPERIMENT_IDS = [24_004_644, 24_077_241, 24_166_867, 39_325_798, 51_009_781, 51_037_344];

class Logger {
    #queue = [];
    #flushJob = 0;
    #observer = null;
    #observedVes = new WeakMap();
    #sender = null;
    #sequence = 0;
    #screenVe = null;
    #sentBatches = 0;
    #sentBytes = 0;

    setSender(sender) {
        this.#sender = sender;
    }

    createVisualElement(tracking, type, parent) {
        return new VisualElement(tracking, type, parent);
    }

    // Starts a new screen; everything shown on it is grafted below it.
    startScreen(pageType, rootVe) {
        this.#screenVe = rootVe;
        this.#enqueue({ screenCreated: { pageType, veId: rootVe.id, tracking: rootVe.tracking } });
    }

    graft(ves) {
        if (!flags.isEnabled("logging_graft_events"))
            return;
        const children = [];
        for (const ve of ves) {
            if (!ve || ve.grafted)
                continue;
            ve.grafted = true;
            children.push({ veId: ve.id, parentId: ve.parentId, type: ve.type, tracking: ve.tracking });
        }
        if (children.length)
            this.#enqueue({ graft: { screenVeId: this.#screenVe ? this.#screenVe.id : 0, children } });
    }

    observeImpressions(element, ve) {
        if (!ve || !flags.isEnabled("logging_impressions"))
            return;
        if (!this.#observer) {
            const threshold = flags.getNumber("logging_impression_threshold", 0.5);
            this.#observer = new IntersectionObserver((entries) => this.#onIntersection(entries), { threshold: [0, threshold] });
        }
        this.#observedVes.set(element, ve);
        this.#observer.observe(element);
    }

    unobserveImpressions(element) {
        if (this.#observer && this.#observedVes.has(element)) {
            this.#observer.unobserve(element);
            this.#observedVes.delete(element);
        }
    }

    logInteraction(ve, kind, extra = {}) {
        if (!flags.isEnabled("logging_interaction_events") || !ve)
            return;
        this.#enqueue({ interaction: { veId: ve.id, type: ve.type, tracking: ve.tracking, kind, ...extra } });
    }

    logTiming(name, values) {
        this.#enqueue({ timing: { name, ...values } });
    }

    get stats() {
        return { batches: this.#sentBatches, bytes: this.#sentBytes, queued: this.#queue.length };
    }

    #onIntersection(entries) {
        const threshold = flags.getNumber("logging_impression_threshold", 0.5);
        const impressed = [];
        for (const entry of entries) {
            const ve = this.#observedVes.get(entry.target);
            if (!ve || ve.impressed || entry.intersectionRatio < threshold)
                continue;
            ve.impressed = true;
            impressed.push({ veId: ve.id, tracking: ve.tracking, ratio: Math.round(entry.intersectionRatio * 100) });
            this.#observer.unobserve(entry.target);
            this.#observedVes.delete(entry.target);
        }
        if (impressed.length)
            this.#enqueue({ impressions: impressed });
    }

    #enqueue(event) {
        event.sequence = ++this.#sequence;
        event.clientTime = Math.round(performance.now());
        this.#queue.push(event);
        if (this.#queue.length >= flags.getNumber("logging_batch_size", 40))
            this.flush();
        else if (!this.#flushJob)
            this.#flushJob = scheduler.addJob(() => this.flush(), Priority.LOW, "logging-flush");
    }

    flush() {
        if (this.#flushJob) {
            scheduler.cancelJob(this.#flushJob);
            this.#flushJob = 0;
        }
        if (!this.#queue.length)
            return;
        const events = this.#queue;
        this.#queue = [];
        const batch = {
            client: {
                clientName: flags.getString("network_client_name", "WEB"),
                clientVersion: flags.getString("network_client_version", "1.0"),
                screenWidth: window.innerWidth,
                screenHeight: window.innerHeight,
                pixelRatio: window.devicePixelRatio || 1,
                experiments: EXPERIMENT_IDS,
            },
            events,
            screen: this.#screenVe ? this.#screenVe.id : 0,
            batchSequence: ++this.#sentBatches,
        };
        const bytes = encodeMessage(BATCH_SCHEMA, batch).finish();
        const body = { payload: toBase64Url(bytes), eventCount: events.length };
        if (flags.isEnabled("logging_checksum"))
            body.checksum = crc32(bytes);
        this.#sentBytes += bytes.length;
        if (this.#sender)
            this.#sender(body);
    }
}

export const logger = new Logger();
