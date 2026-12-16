// Topic based publish/subscribe used between services and components that do
// not share an ancestor, such as the masthead and the page manager.

export class PubSub {
    #topics = new Map();
    #subscriptions = new Map();
    #nextKey = 1;
    #depth = 0;
    #pendingUnsubscribes = [];

    subscribe(topic, callback, context = null) {
        const key = this.#nextKey++;
        let keys = this.#topics.get(topic);
        if (!keys) {
            keys = [];
            this.#topics.set(topic, keys);
        }
        keys.push(key);
        this.#subscriptions.set(key, { topic, callback, context });
        return key;
    }

    subscribeOnce(topic, callback, context = null) {
        const key = this.subscribe(
            topic,
            (...args) => {
                this.unsubscribe(key);
                callback.apply(context, args);
            },
            null
        );
        return key;
    }

    unsubscribe(key) {
        const subscription = this.#subscriptions.get(key);
        if (!subscription)
            return false;
        if (this.#depth > 0) {
            this.#pendingUnsubscribes.push(key);
            subscription.callback = null;
            return true;
        }
        this.#remove(key, subscription.topic);
        return true;
    }

    unsubscribeAll(keys) {
        for (const key of keys)
            this.unsubscribe(key);
    }

    publish(topic, ...args) {
        const keys = this.#topics.get(topic);
        if (!keys || !keys.length)
            return false;
        this.#depth++;
        try {
            for (let i = 0; i < keys.length; i++) {
                const subscription = this.#subscriptions.get(keys[i]);
                if (subscription && subscription.callback)
                    subscription.callback.apply(subscription.context, args);
            }
        } finally {
            this.#depth--;
            if (this.#depth === 0 && this.#pendingUnsubscribes.length)
                this.#flushUnsubscribes();
        }
        return true;
    }

    count(topic) {
        return this.#topics.get(topic)?.length ?? 0;
    }

    #flushUnsubscribes() {
        const keys = this.#pendingUnsubscribes;
        this.#pendingUnsubscribes = [];
        for (const key of keys) {
            const subscription = this.#subscriptions.get(key);
            if (subscription)
                this.#remove(key, subscription.topic);
        }
    }

    #remove(key, topic) {
        this.#subscriptions.delete(key);
        const keys = this.#topics.get(topic);
        const index = keys.indexOf(key);
        if (index !== -1)
            keys.splice(index, 1);
        if (!keys.length)
            this.#topics.delete(topic);
    }
}

export const pubsub = new PubSub();

export const Topics = Object.freeze({
    NAVIGATE_START: "navigate-start",
    NAVIGATE_RESPONSE: "navigate-response",
    NAVIGATE_FINISH: "navigate-finish",
    PAGE_SHOWN: "page-shown",
    CONTINUATION_APPLIED: "continuation-applied",
    SEARCH_QUERY_CHANGED: "search-query-changed",
    GUIDE_TOGGLED: "guide-toggled",
    LAYOUT_CHANGED: "layout-changed",
    TOAST: "toast",
});
