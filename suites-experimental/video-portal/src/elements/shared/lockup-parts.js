import { Polymer, html, wrap } from "../../polymer.js";
import { ArrayStamperBehavior } from "../../behaviors/array-stamper-behavior.js";
import { RendererBehavior, EntityBehavior } from "../../behaviors/renderer-behavior.js";
import { TooltipBehavior } from "./primitives.js";
import { executeCommand } from "../../core/commands.js";
import { flags } from "../../core/flags.js";
import { durationLabel, formatCompact, formatDuration } from "../../core/format.js";
import { msg } from "../../core/i18n.js";
import { logger } from "../../core/logging.js";
import { Topics, pubsub } from "../../core/pubsub.js";
import { buildUrl } from "../../core/router.js";
import { Priority, scheduler } from "../../core/scheduler.js";
import { scrollService } from "../../core/viewport.js";

function hrefOf(command) {
    if (!command || !command.navigate)
        return "#";
    return buildUrl(command.navigate.route, { ...command.navigate.params, sp: command.navigate.params.filter });
}

Polymer({
    is: "vp-thumbnail-hover-button",
    behaviors: [EntityBehavior],
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
            }
            button {
                display: flex;
                align-items: center;
                height: 30px;
                border-radius: 15px;
                background: rgba(255, 253, 249, 0.94);
                color: var(--vp-text-primary);
                box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
                overflow: hidden;
            }
            :host([toggled]) button {
                background: var(--vp-accent);
                color: var(--vp-accent-contrast);
            }
            vp-icon {
                --vp-icon-size: 18px;
                margin: 6px;
            }
            .label {
                max-width: 0;
                overflow: hidden;
                white-space: nowrap;
                font-size: 1.2rem;
                font-weight: 600;
                transition: max-width 0.15s, padding 0.15s;
            }
            button:hover .label {
                max-width: 160px;
                padding-right: 10px;
            }
        </style>
        <button aria-label$="[[_label(action, toggled)]]" aria-pressed$="[[_bool(toggled)]]" on-click="_onClick">
            <vp-icon icon="[[_icon(action, toggled)]]"></vp-icon>
            <span class="label">[[_label(action, toggled)]]</span>
        </button>
    `,
    properties: {
        action: { type: Object, observer: "_actionChanged" },
        videoId: String,
        toggled: { type: Boolean, value: false, reflectToAttribute: true },
    },
    _actionChanged(action) {
        this.entityKey = action ? action.entityKey : null;
    },
    entityChanged(state) {
        this.toggled = !!state && !!state[this.action.field];
    },
    _bool(value) {
        return String(!!value);
    },
    _icon(action, toggled) {
        return toggled ? action.toggledIcon : action.icon;
    },
    _label(action, toggled) {
        return toggled ? action.toggledLabel : action.label;
    },
    _onClick(event) {
        event.preventDefault();
        event.stopPropagation();
        executeCommand({ signal: { name: this.action.field === "watchLater" ? "watchLater" : "addToQueue", videoId: this.videoId } }, { source: this });
    },
});

Polymer({
    is: "vp-thumbnail-progress",
    behaviors: [EntityBehavior],
    _template: html`
        <style>
            :host {
                display: block;
                position: absolute;
                left: 0;
                right: 0;
                bottom: 0;
                height: 4px;
                background: rgba(255, 255, 255, 0.45);
            }
            :host([hidden]) {
                display: none;
            }
            div {
                height: 100%;
                background: var(--vp-highlight);
            }
        </style>
        <div style$="width: [[percent]]%"></div>
    `,
    properties: {
        percent: { type: Number, value: 0 },
    },
    entityChanged(state) {
        this.percent = state ? state.progress : 0;
        this.hidden = !this.percent || !flags.isEnabled("thumbnail_resume_progress");
    },
});

// One overlay drawn over a thumbnail: the duration, the resume progress bar or
// the "now playing" hover text.
Polymer({
    is: "vp-thumbnail-overlay",
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: contents;
            }
            .time-status {
                position: absolute;
                right: 6px;
                bottom: 6px;
                display: flex;
                align-items: center;
                height: 20px;
                padding: 0 6px;
                border-radius: 4px;
                background: var(--vp-overlay);
                color: #fff;
                font-size: 1.15rem;
                font-weight: 600;
                letter-spacing: 0.3px;
                font-variant-numeric: tabular-nums;
            }
            .time-status.long::before {
                content: "";
                width: 6px;
                height: 6px;
                margin-right: 5px;
                border-radius: 50%;
                background: var(--vp-highlight);
            }
            .hover-text {
                position: absolute;
                left: 0;
                right: 0;
                bottom: 0;
                display: flex;
                align-items: center;
                gap: 6px;
                padding: 6px 8px;
                color: #fff;
                background: linear-gradient(transparent, rgba(43, 89, 195, 0.85));
                font-size: 1.15rem;
                font-weight: 600;
                opacity: var(--vp-thumbnail-hover-opacity, 0);
            }
            .hover-text vp-icon {
                --vp-icon-size: 16px;
            }
        </style>
        <div class$="time-status [[payload.style]]" hidden$="[[!_is(kind, 'timeStatus')]]" aria-label$="[[_durationLabel(kind, payload)]]">[[_duration(kind, payload)]]</div>
        <vp-thumbnail-progress entity-key="[[_progressKey(kind, payload)]]" hidden$="[[!_is(kind, 'resumeProgress')]]"></vp-thumbnail-progress>
        <div class="hover-text" hidden$="[[!_is(kind, 'nowPlaying')]]"><vp-icon icon="play"></vp-icon><span>[[payload.text]]</span></div>
    `,
    properties: {
        kind: String,
        payload: Object,
    },
    _is(kind, expected) {
        return kind === expected;
    },
    _duration(kind, payload) {
        return kind === "timeStatus" ? formatDuration(payload.seconds) : "";
    },
    _durationLabel(kind, payload) {
        return kind === "timeStatus" ? durationLabel(payload.seconds) : "";
    },
    _progressKey(kind, payload) {
        return kind === "resumeProgress" ? payload.entityKey : null;
    },
});

Polymer({
    is: "vp-thumbnail",
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
                position: relative;
                width: 100%;
            }
            a {
                display: block;
                position: relative;
                width: 100%;
                padding-top: var(--vp-thumbnail-ratio, 56.25%);
                border-radius: var(--vp-thumbnail-radius, 6px);
                overflow: hidden;
                outline: 1px solid rgba(29, 28, 36, 0.06);
                outline-offset: -1px;
            }
            :host([portrait]) a {
                padding-top: 177.78%;
            }
            vp-image {
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
            }
            .hover-actions {
                position: absolute;
                top: 6px;
                right: 6px;
                display: flex;
                flex-direction: column;
                gap: 6px;
                opacity: 0;
            }
            :host(:hover) .hover-actions {
                opacity: 1;
            }
            :host(:hover) {
                --vp-thumbnail-hover-opacity: 1;
            }
        </style>
        <a id="link" href$="[[_href(command)]]" tabindex="-1" aria-hidden="true" on-click="_onTap">
            <vp-image id="image" image="[[image]]" eager="[[eager]]"></vp-image>
            <div id="statusOverlays"></div>
        </a>
        <div id="hoverActions" class="hover-actions" hidden$="[[!_hoverEnabled()]]"></div>
    `,
    behaviors: [ArrayStamperBehavior],
    properties: {
        image: Object,
        overlays: { type: Array, value: () => [] },
        command: Object,
        videoId: String,
        ve: Object,
        portrait: { type: Boolean, reflectToAttribute: true, value: false },
        eager: { type: Boolean, value: false },
        showHoverText: { type: Boolean, value: false },
    },
    observers: ["_stampOverlays(overlays, videoId, showHoverText)"],
    _stampOverlays(overlays, videoId, showHoverText) {
        const status = [];
        const hover = [];
        for (const overlay of overlays ?? []) {
            const [kind] = Object.keys(overlay);
            if (kind === "hoverAction")
                hover.push(overlay[kind]);
            else if (kind !== "nowPlaying" || showHoverText)
                status.push({ kind, payload: overlay[kind] });
        }
        this.stampArray(this.$.statusOverlays, status, "vp-thumbnail-overlay", (element, entry) => {
            element.kind = entry.kind;
            element.payload = entry.payload;
        });
        this.stampArray(this.$.hoverActions, hover, "vp-thumbnail-hover-button", (element, action) => {
            element.videoId = videoId;
            element.action = action;
        });
    },
    _href(command) {
        return hrefOf(command);
    },
    _hoverEnabled() {
        return flags.isEnabled("thumbnail_hover_overlays");
    },
    _onTap(event) {
        if (event.ctrlKey || event.metaKey)
            return;
        event.preventDefault();
        event.stopPropagation();
        executeCommand(this.command, { ve: this.ve, source: this });
    },
});

Polymer({
    is: "vp-avatar",
    _template: html`
        <style>
            :host {
                display: block;
                width: var(--vp-avatar-size, 36px);
                height: var(--vp-avatar-size, 36px);
                flex: none;
            }
            a,
            vp-image {
                display: block;
                width: 100%;
                height: 100%;
                border-radius: var(--vp-avatar-radius, 30%);
                overflow: hidden;
            }
        </style>
        <a href$="[[_href(command)]]" on-click="_onTap" aria-label$="[[label]]"><vp-image image="[[image]]" alt="[[label]]"></vp-image></a>
    `,
    properties: {
        image: Object,
        label: String,
        command: Object,
        ve: Object,
    },
    _href(command) {
        return hrefOf(command);
    },
    _onTap(event) {
        if (!this.command)
            return;
        event.preventDefault();
        event.stopPropagation();
        executeCommand(this.command, { ve: this.ve, source: this });
    },
});

Polymer({
    is: "vp-channel-name",
    behaviors: [TooltipBehavior],
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: inline-flex;
                align-items: center;
                min-width: 0;
                max-width: 100%;
                color: var(--vp-text-secondary);
            }
            a {
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }
            a:hover {
                color: var(--vp-text-primary);
            }
            vp-icon {
                --vp-icon-size: 14px;
                margin-left: 4px;
            }
        </style>
        <a id="name" href$="[[_href(owner)]]" on-click="_onTap">[[owner.name]]</a>
        <vp-icon icon="verified" aria-label$="[[_verified()]]" hidden$="[[!owner.verified]]"></vp-icon>
    `,
    properties: {
        owner: { type: Object, observer: "_ownerChanged" },
    },
    _ownerChanged(owner) {
        this.tooltip = owner ? owner.name : "";
    },
    _verified() {
        return msg("VERIFIED");
    },
    _href(owner) {
        return owner ? hrefOf(owner.onTap) : "#";
    },
    _onTap(event) {
        event.preventDefault();
        event.stopPropagation();
        executeCommand(this.owner.onTap, { ve: this.owner.ve, source: this });
    },
});

let openMenu = null;

Polymer({
    is: "vp-menu-popup",
    _template: html`
        <style include="vp-shared-styles">
            :host {
                position: fixed;
                z-index: 100;
                min-width: 220px;
                padding: 6px;
                border: 1px solid var(--vp-border);
                border-radius: 10px;
                background: var(--vp-surface-raised);
                box-shadow: 0 12px 32px rgba(29, 28, 36, 0.14);
            }
            button {
                display: flex;
                align-items: center;
                gap: 12px;
                width: 100%;
                height: 34px;
                padding: 0 10px;
                border-radius: 6px;
                font-size: 1.4rem;
                text-align: left;
            }
            button:hover {
                background: var(--vp-accent-soft);
            }
            vp-icon {
                --vp-icon-size: 18px;
                color: var(--vp-text-secondary);
            }
        </style>
        <div role="menu">
            <template is="dom-repeat" items="[[items]]">
                <button role="menuitem" on-click="_onItem"><vp-icon icon="[[item.icon]]"></vp-icon><span>[[item.label]]</span></button>
            </template>
        </div>
    `,
    properties: {
        items: Array,
        ve: Object,
    },
    _onItem(event) {
        const item = event.model.item;
        this.close();
        executeCommand(item.command, { ve: this.ve, source: this });
    },
    open(anchor) {
        const rect = anchor.getBoundingClientRect();
        this.style.top = `${Math.round(rect.bottom)}px`;
        this.style.left = `${Math.max(8, Math.round(rect.right - 220))}px`;
        if (openMenu && openMenu !== this)
            openMenu.close();
        openMenu = this;
    },
    close() {
        if (openMenu === this)
            openMenu = null;
        const parent = wrap(this).parentNode;
        if (parent)
            wrap(parent).removeChild(this);
    },
});

Polymer({
    is: "vp-menu-button",
    _template: html`
        <style>
            :host {
                display: inline-block;
            }
        </style>
        <vp-button icon="more" variant="text" size="small" aria-text="[[_label()]]" on-vp-button-tap="_open"></vp-button>
    `,
    properties: {
        menu: Object,
    },
    _label() {
        return msg("ACTION_MENU");
    },
    _open(event) {
        event.stopPropagation();
        if (!this.menu)
            return;
        const popup = document.createElement("vp-menu-popup");
        popup.items = this.menu.items;
        popup.ve = this.menu.ve;
        wrap(document.body).appendChild(popup);
        popup.open(this);
        logger.logInteraction(this.menu.ve, "open-menu");
    },
});

// The last item of a list that can grow. Scrolled near the viewport (or
// clicked, for button triggers), it asks for the next page.
Polymer({
    is: "vp-continuation",
    behaviors: [RendererBehavior],
    _template: html`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: flex;
                justify-content: center;
                padding: 16px 0;
                min-height: 64px;
            }
            .button.text {
                border: 1px dashed var(--vp-divider-strong);
            }
        </style>
        <button class="button text" hidden$="[[!_isButton(data.trigger)]]" on-click="_load">[[_buttonLabel(data.target)]]</button>
        <vp-spinner active="[[loading]]" hidden$="[[_isButton(data.trigger)]]"></vp-spinner>
    `,
    properties: {
        loading: { type: Boolean, value: false },
    },
    attached() {
        if (this.data && this.data.trigger === "scroll")
            this.__removeTrigger = scrollService.addTrigger(this, () => this._load());
    },
    detached() {
        if (this.__removeTrigger) {
            this.__removeTrigger();
            this.__removeTrigger = null;
        }
    },
    _isButton(trigger) {
        return trigger === "button";
    },
    _buttonLabel(target) {
        return target && target.startsWith("replies:") ? msg("SHOW_MORE_REPLIES") : msg("SHOW_MORE_RESULTS");
    },
    _load() {
        if (this.loading)
            return;
        this.loading = true;
        executeCommand({ continuation: { token: this.data.token, target: this.data.target } }, { source: this });
    },
});

Polymer({
    is: "vp-chip-cloud",
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
                position: relative;
            }
            #scroller {
                display: flex;
                gap: 8px;
                overflow-x: auto;
                scrollbar-width: none;
                padding: 12px 0;
            }
            #scroller::-webkit-scrollbar {
                display: none;
            }
            .chip {
                display: inline-flex;
                align-items: center;
                height: 30px;
                padding: 0 14px;
                border-radius: 999px;
                border: 1px solid var(--vp-border);
                background: var(--vp-surface-raised);
                font-size: 1.3rem;
                font-weight: 600;
                white-space: nowrap;
                color: var(--vp-text-secondary);
            }
            .chip:hover {
                border-color: var(--vp-divider-strong);
                color: var(--vp-text-primary);
            }
            .chip[aria-selected="true"] {
                border-color: var(--vp-accent);
                background: var(--vp-accent-soft);
                color: var(--vp-accent);
            }
            .chip[aria-selected="true"]::before {
                content: "✓";
                margin-right: 6px;
                font-size: 1.1rem;
            }
            .arrow {
                position: absolute;
                top: 13px;
                z-index: 1;
                background: linear-gradient(90deg, transparent, var(--vp-background) 40%);
            }
            .arrow.left {
                left: 0;
                background: linear-gradient(270deg, transparent, var(--vp-background) 40%);
            }
            .arrow.right {
                right: 0;
            }
        </style>
        <div id="scroller" role="tablist" aria-label$="[[label]]" on-scroll="_updateArrows">
            <template is="dom-repeat" items="[[chips]]" as="chip">
                <button class="chip" role="tab" aria-selected$="[[_selected(chip, selectedId)]]" data-chip-id$="[[chip.id]]" on-click="_onChip">[[chip.label]]</button>
            </template>
        </div>
        <vp-button class="arrow left" icon="chevronLeft" variant="text" size="small" hidden$="[[!showLeft]]" on-vp-button-tap="_scrollLeft"></vp-button>
        <vp-button class="arrow right" icon="chevronRight" variant="text" size="small" hidden$="[[!showRight]]" on-vp-button-tap="_scrollRight"></vp-button>
    `,
    properties: {
        chips: { type: Array, observer: "_chipsChanged" },
        label: String,
        selectedId: String,
        showLeft: { type: Boolean, value: false },
        showRight: { type: Boolean, value: false },
    },
    _chipsChanged(chips) {
        const selected = chips ? chips.find((chip) => chip.selected) : null;
        this.selectedId = selected ? selected.id : "";
        if (flags.isEnabled("horizontal_list_arrow_buttons"))
            scheduler.addJob(() => this._updateArrows(), Priority.LOW, "chip-arrows");
    },
    _selected(chip, selectedId) {
        return String(chip.id === selectedId);
    },
    _updateArrows() {
        const scroller = this.$.scroller;
        this.showLeft = scroller.scrollLeft > 0;
        this.showRight = scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 1;
    },
    _scrollLeft() {
        this.$.scroller.scrollBy({ left: -this.$.scroller.clientWidth / 2, behavior: "instant" });
    },
    _scrollRight() {
        this.$.scroller.scrollBy({ left: this.$.scroller.clientWidth / 2, behavior: "instant" });
    },
    _onChip(event) {
        const chip = event.model.chip;
        if (chip.id === this.selectedId)
            return;
        this.selectedId = chip.id;
        this.dispatchEvent(new CustomEvent("vp-chip-selected", { bubbles: true, composed: true, detail: { chip } }));
        if (chip.command)
            executeCommand(chip.command, { source: this });
    },
});

// Collapsible text. Whether the "more" button is needed depends on the
// rendered height, so expanders are measured together in one scheduler job
// after stamping: all reads first, then all writes, which costs one layout
// for a whole page of comments instead of one per comment.
const expandersToMeasure = new Set();
let measureJob = 0;

function measureExpanders() {
    measureJob = 0;
    const expanders = [...expandersToMeasure];
    expandersToMeasure.clear();
    const results = expanders.map((expander) => expander.isConnected && !expander.expanded && expander.isOverflowing());
    expanders.forEach((expander, index) => {
        expander.collapsible = results[index];
    });
}

Polymer({
    is: "vp-expander",
    _template: html`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: block;
                position: relative;
            }
            #content {
                overflow: hidden;
            }
            :host(:not([expanded])) #content {
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: var(--vp-expander-lines, 4);
            }
            .toggle {
                margin-top: 4px;
                font-size: 1.3rem;
                font-weight: 650;
                color: var(--vp-link);
            }
            .toggle:hover {
                text-decoration: underline;
            }
        </style>
        <div id="content"><slot></slot></div>
        <button class="toggle" hidden$="[[!collapsible]]" on-click="_toggle">[[_toggleLabel(expanded)]]</button>
    `,
    properties: {
        expanded: { type: Boolean, reflectToAttribute: true, value: false, notify: true },
        collapsible: { type: Boolean, value: false },
        lines: { type: Number, observer: "_linesChanged" },
    },
    attached() {
        this.scheduleMeasure();
    },
    detached() {
        expandersToMeasure.delete(this);
    },
    _linesChanged(lines) {
        this.style.setProperty("--vp-expander-lines", String(lines));
    },
    scheduleMeasure() {
        expandersToMeasure.add(this);
        if (!measureJob)
            measureJob = scheduler.addJob(measureExpanders, Priority.LOW, "expander-measure");
    },
    isOverflowing() {
        const content = this.$.content;
        return content.scrollHeight > content.clientHeight + 1;
    },
    _toggleLabel(expanded) {
        return expanded ? msg("SHOW_LESS") : msg("READ_MORE");
    },
    _toggle(event) {
        event.stopPropagation();
        this.expanded = !this.expanded;
        this.dispatchEvent(new CustomEvent("vp-expander-toggled", { bubbles: true, composed: true, detail: { expanded: this.expanded } }));
    },
});

Polymer({
    is: "vp-subscribe-button",
    behaviors: [EntityBehavior],
    _template: html`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: inline-flex;
            }
        </style>
        <button class$="[[_classes(entity.subscribed)]]" aria-label$="[[_ariaLabel(entity.subscribed, channelName)]]" on-click="_toggle">
            <vp-icon class="icon" icon="bell" hidden$="[[!entity.subscribed]]"></vp-icon>
            <span>[[_label(entity.subscribed)]]</span>
            <vp-icon class="icon" icon="chevronDown" style="margin: 0 -6px 0 0" hidden$="[[!entity.subscribed]]"></vp-icon>
        </button>
    `,
    properties: {
        channelName: String,
    },
    _classes(subscribed) {
        return subscribed ? "button tonal" : "button filled";
    },
    _label(subscribed) {
        return subscribed ? msg("SUBSCRIBED") : msg("SUBSCRIBE");
    },
    _ariaLabel(subscribed, channelName) {
        return subscribed ? msg("UNSUBSCRIBE_A11Y", { channel: channelName }) : msg("SUBSCRIBE_A11Y", { channel: channelName });
    },
    _toggle(event) {
        event.stopPropagation();
        executeCommand({ signal: { name: "toggleSubscription", key: this.entityKey } }, { source: this });
    },
});

Polymer({
    is: "vp-like-buttons",
    behaviors: [EntityBehavior],
    _template: html`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: inline-flex;
            }
            .button[aria-pressed="true"] {
                border-color: var(--vp-accent);
                background: var(--vp-accent-soft);
                color: var(--vp-accent);
            }
        </style>
        <div class="segmented">
            <button class="button" aria-pressed$="[[_is(entity.status, 'like')]]" aria-label$="[[_likeLabel(entity.likes, entity.status)]]" on-click="_like"><vp-icon class="icon" icon="heart"></vp-icon><span>[[_count(entity.likes)]]</span></button>
            <div class="divider"></div>
            <button class="button" aria-pressed$="[[_is(entity.status, 'dislike')]]" aria-label$="[[_dislikeLabel()]]" on-click="_dislike"><vp-icon class="icon" icon="notForMe"></vp-icon><span>[[_dislikeLabel()]]</span></button>
        </div>
    `,
    _is(status, value) {
        return String(status === value);
    },
    _count(likes) {
        return likes === undefined ? "" : formatCompact(likes);
    },
    _likeLabel(likes, status) {
        return status === "like" ? msg("UNLIKE_A11Y") : msg("LIKE_A11Y", { count: likes ?? 0 });
    },
    _dislikeLabel() {
        return msg("DISLIKE");
    },
    _like(event) {
        event.stopPropagation();
        executeCommand({ signal: { name: "toggleLike", key: this.entityKey, value: "like" } }, { source: this });
    },
    _dislike(event) {
        event.stopPropagation();
        executeCommand({ signal: { name: "toggleLike", key: this.entityKey, value: "dislike" } }, { source: this });
    },
});

Polymer({
    is: "vp-sort-menu",
    _template: html`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: inline-block;
                position: relative;
            }
            .options {
                position: absolute;
                top: 38px;
                left: 0;
                z-index: 20;
                min-width: 180px;
                padding: 6px;
                border: 1px solid var(--vp-border);
                border-radius: 10px;
                background: var(--vp-surface-raised);
                box-shadow: 0 12px 32px rgba(29, 28, 36, 0.14);
            }
            .option {
                display: block;
                width: 100%;
                padding: 8px 10px;
                border-radius: 6px;
                font-size: 1.4rem;
                text-align: left;
            }
            .option:hover,
            .option[aria-selected="true"] {
                background: var(--vp-accent-soft);
            }
        </style>
        <button class="button text" style="color: var(--vp-text-primary)" aria-haspopup="listbox" aria-expanded$="[[_bool(open)]]" on-click="_toggle"><vp-icon class="icon" icon="sort"></vp-icon><span>[[label]]</span></button>
        <template is="dom-if" if="[[open]]" restamp>
            <div class="options" role="listbox">
                <template is="dom-repeat" items="[[options]]" as="option">
                    <button class="option" role="option" aria-selected$="[[_bool(option.selected)]]" on-click="_select">[[option.label]]</button>
                </template>
            </div>
        </template>
    `,
    properties: {
        options: Array,
        label: String,
        open: { type: Boolean, value: false },
    },
    _bool(value) {
        return String(!!value);
    },
    _toggle(event) {
        event.stopPropagation();
        this.open = !this.open;
    },
    _select(event) {
        const option = event.model.option;
        this.open = false;
        this.dispatchEvent(new CustomEvent("vp-sort-selected", { bubbles: true, composed: true, detail: { option } }));
        pubsub.publish(Topics.TOAST, { text: option.label });
    },
});
