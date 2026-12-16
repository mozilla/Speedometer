import { Polymer, html, wrap } from "../../polymer.js";
import { ArrayStamperBehavior } from "../../behaviors/array-stamper-behavior.js";
import { RendererBehavior } from "../../behaviors/renderer-behavior.js";
import { ItemListBehavior, itemKey, registerItemTag } from "../../behaviors/item-list-behavior.js";
import { PageBehavior } from "../app/page-behavior.js";
import { registerTarget, unregisterTarget } from "../../core/actions.js";
import { flags } from "../../core/flags.js";
import { formatDate } from "../../core/format.js";
import { msg } from "../../core/i18n.js";
import { logger } from "../../core/logging.js";
import { Topics, pubsub } from "../../core/pubsub.js";
import { pickSource } from "../../core/response-processor.js";
import { Priority, scheduler } from "../../core/scheduler.js";

Polymer({
    is: "vp-grid-video",
    behaviors: [RendererBehavior, ArrayStamperBehavior],
    _template: html`
        <style include="vp-shared-styles vp-lockup-styles">
            :host {
                display: block;
                min-width: 0;
            }
            .lockup {
                flex-direction: column;
                gap: 8px;
                padding: 8px;
                border-radius: 10px;
            }
            .lockup:hover {
                background: var(--vp-surface-raised);
                box-shadow: 0 0 0 1px var(--vp-border);
            }
            .thumb-wrap {
                width: 100%;
            }
            .lockup .details {
                flex-direction: row;
                gap: 10px;
                padding-right: 22px;
            }
            vp-avatar {
                --vp-avatar-size: 30px;
            }
            .title {
                --vp-lockup-title-size: 1.5rem;
                --vp-lockup-title-line: 2rem;
                margin-bottom: 2px;
            }
            :host([compact]) .title {
                --vp-lockup-title-size: 1.35rem;
                --vp-lockup-title-line: 1.9rem;
            }
            vp-channel-name {
                font-size: 1.25rem;
                font-weight: 600;
                color: var(--vp-text-primary);
            }
            .menu {
                top: auto;
                bottom: auto;
                right: 4px;
            }
        </style>
        <div class="lockup">
            <div class="thumb-wrap"><vp-thumbnail image="[[data.thumbnail]]" overlays="[[data.overlays]]" command="[[data.onTap]]" video-id="[[data.videoId]]" ve="[[data.ve]]"></vp-thumbnail></div>
            <div class="details">
                <vp-avatar image="[[data.owner.avatar]]" label="[[data.owner.name]]" command="[[data.owner.onTap]]" hidden$="[[!data.owner]]"></vp-avatar>
                <div class="flex-1">
                    <a class="title" href$="[[hrefFor(data.onTap)]]" title$="[[textOf(data.title)]]" aria-label$="[[lockupLabel(data)]]" on-click="_onTitle"><vp-formatted-string text="[[data.title]]"></vp-formatted-string></a>
                    <vp-channel-name owner="[[data.owner]]" hidden$="[[!data.owner]]"></vp-channel-name>
                    <div class="metadata"><span>[[viewsText(data.views)]]</span><span>[[ageText(data.ageSeconds)]]</span></div>
                    <div id="badges" class="badge-row" hidden$="[[isEmpty(data.badges)]]"></div>
                </div>
                <vp-menu-button class="menu" menu="[[data.menu]]"></vp-menu-button>
            </div>
        </div>
    `,
    properties: {
        compact: { type: Boolean, reflectToAttribute: true, value: false },
    },
    observers: ["_stampBadges(data.badges)"],
    _stampBadges(badges) {
        this.stampArray(this.$.badges, badges, "vp-badge", (element, badge) => {
            element.label = badge.label;
            element.kind = badge.style;
        });
    },
    _onTitle(event) {
        this.onLinkClick(event, this.data.onTap);
    },
});

Polymer({
    is: "vp-rich-row",
    _template: html`
        <style>
            :host {
                display: grid;
                grid-template-columns: repeat(var(--vp-items-per-row, 3), minmax(0, 1fr));
                column-gap: var(--vp-grid-gutter, 12px);
                margin-bottom: 20px;
            }
        </style>
        <div id="cells" style="display: contents"></div>
    `,
    properties: {
        itemsPerRow: { type: Number, observer: "_itemsPerRowChanged" },
    },
    _itemsPerRowChanged(count) {
        this.style.setProperty("--vp-items-per-row", String(count));
    },
    appendCell(element) {
        wrap(this.$.cells).appendChild(element);
    },
    get cellCount() {
        return wrap(this.$.cells).childNodes.length;
    },
});

// Lays grid items out in rows. The number of items per row depends on the
// grid's width, which is read every time items arrive.
Polymer({
    is: "vp-rich-grid",
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
            }
            #header {
                position: sticky;
                top: 0;
                z-index: 2;
                background: var(--vp-background);
            }
            #rows {
                padding-top: 12px;
            }
            #footer:empty {
                display: none;
            }
        </style>
        <div id="header"><vp-chip-cloud chips="[[chips]]" hidden$="[[isEmpty(chips)]]"></vp-chip-cloud></div>
        <div id="rows"></div>
        <div id="footer"></div>
    `,
    properties: {
        chips: Array,
        targetId: { type: String, observer: "_targetIdChanged" },
        itemsPerRow: { type: Number, value: 3 },
        showOwner: { type: Boolean, value: true },
    },
    created() {
        this.__rows = [];
        this.__pending = [];
        this.__job = 0;
        this.__continuation = null;
        this.__generation = 0;
    },
    attached() {
        if (this.targetId)
            registerTarget(this.targetId, this);
    },
    detached() {
        if (this.targetId)
            unregisterTarget(this.targetId, this);
    },
    isEmpty(list) {
        return !list || !list.length;
    },
    _targetIdChanged(targetId, previous) {
        if (previous)
            unregisterTarget(previous, this);
        if (targetId && this.isConnected)
            registerTarget(targetId, this);
    },
    _computeItemsPerRow() {
        const width = this.clientWidth;
        const minWidth = flags.getNumber("rich_grid_min_item_width", 246);
        const gutter = flags.getNumber("rich_grid_gutter_px", 16);
        const max = flags.getNumber("rich_grid_max_items_per_row", 4);
        return Math.max(1, Math.min(max, Math.floor((width + gutter) / (minWidth + gutter))));
    },
    reloadItems(items) {
        this.__generation++;
        if (this.__job) {
            scheduler.cancelJob(this.__job);
            this.__job = 0;
        }
        this.__pending = [];
        const rows = wrap(this.$.rows);
        for (const row of this.__rows)
            rows.removeChild(row);
        this.__rows = [];
        this._removeContinuation();
        this.itemsPerRow = this._computeItemsPerRow();
        this.appendItems(items);
    },
    setItems(items) {
        this.reloadItems(items);
    },
    appendItems(items) {
        this._removeContinuation();
        for (const item of items) {
            if (itemKey(item) === "continuation")
                this.__continuation = item.continuation;
            else
                this.__pending.push(item);
        }
        if (!this.__job)
            this.__job = scheduler.addJob(() => this._renderRow(this.__generation), Priority.NORMAL, "rich-grid-row");
    },
    _removeContinuation() {
        const footer = wrap(this.$.footer);
        if (footer.firstChild)
            footer.removeChild(footer.firstChild);
        this.__continuation = null;
    },
    _lastRow() {
        const row = this.__rows[this.__rows.length - 1];
        return row && row.cellCount < this.itemsPerRow ? row : null;
    },
    _renderRow(generation) {
        this.__job = 0;
        if (generation !== this.__generation)
            return;
        const ves = [];
        let row = this._lastRow();
        if (!row) {
            row = document.createElement("vp-rich-row");
            row.itemsPerRow = this.itemsPerRow;
            wrap(this.$.rows).appendChild(row);
            this.__rows.push(row);
        }
        while (this.__pending.length && row.cellCount < this.itemsPerRow) {
            const item = this.__pending.shift();
            const key = itemKey(item);
            const element = document.createElement(key === "shortLockup" ? "vp-short-lockup" : "vp-grid-video");
            element.data = item[key];
            row.appendCell(element);
            ves.push(item[key].ve);
        }
        logger.graft(ves);
        if (this.__pending.length) {
            this.__job = scheduler.addJob(() => this._renderRow(generation), Priority.NORMAL, "rich-grid-row");
            return;
        }
        if (this.__continuation) {
            const continuation = document.createElement("vp-continuation");
            continuation.data = this.__continuation;
            wrap(this.$.footer).appendChild(continuation);
        }
    },
});

Polymer({
    is: "vp-channel-tile",
    behaviors: [RendererBehavior],
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: flex;
                flex-direction: column;
                align-items: center;
                width: 160px;
                flex: none;
                padding: 14px 10px;
                border-radius: 10px;
                border: 1px solid var(--vp-border);
                background: var(--vp-surface-raised);
                text-align: center;
                gap: 6px;
            }
            vp-avatar {
                --vp-avatar-size: 72px;
            }
            .name {
                max-width: 100%;
                font-size: 1.4rem;
                font-weight: 750;
            }
            .meta {
                font-size: 1.2rem;
                color: var(--vp-text-secondary);
            }
        </style>
        <vp-avatar image="[[data.avatar]]" label="[[data.name]]" command="[[data.onTap]]" ve="[[data.ve]]"></vp-avatar>
        <a class="name ellipsis" href$="[[hrefFor(data.onTap)]]">[[data.name]]</a>
        <span class="meta">[[subscribersText(data.subscribers)]]</span>
        <vp-subscribe-button entity-key="[[_key(data.channelId)]]" channel-name="[[data.name]]"></vp-subscribe-button>
    `,
    _key(channelId) {
        return `subscription:${channelId}`;
    },
});

Polymer({
    is: "vp-horizontal-shelf",
    behaviors: [RendererBehavior, ItemListBehavior],
    _template: html`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: block;
                padding: 20px 0;
                border-bottom: 1px dashed var(--vp-divider-strong);
            }
            .header {
                display: flex;
                align-items: center;
                gap: 8px;
                margin-bottom: 12px;
            }
            h2 {
                font-size: 1.3rem;
                font-weight: 800;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                color: var(--vp-text-secondary);
                flex: 1 1 0;
            }
            #viewport {
                position: relative;
                overflow: hidden;
            }
            #items {
                display: flex;
                gap: 4px;
                transition: transform 0.2s;
            }
            #items > vp-grid-video {
                width: 210px;
                flex: none;
            }
            .arrow {
                position: absolute;
                top: 40px;
                z-index: 1;
            }
            .arrow.left {
                left: 0;
            }
            .arrow.right {
                right: 0;
            }
        </style>
        <div class="header">
            <h2>[[data.title]]</h2>
            <template is="dom-if" if="[[data.command]]"><button class="button text small" on-click="_playAll">[[msg('VIEW_ALL')]]</button></template>
        </div>
        <div id="viewport">
            <div id="items" style$="transform: translateX(-[[offset]]px)"></div>
            <vp-button class="arrow left" icon="chevronLeft" hidden$="[[!canScrollLeft]]" on-vp-button-tap="_previous"></vp-button>
            <vp-button class="arrow right" icon="chevronRight" hidden$="[[!canScrollRight]]" on-vp-button-tap="_next"></vp-button>
        </div>
    `,
    properties: {
        offset: { type: Number, value: 0 },
        canScrollLeft: { type: Boolean, value: false },
        canScrollRight: { type: Boolean, value: false },
    },
    dataChanged(data) {
        this.offset = 0;
        this.setItems(data.items);
    },
    itemsRendered() {
        for (const element of this.renderedItems) {
            if (element.localName === "vp-grid-video")
                element.compact = true;
        }

        if (flags.isEnabled("horizontal_list_arrow_buttons"))
            scheduler.addJob(() => this._updateArrows(), Priority.LOW, "shelf-arrows");
    },
    _updateArrows() {
        const viewport = this.$.viewport.clientWidth;
        const content = this.$.items.scrollWidth;
        this.canScrollLeft = this.offset > 0;
        this.canScrollRight = this.offset + viewport < content;
    },
    _previous() {
        this.offset = Math.max(0, this.offset - this.$.viewport.clientWidth);
        this._updateArrows();
    },
    _next() {
        this.offset = Math.min(this.$.items.scrollWidth - this.$.viewport.clientWidth, this.offset + this.$.viewport.clientWidth);
        this._updateArrows();
    },
    _playAll() {
        this.executeItemCommand(this.data.command);
    },
});

Polymer({
    is: "vp-channel-shelf",
    behaviors: [RendererBehavior, ItemListBehavior],
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
                padding: 18px 0;
            }
            h2 {
                font-size: 1.3rem;
                font-weight: 800;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                color: var(--vp-text-secondary);
                margin-bottom: 10px;
            }
            #items {
                display: flex;
                gap: 10px;
                overflow: hidden;
            }
        </style>
        <h2>[[data.title]]</h2>
        <div id="items"></div>
    `,
    dataChanged(data) {
        this.setItems(data.items.map((item) => ({ channelTile: item.channelResult })));
    },
});

Polymer({
    is: "vp-featured-video",
    behaviors: [RendererBehavior],
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
                padding: 20px 0;
                border-bottom: 1px dashed var(--vp-divider-strong);
            }
            .layout {
                display: flex;
                gap: 20px;
            }
            .thumb {
                width: 45%;
                flex: none;
            }
            .title {
                font-size: 1.8rem;
                line-height: 2.4rem;
                font-weight: 800;
            }
            .meta {
                font-size: 1.25rem;
                color: var(--vp-text-secondary);
                margin: 6px 0;
            }
            vp-expander {
                --vp-expander-lines: 6;
                font-size: 1.3rem;
                line-height: 1.9rem;
                color: var(--vp-text-secondary);
            }
            vp-expander vp-formatted-string {
                white-space: pre-wrap;
            }
        </style>
        <div class="layout">
            <div class="thumb"><vp-thumbnail image="[[data.thumbnail]]" overlays="[[_overlays(data.duration)]]" command="[[data.onTap]]" video-id="[[data.videoId]]" ve="[[data.ve]]" show-hover-text></vp-thumbnail></div>
            <div class="flex-1">
                <a class="title clamp-2" href$="[[hrefFor(data.onTap)]]" on-click="_onTitle"><vp-formatted-string text="[[data.title]]"></vp-formatted-string></a>
                <div class="meta"><span>[[viewsText(data.views)]]</span><span class="dot">[[ageText(data.ageSeconds)]]</span></div>
                <vp-expander lines="6"><vp-formatted-string text="[[data.description]]"></vp-formatted-string></vp-expander>
            </div>
        </div>
    `,
    _overlays(duration) {
        return [{ timeStatus: { seconds: duration, style: "default" } }];
    },
    _onTitle(event) {
        this.onLinkClick(event, this.data.onTap);
    },
});

Polymer({
    is: "vp-section-list",
    behaviors: [ItemListBehavior],
    _template: html`
        <style>
            :host {
                display: block;
            }
        </style>
        <div id="items"></div>
    `,
    created() {
        this.minSyncItems = 2;
    },
});

Polymer({
    is: "vp-channel-header",
    behaviors: [RendererBehavior],
    _template: html`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: block;
            }
            .banner {
                width: 100%;
                aspect-ratio: 6.2 / 1;
                border-radius: 12px;
                overflow: hidden;
                outline: 1px solid var(--vp-border);
                outline-offset: -1px;
            }
            .banner vp-image {
                width: 100%;
                height: 100%;
                filter: saturate(0.85);
            }
            .info {
                display: flex;
                gap: 18px;
                margin-top: 16px;
                align-items: center;
            }
            vp-avatar {
                --vp-avatar-size: 112px;
                --vp-avatar-radius: 32%;
            }
            h1 {
                display: flex;
                align-items: center;
                gap: 6px;
                font-size: 2.8rem;
                line-height: 3.6rem;
                font-weight: 800;
                letter-spacing: -0.4px;
            }
            h1 vp-icon {
                --vp-icon-size: 18px;
                color: var(--vp-accent);
            }
            .meta {
                display: flex;
                flex-wrap: wrap;
                gap: 6px;
                font-size: 1.3rem;
                line-height: 2rem;
                color: var(--vp-text-secondary);
            }
            .meta .handle {
                color: var(--vp-accent);
                font-weight: 700;
            }
            .meta .stat {
                padding: 0 8px;
                border-radius: 4px;
                background: var(--vp-chip);
                font-weight: 600;
            }
            .description {
                margin: 6px 0 4px;
                font-size: 1.35rem;
                color: var(--vp-text-secondary);
            }
            .links {
                font-size: 1.3rem;
            }
            .links a {
                color: var(--vp-link);
                font-weight: 650;
            }
            .actions {
                display: flex;
                gap: 6px;
                margin-top: 12px;
            }
        </style>
        <div class="banner" hidden$="[[!_bannerEnabled()]]"><vp-image image="[[_banner(data.banner)]]" eager></vp-image></div>
        <div class="info">
            <vp-avatar image="[[data.avatar]]" label="[[data.name]]"></vp-avatar>
            <div class="flex-1">
                <h1><span>[[data.name]]</span><vp-icon icon="verified" aria-label$="[[msg('VERIFIED')]]" hidden$="[[!data.verified]]"></vp-icon></h1>
                <div class="meta"><span class="handle">[[data.handle]]</span><span class="stat">[[subscribersText(data.subscribers)]]</span><span class="stat">[[_videos(data.videoCount)]]</span></div>
                <div class="description clamp-1"><vp-formatted-string text="[[data.description]]"></vp-formatted-string></div>
                <div class="links" hidden$="[[isEmpty(data.links)]]">
                    <a href$="https://[[_firstLink(data.links)]]" rel="nofollow">[[_firstLink(data.links)]]</a>
                    <span class="muted">[[_moreLinks(data.links)]]</span>
                </div>
                <div class="meta" title$="[[_joined(data.joinedSecondsAgo, nowSeconds)]]"></div>
                <div class="actions">
                    <vp-subscribe-button entity-key="[[data.entityKey]]" channel-name="[[data.name]]"></vp-subscribe-button>
                    <vp-button label="Support" variant="tonal"></vp-button>
                </div>
            </div>
        </div>
    `,
    properties: {
        nowSeconds: Number,
    },
    _bannerEnabled() {
        return flags.isEnabled("channel_header_banner");
    },
    _banner(banner) {
        return banner ? { best: banner.sources[0] } : null;
    },
    _videos(count) {
        return msg("VIDEO_COUNT", { count });
    },
    _firstLink(links) {
        return links && links.length ? links[0].host : "";
    },
    _moreLinks(links) {
        const extra = links ? links.length - 1 : 0;
        return extra > 0 ? msg("AND_MORE_LINKS", { count: extra }) : "";
    },
    _joined(joinedSecondsAgo, nowSeconds) {
        if (!nowSeconds || joinedSecondsAgo === undefined)
            return "";
        return msg("JOINED", { date: formatDate(nowSeconds, joinedSecondsAgo) });
    },
});

Polymer({
    is: "vp-channel-tabs",
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
                margin-top: 14px;
            }
            .tabs {
                display: inline-flex;
                gap: 2px;
                max-width: 100%;
                padding: 3px;
                border-radius: 10px;
                background: var(--vp-chip);
                overflow-x: auto;
                scrollbar-width: none;
            }
            a {
                display: inline-flex;
                align-items: center;
                height: 32px;
                padding: 0 14px;
                border-radius: 8px;
                font-size: 1.35rem;
                font-weight: 650;
                color: var(--vp-text-secondary);
                white-space: nowrap;
            }
            a:hover {
                color: var(--vp-text-primary);
            }
            a[aria-selected="true"] {
                background: var(--vp-surface-raised);
                color: var(--vp-text-primary);
                box-shadow: 0 1px 3px rgba(29, 28, 36, 0.15);
            }
        </style>
        <div class="tabs" role="tablist">
            <template is="dom-repeat" items="[[tabs]]" as="tab">
                <a role="tab" class="tab" data-tab$="[[tab.id]]" tab-title$="[[tab.title]]" aria-selected$="[[_bool(tab.selected)]]" href$="[[_href(tab)]]" on-click="_onTab">[[tab.title]]</a>
            </template>
        </div>
    `,
    properties: {
        tabs: Array,
    },
    _bool(value) {
        return String(!!value);
    },
    _href(tab) {
        const { params } = tab.command.navigate;
        return `/channel/${params.id}/${params.tab}`;
    },
    _onTab(event) {
        event.preventDefault();
        const tab = event.model.tab;
        if (tab.selected)
            return;
        this.dispatchEvent(new CustomEvent("vp-tab-selected", { bubbles: true, composed: true, detail: { tab } }));
    },
});

Polymer({
    is: "vp-channel-page",
    behaviors: [PageBehavior],
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
                max-width: 1200px;
                margin: 0 auto;
                padding: 0 20px 24px;
            }
            #content {
                min-height: 400px;
            }
        </style>
        <vp-channel-header data="[[header]]" now-seconds="[[nowSeconds]]"></vp-channel-header>
        <vp-channel-tabs tabs="[[tabs]]" on-vp-tab-selected="_onTab"></vp-channel-tabs>
        <div id="content">
            <vp-section-list id="sections" hidden$="[[!_isHome(tab)]]"></vp-section-list>
            <vp-rich-grid id="grid" hidden$="[[_isHome(tab)]]" show-owner="[[false]]"></vp-rich-grid>
        </div>
    `,
    properties: {
        header: Object,
        tabs: Array,
        tab: String,
        nowSeconds: Number,
    },
    responseChanged(response) {
        this.nowSeconds = response.context.serverNow;
        response.header.avatar.best = pickSource(response.header.avatar, 120);
        this.header = response.header;
        this.tabs = response.tabs;
        this.tab = response.tab;
        if (response.contents.richGrid) {
            const grid = response.contents.richGrid;
            this.$.sections.clearItems();
            this.$.grid.chips = grid.chips;
            this.$.grid.targetId = grid.target;
            this.$.grid.setItems(grid.items);
        } else {
            this.$.grid.setItems([]);
            this.$.sections.setItems(response.contents.sections);
        }
        pubsub.publish(Topics.PAGE_SHOWN, { pageType: "channel", tab: this.tab });
    },
    _isHome(tab) {
        return tab === "home";
    },
    _onTab(event) {
        const { tab } = event.detail;
        this.executeItemCommand(tab.command);
    },
});

Polymer({
    is: "vp-home-page",
    behaviors: [PageBehavior],
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
                padding: 0 16px 24px;
            }
        </style>
        <vp-rich-grid id="grid"></vp-rich-grid>
    `,
    responseChanged(response) {
        const grid = response.contents.richGrid;
        this.$.grid.chips = grid.chips;
        this.$.grid.targetId = grid.target;
        this.$.grid.setItems(grid.items);
    },
});

registerItemTag("gridVideo", "vp-grid-video");
registerItemTag("channelTile", "vp-channel-tile");
registerItemTag("horizontalShelf", "vp-horizontal-shelf");
registerItemTag("channelShelf", "vp-channel-shelf");
registerItemTag("featuredVideo", "vp-featured-video");
