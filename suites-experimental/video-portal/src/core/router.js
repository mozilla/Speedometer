// URLs for every route, and an in-memory history. The app never calls
// history.pushState(): browsers rate-limit it, and a benchmark navigates far
// faster than a person.

const ORIGIN = "https://video-portal.example";

const ROUTES = {
    home: { path: () => "/", page: "home" },
    feed: { path: (params) => `/feed/${params.id}`, page: "home" },
    search: { path: () => "/results", query: ["search_query", "sp"], page: "search" },
    watch: { path: () => "/watch", query: ["v", "t", "list"], page: "watch" },
    channel: { path: (params) => params.handle ? `/${params.handle}` : `/channel/${params.id}/${params.tab ?? "home"}`, page: "channel" },
    hashtag: { path: (params) => `/hashtag/${params.tag}`, page: "search" },
    shorts: { path: (params) => `/shorts/${params.id}`, page: "shorts" },
};

export function buildUrl(route, params = {}) {
    const definition = ROUTES[route];
    if (!definition)
        throw new Error(`Unknown route ${route}`);
    const url = new URL(definition.path(params), ORIGIN);
    for (const key of definition.query ?? []) {
        const value = params[key === "search_query" ? "query" : key] ?? params[key];
        if (value !== undefined && value !== null && value !== "")
            url.searchParams.set(key, value);
    }
    return url.pathname + url.search;
}

export function parseUrl(path) {
    const url = new URL(path, ORIGIN);
    const segments = url.pathname.split("/").filter(Boolean);
    const query = Object.fromEntries(url.searchParams.entries());
    if (!segments.length)
        return { route: "home", params: {} };
    switch (segments[0]) {
        case "results":
            return { route: "search", params: { query: query.search_query ?? "", filter: query.sp ?? "all" } };
        case "watch":
            return { route: "watch", params: { v: query.v, t: query.t } };
        case "channel":
            return { route: "channel", params: { id: segments[1], tab: segments[2] ?? "home" } };
        case "feed":
            return { route: "feed", params: { id: segments[1] } };
        case "hashtag":
            return { route: "hashtag", params: { tag: segments[1] } };
        case "shorts":
            return { route: "shorts", params: { id: segments[1] } };
        default:
            if (segments[0].startsWith("@"))
                return { route: "channel", params: { handle: segments[0], tab: segments[1] ?? "home" } };
            throw new Error(`Cannot route ${path}`);
    }
}

export function pageTypeOf(route) {
    const definition = ROUTES[route];
    if (!definition)
        throw new Error(`Unknown route ${route}`);
    return definition.page;
}

export class MemoryHistory {
    #entries = [];
    #index = -1;
    #listeners = new Set();

    get current() {
        return this.#entries[this.#index] ?? null;
    }

    get length() {
        return this.#entries.length;
    }

    get canGoBack() {
        return this.#index > 0;
    }

    push(url, state = {}) {
        this.#entries.length = this.#index + 1;
        this.#entries.push({ url, state: structuredCloneState(state), key: this.#entries.length });
        this.#index = this.#entries.length - 1;
    }

    replace(url, state = {}) {
        if (this.#index < 0) {
            this.push(url, state);
            return;
        }
        this.#entries[this.#index] = { url, state: structuredCloneState(state), key: this.#entries[this.#index].key };
    }

    updateState(patch) {
        const entry = this.current;
        if (entry)
            entry.state = { ...entry.state, ...patch };
    }

    back() {
        if (!this.canGoBack)
            return false;
        this.#index--;
        this.#notify("back");
        return true;
    }

    forward() {
        if (this.#index >= this.#entries.length - 1)
            return false;
        this.#index++;
        this.#notify("forward");
        return true;
    }

    listen(listener) {
        this.#listeners.add(listener);
        return () => this.#listeners.delete(listener);
    }

    #notify(direction) {
        for (const listener of this.#listeners)
            listener(this.current, direction);
    }
}

function structuredCloneState(state) {
    return JSON.parse(JSON.stringify(state));
}

export const history = new MemoryHistory();
