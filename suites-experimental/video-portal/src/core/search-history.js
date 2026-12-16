// The user's past searches, delivered with the page's bootstrap data and
// matched on the client against every keystroke, then merged ahead of the
// server's suggestions.

const MAX_HISTORY_SUGGESTIONS = 3;
let entries = [];

export function setSearchHistory(history) {
    entries = history.map((text, index) => ({ text, tokens: text.toLowerCase().split(/\s+/).filter(Boolean), recency: index }));
}

export function removeFromHistory(text) {
    entries = entries.filter((entry) => entry.text !== text);
}

export function addToHistory(text) {
    removeFromHistory(text);
    entries.unshift({ text, tokens: text.toLowerCase().split(/\s+/).filter(Boolean), recency: -1 });
    entries.forEach((entry, index) => {
        entry.recency = index;
    });
}

function score(entry, query, queryTokens) {
    const text = entry.text.toLowerCase();
    if (text.startsWith(query))
        return 3;
    let matched = 0;
    for (const token of queryTokens) {
        if (entry.tokens.some((candidate) => candidate.startsWith(token)))
            matched++;
    }

    if (matched === queryTokens.length)
        return 2;
    return text.includes(query) ? 1 : 0;
}

export function matchHistory(rawQuery) {
    const query = rawQuery.toLowerCase().trim();
    if (!query)
        return [];
    const queryTokens = query.split(/\s+/).filter(Boolean);
    const matches = [];
    for (const entry of entries) {
        const value = score(entry, query, queryTokens);
        if (value > 0)
            matches.push({ entry, value });
    }
    matches.sort((a, b) => b.value - a.value || a.entry.recency - b.entry.recency);
    return matches.slice(0, MAX_HISTORY_SUGGESTIONS).map(({ entry }) => ({ text: entry.text, history: true }));
}

// Puts history matches first and drops server suggestions they duplicate.
export function mergeSuggestions(history, suggestions, max) {
    const seen = new Set(history.map((item) => item.text));
    const merged = history.slice();
    for (const suggestion of suggestions) {
        if (merged.length >= max)
            break;
        if (!seen.has(suggestion.text)) {
            seen.add(suggestion.text);
            merged.push(suggestion);
        }
    }
    return merged;
}
