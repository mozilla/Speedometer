// The page load as a benchmark step: the harness removes the previous page's
// frame, creates a new same-origin frame at the conversation's URL, writes the
// page document into it and waits until the app has hydrated, made its
// startup requests and rendered the conversation. Each load gets a fresh
// global; the chunks come from the memory cache.
//
// With freshScripts (the default) each load gets its scripts under URLs of
// its own (?l=<n>, through an import map for the chunks' imports): an engine's
// in-memory compilation cache would otherwise hand later loads the functions
// compiled by earlier ones, while a real visit compiles most of them during
// the load (the reference's Chrome spends 16% of its load in lazy
// compilation).
//
// The frame finds this object as window.parent.__chatHarness (see the page
// runtime, src/runtime/page-runtime.js): it serves the backend data, gates the
// reply stream and receives the page's signals.
export class Harness {
    #page = "";
    #waiters = [];
    #frame = null;
    #gate = null;
    #scripts = [];
    #loads = 0;

    constructor(container = document.body, { freshScripts = true } = {}) {
        this.freshScripts = freshScripts;
        this.container = container;
        this.base = new URL(".", location.href).pathname;
        this.holdStreams = false;
        window.__chatHarness = this;
    }

    get window() {
        return this.#frame?.contentWindow ?? null;
    }

    get document() {
        return this.#frame?.contentDocument ?? null;
    }

    async prepare() {
        const json = (name) => fetch(`data/${name}`).then((r) => r.json());
        const [page, api, conversation, reply, journey, scripts] = await Promise.all([fetch("page.html").then((r) => r.text()), json("api.json"), json("conversation.json"), json("reply.json"), json("journey.json"), json("scripts.json")]);
        this.#scripts = scripts;
        this.#page = page.replaceAll("%BASE%", this.base);
        this.backend = { api, conversation, reply };
        this.journey = journey;
    }

    // The reply stream's body waits on this gate while streams are held.
    streamGate() {
        if (!this.holdStreams)
            return Promise.resolve();
        let release;
        const gate = new Promise((resolve) => (release = resolve));
        this.#gate = release;
        return gate;
    }

    releaseStream() {
        const release = this.#gate;
        this.#gate = null;
        release?.();
    }

    onSignal(name, detail, source) {
        if (source !== this.window)
            return;
        this.#waiters = this.#waiters.filter((waiter) => {
            if (waiter.name !== name || (waiter.detail !== undefined && waiter.detail !== detail))
                return true;
            waiter.resolve(detail);
            return false;
        });
    }

    nextSignal(name, detail) {
        return new Promise((resolve) => this.#waiters.push({ name, detail, resolve }));
    }

    async navigate() {
        this.#frame?.remove();
        this.#waiters = [];
        this.#gate = null;
        const frame = document.createElement("iframe");
        frame.id = "page";
        frame.title = "Lumen";
        this.container.append(frame);
        this.#frame = frame;
        const hydrated = this.nextSignal("page-hydrated");
        const rendered = this.nextSignal("thread-rendered");
        const doc = frame.contentDocument;
        doc.open();
        frame.contentWindow.history.replaceState(null, "", `${this.base}c/${this.journey.conversationId}`);
        doc.write(this.freshScripts ? this.#freshPage(++this.#loads) : this.#page);
        doc.close();
        await hydrated;
        await rendered;
        await this.settle();
    }

    #freshPage(load) {
        const suffix = `?l=${load}`;
        const imports = {};
        for (const file of this.#scripts) {
            const url = new URL(`${this.base}${file}`, location.href).href;
            imports[url] = url + suffix;
        }
        const nonce = /nonce="([^"]+)"/.exec(this.#page)?.[1] ?? "";
        const map = `<script type="importmap" nonce="${nonce}">${JSON.stringify({ imports })}</script>`;
        return this.#page.replace(/(assets\/[^"'?]+\.js)(["'])/g, `$1${suffix}$2`).replace("<link rel=\"modulepreload\"", `${map}\n<link rel="modulepreload"`);
    }

    // Idle inside the page, then a forced layout of the page's document: the
    // step runner's layout flush only covers the harness document.
    async settle(options) {
        await this.window.__chat.whenIdle(options);
        return this.document.body.getBoundingClientRect().height;
    }
}
