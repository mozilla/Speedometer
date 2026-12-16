import { hashString, makeId } from "../core/prng.js";
import { SERVER_NOW_SECONDS } from "./catalog.js";

// Server-driven UI: each item of a response is a single-key object naming the
// view that renders it, so the client can stamp a component per key. Like the
// responses of large production sites, items carry much more than what is
// drawn: endpoint metadata for every command, server-formatted text next to
// the raw values, accessibility strings and logging directives.
//
// Item payloads are serialized once and memoized, because a real server's
// rendering cost is not part of what the browser has to do.

const fragmentCache = new Map();

export function fragment(key, build) {
    let json = fragmentCache.get(key);
    if (json === undefined) {
        json = JSON.stringify(build());
        fragmentCache.set(key, json);
    }
    return json;
}

export function trackingParams(seed) {
    return `CA${makeId(hashString(seed), 22)}`;
}

// Videos referenced by the response being assembled; their client-side state
// (watch later, queue, progress) is sent along as entity mutations.
let referencedVideos = new Set();

export function takeReferencedVideos() {
    const videos = referencedVideos;
    referencedVideos = new Set();
    return videos;
}

export function videoStateEntity(videoId) {
    const seed = hashString(videoId);
    return { key: `video:${videoId}`, type: "videoState", payload: { watchLater: false, queued: false, progress: seed % 7 === 0 ? 10 + (seed % 80) : 0 } };
}

const groupFormat = new Intl.NumberFormat("en-US");

function simpleText(text) {
    return { simpleText: text };
}

function viewCountText(views) {
    return simpleText(`${groupFormat.format(views)} views`);
}

function ageText(ageSeconds) {
    const units = [
        ["year", 31_536_000],
        ["month", 2_592_000],
        ["week", 604_800],
        ["day", 86_400],
        ["hour", 3600],
        ["minute", 60],
    ];
    for (const [unit, size] of units) {
        if (ageSeconds >= size) {
            const count = Math.floor(ageSeconds / size);
            return simpleText(`${count} ${unit}${count === 1 ? "" : "s"} ago`);
        }
    }
    return simpleText("just now");
}

function durationText(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const rest = String(seconds % 60).padStart(2, "0");
    return simpleText(hours ? `${hours}:${String(minutes).padStart(2, "0")}:${rest}` : `${minutes}:${rest}`);
}

function thumbnailSources(url, aspect) {
    if (aspect === "portrait") {
        return [
            { url, width: 135, height: 240 },
            { url, width: 270, height: 480 },
            { url, width: 405, height: 720 },
        ];
    }
    if (aspect === "square") {
        return [
            { url, width: 48, height: 48 },
            { url, width: 88, height: 88 },
            { url, width: 176, height: 176 },
        ];
    }
    return [
        { url, width: 168, height: 94 },
        { url, width: 196, height: 110 },
        { url, width: 246, height: 138 },
        { url, width: 336, height: 188 },
        { url, width: 720, height: 404 },
    ];
}

function loggingDirectives(tracking, uiType) {
    return {
        tracking,
        visibility: { types: "12" },
        clientVeSpec: { uiType, veCounter: hashString(tracking) % 100_000 },
        enableDisplayloggerExperiment: true,
    };
}

function commandMeta(url, pageType, rootVe, seed) {
    return { url, pageType, rootVe, clickTracking: trackingParams(`click-${seed}`), sendPost: false };
}

export function watchEndpoint(videoId, extra = {}) {
    return {
        navigate: {
            route: "watch",
            params: { v: videoId, ...extra },
            meta: { ...commandMeta(`/watch?v=${videoId}`, "WATCH", 3832, videoId), playerParams: makeId(hashString(`pp-${videoId}`), 16), startTimeSeconds: 0 },
        },
    };
}

export function channelEndpoint(channelId, tab = "home") {
    return { navigate: { route: "channel", params: { id: channelId, tab }, meta: { ...commandMeta(`/channel/${channelId}/${tab}`, "CHANNEL", 3611, `${channelId}-${tab}`), canonicalBaseUrl: `/channel/${channelId}` } } };
}

function signalCommand(name, videoId, apiUrl) {
    return { signal: { name, videoId, meta: { ...commandMeta(null, null, 0, `${name}-${videoId}`), sendPost: true, apiUrl } } };
}

function ownerOf(catalog, channelId) {
    const channel = catalog.channelsById.get(channelId);
    return {
        channelId: channel.id,
        name: channel.name,
        handle: channel.handle,
        verified: channel.verified,
        badges: channel.verified ? [{ style: "VERIFIED", icon: "verified", tooltip: "Verified", accessibility: { label: "Verified" } }] : [],
        avatar: { sources: thumbnailSources(channel.avatar, "square") },
        accessibility: { label: `Go to channel ${channel.name}` },
        onTap: channelEndpoint(channel.id),
    };
}

function videoMenu(videoId) {
    const item = (icon, label, name, apiUrl) => ({ icon, label, command: signalCommand(name, videoId, apiUrl), tracking: trackingParams(`menu-${name}-${videoId}`), accessibility: { label } });
    return {
        items: [
            item("queue", "Play next", "addToQueue", "/v1/queue/add"),
            item("clock", "Save for later", "watchLater", "/v1/browse/edit_playlist"),
            item("bookmark", "Add to a collection", "saveToPlaylist", "/v1/playlist/get_add_to_playlist"),
            item("download", "Keep offline", "download", "/v1/offline/get_download_action"),
            item("share", "Send to someone", "share", "/v1/share/get_share_panel"),
            item("block", "Show fewer like this", "dismiss", "/v1/feedback"),
            item("flag", "Flag", "report", "/v1/flag/get_form"),
        ],
        accessibility: { label: "Action menu" },
        tracking: trackingParams(`menu-${videoId}`),
    };
}

function badgesOf(video) {
    const badges = [];
    if (video.isNew)
        badges.push({ style: "simple", label: "New", tracking: trackingParams(`b-new-${video.id}`) });
    if (video.quality === "4K")
        badges.push({ style: "simple", label: "4K", tracking: trackingParams(`b-4k-${video.id}`) });
    if (video.captions)
        badges.push({ style: "simple", label: "CC", tracking: trackingParams(`b-cc-${video.id}`), accessibility: { label: "Closed captions" } });
    return badges;
}

function overlaysOf(video) {
    const overlays = [{ timeStatus: { seconds: video.duration, text: durationText(video.duration), style: video.duration > 3600 ? "long" : "default" } }];
    overlays.push({ resumeProgress: { entityKey: `video:${video.id}` } });
    overlays.push({ hoverAction: { icon: "clock", label: "Save for later", toggledIcon: "check", toggledLabel: "Saved", entityKey: `video:${video.id}`, field: "watchLater", tracking: trackingParams(`ov-wl-${video.id}`) } });
    overlays.push({ hoverAction: { icon: "queue", label: "Play next", toggledIcon: "check", toggledLabel: "Up next", entityKey: `video:${video.id}`, field: "queued", tracking: trackingParams(`ov-q-${video.id}`) } });
    overlays.push({ nowPlaying: { text: "Preview" } });
    return overlays;
}

function accessibilityLabel(catalog, video) {
    const channel = catalog.channelsById.get(video.channelId);
    return `${video.title} by ${channel.name} ${groupFormat.format(video.views)} views ${ageText(video.ageSeconds).simpleText} ${durationText(video.duration).simpleText}`;
}

function richThumbnail(video) {
    return { frames: thumbnailSources(video.thumbnail).slice(0, 3), enableHoverPreview: true, durationMs: 3000 };
}

function lockupCommon(catalog, video, prefix) {
    referencedVideos.add(video.id);
    const tracking = trackingParams(`${prefix}-${video.id}`);
    return {
        videoId: video.id,
        title: { text: video.title, accessibility: { label: accessibilityLabel(catalog, video) } },
        views: video.views,
        viewCountText: viewCountText(video.views),
        ageSeconds: video.ageSeconds,
        publishedTimeText: ageText(video.ageSeconds),
        duration: video.duration,
        lengthText: durationText(video.duration),
        badges: badgesOf(video),
        overlays: overlaysOf(video),
        menu: videoMenu(video.id),
        onTap: watchEndpoint(video.id),
        tracking,
        logging: loggingDirectives(tracking, 0),
    };
}

export function videoResult(catalog, video) {
    const json = fragment(`videoResult:${video.id}`, () => ({
        videoResult: {
            ...lockupCommon(catalog, video, "vr"),
            thumbnail: { sources: thumbnailSources(video.thumbnail) },
            richThumbnail: richThumbnail(video),
            owner: ownerOf(catalog, video.channelId),
            snippet: { text: video.description[0] },
            chapters: video.chapters.slice(0, 4).map((chapter) => ({ title: chapter.title, start: chapter.start, thumbnail: { sources: thumbnailSources(video.thumbnail).slice(0, 2) }, onTap: watchEndpoint(video.id, { t: String(chapter.start) }) })),
            searchVideoResultEntityKey: `video:${video.id}`,
        },
    }));
    referencedVideos.add(video.id);
    return json;
}

export function compactVideo(catalog, video) {
    const json = fragment(`compactVideo:${video.id}`, () => ({
        compactVideo: {
            ...lockupCommon(catalog, video, "cv"),
            thumbnail: { sources: thumbnailSources(video.thumbnail).slice(0, 3) },
            owner: ownerOf(catalog, video.channelId),
        },
    }));
    referencedVideos.add(video.id);
    return json;
}

export function gridVideo(catalog, video, showOwner) {
    const json = fragment(`gridVideo:${video.id}:${showOwner}`, () => ({
        gridVideo: {
            ...lockupCommon(catalog, video, "gv"),
            thumbnail: { sources: thumbnailSources(video.thumbnail) },
            richThumbnail: richThumbnail(video),
            owner: showOwner ? ownerOf(catalog, video.channelId) : null,
        },
    }));
    referencedVideos.add(video.id);
    return json;
}

export function shortLockup(catalog, short) {
    return fragment(`shortLockup:${short.id}`, () => ({
        shortLockup: {
            videoId: short.id,
            thumbnail: { sources: thumbnailSources(short.thumbnail, "portrait") },
            title: { text: short.title, accessibility: { label: `${short.title}, ${groupFormat.format(short.views)} views - play Short` } },
            views: short.views,
            viewCountText: viewCountText(short.views),
            menu: videoMenu(short.id),
            onTap: { navigate: { route: "shorts", params: { id: short.id }, meta: commandMeta(`/shorts/${short.id}`, "SHORTS", 37414, short.id) } },
            tracking: trackingParams(`sl-${short.id}`),
            logging: loggingDirectives(trackingParams(`sl-${short.id}`), 1),
        },
    }));
}

export function channelResult(catalog, channel) {
    return fragment(`channelResult:${channel.id}`, () => ({
        channelResult: {
            channelId: channel.id,
            name: channel.name,
            handle: channel.handle,
            verified: channel.verified,
            avatar: { sources: thumbnailSources(channel.avatar, "square") },
            subscribers: channel.subscribers,
            subscriberCountText: simpleText(`${groupFormat.format(channel.subscribers)} followers`),
            videoCount: channel.videoIds.length,
            description: { text: channel.description },
            onTap: channelEndpoint(channel.id),
            subscribeCommand: { signal: { name: "toggleSubscription", key: `subscription:${channel.id}`, meta: commandMeta(null, null, 0, `sub-${channel.id}`) } },
            tracking: trackingParams(`cr-${channel.id}`),
            logging: loggingDirectives(trackingParams(`cr-${channel.id}`), 2),
        },
    }));
}

export function continuationItem(token, target, trigger = "scroll") {
    return `{"continuation":{"token":${JSON.stringify(token)},"target":"${target}","trigger":"${trigger}","tracking":"${trackingParams(`cont-${token.slice(-12)}`)}"}}`;
}

export function encodeToken(payload) {
    return btoa(JSON.stringify(payload));
}

export function decodeToken(token) {
    return JSON.parse(atob(token));
}

export function commentAuthor(catalog, userIndex) {
    const user = catalog.users[userIndex];
    return {
        name: user.name,
        handle: user.handle,
        avatar: { sources: thumbnailSources(user.avatar, "square").slice(0, 2) },
        accessibility: { label: user.name },
        onTap: { navigate: { route: "channel", params: { handle: user.handle, tab: "home" }, meta: commandMeta(`/${user.handle}`, "CHANNEL", 3611, user.id) } },
    };
}

export function commentPublished(ageSeconds) {
    return ageText(ageSeconds);
}

export { SERVER_NOW_SECONDS };
