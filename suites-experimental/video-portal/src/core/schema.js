// Runtime schemas for the items a response can contain. Every item is checked
// against its schema and copied into a fresh object, so that a malformed
// response fails at the network boundary instead of deep inside a component,
// and so that components never share objects with the response cache.
//
// A schema is a type name ("string", "number", "boolean", "object", "array",
// "command" or "any", with a trailing "?" when optional), an object schema
// (wrap it in optional() when it may be missing), or a one-element array
// schema for lists.

const OPTIONAL = Symbol("optional");

export function optional(schema) {
    return { ...schema, [OPTIONAL]: true };
}

export class SchemaError extends Error {
    constructor(path, expected, value) {
        super(`${path}: expected ${expected}, got ${value === null ? "null" : typeof value}`);
        this.path = path;
    }
}

function checkPrimitive(type, value, path) {
    const isOptional = type.endsWith("?");
    const name = isOptional ? type.slice(0, -1) : type;
    if (value === undefined || value === null) {
        if (isOptional)
            return value;
        throw new SchemaError(path, name, value);
    }
    switch (name) {
        case "string":
        case "number":
        case "boolean":
            if (typeof value !== name)
                throw new SchemaError(path, name, value);
            return value;
        case "array":
            if (!Array.isArray(value))
                throw new SchemaError(path, name, value);
            return value.slice();
        case "object":
            if (typeof value !== "object")
                throw new SchemaError(path, name, value);
            return { ...value };
        case "command": {
            if (typeof value !== "object")
                throw new SchemaError(path, name, value);
            const keys = Object.keys(value);
            if (keys.length !== 1)
                throw new SchemaError(path, "a command with one key", value);
            return { [keys[0]]: { ...value[keys[0]] } };
        }
        case "any":
            return value;
        default:
            throw new Error(`Unknown schema type ${type}`);
    }
}

export function normalize(schema, value, path = "item") {
    if (typeof schema === "string")
        return checkPrimitive(schema, value, path);
    if (Array.isArray(schema)) {
        if (!Array.isArray(value))
            throw new SchemaError(path, "array", value);
        const result = new Array(value.length);
        for (let i = 0; i < value.length; i++)
            result[i] = normalize(schema[0], value[i], `${path}[${i}]`);
        return result;
    }
    if (value === undefined || value === null) {
        if (schema[OPTIONAL])
            return value ?? null;
        throw new SchemaError(path, "object", value);
    }
    if (typeof value !== "object")
        throw new SchemaError(path, "object", value);
    const result = {};
    for (const key in value)
        result[key] = value[key];
    for (const key in schema) {
        const normalized = normalize(schema[key], value[key], `${path}.${key}`);
        if (normalized !== undefined)
            result[key] = normalized;
    }
    return result;
}

const TEXT = { text: "string", accessibility: optional({ label: "string" }) };
const SIMPLE_TEXT = optional({ simpleText: "string" });
const IMAGE_SOURCE = { url: "string", width: "number", height: "number" };
const IMAGE = { sources: [IMAGE_SOURCE] };
const LOGGING = optional({ tracking: "string", visibility: "object?", clientVeSpec: optional({ uiType: "number", veCounter: "number" }) });
const BADGE = { style: "string", label: "string", tracking: "string?", accessibility: optional({ label: "string" }) };
const MENU_ITEM = { icon: "string", label: "string", command: "command", tracking: "string?" };
const MENU = optional({ items: [MENU_ITEM], tracking: "string?" });
const OWNER = optional({ channelId: "string", name: "string", handle: "string", verified: "boolean", avatar: IMAGE, onTap: "command", badges: "array?" });

const LOCKUP = {
    videoId: "string",
    thumbnail: IMAGE,
    title: TEXT,
    views: "number",
    viewCountText: SIMPLE_TEXT,
    ageSeconds: "number",
    publishedTimeText: SIMPLE_TEXT,
    duration: "number",
    lengthText: SIMPLE_TEXT,
    badges: [BADGE],
    overlays: ["object"],
    menu: MENU,
    onTap: "command",
    tracking: "string",
    logging: LOGGING,
    owner: OWNER,
};

const COMMENT = {
    commentId: "string",
    author: { name: "string", handle: "string", avatar: IMAGE, onTap: "command" },
    content: TEXT,
    ageSeconds: "number",
    publishedTimeText: SIMPLE_TEXT,
    entityKey: "string",
    tracking: "string",
    edited: "boolean?",
    pinned: "boolean?",
    hearted: "boolean?",
    isReply: "boolean?",
};

export const ITEM_SCHEMAS = {
    videoResult: { ...LOCKUP, snippet: TEXT, chapters: [{ title: "string", start: "number", thumbnail: IMAGE, onTap: "command" }], richThumbnail: optional({ frames: [IMAGE_SOURCE] }) },
    compactVideo: LOCKUP,
    gridVideo: { ...LOCKUP, richThumbnail: optional({ frames: [IMAGE_SOURCE] }) },
    shortLockup: { videoId: "string", thumbnail: IMAGE, title: TEXT, views: "number", viewCountText: SIMPLE_TEXT, menu: MENU, onTap: "command", tracking: "string", logging: LOGGING },
    channelResult: { channelId: "string", name: "string", handle: "string", verified: "boolean", avatar: IMAGE, subscribers: "number", description: TEXT, onTap: "command", subscribeCommand: "command", tracking: "string" },
    featuredVideo: { videoId: "string", thumbnail: IMAGE, title: TEXT, views: "number", ageSeconds: "number", duration: "number", description: TEXT, onTap: "command", tracking: "string" },
    commentThread: { comment: "object", replies: optional({ count: "number", token: "string" }), tracking: "string" },
    comment: COMMENT,
    continuation: { token: "string", target: "string", trigger: "string" },
    shortsShelf: { title: "string", items: ["object"], tracking: "string" },
    verticalShelf: { title: "string", items: ["object"], tracking: "string", collapsedCount: "number?" },
    horizontalShelf: { title: "string", items: ["object"], tracking: "string", command: "command?" },
    channelShelf: { title: "string", items: ["object"], tracking: "string" },
    itemSection: { target: "string", items: ["object"] },
};
