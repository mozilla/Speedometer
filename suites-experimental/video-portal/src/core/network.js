import { flags } from "./flags.js";
import { sendRequest } from "../server/server.js";

// The client side of the JSON API. Every request carries the client context
// the server needs for formatting and experiments, and every response is
// parsed from text, as it would be when read off the network.

let screenInfo = null;
let requestCounter = 0;

function readScreenInfo() {
    if (!screenInfo) {
        const root = document.documentElement;
        screenInfo = {
            screenWidthPoints: root.clientWidth,
            screenHeightPoints: root.clientHeight,
            screenPixelDensity: Math.round(window.devicePixelRatio || 1),
            colorScheme: "LIGHT",
        };
    }
    return screenInfo;
}

export function invalidateScreenInfo() {
    screenInfo = null;
}

function clientContext() {
    const context = {
        client: {
            clientName: flags.getString("network_client_name", "WEB"),
            clientVersion: flags.getString("network_client_version", "1.0"),
            hl: "en",
            gl: "US",
            timeZone: "UTC",
            utcOffsetMinutes: 0,
            platform: "DESKTOP",
            userInterfaceTheme: "USER_INTERFACE_THEME_LIGHT",
        },
        request: { useSsl: true, internalExperimentFlags: [], consistencyTokenJars: [] },
        user: { lockedSafetyMode: false },
    };
    if (flags.isEnabled("network_attach_screen_info"))
        Object.assign(context.client, readScreenInfo());
    return context;
}

export class RequestError extends Error {
    constructor(endpoint, cause) {
        super(`Request to ${endpoint} failed: ${cause.message}`);
        this.endpoint = endpoint;
        this.cause = cause;
    }
}

const inflight = new Map();

// Resolves with the parsed response. Identical requests that are still in
// flight share one response, like the site's request deduplication.
export function fetchJson(endpoint, body = {}, { dedupeKey = null, signal = null } = {}) {
    if (dedupeKey && inflight.has(dedupeKey))
        return inflight.get(dedupeKey);
    const requestId = ++requestCounter;
    const payload = JSON.stringify({ context: clientContext(), ...body });
    const markName = `request-${endpoint}-${requestId}`;
    if (flags.isEnabled("navigation_marks"))
        performance.mark(markName);
    const promise = sendRequest(endpoint, payload)
        .then((text) => {
            if (signal?.aborted)
                throw new DOMException("Aborted", "AbortError");
            const response = JSON.parse(text);
            if (flags.isEnabled("navigation_marks")) {
                performance.measure(`${markName}-done`, markName);
                performance.clearMarks(markName);
                performance.clearMeasures(`${markName}-done`);
            }
            response.requestId = requestId;
            response.responseBytes = text.length;
            return response;
        })
        .catch((error) => {
            if (error.name === "AbortError")
                throw error;
            throw new RequestError(endpoint, error);
        })
        .finally(() => {
            if (dedupeKey)
                inflight.delete(dedupeKey);
        });
    if (dedupeKey)
        inflight.set(dedupeKey, promise);
    return promise;
}
