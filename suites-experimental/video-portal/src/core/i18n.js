// A small ICU MessageFormat subset (arguments, plural with #, select and
// number formatting) for every UI string. Messages are parsed on first use and
// the parsed form is cached.

const MESSAGES = {
    SEARCH_PLACEHOLDER: "Search videos, clips and creators",
    SEARCH_BUTTON: "Search",
    SEARCH_CLEAR: "Clear search query",
    SEARCH_WITH_VOICE: "Search with your voice",
    SUGGESTION_A11Y: "{text}, search suggestion {index} of {total}",
    REMOVE_SUGGESTION: "Remove",
    GUIDE_MENU: "Guide",
    NOTIFICATIONS: "{count, plural, =0 {Notifications} one {# new notification} other {# new notifications}}",
    CREATE: "Create",
    ACCOUNT: "Account menu",
    VIEWS: "{count, plural, =0 {No views} one {# view} other {# views}}",
    VIEWS_SHORT: "{short} views",
    WATCHING: "{count, plural, one {# watching} other {# watching}}",
    SUBSCRIBERS: "{short} followers",
    VIDEO_COUNT: "{count, plural, one {# video} other {# videos}}",
    TIME_AGO: "{count, plural, one {# {unit} ago} other {# {unit}s ago}}",
    STREAMED_AGO: "Streamed {ago}",
    DURATION_A11Y: "{hours, plural, =0 {} one {# hour, } other {# hours, }}{minutes, plural, =0 {} one {# minute, } other {# minutes, }}{seconds, plural, one {# second} other {# seconds}}",
    VIDEO_A11Y: "{title} by {owner} {views} {ago} {duration}",
    LIKE: "Appreciate",
    LIKE_A11Y: "like this video along with {count, plural, one {# other person} other {# other people}}",
    UNLIKE_A11Y: "Remove like",
    DISLIKE: "Not for me",
    SHARE: "Share",
    SAVE: "Save",
    MORE_ACTIONS: "More actions",
    ACTION_MENU: "Action menu",
    SUBSCRIBE: "Follow",
    SUBSCRIBED: "Following",
    SUBSCRIBE_A11Y: "Follow {channel}.",
    UNSUBSCRIBE_A11Y: "Stop following {channel}.",
    SHOW_MORE: "Show full description",
    SHOW_LESS: "Collapse",
    READ_MORE: "Expand",
    COMMENTS_COUNT: "Discussion · {count, plural, one {# post} other {# posts}}",
    SORT_BY: "Ordering",
    REPLY: "Respond",
    REPLIES: "{count, plural, one {View # response} other {View # responses}}",
    HIDE_REPLIES: "Collapse thread",
    SHOW_MORE_REPLIES: "Load more responses",
    COMMENT_LIKE_A11Y: "Like this comment along with {count, plural, one {# other person} other {# other people}}",
    COMMENT_DISLIKE_A11Y: "Dislike this comment",
    PINNED_BY: "Pinned · {owner}",
    HEARTED_BY: "{owner} liked this",
    EDITED: "(edited)",
    ADD_COMMENT: "Join the discussion…",
    SHOW_MORE_RESULTS: "Load more",
    SHOW_FEWER: "Show less",
    CHAPTERS: "Chapters",
    CHAPTER_A11Y: "Chapter {index}: {title}, {time}",
    VIEW_ALL: "See everything",
    PLAY_ALL: "Play all",
    PREVIOUS: "Previous",
    NEXT: "Next",
    PLAY: "Play (k)",
    PAUSE: "Pause (k)",
    MUTE: "Mute (m)",
    SETTINGS: "Settings",
    SUBTITLES: "Subtitles/closed captions (c)",
    FULLSCREEN: "Full screen (f)",
    THEATER: "Theater mode (t)",
    MINIPLAYER: "Miniplayer (i)",
    TIME_DISPLAY: "{current} / {total}",
    JOINED: "Joined {date}",
    MORE_ABOUT: "More about this channel",
    AND_MORE_LINKS: "and {count, plural, one {# more link} other {# more links}}",
    VERIFIED: "Verified",
    SHORTS_VIEWS: "{short} plays",
    LOADING: "Loading…",
    RESULTS_FOR: "{count, plural, one {About # result} other {About # results}}",
    FILTERS: "Search filters",
    WATCH_LATER: "Save for later",
    ADD_TO_QUEUE: "Play next",
    ADDED: "Added",
};

const parsedCache = new Map();

function parseMessage(source) {
    let position = 0;

    function parseParts(stopAtBrace) {
        const parts = [];
        let text = "";
        while (position < source.length) {
            const char = source[position];
            if (char === "{") {
                if (text) {
                    parts.push(text);
                    text = "";
                }
                position++;
                parts.push(parseArgument());
            } else if (char === "}" && stopAtBrace) {
                break;
            } else if (char === "#" && stopAtBrace) {
                if (text) {
                    parts.push(text);
                    text = "";
                }
                parts.push({ type: "pound" });
                position++;
            } else {
                text += char;
                position++;
            }
        }
        if (text)
            parts.push(text);
        return parts;
    }

    function readIdentifier() {
        const start = position;
        while (position < source.length && /[\w=]/.test(source[position]))
            position++;
        return source.slice(start, position);
    }

    function skipSpaces() {
        while (source[position] === " ")
            position++;
    }

    function parseArgument() {
        skipSpaces();
        const name = readIdentifier();
        skipSpaces();
        if (source[position] === "}") {
            position++;
            return { type: "argument", name };
        }
        if (source[position] !== ",")
            throw new SyntaxError(`Unexpected "${source[position]}" in message "${source}"`);
        position++;
        skipSpaces();
        const kind = readIdentifier();
        skipSpaces();
        if (kind === "number") {
            position++;
            return { type: "number", name };
        }
        if (source[position] !== ",")
            throw new SyntaxError(`Expected options in message "${source}"`);
        position++;
        const options = new Map();
        for (;;) {
            skipSpaces();
            if (source[position] === "}") {
                position++;
                break;
            }
            const selector = readIdentifier();
            skipSpaces();
            if (source[position] !== "{")
                throw new SyntaxError(`Expected "{" after ${selector} in "${source}"`);
            position++;
            options.set(selector, parseParts(true));
            position++;
        }
        return { type: kind, name, options };
    }

    return parseParts(false);
}

const pluralRules = new Intl.PluralRules("en-US");
const integerFormat = new Intl.NumberFormat("en-US");

function formatParts(parts, values, pluralValue) {
    let output = "";
    for (const part of parts) {
        if (typeof part === "string") {
            output += part;
            continue;
        }
        switch (part.type) {
            case "argument":
                output += values[part.name] ?? "";
                break;
            case "number":
                output += integerFormat.format(values[part.name]);
                break;
            case "pound":
                output += integerFormat.format(pluralValue);
                break;
            case "plural": {
                const value = Number(values[part.name]);
                const exact = part.options.get(`=${value}`);
                const branch = exact ?? part.options.get(pluralRules.select(value)) ?? part.options.get("other");
                output += formatParts(branch, values, value);
                break;
            }
            case "select": {
                const branch = part.options.get(String(values[part.name])) ?? part.options.get("other");
                output += formatParts(branch, values, pluralValue);
                break;
            }
            default:
                throw new Error(`Unknown message part ${part.type}`);
        }
    }
    return output;
}

export function msg(id, values = {}) {
    let parts = parsedCache.get(id);
    if (!parts) {
        const source = MESSAGES[id];
        if (source === undefined)
            throw new Error(`Missing message ${id}`);
        parts = parseMessage(source);
        parsedCache.set(id, parts);
    }
    return formatParts(parts, values, 0);
}
