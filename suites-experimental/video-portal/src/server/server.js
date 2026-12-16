import { createRandom, hashString } from "../core/prng.js";
import { SERVER_NOW_SECONDS, buildCatalog, tokenize } from "./catalog.js";
import { GUIDE_SECTIONS } from "./vocab.js";
import {
    channelEndpoint,
    channelResult,
    commentAuthor,
    commentPublished,
    compactVideo,
    continuationItem,
    decodeToken,
    encodeToken,
    fragment,
    gridVideo,
    shortLockup,
    takeReferencedVideos,
    trackingParams,
    videoResult,
    videoStateEntity,
    watchEndpoint,
} from "./renderers.js";

// A stand-in for the site's backend, answering the client's JSON requests
// inside the page. Responses travel through a MessageChannel, one task after
// the request, like a response that is already cached by the network stack.

const SEARCH_FIRST_PAGE_SIZE = 16;
const SEARCH_PAGE_SIZE = 20;
const RELATED_PAGE_SIZE = 20;
const COMMENTS_PAGE_SIZE = 30;
const REPLIES_PAGE_SIZE = 10;
const GRID_FIRST_PAGE_SIZE = 30;
const GRID_PAGE_SIZE = 20;
const SUGGESTION_COUNT = 12;

const SEARCH_FILTERS = [
    ["all", "Everything"],
    ["videos", "Videos"],
    ["shorts", "Clips"],
    ["recent", "Newest"],
    ["long", "20+ min"],
    ["popular", "Most played"],
    ["live", "Streams"],
];

let catalog = null;

function getCatalog() {
    if (!catalog)
        catalog = buildCatalog();
    return catalog;
}

function serviceContext(endpoint, seed) {
    return {
        serverNow: SERVER_NOW_SECONDS,
        endpoint,
        visitorData: trackingParams(`visitor-${seed}`),
        maxAgeSeconds: 0,
        experimentIds: [24_004_644, 24_077_241, 24_166_867, 39_325_798, 51_009_781, 51_037_344],
    };
}

const videoEntityJson = new Map();

function videoEntities() {
    const entities = [];
    for (const videoId of takeReferencedVideos()) {
        let json = videoEntityJson.get(videoId);
        if (!json) {
            json = JSON.stringify(videoStateEntity(videoId));
            videoEntityJson.set(videoId, json);
        }
        entities.push(json);
    }
    return entities;
}

// Assembles a response from already serialized parts. Entity mutations for
// every video the parts reference are added to the "entities" part.
function envelope(endpoint, seed, parts) {
    const fields = [`"context":${JSON.stringify(serviceContext(endpoint, seed))}`, `"tracking":"${trackingParams(`${endpoint}-${seed}`)}"`];
    const entities = videoEntities();
    if (parts.entities)
        entities.push(parts.entities.slice(1, -1));
    for (const [key, value] of Object.entries(parts)) {
        if (value !== undefined && key !== "entities")
            fields.push(`"${key}":${value}`);
    }

    if (entities.length)
        fields.push(`"entities":[${entities.filter(Boolean).join(",")}]`);
    return `{${fields.join(",")}}`;
}

function list(fragments) {
    return `[${fragments.join(",")}]`;
}

// Suggestions: prefix search over a sorted term list, then substring matches,
// ranked by weight.
function suggest(request) {
    const terms = getCatalog().suggestionTerms;
    const query = request.query.toLowerCase().trim();
    const results = [];
    if (query.length) {
        let low = 0;
        let high = terms.length;
        while (low < high) {
            const mid = (low + high) >>> 1;
            if (terms[mid].text < query)
                low = mid + 1;
            else
                high = mid;
        }
        for (let i = low; i < terms.length && terms[i].text.startsWith(query); i++)
            results.push(terms[i]);
        if (results.length < SUGGESTION_COUNT) {
            const needle = ` ${query}`;
            for (const term of terms) {
                if (results.length >= SUGGESTION_COUNT * 3)
                    break;
                if (term.text.includes(needle))
                    results.push(term);
            }
        }
    }
    results.sort((a, b) => b.weight - a.weight);
    const suggestions = results.slice(0, SUGGESTION_COUNT).map((term) => ({ text: term.text, tracking: trackingParams(`sg-${term.text}`) }));
    return envelope("suggest", hashString(query), { query: JSON.stringify(request.query), suggestions: JSON.stringify(suggestions) });
}

const rankingCache = new Map();

function rankVideos(query, filter) {
    const key = `${query}\u0000${filter}`;
    let ranked = rankingCache.get(key);
    if (!ranked) {
        ranked = computeRanking(query, filter);
        rankingCache.set(key, ranked);
    }
    return ranked;
}

// The server's search index: token -> videos, plus the sorted token list for
// prefix matches.
let searchIndex = null;

function getSearchIndex() {
    if (searchIndex)
        return searchIndex;
    const postings = new Map();
    for (const video of getCatalog().videos) {
        for (const token of video.tokens) {
            let list = postings.get(token);
            if (!list) {
                list = [];
                postings.set(token, list);
            }
            list.push(video);
        }
    }
    searchIndex = { postings, tokens: [...postings.keys()].sort() };
    return searchIndex;
}

function tokensWithPrefix(index, prefix) {
    let low = 0;
    let high = index.tokens.length;
    while (low < high) {
        const mid = (low + high) >>> 1;
        if (index.tokens[mid] < prefix)
            low = mid + 1;
        else
            high = mid;
    }
    const result = [];
    for (let i = low; i < index.tokens.length && index.tokens[i].startsWith(prefix); i++)
        result.push(index.tokens[i]);
    return result;
}

function computeRanking(query, filter) {
    const { videos } = getCatalog();
    const index = getSearchIndex();
    const matchScores = new Map();
    for (const token of tokenize(query)) {
        for (const video of index.postings.get(token) ?? [])
            matchScores.set(video, (matchScores.get(video) ?? 0) + 10);
        for (const prefixed of tokensWithPrefix(index, token)) {
            if (prefixed === token)
                continue;
            for (const video of index.postings.get(prefixed))
                matchScores.set(video, (matchScores.get(video) ?? 0) + 3);
        }
    }
    const scored = videos.map((video) => ({ video, score: (matchScores.get(video) ?? (hashString(video.id + query) % 100) / 100) + Math.log10(video.views + 10) }));
    switch (filter) {
        case "recent":
            scored.sort((a, b) => a.video.ageSeconds - b.video.ageSeconds || b.score - a.score);
            break;
        case "long":
            return scored.filter((entry) => entry.video.duration > 1200).sort((a, b) => b.score - a.score);
        case "popular":
            scored.sort((a, b) => b.video.views - a.video.views);
            break;
        default:
            scored.sort((a, b) => b.score - a.score);
    }
    return scored;
}

function rankShorts(query) {
    const { shorts } = getCatalog();
    const tokens = tokenize(query);
    return shorts
        .map((short) => ({ short, score: tokens.reduce((sum, token) => sum + (short.tokens.has(token) ? 1 : 0), 0) + Math.log10(short.views) / 10 }))
        .sort((a, b) => b.score - a.score)
        .map((entry) => entry.short);
}

function searchItems(query, filter, offset) {
    const data = getCatalog();
    const ranked = rankVideos(query, filter);
    const end = offset + (offset === 0 ? SEARCH_FIRST_PAGE_SIZE : SEARCH_PAGE_SIZE);
    const page = ranked.slice(offset, end);
    const items = [];
    if (offset === 0 && (filter === "all" || filter === "popular")) {
        const topChannel = data.channelsById.get(ranked[0].video.channelId);
        items.push(channelResult(data, topChannel));
    }
    page.forEach((entry, index) => {
        items.push(videoResult(data, entry.video));
        if (filter === "all" && index === 4) {
            const shelfStart = offset === 0 ? 0 : 6 + ((offset - SEARCH_FIRST_PAGE_SIZE) / SEARCH_PAGE_SIZE) * 6;
            const shorts = rankShorts(query).slice(shelfStart, shelfStart + 6);
            items.push(`{"shortsShelf":{"title":"Clips","items":${list(shorts.map((short) => shortLockup(data, short)))},"tracking":"${trackingParams(`ss-${query}-${offset}`)}"}}`);
        }
        if (filter !== "shorts" && index === 9 && offset === 0) {
            const alsoWatched = ranked.slice(60, 64).map((other) => videoResult(data, other.video));
            items.push(`{"verticalShelf":{"title":"More like this","collapsedCount":2,"items":${list(alsoWatched)},"tracking":"${trackingParams(`vs-${query}`)}"}}`);
        }
    });
    if (filter === "shorts") {
        const shorts = rankShorts(query).slice(offset / 2, offset / 2 + 12);
        items.splice(0, items.length, `{"shortsShelf":{"title":"Clips","layout":"grid","items":${list(shorts.map((short) => shortLockup(data, short)))},"tracking":"${trackingParams(`ssg-${query}-${offset}`)}"}}`);
    }
    if (end < ranked.length)
        items.push(continuationItem(encodeToken({ kind: "search", query, filter, offset: end }), "search-results"));
    return items;
}

function searchChips(query, filter) {
    return SEARCH_FILTERS.map(([id, label]) => ({
        id,
        label,
        selected: id === filter,
        command: { reload: { target: "search-results", token: encodeToken({ kind: "search", query, filter: id, offset: 0, reload: true }) } },
    }));
}

function search(request) {
    const filter = request.filter ?? "all";
    const ranked = rankVideos(request.query, filter);
    return envelope("search", hashString(request.query + filter), {
        query: JSON.stringify(request.query),
        estimatedResults: String(ranked.length * 3917),
        header: JSON.stringify({ chips: searchChips(request.query, filter) }),
        contents: `{"sections":[{"itemSection":{"target":"search-results","items":${list(searchItems(request.query, filter, 0))}}}]}`,
        refinements: JSON.stringify(
            rankVideos(request.query, "popular")
                .slice(0, 6)
                .map((entry) => entry.video.tags[0])
        ),
    });
}

const relatedCache = new Map();

function relatedVideos(video, filter) {
    const key = `${video.id}\u0000${filter}`;
    let result = relatedCache.get(key);
    if (!result) {
        result = computeRelated(video, filter);
        relatedCache.set(key, result);
    }
    return result;
}

function computeRelated(video, filter) {
    const data = getCatalog();
    const seed = hashString(video.id + filter);
    const candidates = data.videos.filter((other) => other.id !== video.id && (other.topicId === video.topicId || (hashString(other.id) ^ seed) % 5 === 0));
    const scored = candidates.map((other) => {
        let score = (hashString(other.id) ^ seed) % 1000;
        if (other.topicId === video.topicId)
            score += 4000;
        if (other.channelId === video.channelId)
            score += filter === "channel" ? 100_000 : 1500;
        if (filter === "recent")
            score = 1_000_000 - other.ageSeconds / 100;
        return { other, score };
    });
    scored.sort((a, b) => b.score - a.score);
    return scored.map((entry) => entry.other);
}

function relatedItems(video, filter, offset) {
    const data = getCatalog();
    const items = relatedVideos(video, filter)
        .slice(offset, offset + RELATED_PAGE_SIZE)
        .map((other) => compactVideo(data, other));
    if (offset + RELATED_PAGE_SIZE < 80)
        items.push(continuationItem(encodeToken({ kind: "related", videoId: video.id, filter, offset: offset + RELATED_PAGE_SIZE }), "related-items", "button"));
    return items;
}

function relatedChips(video) {
    const channel = getCatalog().channelsById.get(video.channelId);
    return [
        ["all", "Up next"],
        ["channel", `More from ${channel.name}`],
        ["topic", "Same topic"],
        ["recent", "Newest"],
        ["watched", "Seen"],
    ].map(([id, label]) => ({
        id,
        label,
        selected: id === "all",
        command: { reload: { target: "related-items", token: encodeToken({ kind: "related", videoId: video.id, filter: id, offset: 0, reload: true }) } },
    }));
}

function watch(request) {
    const data = getCatalog();
    const video = data.videosById.get(request.videoId);
    const channel = data.channelsById.get(video.channelId);
    const primary = {
        videoId: video.id,
        title: { text: video.title },
        views: video.views,
        ageSeconds: video.ageSeconds,
        hashtags: video.hashtags,
        badges: video.quality ? [{ style: "simple", label: video.quality }] : [],
        owner: {
            channelId: channel.id,
            name: channel.name,
            handle: channel.handle,
            verified: channel.verified,
            subscribers: channel.subscribers,
            avatar: {
                sources: [
                    { url: channel.avatar, width: 48, height: 48 },
                    { url: channel.avatar, width: 88, height: 88 },
                ],
            },
            onTap: channelEndpoint(channel.id),
        },
        actions: [
            { id: "like", kind: "like", entityKey: `like:${video.id}` },
            { id: "save", kind: "button", icon: "bookmark", label: "Keep", command: { signal: { name: "saveToPlaylist", videoId: video.id } } },
            { id: "share", kind: "button", icon: "share", label: "Send", command: { signal: { name: "share", videoId: video.id } } },
            { id: "clip", kind: "button", icon: "scissors", label: "Cut a clip", command: { signal: { name: "clip", videoId: video.id } } },
            { id: "download", kind: "button", icon: "download", label: "Offline", command: { signal: { name: "download", videoId: video.id } } },
        ],
        description: {
            paragraphs: video.description,
            chapters: video.chapters,
            tags: video.tags,
            links: channel.links,
        },
        tracking: trackingParams(`wp-${video.id}`),
    };
    const player = {
        videoId: video.id,
        duration: video.duration,
        poster: { sources: [{ url: video.thumbnail, width: 720, height: 404 }] },
        chapters: video.chapters,
        captions: video.captions,
        qualities: ["144p", "240p", "360p", "480p", "720p", "1080p"].concat(video.quality === "4K" ? ["1440p", "2160p"] : []),
    };
    const entities = [
        { key: `like:${video.id}`, type: "likeState", payload: { likes: video.likes, status: "none" } },
        { key: `subscription:${channel.id}`, type: "subscriptionState", payload: { subscribed: false, notifications: "personalized" } },
    ];
    return envelope("watch", hashString(video.id), {
        videoId: JSON.stringify(video.id),
        player: JSON.stringify(player),
        primary: JSON.stringify(primary),
        secondary: `{"chips":${JSON.stringify(relatedChips(video))},"target":"related-items","items":${list(relatedItems(video, "all", 0))}}`,
        comments: JSON.stringify({ videoId: video.id, count: video.commentCount, token: encodeToken({ kind: "comments", videoId: video.id, offset: 0, sort: "top" }) }),
        entities: JSON.stringify(entities),
    });
}

function commentThread(videoId, poolIndex, position) {
    const data = getCatalog();
    const entry = data.comments[poolIndex];
    const commentId = `${videoId}.${position}`;
    return fragment(`thread:${commentId}`, () => ({
        commentThread: {
            comment: {
                commentId,
                author: commentAuthor(data, entry.userIndex),
                content: { text: entry.text },
                ageSeconds: entry.ageSeconds,
                publishedTimeText: commentPublished(entry.ageSeconds),
                edited: entry.edited,
                pinned: position === 0,
                hearted: entry.hearted,
                entityKey: `comment:${commentId}`,
                tracking: trackingParams(`cm-${commentId}`),
            },
            replies: entry.replyCount ? { count: entry.replyCount, token: encodeToken({ kind: "replies", commentId, poolIndex, offset: 0 }) } : null,
            tracking: trackingParams(`ct-${commentId}`),
        },
    }));
}

function comments(request) {
    const data = getCatalog();
    const video = data.videosById.get(request.videoId);
    const { offset } = request;
    const items = [];
    const entities = [];
    for (let i = 0; i < COMMENTS_PAGE_SIZE; i++) {
        const position = offset + i;
        const poolIndex = (hashString(video.id) + position * 7) % data.comments.length;
        items.push(commentThread(video.id, poolIndex, position));
        entities.push({ key: `comment:${video.id}.${position}`, type: "commentState", payload: { likes: data.comments[poolIndex].likes, liked: false, disliked: false } });
    }
    if (offset + COMMENTS_PAGE_SIZE < 200)
        items.push(continuationItem(encodeToken({ kind: "comments", videoId: video.id, offset: offset + COMMENTS_PAGE_SIZE, sort: request.sort }), "comments"));
    const header
        = offset === 0
            ? JSON.stringify({
                count: video.commentCount,
                sortOptions: [
                    { id: "top", label: "Most helpful", selected: request.sort === "top" },
                    { id: "newest", label: "Latest", selected: request.sort === "newest" },
                ],
                composer: { placeholder: "Join the discussion…", avatar: { sources: [{ url: data.users[0].avatar, width: 48, height: 48 }] } },
            })
            : undefined;
    return envelope("comments", hashString(video.id) + offset, {
        videoId: JSON.stringify(video.id),
        header,
        actions: `[{"appendItems":{"target":"comments","items":${list(items)}}}]`,
        entities: JSON.stringify(entities),
    });
}

function replies(request) {
    const data = getCatalog();
    const entry = data.comments[request.poolIndex];
    const items = [];
    const entities = [];
    const end = Math.min(entry.replyCount, request.offset + REPLIES_PAGE_SIZE);
    for (let i = request.offset; i < end; i++) {
        const reply = entry.replies[i % entry.replies.length];
        const replyId = `${request.commentId}.r${i}`;
        items.push(
            fragment(`reply:${replyId}`, () => ({
                comment: {
                    commentId: replyId,
                    author: commentAuthor(data, (reply.userIndex + i) % data.users.length),
                    content: { text: reply.text },
                    ageSeconds: reply.ageSeconds,
                    publishedTimeText: commentPublished(reply.ageSeconds),
                    isReply: true,
                    entityKey: `comment:${replyId}`,
                    tracking: trackingParams(`rp-${replyId}`),
                },
            }))
        );
        entities.push({ key: `comment:${replyId}`, type: "commentState", payload: { likes: reply.likes, liked: false, disliked: false } });
    }
    if (end < entry.replyCount)
        items.push(continuationItem(encodeToken({ ...request, offset: end }), `replies:${request.commentId}`, "button"));
    return envelope("replies", hashString(request.commentId) + request.offset, {
        videoId: JSON.stringify(request.commentId.split(".")[0]),
        actions: `[{"appendItems":{"target":"replies:${request.commentId}","items":${list(items)}}}]`,
        entities: JSON.stringify(entities),
    });
}

function related(request) {
    const video = getCatalog().videosById.get(request.videoId);
    const action = request.reload ? "reloadItems" : "appendItems";
    return envelope("related", hashString(video.id + request.filter) + request.offset, {
        actions: `[{"${action}":{"target":"related-items","items":${list(relatedItems(video, request.filter, request.offset))}}}]`,
    });
}

function searchContinuation(request) {
    const action = request.reload ? "reloadItems" : "appendItems";
    const header = request.reload ? JSON.stringify({ chips: searchChips(request.query, request.filter) }) : undefined;
    return envelope("search", hashString(request.query + request.filter) + request.offset, {
        header,
        actions: `[{"${action}":{"target":"search-results","items":${list(searchItems(request.query, request.filter, request.offset))}}}]`,
    });
}

const CHANNEL_TABS = [
    ["home", "Overview"],
    ["videos", "Uploads"],
    ["shorts", "Clips"],
    ["live", "Streams"],
    ["playlists", "Collections"],
    ["posts", "Community"],
];

const CHANNEL_UPLOADS = 150;
const channelVideosCache = new Map();

function channelVideos(channel, sort) {
    const key = `${channel.id}\u0000${sort}`;
    let result = channelVideosCache.get(key);
    if (!result) {
        result = computeChannelVideos(channel, sort);
        channelVideosCache.set(key, result);
    }
    return result;
}

function channelVideoOrder(sort) {
    if (sort === "popular")
        return (a, b) => b.views - a.views;
    if (sort === "oldest")
        return (a, b) => b.ageSeconds - a.ageSeconds;
    return (a, b) => a.ageSeconds - b.ageSeconds;
}

function computeChannelVideos(channel, sort) {
    const data = getCatalog();
    // A channel has more uploads than the catalog keeps per channel, so older
    // uploads are filled in from the same topic, then from the others.
    const own = channel.videoIds.map((id) => data.videosById.get(id));
    const sameTopic = data.videos.filter((video) => video.topicId === channel.topicId && video.channelId !== channel.id);
    const others = data.videos.filter((video) => video.topicId !== channel.topicId && hashString(video.id + channel.id) % 4 === 0);
    const compare = channelVideoOrder(sort);
    return own.sort(compare).concat(sameTopic.sort(compare), others.sort(compare)).slice(0, CHANNEL_UPLOADS);
}

function gridItems(channel, sort, offset) {
    const data = getCatalog();
    const videos = channelVideos(channel, sort);
    const end = offset + (offset === 0 ? GRID_FIRST_PAGE_SIZE : GRID_PAGE_SIZE);
    const items = videos.slice(offset, end).map((video) => gridVideo(data, video, false));
    if (end < videos.length)
        items.push(continuationItem(encodeToken({ kind: "grid", channelId: channel.id, sort, offset: end }), "channel-grid"));
    return items;
}

function channelHome(channel) {
    const data = getCatalog();
    const videos = channelVideos(channel, "latest");
    const featured = videos[0];
    const popular = channelVideos(channel, "popular");
    const shorts = data.shorts.filter((short) => short.topicId === channel.topicId);
    const sections = [
        `{"featuredVideo":${JSON.stringify({
            videoId: featured.id,
            thumbnail: {
                sources: [
                    { url: featured.thumbnail, width: 360, height: 202 },
                    { url: featured.thumbnail, width: 720, height: 404 },
                ],
            },
            title: { text: featured.title },
            views: featured.views,
            ageSeconds: featured.ageSeconds,
            duration: featured.duration,
            description: { text: featured.description.join("\n\n") },
            onTap: watchEndpoint(featured.id),
            tracking: trackingParams(`fv-${featured.id}`),
        })}}`,
        `{"horizontalShelf":{"title":"Latest uploads","command":${JSON.stringify(channelEndpoint(channel.id, "videos"))},"items":${list(videos.slice(1, 11).map((video) => gridVideo(data, video, false)))},"tracking":"${trackingParams(
            `hs1-${channel.id}`
        )}"}}`,
        `{"shortsShelf":{"title":"Clips","items":${list(shorts.map((short) => shortLockup(data, short)))},"tracking":"${trackingParams(`hs2-${channel.id}`)}"}}`,
        `{"horizontalShelf":{"title":"Most played","items":${list(popular.slice(0, 10).map((video) => gridVideo(data, video, false)))},"tracking":"${trackingParams(`hs3-${channel.id}`)}"}}`,
    ];
    const related = data.channels.filter((other) => other.topicId === channel.topicId && other.id !== channel.id);
    sections.push(`{"channelShelf":{"title":"Featured creators","items":${list(related.map((other) => channelResult(data, other)))},"tracking":"${trackingParams(`hs4-${channel.id}`)}"}}`);
    return `{"sections":${list(sections)}}`;
}

function browse(request) {
    const data = getCatalog();
    const channel = data.channelsById.get(request.channelId);
    const tab = request.tab ?? "home";
    const header = {
        channelId: channel.id,
        name: channel.name,
        handle: channel.handle,
        verified: channel.verified,
        subscribers: channel.subscribers,
        videoCount: channelVideos(channel, "latest").length,
        avatar: {
            sources: [
                { url: channel.avatar, width: 88, height: 88 },
                { url: channel.avatar, width: 176, height: 176 },
            ],
        },
        banner: {
            sources: [
                { url: channel.banner, width: 1060, height: 175 },
                { url: channel.banner, width: 2120, height: 350 },
            ],
        },
        description: { text: channel.description },
        links: channel.links,
        joinedSecondsAgo: channel.joinedSecondsAgo,
        entityKey: `subscription:${channel.id}`,
    };
    const tabs = CHANNEL_TABS.map(([id, title]) => ({ id, title, selected: id === tab, command: channelEndpoint(channel.id, id) }));
    let contents;
    if (tab === "videos") {
        const chips = [
            ["latest", "Newest"],
            ["popular", "Most played"],
            ["oldest", "From the start"],
        ].map(([id, label]) => ({ id, label, selected: id === "latest", command: { reload: { target: "channel-grid", token: encodeToken({ kind: "grid", channelId: channel.id, sort: id, offset: 0, reload: true }) } } }));
        contents = `{"richGrid":{"target":"channel-grid","chips":${JSON.stringify(chips)},"items":${list(gridItems(channel, "latest", 0))}}}`;
    } else {
        contents = channelHome(channel);
    }
    return envelope("browse", hashString(channel.id + tab), {
        header: JSON.stringify(header),
        tabs: JSON.stringify(tabs),
        tab: JSON.stringify(tab),
        contents,
        entities: JSON.stringify([{ key: `subscription:${channel.id}`, type: "subscriptionState", payload: { subscribed: false, notifications: "personalized" } }]),
    });
}

function gridContinuation(request) {
    const channel = getCatalog().channelsById.get(request.channelId);
    const action = request.reload ? "reloadItems" : "appendItems";
    return envelope("browse", hashString(channel.id + request.sort) + request.offset, {
        actions: `[{"${action}":{"target":"channel-grid","items":${list(gridItems(channel, request.sort, request.offset))}}}]`,
    });
}

const HOME_PAGE_SIZE = 24;

function homeItems(topicId, offset) {
    const data = getCatalog();
    const pool = topicId === "all" ? data.videos : data.videos.filter((video) => video.topicId === topicId);
    const ordered = pool
        .map((video) => ({ video, score: (hashString(video.id + topicId) % 1000) + Math.log10(video.views) * 300 }))
        .sort((a, b) => b.score - a.score)
        .map((entry) => entry.video);
    const items = ordered.slice(offset, offset + HOME_PAGE_SIZE).map((video) => gridVideo(data, video, true));
    if (offset + HOME_PAGE_SIZE < Math.min(ordered.length, HOME_PAGE_SIZE * 4))
        items.push(continuationItem(encodeToken({ kind: "home", topicId, offset: offset + HOME_PAGE_SIZE }), "home-grid"));
    return items;
}

function home(request) {
    const data = getCatalog();
    const topicId = request.id && request.id !== "home" ? request.id : "all";
    const chips = [{ id: "all", label: "For you" }]
        .concat(data.topics.map((topic) => ({ id: topic.id, label: topic.label })))
        .map((chip) => ({ ...chip, selected: chip.id === topicId, command: { reload: { target: "home-grid", token: encodeToken({ kind: "home", topicId: chip.id, offset: 0, reload: true }) } } }));
    return envelope("home", hashString(topicId), {
        contents: `{"richGrid":{"target":"home-grid","chips":${JSON.stringify(chips)},"items":${list(homeItems(topicId, 0))}}}`,
    });
}

function homeContinuation(request) {
    const action = request.reload ? "reloadItems" : "appendItems";
    return envelope("home", hashString(request.topicId) + request.offset, {
        actions: `[{"${action}":{"target":"home-grid","items":${list(homeItems(request.topicId, request.offset))}}}]`,
    });
}

function searchHistory() {
    const data = getCatalog();
    const random = createRandom(0x415);
    const history = [];
    for (let i = 0; i < 80; i++) {
        const topic = random.pick(data.topics);
        const thing = random.pick(topic.things);
        switch (random.int(0, 3)) {
            case 0:
                history.push(`${thing} review`);
                break;
            case 1:
                history.push(`${random.pick(topic.adjectives)} ${thing}`.toLowerCase());
                break;
            case 2:
                history.push(`how to ${random.pick(topic.verbs)} a ${thing}`);
                break;
            default:
                history.push(thing);
        }
    }
    return [...new Set(history)];
}

function guide() {
    const sections = GUIDE_SECTIONS.map((section) => ({
        title: section.title,
        entries: section.entries.map(([id, label]) => ({ id, label, icon: id, command: { navigate: { route: id === "home" ? "home" : "feed", params: { id } } } })),
    }));
    const data = getCatalog();
    sections.splice(2, 0, {
        title: "Subscriptions",
        entries: data.channels.slice(0, 9).map((channel) => ({ id: channel.id, label: channel.name, avatar: channel.avatar, presence: hashString(channel.id) % 3 === 0 ? "new" : null, command: channelEndpoint(channel.id) })),
    });
    return envelope("guide", 1, { sections: JSON.stringify(sections), searchHistory: JSON.stringify(searchHistory()) });
}

function continuation(request) {
    const payload = decodeToken(request.token);
    switch (payload.kind) {
        case "search":
            return searchContinuation(payload);
        case "comments":
            return comments(payload);
        case "replies":
            return replies(payload);
        case "related":
            return related(payload);
        case "grid":
            return gridContinuation(payload);
        case "home":
            return homeContinuation(payload);
        default:
            throw new Error(`Unknown continuation kind ${payload.kind}`);
    }
}

const ENDPOINTS = {
    home,
    suggest,
    search,
    watch,
    browse,
    guide,
    continuation,
    log: (request) => envelope("log", request.eventCount, { accepted: String(request.eventCount), bytes: String(Math.floor((request.payload.length * 3) / 4)) }),
};

let channel = null;
const pending = new Map();
let nextRequestId = 1;

function ensureChannel() {
    if (channel)
        return;
    channel = new MessageChannel();
    channel.port2.onmessage = (event) => {
        const entry = pending.get(event.data);
        pending.delete(event.data);
        entry.resolve(entry.body);
    };
}

// Takes the serialized request the client would put on the wire and resolves
// with the response body as text.
export function sendRequest(endpoint, body) {
    ensureChannel();
    const handler = ENDPOINTS[endpoint];
    if (!handler)
        return Promise.reject(new Error(`No endpoint ${endpoint}`));
    const request = JSON.parse(body);
    const id = nextRequestId++;
    return new Promise((resolve) => {
        pending.set(id, { resolve, body: handler(request) });
        channel.port1.postMessage(id);
    });
}

// Serializes every catalog item up front, so that requests made while the
// benchmark measures only assemble responses.
export function warmServer() {
    const data = getCatalog();
    getSearchIndex();
    for (const video of data.videos) {
        videoResult(data, video);
        compactVideo(data, video);
        gridVideo(data, video, false);
        gridVideo(data, video, true);
    }
    for (const short of data.shorts)
        shortLockup(data, short);
    for (const item of data.channels)
        channelResult(data, item);
    takeReferencedVideos();
}
