// The page load, in two parts. load() is the unmeasured part: the harness
// removes the previous page's frame, creates a new same-origin frame at the
// conversation's URL, writes the page document into it without its entry
// script, and imports every chunk but the small entry: the initial graph
// and the chunks that the load's lazy waves import. start() is the measured
// part: it adds the entry script and waits until the app has hydrated, made
// its startup requests, loaded its lazy waves and rendered the conversation.
// Each load gets a fresh global; the chunks come from the memory cache. Only
// the chunks of the composer's first use are left to load on demand, during
// the interaction.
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
const MODULES_READY = "harness-modules-ready";

export class Harness {
    #page = "";
    #waiters = [];
    #frame = null;
    #gate = null;
    #scripts = [];
    #entry = null;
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
        const [page, api, conversation, reply, journey, scripts, preload] = await Promise.all([fetch("page.html").then((r) => r.text()), json("api.json"), json("conversation.json"), json("reply.json"), json("journey.json"), json("scripts.json"), json("preload.json")]);
        this.#scripts = scripts;
        const entryTag = new RegExp(`<script type="module" nonce="([^"]+)" src="%BASE%${preload.entry}"></script>`);
        const nonce = entryTag.exec(page)?.[1];
        if (!nonce)
            throw new Error("The page has no entry script");
        this.#entry = { file: preload.entry, nonce };
        const links = preload.lazy.map((file) => `<link rel="modulepreload" href="%BASE%${file}" crossorigin>`).join("\n");
        this.#page = page.replace(entryTag, "").replace("</head>", `${links}\n</head>`).replaceAll('<link rel="modulepreload"', `<link rel="modulepreload" nonce="${nonce}"`).replaceAll("%BASE%", this.base);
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
        await this.load();
        await this.start();
    }

    async load() {
        this.#frame?.remove();
        this.#waiters = [];
        this.#gate = null;
        const frame = document.createElement("iframe");
        frame.id = "page";
        frame.title = "Lumen";
        this.container.append(frame);
        this.#frame = frame;
        const doc = frame.contentDocument;
        doc.open();
        frame.contentWindow.history.replaceState(null, "", `${this.base}c/${this.journey.conversationId}`);
        doc.write(this.freshScripts ? this.#freshPage(++this.#loads) : this.#page);
        doc.close();
        await this.#compileModules(frame.contentWindow);
        await this.settle();
    }

    // Fetches, compiles and evaluates every chunk but the entry. A chunk only
    // defines its module factories (the entry's runtime runs them), so this
    // leaves the page's code compiled and none of it run. modulepreload
    // alone isn't enough: Firefox only fetches the files.
    #compileModules(win) {
        const doc = win.document;
        const entry = this.#entryUrl();
        const urls = Array.from(doc.querySelectorAll("link[rel=modulepreload]"), (link) => link.href).filter((url) => url !== entry);
        return new Promise((resolve, reject) => {
            win.addEventListener(MODULES_READY, (event) => (event.error ? reject(new Error(`Preparing the page's modules failed: ${event.error}`)) : resolve()), { once: true });
            const script = doc.createElement("script");
            script.type = "module";
            script.nonce = this.#entry.nonce;
            script.textContent = `Promise.all(${JSON.stringify(urls)}.map((url) => import(url))).then(() => dispatchEvent(new Event("${MODULES_READY}")), (error) => dispatchEvent(Object.assign(new Event("${MODULES_READY}"), { error: String(error) })));`;
            doc.head.append(script);
        });
    }

    #entryUrl() {
        return new URL(`${this.base}${this.#entry.file}${this.freshScripts ? `?l=${this.#loads}` : ""}`, location.href).href;
    }

    async start() {
        const hydrated = this.nextSignal("page-hydrated");
        const rendered = this.nextSignal("thread-rendered");
        const doc = this.document;
        const script = doc.createElement("script");
        script.type = "module";
        script.nonce = this.#entry.nonce;
        script.src = this.#entryUrl();
        doc.body.append(script);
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
