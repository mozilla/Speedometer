import { flags } from "./flags.js";

// A keyed store for state that several components show at once, such as the
// like count of a video or whether a channel is subscribed. Responses carry
// mutations for it, and components subscribe by key. Notifications are
// batched into one microtask per burst of mutations.

export class EntityStore {
    #entities = new Map();
    #subscribers = new Map();
    #dirty = new Set();
    #flushScheduled = false;
    #version = 0;

    get(key) {
        return this.#entities.get(key)?.payload ?? null;
    }

    getType(key) {
        return this.#entities.get(key)?.type ?? null;
    }

    get version() {
        return this.#version;
    }

    applyMutations(mutations) {
        for (const mutation of mutations) {
            if (!mutation.key)
                throw new Error("Entity mutation without a key");
            const existing = this.#entities.get(mutation.key);
            if (mutation.delete) {
                if (existing) {
                    this.#entities.delete(mutation.key);
                    this.#markDirty(mutation.key);
                }
                continue;
            }
            if (existing && shallowEqual(existing.payload, mutation.payload))
                continue;
            this.#entities.set(mutation.key, { type: mutation.type, payload: Object.freeze({ ...mutation.payload }) });
            this.#markDirty(mutation.key);
        }
    }

    update(key, updater) {
        const existing = this.#entities.get(key);
        if (!existing)
            throw new Error(`No entity ${key}`);
        const payload = updater(existing.payload);
        this.applyMutations([{ key, type: existing.type, payload }]);
    }

    subscribe(key, callback) {
        let callbacks = this.#subscribers.get(key);
        if (!callbacks) {
            callbacks = new Set();
            this.#subscribers.set(key, callbacks);
        }
        callbacks.add(callback);
        return () => {
            callbacks.delete(callback);
            if (!callbacks.size)
                this.#subscribers.delete(key);
        };
    }

    #markDirty(key) {
        this.#version++;
        this.#dirty.add(key);
        if (!flags.isEnabled("entity_store_batch_notifications")) {
            this.#flush();
            return;
        }
        if (!this.#flushScheduled) {
            this.#flushScheduled = true;
            queueMicrotask(() => this.#flush());
        }
    }

    #flush() {
        this.#flushScheduled = false;
        const keys = [...this.#dirty];
        this.#dirty.clear();
        for (const key of keys) {
            const callbacks = this.#subscribers.get(key);
            if (!callbacks)
                continue;
            const payload = this.get(key);
            for (const callback of [...callbacks])
                callback(payload, key);
        }
    }
}

function shallowEqual(a, b) {
    const keysA = Object.keys(a);
    if (keysA.length !== Object.keys(b).length)
        return false;
    for (const key of keysA) {
        if (a[key] !== b[key])
            return false;
    }

    return true;
}

export const entityStore = new EntityStore();
