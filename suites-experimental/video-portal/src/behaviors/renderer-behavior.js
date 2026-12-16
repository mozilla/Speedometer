import { executeCommand } from "../core/commands.js";
import { entityStore } from "../core/entity-store.js";
import { flags } from "../core/flags.js";
import { durationLabel, formatAge, formatCompact, formatDuration, formatSubscribers, formatViews } from "../core/format.js";
import { msg } from "../core/i18n.js";
import { logger } from "../core/logging.js";
import { buildUrl } from "../core/router.js";
import { runsToText } from "../core/text.js";

// Shared by every component that renders a server item. The item arrives in
// the `data` property; the helpers here are used from templates as computed
// bindings.

export const RendererBehavior = {
    properties: {
        data: { type: Object, observer: "_rendererDataChanged" },
        hidden: { type: Boolean, reflectToAttribute: true, value: false },
    },

    attached() {
        if (this.data && this.data.ve)
            logger.observeImpressions(this, this.data.ve);
    },

    detached() {
        logger.unobserveImpressions(this);
    },

    _rendererDataChanged(data, previous) {
        if (previous && previous.ve && this.isConnected)
            logger.unobserveImpressions(this);
        if (data && data.ve && this.isConnected)
            logger.observeImpressions(this, data.ve);
        if (this.dataChanged)
            this.dataChanged(data, previous);
    },

    executeItemCommand(command, ve) {
        return executeCommand(command, { ve: ve ?? this.data?.ve, source: this });
    },

    // Links have real URLs so they can be opened in a new tab, but a plain
    // click is handled in-page.
    onLinkClick(event, command, ve) {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.button === 1)
            return;
        event.preventDefault();
        event.stopPropagation();
        this.executeItemCommand(command, ve);
    },

    hrefFor(command) {
        if (!command || !command.navigate)
            return "#";
        const { route, params, meta } = command.navigate;
        if (meta && meta.url)
            return meta.url;
        return buildUrl(route, { ...params, sp: params.filter });
    },

    textOf(text) {
        if (!text)
            return "";
        if (text.runs)
            return runsToText(text.runs);
        return text.text ?? "";
    },

    viewsText(views) {
        return views === undefined ? "" : formatViews(views);
    },

    compactNumber(value) {
        return value === undefined || value === null ? "" : formatCompact(value);
    },

    ageText(ageSeconds) {
        return ageSeconds === undefined ? "" : formatAge(ageSeconds);
    },

    durationText(seconds) {
        return seconds === undefined ? "" : formatDuration(seconds);
    },

    subscribersText(count) {
        return count === undefined ? "" : formatSubscribers(count);
    },

    sourceUrl(image) {
        return image && image.best ? image.best.url : "";
    },

    lockupLabel(data) {
        if (!data || !flags.isEnabled("accessibility_labels"))
            return "";
        if (data.title && data.title.accessibility)
            return data.title.accessibility.label;
        return msg("VIDEO_A11Y", {
            title: this.textOf(data.title),
            owner: data.owner ? data.owner.name : "",
            views: this.viewsText(data.views),
            ago: this.ageText(data.ageSeconds),
            duration: data.duration ? durationLabel(data.duration) : "",
        });
    },

    isEmpty(list) {
        return !list || !list.length;
    },

    msg(id, values) {
        return msg(id, values);
    },
};

// Keeps a component in sync with one entity of the store while it is in the
// document. The key comes from `entityKey`; the component implements
// entityChanged(payload).
export const EntityBehavior = {
    properties: {
        entityKey: { type: String, observer: "_entityKeyChanged" },
        entity: { type: Object, value: null },
    },

    attached() {
        this._subscribeEntity();
    },

    detached() {
        this._unsubscribeEntity();
    },

    _entityKeyChanged() {
        if (this.isConnected)
            this._subscribeEntity();
    },

    _subscribeEntity() {
        this._unsubscribeEntity();
        if (!this.entityKey)
            return;
        this.__entityUnsubscribe = entityStore.subscribe(this.entityKey, (payload) => this._setEntity(payload));
        this._setEntity(entityStore.get(this.entityKey));
    },

    _unsubscribeEntity() {
        if (this.__entityUnsubscribe) {
            this.__entityUnsubscribe();
            this.__entityUnsubscribe = null;
        }
    },

    _setEntity(payload) {
        this.entity = payload;
        if (this.entityChanged)
            this.entityChanged(payload);
    },
};
