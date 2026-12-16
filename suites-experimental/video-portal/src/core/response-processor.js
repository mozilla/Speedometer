import { entityStore } from "./entity-store.js";
import { flags } from "./flags.js";
import { highlightRuns, linkify, plainRuns } from "./text.js";
import { logger } from "./logging.js";
import { ITEM_SCHEMAS, normalize } from "./schema.js";

// Normalizes a response before any component sees it: text becomes runs,
// thumbnails are resolved to one source for the current layout, commands are
// validated, entity mutations go to the store and every tracked item gets a
// visual element for logging. Item payloads are processed in place, keyed by
// the name of the view that renders them.

const itemProcessors = new Map();
const COMMAND_KEYS = new Set(["navigate", "continuation", "reload", "signal", "openUrl"]);

export function registerItemProcessor(key, processor) {
    if (itemProcessors.has(key))
        throw new Error(`Item processor for ${key} already registered`);
    itemProcessors.set(key, processor);
}

export function pickSource(image, targetWidth) {
    if (!image || !image.sources || !image.sources.length)
        return null;
    const wanted = targetWidth * (window.devicePixelRatio || 1);
    let best = image.sources[image.sources.length - 1];
    for (const source of image.sources) {
        if (source.width >= wanted) {
            best = source;
            break;
        }
    }
    return best;
}

function processImage(image, targetWidth) {
    if (!image)
        return;
    const ratio = flags.getNumber("thumbnail_target_width_ratio", 1.5);
    image.best = pickSource(image, targetWidth * ratio);
}

function processText(text, context, options = {}) {
    if (!text || text.runs)
        return;
    if (options.highlight && context.query)
        text.runs = highlightRuns(text.text, context.query);
    else if (options.linkify)
        text.runs = linkify(text.text, context);
    else
        text.runs = plainRuns(text.text);
}

// Checks a command's shape and gives it the visual element its click is
// logged against.
function validateCommand(command, path, context) {
    const keys = Object.keys(command);
    if (keys.length !== 1 || !COMMAND_KEYS.has(keys[0]))
        throw new Error(`Invalid command at ${path}: ${keys.join(",")}`);
    const payload = command[keys[0]];
    const meta = payload.meta;
    if (meta) {
        if (meta.url !== null && meta.url !== undefined && meta.url[0] !== "/")
            throw new Error(`Command at ${path} has a relative URL ${meta.url}`);
        if (meta.clickTracking && context)
            payload.ve = logger.createVisualElement(meta.clickTracking, `${keys[0]}-click`, context.parentVe);
    }
    return keys[0];
}

function processOverlays(overlays, context) {
    if (!overlays)
        return;
    for (const overlay of overlays) {
        const [kind] = Object.keys(overlay);
        const payload = overlay[kind];
        if (payload.tracking)
            payload.ve = logger.createVisualElement(payload.tracking, kind, context.parentVe);
    }
}

function processBadges(badges, context) {
    if (!badges)
        return;
    for (const badge of badges) {
        badge.a11y = badge.accessibility ? badge.accessibility.label : badge.label;
        if (badge.tracking)
            badge.ve = logger.createVisualElement(badge.tracking, "badge", context.parentVe);
    }
}

function processOwner(owner, context) {
    if (!owner)
        return;
    processImage(owner.avatar, 36);
    owner.ve = logger.createVisualElement(`owner-${owner.channelId}`, "channel-link", context.parentVe);
    validateCommand(owner.onTap, "owner", context);
    processBadges(owner.badges, context);
}

function processMenu(menu, context) {
    if (!menu)
        return;
    menu.ve = logger.createVisualElement(menu.tracking ?? `menu-${context.itemId}`, "menu", context.parentVe);
    for (const item of menu.items) {
        validateCommand(item.command, "menu", context);
        if (item.tracking)
            item.ve = logger.createVisualElement(item.tracking, "menu-item", menu.ve);
    }
}

function processLockup(item, context, thumbnailWidth) {
    context.itemId = item.videoId;
    processImage(item.thumbnail, thumbnailWidth);
    processText(item.title, context);
    processOwner(item.owner, context);
    processMenu(item.menu, context);
    processOverlays(item.overlays, context);
    processBadges(item.badges, context);
    if (item.onTap)
        validateCommand(item.onTap, "lockup", context);
    if (item.chapters) {
        for (const chapter of item.chapters) {
            processImage(chapter.thumbnail, 120);
            validateCommand(chapter.onTap, "chapter", context);
        }
    }
}

registerItemProcessor("videoResult", (item, context) => {
    processLockup(item, context, 360);
    processText(item.snippet, context, { highlight: true });
});

registerItemProcessor("compactVideo", (item, context) => processLockup(item, context, 168));

registerItemProcessor("gridVideo", (item, context) => processLockup(item, context, 246));

registerItemProcessor("shortLockup", (item, context) => processLockup(item, context, 160));

registerItemProcessor("featuredVideo", (item, context) => {
    processLockup(item, context, 420);
    processText(item.description, context, { linkify: true });
});

registerItemProcessor("channelResult", (item, context) => {
    processImage(item.avatar, 136);
    processText(item.description, context);
    validateCommand(item.onTap, "channelResult", context);
    validateCommand(item.subscribeCommand, "channelResult", context);
});

function processComment(item, context) {
    item.edited = !!item.edited;
    item.pinned = !!item.pinned;
    item.hearted = !!item.hearted;
    item.isReply = !!item.isReply;
    processImage(item.author.avatar, item.isReply ? 24 : 40);
    processText(item.content, context, { linkify: true });
    validateCommand(item.author.onTap, "comment", context);
    item.ve = logger.createVisualElement(item.tracking, "comment", context.parentVe);
}

// A thread embeds its top-level comment directly rather than as an item.
registerItemProcessor("commentThread", (item, context) => {
    item.comment = normalize(ITEM_SCHEMAS.comment, item.comment, "commentThread.comment");
    processComment(item.comment, context);
    if (item.replies)
        item.replies.target = `replies:${item.comment.commentId}`;
});

registerItemProcessor("comment", processComment);

registerItemProcessor("continuation", (item) => {
    if (!item.token || !item.target)
        throw new Error("Continuation item without token or target");
});

function walk(node, context, path) {
    if (Array.isArray(node)) {
        for (let i = 0; i < node.length; i++) {
            const child = node[i];
            if (child && typeof child === "object")
                walk(child, context, path);
        }
        return;
    }
    const keys = Object.keys(node);
    if (keys.length === 1) {
        const processor = itemProcessors.get(keys[0]);
        const schema = ITEM_SCHEMAS[keys[0]];
        if (processor || schema) {
            const payload = schema ? normalize(schema, node[keys[0]], `${path}.${keys[0]}`) : node[keys[0]];
            node[keys[0]] = payload;
            const parentVe = context.parentVe;
            if (payload.tracking)
                payload.ve = logger.createVisualElement(payload.tracking, keys[0], parentVe);
            context.parentVe = payload.ve ?? parentVe;
            if (processor)
                processor(payload, context);
            walk(payload, context, `${path}.${keys[0]}`);
            context.parentVe = parentVe;
            return;
        }
    }
    for (const key of keys) {
        const value = node[key];
        if (value && typeof value === "object" && key !== "context" && key !== "ve" && key !== "best")
            walk(value, context, `${path}.${key}`);
    }
}

export function processResponse(response, extraContext = {}) {
    if (response.entities)
        entityStore.applyMutations(response.entities);
    const context = {
        nowSeconds: response.context?.serverNow ?? 0,
        query: response.query ?? extraContext.query ?? null,
        videoId: response.videoId ?? extraContext.videoId ?? null,
        parentVe: logger.createVisualElement(response.tracking ?? "root", response.context?.endpoint ?? "response", extraContext.parentVe ?? null),
        itemId: null,
    };
    walk(response, context, "response");
    response.rootVe = context.parentVe;
    return response;
}
