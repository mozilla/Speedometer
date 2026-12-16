import { createRandom, hashString, makeId } from "../core/prng.js";
import { avatarArt, bannerArt, thumbnailArt } from "./art.js";
import { CHANNEL_SUFFIXES, CHAPTER_TITLES, COMMENT_SENTENCES, DESCRIPTION_SENTENCES, FIRST_NAMES, HASHTAGS, LAST_PARTS, REPLY_SENTENCES, TITLE_TEMPLATES, TOPICS } from "./vocab.js";

// Everything the in-page server can answer with, generated once at load time
// from fixed seeds. "Now" is fixed too, so relative dates never change.

export const SERVER_NOW_SECONDS = 1_780_000_000;

const VIDEOS_PER_TOPIC = 44;
const CHANNELS_PER_TOPIC = 4;
const SHORTS_PER_TOPIC = 10;
const THUMBNAIL_ART_COUNT = 96;
const AVATAR_ART_COUNT = 64;
const COMMENT_POOL_SIZE = 360;
const USER_COUNT = 140;

function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

function fill(template, random, topic, extra = {}) {
    return template.replace(/\{(\w+)\}/g, (match, key) => {
        switch (key) {
            case "thing":
                return random.pick(topic.things);
            case "Thing":
                return capitalize(random.pick(topic.things));
            case "thing2":
                return random.pick(topic.things);
            case "verb":
                return random.pick(topic.verbs);
            case "adjective":
                return random.pick(topic.adjectives);
            case "topic":
                return topic.label.toLowerCase();
            case "count":
                return String(random.int(3, 12));
            case "part":
                return String(random.int(2, 6));
            case "year":
                return String(2020 + random.int(0, 6));
            case "time":
                return `${random.int(1, 14)}:${String(random.int(0, 59)).padStart(2, "0")}`;
            default:
                return extra[key] ?? match;
        }
    });
}

export function tokenize(text) {
    return text
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((token) => token.length > 1);
}

function buildArt() {
    const thumbnails = [];
    for (let i = 0; i < THUMBNAIL_ART_COUNT; i++)
        thumbnails.push(thumbnailArt(hashString(`thumb-${i}`)));
    return thumbnails;
}

function initialsOf(name) {
    const parts = name.split(/\s+/).filter(Boolean);
    return (parts[0][0] + (parts[1] ? parts[1][0] : "")).toUpperCase();
}

function buildChannels(random) {
    const channels = [];
    for (const topic of TOPICS) {
        const words = random.shuffle(topic.channelWords);
        for (let i = 0; i < CHANNELS_PER_TOPIC; i++) {
            const name = `${words[i]} ${random.pick(CHANNEL_SUFFIXES)}`;
            const seed = hashString(`channel-${topic.id}-${i}`);
            const descriptionRandom = createRandom(seed);
            channels.push({
                id: `UC${makeId(seed, 22)}`,
                name,
                handle: `@${name.toLowerCase().replace(/[^a-z0-9]/g, "")}`,
                topicId: topic.id,
                subscribers: random.skewed(1200, 4_800_000, 2.4),
                verified: random.chance(0.45),
                avatar: avatarArt(seed, initialsOf(name)),
                banner: bannerArt(seed ^ 0x5bd1e995),
                joinedSecondsAgo: random.int(2, 14) * 31_536_000,
                description: [0, 1, 2].map(() => fill(random.pick(DESCRIPTION_SENTENCES), descriptionRandom, topic)).join(" "),
                links: [
                    { title: "Shop", host: `${name.toLowerCase().replace(/[^a-z]/g, "")}.example` },
                    { title: "Newsletter", host: "letters.example" },
                    { title: "Community", host: "forum.example" },
                ].slice(0, random.int(1, 3)),
                videoIds: [],
                shortIds: [],
            });
        }
    }
    return channels;
}

function buildDescription(random, topic) {
    const paragraphs = [];
    const count = random.int(2, 5);
    for (let i = 0; i < count; i++) {
        const sentences = [];
        const sentenceCount = random.int(1, 3);
        for (let j = 0; j < sentenceCount; j++)
            sentences.push(fill(random.pick(DESCRIPTION_SENTENCES), random, topic));
        paragraphs.push(sentences.join(" "));
    }
    return paragraphs;
}

function buildChapters(random, durationSeconds) {
    if (durationSeconds < 240 || !random.chance(0.6))
        return [];
    const count = Math.min(CHAPTER_TITLES.length, random.int(4, 9));
    const chapters = [{ title: CHAPTER_TITLES[0], start: 0 }];
    const step = Math.floor(durationSeconds / count);
    for (let i = 1; i < count; i++)
        chapters.push({ title: CHAPTER_TITLES[i], start: i * step + random.int(-step / 4, step / 4) });
    return chapters;
}

function buildVideos(random, channels, thumbnails) {
    const videos = [];
    const shorts = [];
    for (const topic of TOPICS) {
        const topicChannels = channels.filter((channel) => channel.topicId === topic.id);
        for (let i = 0; i < VIDEOS_PER_TOPIC; i++) {
            const seed = hashString(`video-${topic.id}-${i}`);
            const channel = topicChannels[i % topicChannels.length];
            const duration = random.chance(0.15) ? random.int(3600, 9000) : random.int(95, 2400);
            const views = random.skewed(80, 9_800_000, 3);
            const video = {
                id: makeId(seed),
                topicId: topic.id,
                channelId: channel.id,
                title: fill(random.pick(TITLE_TEMPLATES), random, topic),
                duration,
                views,
                likes: Math.round(views * (0.01 + random.next() * 0.05)),
                commentCount: Math.round(views * (0.0005 + random.next() * 0.003)) + 24,
                ageSeconds: random.skewed(3600, 6 * 31_536_000, 2.2),
                description: buildDescription(random, topic),
                chapters: buildChapters(random, duration),
                hashtags: random.shuffle(HASHTAGS).slice(0, random.int(0, 3)),
                thumbnail: thumbnails[seed % thumbnails.length],
                quality: random.pick(["4K", "HD", "HD", "HD", null]),
                captions: random.chance(0.4),
                isNew: false,
                tags: random.shuffle(topic.things).slice(0, 4),
            };
            video.isNew = video.ageSeconds < 7 * 86400;
            video.tokens = new Set(tokenize(`${video.title} ${video.tags.join(" ")} ${topic.label} ${channel.name}`));
            channel.videoIds.push(video.id);
            videos.push(video);
        }
        for (let i = 0; i < SHORTS_PER_TOPIC; i++) {
            const seed = hashString(`short-${topic.id}-${i}`);
            const channel = topicChannels[i % topicChannels.length];
            const short = {
                id: makeId(seed),
                topicId: topic.id,
                channelId: channel.id,
                title: `${capitalize(random.pick(topic.adjectives))} ${random.pick(topic.things)} in ${random.int(15, 59)} seconds`,
                views: random.skewed(500, 22_000_000, 2.5),
                thumbnail: thumbnails[(seed >>> 3) % thumbnails.length],
            };
            short.tokens = new Set(tokenize(`${short.title} ${topic.label}`));
            channel.shortIds.push(short.id);
            shorts.push(short);
        }
    }
    return { videos, shorts };
}

function buildUsers(random) {
    const users = [];
    const avatars = [];
    for (let i = 0; i < AVATAR_ART_COUNT; i++)
        avatars.push(i);
    for (let i = 0; i < USER_COUNT; i++) {
        const first = random.pick(FIRST_NAMES);
        const last = random.pick(LAST_PARTS);
        const name = `${first} ${capitalize(last)}`;
        const seed = hashString(`user-${i}`);
        users.push({
            id: `user-${i}`,
            name,
            handle: `@${first.toLowerCase()}${last}${random.int(1, 999)}`,
            avatar: avatarArt(seed, initialsOf(name)),
        });
    }
    return users;
}

function buildCommentPool(random) {
    const pool = [];
    for (let i = 0; i < COMMENT_POOL_SIZE; i++) {
        const topic = TOPICS[i % TOPICS.length];
        const sentenceCount = random.chance(0.25) ? random.int(3, 7) : random.int(1, 2);
        const sentences = [];
        for (let j = 0; j < sentenceCount; j++)
            sentences.push(fill(random.pick(COMMENT_SENTENCES), random, topic));
        const replyCount = random.chance(0.45) ? random.skewed(1, 40, 2) : 0;
        pool.push({
            text: sentences.join(" "),
            likes: random.skewed(0, 24_000, 4),
            replyCount,
            ageSeconds: random.skewed(600, 2 * 31_536_000, 2),
            edited: random.chance(0.08),
            hearted: random.chance(0.1),
            userIndex: random.int(0, USER_COUNT - 1),
            replies: Array.from({ length: Math.min(replyCount, 12) }, () => ({
                text: fill(random.pick(REPLY_SENTENCES), random, topic),
                likes: random.skewed(0, 900, 4),
                ageSeconds: random.skewed(300, 31_536_000, 2),
                userIndex: random.int(0, USER_COUNT - 1),
            })),
        });
    }
    return pool;
}

function buildSuggestionTerms(videos) {
    const terms = new Map();
    const add = (term, weight) => terms.set(term, (terms.get(term) ?? 0) + weight);
    for (const topic of TOPICS) {
        for (const thing of topic.things) {
            add(thing, 30);
            for (const adjective of topic.adjectives)
                add(`${adjective} ${thing}`.toLowerCase(), 4);
            for (const verb of topic.verbs)
                add(`how to ${verb} a ${thing}`, 3);
            add(`${thing} review`, 8);
            add(`${thing} for beginners`, 6);
            add(`best ${thing}`, 10);
            for (const suffix of ["on a budget", "tour", "upgrade", "mistakes", "small kitchen", "cleaning routine", "under 500", "vs cafe"])
                add(`${thing} ${suffix}`, 2 + (suffix.length % 5));
        }
    }
    for (const video of videos)
        add(video.title.toLowerCase().replace(/[^a-z0-9 ]/g, ""), 1 + Math.log10(video.views));
    return [...terms.entries()].map(([text, weight]) => ({ text, weight })).sort(compareByText);
}

function compareByText(a, b) {
    if (a.text < b.text)
        return -1;
    if (a.text > b.text)
        return 1;
    return 0;
}

export function buildCatalog() {
    const random = createRandom(0x5eed);
    const thumbnails = buildArt();
    const channels = buildChannels(random);
    const { videos, shorts } = buildVideos(random, channels, thumbnails);
    const users = buildUsers(random);
    const comments = buildCommentPool(random);
    return {
        topics: TOPICS,
        channels,
        channelsById: new Map(channels.map((channel) => [channel.id, channel])),
        videos,
        videosById: new Map(videos.map((video) => [video.id, video])),
        shorts,
        users,
        comments,
        suggestionTerms: buildSuggestionTerms(videos),
    };
}
