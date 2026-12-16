import { flags } from "./flags.js";
import { msg } from "./i18n.js";

const compactFormat = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });
const compactCache = new Map();

export function formatCompact(value) {
    if (!flags.isEnabled("i18n_compact_numbers"))
        return String(value);
    let text = compactCache.get(value);
    if (text === undefined) {
        text = compactFormat.format(value);
        if (compactCache.size > 4000)
            compactCache.clear();
        compactCache.set(value, text);
    }
    return text;
}

export function formatViews(views) {
    if (views < 1000)
        return msg("VIEWS", { count: views });
    return msg("VIEWS_SHORT", { short: formatCompact(views) });
}

export function formatSubscribers(count) {
    return msg("SUBSCRIBERS", { short: formatCompact(count) });
}

export function padTime(value) {
    return value < 10 ? `0${value}` : String(value);
}

export function formatDuration(totalSeconds) {
    const seconds = Math.max(0, Math.floor(totalSeconds));
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const rest = seconds % 60;
    if (hours)
        return `${hours}:${padTime(minutes)}:${padTime(rest)}`;
    return `${minutes}:${padTime(rest)}`;
}

export function durationLabel(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    return msg("DURATION_A11Y", { hours, minutes, seconds: totalSeconds % 60 });
}

const UNITS = [
    ["year", 31_536_000],
    ["month", 2_592_000],
    ["week", 604_800],
    ["day", 86_400],
    ["hour", 3600],
    ["minute", 60],
    ["second", 1],
];

export function relativeAge(ageSeconds) {
    for (const [unit, size] of UNITS) {
        if (ageSeconds >= size) {
            const count = Math.floor(ageSeconds / size);
            return { unit, count };
        }
    }
    return { unit: "second", count: 0 };
}

export function formatAge(ageSeconds) {
    if (!flags.isEnabled("i18n_relative_dates"))
        return `${ageSeconds}s`;
    const { unit, count } = relativeAge(ageSeconds);
    return msg("TIME_AGO", { count, unit });
}

const dateFormat = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

export function formatDate(nowSeconds, ageSeconds) {
    return dateFormat.format(new Date((nowSeconds - ageSeconds) * 1000));
}

export function parseTimestamp(text) {
    const parts = text.split(":").map(Number);
    let seconds = 0;
    for (const part of parts)
        seconds = seconds * 60 + part;
    return seconds;
}
