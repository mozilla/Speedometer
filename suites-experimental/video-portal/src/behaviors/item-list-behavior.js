import { wrap } from "@polymer/polymer/lib/utils/wrap.js";
import { registerTarget, unregisterTarget } from "../core/actions.js";
import { flags } from "../core/flags.js";
import { logger } from "../core/logging.js";
import { Priority, scheduler } from "../core/scheduler.js";

// Stamps server items into a container: one component per item, picked by the
// item's key. Components are reused in place when a list is replaced with
// items of the same kinds. Long lists render their first items right away and
// the rest in scheduler jobs, a few at a time.

const tagForKey = new Map();

export function registerItemTag(key, tag) {
    tagForKey.set(key, tag);
}

export function itemKey(item) {
    for (const key in item)
        return key;
    throw new Error("Empty item");
}

function tagFor(key) {
    const tag = tagForKey.get(key);
    if (!tag)
        throw new Error(`No component registered for ${key}`);
    return tag;
}

function createItemElement(tag, payload) {
    const element = document.createElement(tag);
    element.data = payload;
    return element;
}

export const ItemListBehavior = {
    properties: {
        // The response target this list answers to, if any.
        targetId: { type: String, observer: "_targetIdChanged" },
        itemCount: { type: Number, value: 0, notify: true },
        rendering: { type: Boolean, value: false, reflectToAttribute: true },
    },

    created() {
        this.__records = [];
        this.__pendingItems = [];
        this.__renderJob = 0;
        this.__listGeneration = 0;
    },

    attached() {
        if (this.targetId)
            registerTarget(this.targetId, this);
    },

    detached() {
        if (this.targetId)
            unregisterTarget(this.targetId, this);
    },

    _targetIdChanged(targetId, previous) {
        if (previous)
            unregisterTarget(previous, this);
        if (targetId && this.isConnected)
            registerTarget(targetId, this);
    },

    // Subclasses return the element the items go into.
    get listContainer() {
        return this.$.items;
    },

    setItems(items) {
        this.__listGeneration++;
        this._cancelPendingRender();
        const records = this.__records;
        const container = wrap(this.listContainer);
        const initial = flags.getNumber("lazy_list_initial_chunk", 6);
        const sync = Math.min(items.length, Math.max(initial, this.minSyncItems ?? 0));
        const ves = [];
        let index = 0;
        for (; index < sync; index++) {
            const item = items[index];
            const key = itemKey(item);
            const tag = tagFor(key);
            const payload = item[key];
            const record = records[index];
            if (record && record.tag === tag) {
                if (record.element.data !== payload)
                    record.element.data = payload;
            } else {
                const element = createItemElement(tag, payload);
                if (record) {
                    container.replaceChild(element, record.element);
                    records[index] = { tag, key, element };
                } else {
                    container.appendChild(element);
                    records.push({ tag, key, element });
                }
            }
            ves.push(payload.ve);
        }
        for (let i = records.length - 1; i >= index; i--)
            container.removeChild(records[i].element);
        records.length = index;
        logger.graft(ves);
        this.itemCount = records.length;
        if (index < items.length)
            this._queueItems(items.slice(index));
        else
            this._itemsRendered();
    },

    clearItems() {
        this.setItems([]);
    },

    appendItems(items) {
        this._removeContinuationRecords();
        this._queueItems(items);
    },

    reloadItems(items) {
        this.setItems(items);
    },

    get renderedItems() {
        return this.__records.map((record) => record.element);
    },

    _removeContinuationRecords() {
        const records = this.__records;
        const container = wrap(this.listContainer);
        for (let i = records.length - 1; i >= 0; i--) {
            if (records[i].key === "continuation") {
                container.removeChild(records[i].element);
                records.splice(i, 1);
            }
        }
    },

    _queueItems(items) {
        this.__pendingItems.push(...items);
        this.rendering = true;
        if (!this.__renderJob)
            this.__renderJob = scheduler.addJob(() => this._renderChunk(this.__listGeneration), Priority.NORMAL, `list:${this.localName}`);
    },

    _cancelPendingRender() {
        if (this.__renderJob) {
            scheduler.cancelJob(this.__renderJob);
            this.__renderJob = 0;
        }
        this.__pendingItems = [];
    },

    _renderChunk(generation) {
        this.__renderJob = 0;
        if (generation !== this.__listGeneration)
            return;
        const size = flags.getNumber("lazy_list_chunk_size", 4);
        const chunk = this.__pendingItems.splice(0, size);
        const container = wrap(this.listContainer);
        const fragment = document.createDocumentFragment();
        const ves = [];
        for (const item of chunk) {
            const key = itemKey(item);
            const tag = tagFor(key);
            const element = createItemElement(tag, item[key]);
            fragment.appendChild(element);
            this.__records.push({ tag, key, element });
            ves.push(item[key].ve);
        }
        container.appendChild(fragment);
        logger.graft(ves);
        this.itemCount = this.__records.length;
        if (this.__pendingItems.length)
            this.__renderJob = scheduler.addJob(() => this._renderChunk(generation), Priority.NORMAL, `list:${this.localName}`);
        else
            this._itemsRendered();
    },

    _itemsRendered() {
        this.rendering = false;
        if (this.itemsRendered)
            this.itemsRendered();
    },
};
