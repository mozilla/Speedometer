import { flags } from "./flags.js";
import { parseTimestamp } from "./format.js";

// Formatted text is a list of runs. A run is { text } plus optional styling
// (bold, italic) and an optional command that turns it into a link.

const LINK_PATTERN = /(\b\d{1,2}:\d{2}(?::\d{2})?\b)|(#[a-z][\w-]*)|(\b[a-z0-9-]+\.(?:example|test)(?:\/[\w/-]*)?)|(@[a-z][\w.]*)/gi;

export function plainRuns(text) {
    return [{ text }];
}

export function runsToText(runs) {
    let text = "";
    for (const run of runs)
        text += run.text;
    return text;
}

// Turns timestamps, hashtags, links and mentions in plain text into runs that
// carry a command.
export function linkify(text, { videoId } = {}) {
    const runs = [];
    let last = 0;
    LINK_PATTERN.lastIndex = 0;
    for (let match = LINK_PATTERN.exec(text); match; match = LINK_PATTERN.exec(text)) {
        if (match.index > last)
            runs.push({ text: text.slice(last, match.index) });
        const [token, timestamp, hashtag, url, mention] = match;
        if (timestamp && videoId)
            runs.push({ text: token, command: { navigate: { route: "watch", params: { v: videoId, t: String(parseTimestamp(timestamp)) } } } });
        else if (hashtag)
            runs.push({ text: token, command: { navigate: { route: "hashtag", params: { tag: hashtag.slice(1).toLowerCase() } } } });
        else if (url)
            runs.push({ text: token, command: { openUrl: { url: `https://${url}` } } });
        else if (mention)
            runs.push({ text: token, command: { navigate: { route: "channel", params: { handle: mention } } } });
        else
            runs.push({ text: token });
        last = match.index + token.length;
    }
    if (last < text.length)
        runs.push({ text: text.slice(last) });
    return runs;
}

function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const highlightCache = new Map();

function highlightPattern(query) {
    let pattern = highlightCache.get(query);
    if (!pattern) {
        const words = query
            .toLowerCase()
            .split(/\s+/)
            .filter((word) => word.length > 1)
            .map(escapeRegExp);
        pattern = words.length ? new RegExp(`\\b(${words.join("|")})\\w*`, "gi") : null;
        highlightCache.set(query, pattern);
    }
    return pattern;
}

// Marks the words of a search query as bold.
export function highlightRuns(text, query) {
    const pattern = flags.isEnabled("search_snippet_highlight") ? highlightPattern(query) : null;
    if (!pattern)
        return [{ text }];
    const runs = [];
    let last = 0;
    pattern.lastIndex = 0;
    const maxRuns = flags.getNumber("search_snippet_max_runs", 24);
    for (let match = pattern.exec(text); match && runs.length < maxRuns; match = pattern.exec(text)) {
        if (match.index > last)
            runs.push({ text: text.slice(last, match.index) });
        runs.push({ text: match[0], bold: true });
        last = match.index + match[0].length;
    }
    if (last < text.length)
        runs.push({ text: text.slice(last) });
    return runs;
}

// Bolds the part of a suggestion the user has not typed yet.
export function suggestionRuns(suggestion, query) {
    const typed = query.toLowerCase();
    if (suggestion.startsWith(typed))
        return [{ text: suggestion.slice(0, typed.length) }, { text: suggestion.slice(typed.length), bold: true }];
    const index = suggestion.indexOf(typed);
    if (index === -1)
        return [{ text: suggestion, bold: true }];
    return [{ text: suggestion.slice(0, index), bold: true }, { text: suggestion.slice(index, index + typed.length) }, { text: suggestion.slice(index + typed.length), bold: true }].filter((run) => run.text.length);
}

export function truncateRuns(runs, maxLength) {
    const result = [];
    let length = 0;
    for (const run of runs) {
        if (length + run.text.length <= maxLength) {
            result.push(run);
            length += run.text.length;
            continue;
        }
        const remaining = maxLength - length;
        if (remaining > 0)
            result.push({ ...run, text: `${run.text.slice(0, remaining).trimEnd()}…` });
        break;
    }
    return result;
}

export function initials(name) {
    return name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join("");
}
