import { applyActions } from "./actions.js";
import { flags } from "./flags.js";
import { fetchJson } from "./network.js";
import { logger } from "./logging.js";
import { Topics, pubsub } from "./pubsub.js";
import { processResponse } from "./response-processor.js";
import { buildUrl, history, pageTypeOf } from "./router.js";
import { scheduler } from "./scheduler.js";

// Turns navigation commands into requests, hands responses to the page
// manager and reports when the resulting page has finished rendering. The
// workload's steps wait for the window events fired here.

const ENDPOINT_FOR_ROUTE = {
    home: "home",
    feed: "home",
    search: "search",
    hashtag: "search",
    watch: "watch",
    channel: "browse",
};

class ResponseCache {
    #entries = new Map();

    get(url) {
        const entry = this.#entries.get(url);
        if (!entry)
            return null;
        this.#entries.delete(url);
        this.#entries.set(url, entry);
        return entry;
    }

    set(url, text) {
        this.#entries.delete(url);
        this.#entries.set(url, text);
        const limit = flags.getNumber("navigation_response_cache_size", 12);
        while (this.#entries.size > limit)
            this.#entries.delete(this.#entries.keys().next().value);
    }
}

function requestFor(route, params) {
    switch (route) {
        case "search":
            return { query: params.query, filter: params.filter ?? "all" };
        case "hashtag":
            return { query: params.tag, filter: "all" };
        case "watch":
            return { videoId: params.v };
        case "channel":
            return { channelId: params.id, tab: params.tab ?? "home" };
        default:
            return params;
    }
}

function fireWindowEvent(name, detail) {
    window.dispatchEvent(new CustomEvent(name, { detail }));
}

class PageNavigator {
    #cache = new ResponseCache();
    #navigationId = 0;
    #pending = null;

    constructor() {
        history.listen((entry, direction) => this.#onHistory(entry, direction));
    }

    async navigate(route, params = {}, { replace = false } = {}) {
        const url = buildUrl(route, { ...params, sp: params.filter });
        if (replace)
            history.replace(url, { route, params });
        else
            history.push(url, { route, params });
        return this.#load(route, params, url, false);
    }

    async #onHistory(entry, direction) {
        const { route, params } = entry.state;
        await this.#load(route, params, entry.url, direction === "back" && flags.isEnabled("navigation_cache_back_forward"));
    }

    async #load(route, params, url, preferCache) {
        const navigationId = ++this.#navigationId;
        if (this.#pending)
            this.#pending.abort();
        const controller = new AbortController();
        this.#pending = controller;
        const pageType = pageTypeOf(route);
        const endpoint = ENDPOINT_FOR_ROUTE[route];
        if (!endpoint)
            throw new Error(`Route ${route} has no endpoint`);
        pubsub.publish(Topics.NAVIGATE_START, { route, params, url, navigationId });
        let response = preferCache ? this.#cache.get(url) : null;
        const fromCache = !!response;
        if (!response) {
            response = await fetchJson(endpoint, requestFor(route, params), { signal: controller.signal });
            this.#cache.set(url, response);
        }
        if (navigationId !== this.#navigationId)
            return;
        // A cached response is reprocessed from a copy, since processing
        // annotates it in place and components keep references to it.
        const data = processResponse(fromCache ? stripAnnotations(response) : response, { query: params.query, videoId: params.v });
        logger.startScreen(pageType, data.rootVe);
        pubsub.publish(Topics.NAVIGATE_RESPONSE, { route, params, url, pageType, response: data, navigationId, fromCache });
        await scheduler.whenIdle();
        if (navigationId !== this.#navigationId)
            return;
        this.#pending = null;
        pubsub.publish(Topics.NAVIGATE_FINISH, { route, params, url, pageType, navigationId });
        fireWindowEvent("vp-navigate-finish", { route, pageType, url });
    }

    back() {
        return history.back();
    }
}

function stripAnnotations(value) {
    if (Array.isArray(value))
        return value.map(stripAnnotations);
    if (value && typeof value === "object") {
        const copy = {};
        for (const key of Object.keys(value)) {
            if (key === "ve" || key === "rootVe" || key === "best" || key === "runs")
                continue;
            copy[key] = stripAnnotations(value[key]);
        }
        return copy;
    }
    return value;
}

export const pageNavigator = new PageNavigator();

const loadingTargets = new Set();

// Fetches more items for a list (or replaces them, for filters), applies the
// response's actions and fires an event once the items have rendered.
export async function loadContinuation(token, target, { reload = false } = {}) {
    const key = `${target}:${reload}`;
    if (loadingTargets.has(key))
        return false;
    loadingTargets.add(key);
    try {
        pubsub.publish(Topics.CONTINUATION_APPLIED, { target, state: "loading", reload });
        const response = processResponse(await fetchJson("continuation", { token }, { dedupeKey: token }));
        applyActions(response.actions);
        if (response.header)
            pubsub.publish(`header:${target}`, response.header);
        await scheduler.whenIdle();
        pubsub.publish(Topics.CONTINUATION_APPLIED, { target, state: "done", reload });
        fireWindowEvent(reload ? "vp-reload-applied" : "vp-continuation-applied", { target });
        return true;
    } finally {
        loadingTargets.delete(key);
    }
}
