import { entityStore } from "./entity-store.js";
import { logger } from "./logging.js";
import { loadContinuation, pageNavigator } from "./navigation.js";
import { Topics, pubsub } from "./pubsub.js";

// Executes the commands attached to items by the server. Components never
// navigate or fetch themselves; they hand their command to the resolver,
// together with the visual element that was interacted with.

const signalHandlers = new Map();

export function registerSignal(name, handler) {
    signalHandlers.set(name, handler);
}

function toggleVideoState(videoId, field) {
    const key = `video:${videoId}`;
    if (!entityStore.get(key))
        entityStore.applyMutations([{ key, type: "videoState", payload: { watchLater: false, queued: false, progress: 0 } }]);
    entityStore.update(key, (state) => ({ ...state, [field]: !state[field] }));
    return entityStore.get(key)[field];
}

registerSignal("addToQueue", ({ videoId }) => {
    const queued = toggleVideoState(videoId, "queued");
    pubsub.publish(Topics.TOAST, { text: queued ? "Added to queue" : "Removed from queue" });
});

registerSignal("watchLater", ({ videoId }) => {
    const saved = toggleVideoState(videoId, "watchLater");
    pubsub.publish(Topics.TOAST, { text: saved ? "Saved to Watch later" : "Removed from Watch later" });
});

registerSignal("toggleLike", ({ key, value }) => {
    entityStore.update(key, (state) => {
        const status = state.status === value ? "none" : value;
        let likes = state.likes;
        if (state.status === "like")
            likes--;
        if (status === "like")
            likes++;
        return { ...state, status, likes };
    });
});

registerSignal("toggleCommentLike", ({ key, value }) => {
    entityStore.update(key, (state) => {
        const liked = value === "like" ? !state.liked : false;
        const disliked = value === "dislike" ? !state.disliked : false;
        return { ...state, liked, disliked, likes: state.likes + (liked ? 1 : 0) - (state.liked ? 1 : 0) };
    });
});

registerSignal("toggleSubscription", ({ key }) => {
    entityStore.update(key, (state) => ({ ...state, subscribed: !state.subscribed }));
});

for (const name of ["saveToPlaylist", "share", "dismiss", "report", "download", "clip"])
    registerSignal(name, (detail) => pubsub.publish(Topics.TOAST, { text: `${name}: ${detail.videoId ?? ""}` }));

export function executeCommand(command, { ve = null, source = null } = {}) {
    if (!command)
        throw new Error("No command to execute");
    const [kind] = Object.keys(command);
    const payload = command[kind];
    logger.logInteraction(ve, "click", { command: kind });
    switch (kind) {
        case "navigate":
            return pageNavigator.navigate(payload.route, payload.params);
        case "continuation":
            return loadContinuation(payload.token, payload.target);
        case "reload":
            return loadContinuation(payload.token, payload.target, { reload: true });
        case "signal": {
            const handler = signalHandlers.get(payload.name);
            if (!handler)
                throw new Error(`No handler for signal ${payload.name}`);
            return handler(payload, source);
        }
        case "openUrl":
            pubsub.publish(Topics.TOAST, { text: `Opening ${payload.url}` });
            return null;
        default:
            throw new Error(`Unknown command ${kind}`);
    }
}
