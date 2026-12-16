import { Polymer, html } from "../../polymer.js";
import { ArrayStamperBehavior } from "../../behaviors/array-stamper-behavior.js";
import { RendererBehavior } from "../../behaviors/renderer-behavior.js";
import { ItemListBehavior, registerItemTag } from "../../behaviors/item-list-behavior.js";
import { flags } from "../../core/flags.js";
import { formatDuration } from "../../core/format.js";
import { msg } from "../../core/i18n.js";

Polymer({
    is: "vp-inline-chapter",
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: flex;
                gap: 8px;
                width: 180px;
                flex: none;
            }
            vp-image {
                width: 64px;
                height: 36px;
                border-radius: 4px;
                flex: none;
            }
            .name {
                font-size: 1.2rem;
                line-height: 1.6rem;
                color: var(--vp-text-primary);
            }
            .time {
                font-size: 1.2rem;
                color: var(--vp-link);
            }
        </style>
        <vp-image image="[[chapter.thumbnail]]"></vp-image>
        <div class="column" aria-label$="[[_label(chapter, index)]]"><span class="name clamp-2">[[chapter.title]]</span><span class="time">[[_time(chapter.start)]]</span></div>
    `,
    properties: {
        chapter: Object,
        index: Number,
    },
    _time(start) {
        return formatDuration(start);
    },
    _label(chapter, index) {
        return msg("CHAPTER_A11Y", { index: index + 1, title: chapter.title, time: formatDuration(chapter.start) });
    },
});

Polymer({
    is: "vp-inline-chapters",
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
                margin-top: 12px;
            }
            .header {
                display: flex;
                align-items: center;
                gap: 4px;
                font-size: 1.2rem;
                color: var(--vp-text-secondary);
            }
            .list {
                display: flex;
                gap: 8px;
                margin-top: 8px;
                overflow: hidden;
            }
        </style>
        <div class="header"><span>[[_count(chapters)]]</span><vp-icon icon="chevronDown" style="--vp-icon-size: 16px"></vp-icon></div>
        <div class="list" id="list"></div>
    `,
    behaviors: [ArrayStamperBehavior],
    properties: {
        chapters: { type: Array, observer: "_chaptersChanged" },
    },
    _chaptersChanged(chapters) {
        this.stampArray(this.$.list, chapters, "vp-inline-chapter", (element, chapter, index) => {
            element.chapter = chapter;
            element.index = index;
        });
    },
    _count(chapters) {
        return chapters ? `${chapters.length} chapters` : "";
    },
});

Polymer({
    is: "vp-video-result",
    behaviors: [RendererBehavior, ArrayStamperBehavior],
    _template: html`
        <style include="vp-shared-styles vp-lockup-styles">
            :host {
                display: block;
                margin-top: 16px;
            }
            .thumb-wrap {
                width: min(360px, 48%);
            }
            .title-row {
                display: flex;
                align-items: flex-start;
                padding-right: 24px;
            }
            h3 {
                flex: 1 1 0;
                min-width: 0;
                margin: 0 0 4px;
            }
            .title {
                --vp-lockup-title-size: 1.8rem;
                --vp-lockup-title-line: 2.6rem;
                font-weight: 400;
            }
            .snippet {
                margin-bottom: 8px;
                font-size: 1.2rem;
                line-height: 1.8rem;
                color: var(--vp-text-secondary);
            }
            vp-avatar {
                --vp-avatar-size: 24px;
            }
            .menu {
                right: -8px;
            }
        </style>
        <div class="lockup" id="lockup">
            <div class="thumb-wrap">
                <vp-thumbnail image="[[data.thumbnail]]" overlays="[[data.overlays]]" command="[[data.onTap]]" video-id="[[data.videoId]]" ve="[[data.ve]]" show-hover-text></vp-thumbnail>
            </div>
            <div class="details">
                <div class="title-row">
                    <h3>
                        <a id="title" class="title" href$="[[hrefFor(data.onTap)]]" title$="[[textOf(data.title)]]" aria-label$="[[lockupLabel(data)]]" on-click="_onTitle">
                            <vp-formatted-string text="[[data.title]]"></vp-formatted-string>
                        </a>
                    </h3>
                </div>
                <div class="metadata"><span>[[viewsText(data.views)]]</span><span>[[ageText(data.ageSeconds)]]</span></div>
                <div class="owner-row">
                    <vp-avatar image="[[data.owner.avatar]]" label="[[data.owner.name]]" command="[[data.owner.onTap]]" ve="[[data.owner.ve]]"></vp-avatar>
                    <vp-channel-name owner="[[data.owner]]"></vp-channel-name>
                </div>
                <div class="snippet clamp-2"><vp-formatted-string text="[[data.snippet]]"></vp-formatted-string></div>
                <div id="badges" class="badge-row" hidden$="[[isEmpty(data.badges)]]"></div>
                <vp-inline-chapters chapters="[[_chaptersOf(data.chapters)]]" hidden$="[[!_showChapters(data.chapters)]]"></vp-inline-chapters>
            </div>
            <vp-menu-button class="menu" menu="[[data.menu]]"></vp-menu-button>
        </div>
    `,
    observers: ["_stampBadges(data.badges)"],
    _stampBadges(badges) {
        this.stampArray(this.$.badges, badges, "vp-badge", (element, badge) => {
            element.label = badge.label;
            element.kind = badge.style;
        });
    },
    _showChapters(chapters) {
        return flags.isEnabled("search_inline_chapters") && !!chapters && chapters.length > 0;
    },
    _chaptersOf(chapters) {
        return this._showChapters(chapters) ? chapters : [];
    },
    _onTitle(event) {
        this.onLinkClick(event, this.data.onTap);
    },
});

Polymer({
    is: "vp-channel-result",
    behaviors: [RendererBehavior],
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
                margin-top: 16px;
            }
            .card {
                display: flex;
                align-items: center;
                gap: 16px;
            }
            .avatar-wrap {
                width: min(360px, 48%);
                display: flex;
                justify-content: center;
                flex: none;
            }
            vp-avatar {
                --vp-avatar-size: 136px;
            }
            .name {
                display: flex;
                align-items: center;
                gap: 4px;
                font-size: 1.8rem;
                line-height: 2.6rem;
            }
            .name vp-icon {
                --vp-icon-size: 14px;
                color: var(--vp-text-secondary);
            }
            .meta {
                font-size: 1.2rem;
                line-height: 1.8rem;
                color: var(--vp-text-secondary);
            }
            .description {
                margin-top: 4px;
                font-size: 1.2rem;
                line-height: 1.8rem;
                color: var(--vp-text-secondary);
            }
        </style>
        <div class="card">
            <div class="avatar-wrap"><vp-avatar image="[[data.avatar]]" label="[[data.name]]" command="[[data.onTap]]" ve="[[data.ve]]"></vp-avatar></div>
            <div class="flex-1">
                <a class="name" href$="[[hrefFor(data.onTap)]]" on-click="_onName">
                    <span>[[data.name]]</span>
                    <vp-icon icon="verified" hidden$="[[!data.verified]]"></vp-icon>
                </a>
                <div class="meta"><span>[[data.handle]]</span><span class="dot">[[subscribersText(data.subscribers)]]</span></div>
                <div class="description clamp-2"><vp-formatted-string text="[[data.description]]"></vp-formatted-string></div>
            </div>
            <vp-subscribe-button entity-key="[[_entityKey(data.channelId)]]" channel-name="[[data.name]]"></vp-subscribe-button>
        </div>
    `,
    _entityKey(channelId) {
        return `subscription:${channelId}`;
    },
    _onName(event) {
        this.onLinkClick(event, this.data.onTap);
    },
});

Polymer({
    is: "vp-short-lockup",
    behaviors: [RendererBehavior],
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
                width: var(--vp-short-width, 160px);
                flex: none;
            }
            vp-thumbnail {
                --vp-thumbnail-radius: 8px;
            }
            .title {
                margin-top: 8px;
                font-size: 1.4rem;
                line-height: 2rem;
                font-weight: 500;
            }
            .views {
                font-size: 1.2rem;
                color: var(--vp-text-secondary);
            }
            .row {
                position: relative;
                align-items: flex-start;
            }
            vp-menu-button {
                position: absolute;
                top: 4px;
                right: -12px;
            }
        </style>
        <vp-thumbnail portrait image="[[data.thumbnail]]" command="[[data.onTap]]" video-id="[[data.videoId]]" ve="[[data.ve]]"></vp-thumbnail>
        <div class="row">
            <div class="flex-1">
                <a class="title clamp-2" href$="[[hrefFor(data.onTap)]]" on-click="_onTitle"><vp-formatted-string text="[[data.title]]"></vp-formatted-string></a>
                <div class="views">[[_views(data.views)]]</div>
            </div>
            <vp-menu-button menu="[[data.menu]]"></vp-menu-button>
        </div>
    `,
    _views(views) {
        return msg("SHORTS_VIEWS", { short: this.compactNumber(views) });
    },
    _onTitle(event) {
        this.onLinkClick(event, this.data.onTap);
    },
});

Polymer({
    is: "vp-shorts-shelf",
    behaviors: [RendererBehavior, ItemListBehavior],
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
                margin-top: 24px;
                padding-bottom: 16px;
                border-bottom: 1px solid var(--vp-divider);
            }
            .header {
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: 2rem;
                font-weight: 700;
            }
            .header vp-icon {
                color: var(--vp-accent);
            }
            #items {
                display: flex;
                gap: 8px;
                margin-top: 16px;
                overflow: hidden;
            }
            :host([layout="grid"]) #items {
                flex-wrap: wrap;
            }
        </style>
        <div class="header"><vp-icon icon="shorts"></vp-icon><span>[[data.title]]</span></div>
        <div id="items"></div>
    `,
    properties: {
        layout: { type: String, reflectToAttribute: true },
    },
    dataChanged(data) {
        this.layout = data.layout ?? "row";
        this.setItems(data.items);
    },
});

Polymer({
    is: "vp-vertical-shelf",
    behaviors: [RendererBehavior, ItemListBehavior],
    _template: html`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: block;
                margin-top: 24px;
                padding-bottom: 8px;
                border-bottom: 1px solid var(--vp-divider);
            }
            .header {
                font-size: 2rem;
                font-weight: 700;
            }
            #items > :nth-child(n + 3) {
                display: none;
            }
            :host([expanded]) #items > :nth-child(n + 3) {
                display: block;
            }
            .toggle {
                width: 100%;
                margin-top: 8px;
            }
        </style>
        <div class="header">[[data.title]]</div>
        <div id="items"></div>
        <button class="button tonal toggle" on-click="_toggle">[[_toggleLabel(expanded)]]<vp-icon class="icon" icon="[[_toggleIcon(expanded)]]"></vp-icon></button>
    `,
    properties: {
        expanded: { type: Boolean, value: false, reflectToAttribute: true },
    },
    dataChanged(data) {
        this.minSyncItems = data.items.length;
        this.setItems(data.items);
    },
    _toggleLabel(expanded) {
        return expanded ? msg("SHOW_FEWER") : msg("SHOW_MORE_RESULTS");
    },
    _toggleIcon(expanded) {
        return expanded ? "chevronUp" : "chevronDown";
    },
    _toggle() {
        this.expanded = !this.expanded;
    },
});

// One results section; it is the "search-results" target that continuations
// append to and filters reload.
Polymer({
    is: "vp-item-section",
    behaviors: [RendererBehavior, ItemListBehavior],
    _template: html`
        <style>
            :host {
                display: block;
            }
        </style>
        <div id="items"></div>
    `,
    dataChanged(data) {
        this.targetId = data.target;
        this.setItems(data.items);
    },
});

registerItemTag("videoResult", "vp-video-result");
registerItemTag("channelResult", "vp-channel-result");
registerItemTag("shortLockup", "vp-short-lockup");
registerItemTag("shortsShelf", "vp-shorts-shelf");
registerItemTag("verticalShelf", "vp-vertical-shelf");
registerItemTag("itemSection", "vp-item-section");
registerItemTag("continuation", "vp-continuation");
