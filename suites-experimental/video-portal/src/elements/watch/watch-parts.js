import { Polymer, html } from "../../polymer.js";
import { ArrayStamperBehavior } from "../../behaviors/array-stamper-behavior.js";
import { RendererBehavior } from "../../behaviors/renderer-behavior.js";
import { ItemListBehavior, registerItemTag } from "../../behaviors/item-list-behavior.js";
import { flags } from "../../core/flags.js";
import { formatDate, formatDuration, formatViews } from "../../core/format.js";
import { msg } from "../../core/i18n.js";
import { linkify } from "../../core/text.js";

// The player area shows the poster frame and the control bar only: the
// workload has no media.
Polymer({
    is: "vp-player-shell",
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
                position: relative;
                width: 100%;
                aspect-ratio: 16 / 9;
                max-height: calc(100vh - 169px);
                background: #000;
                border-radius: 12px;
                overflow: hidden;
                color: #fff;
            }
            vp-image {
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
                --vp-image-placeholder: #000;
            }
            .big-play {
                position: absolute;
                left: 50%;
                top: 50%;
                width: 68px;
                height: 48px;
                margin: -24px 0 0 -34px;
                border-radius: 14px;
                background: rgba(33, 33, 33, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .big-play vp-icon {
                --vp-icon-size: 32px;
            }
            .gradient {
                position: absolute;
                left: 0;
                right: 0;
                bottom: 0;
                height: 98px;
                background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
            }
            .chrome {
                position: absolute;
                left: 12px;
                right: 12px;
                bottom: 0;
            }
            .progress {
                position: relative;
                display: flex;
                gap: 2px;
                height: 5px;
                margin-bottom: 4px;
            }
            .segment {
                position: relative;
                height: 3px;
                margin-top: 1px;
                background: rgba(255, 255, 255, 0.2);
            }
            .segment .loaded {
                position: absolute;
                left: 0;
                top: 0;
                bottom: 0;
                background: rgba(255, 255, 255, 0.4);
            }
            .segment .played {
                position: absolute;
                left: 0;
                top: 0;
                bottom: 0;
                background: var(--vp-accent);
            }
            .scrubber {
                position: absolute;
                top: -4px;
                width: 13px;
                height: 13px;
                margin-left: -6px;
                border-radius: 50%;
                background: var(--vp-accent);
            }
            .controls {
                display: flex;
                align-items: center;
                height: 48px;
                gap: 4px;
            }
            .controls button {
                width: 40px;
                height: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #fff;
                opacity: 0.9;
            }
            .controls button:hover {
                opacity: 1;
            }
            .time {
                font-size: 1.3rem;
                padding: 0 8px;
                white-space: nowrap;
            }
            .chapter-title {
                font-size: 1.3rem;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }
            .spacer {
                flex: 1 1 0;
            }
            .quality {
                position: absolute;
                top: 6px;
                right: 4px;
                padding: 0 2px;
                border-radius: 2px;
                background: var(--vp-accent);
                font-size: 0.8rem;
                font-weight: 700;
                line-height: 1.2rem;
            }
        </style>
        <vp-image image="[[poster]]" eager no-fade></vp-image>
        <button class="big-play" aria-label$="[[msg('PLAY')]]"><vp-icon icon="play"></vp-icon></button>
        <div class="gradient"></div>
        <div class="chrome">
            <div class="progress" role="slider" aria-valuemin="0" aria-valuemax$="[[data.duration]]" aria-valuenow$="[[position]]" aria-valuetext$="[[_timeDisplay(position, data.duration)]]">
                <template is="dom-repeat" items="[[segments]]" as="segment">
                    <div class="segment" style$="flex: [[segment.weight]] 1 0">
                        <div class="loaded" style$="width: [[segment.loaded]]%"></div>
                        <div class="played" style$="width: [[segment.played]]%"></div>
                    </div>
                </template>
                <div class="scrubber" style$="left: [[_percent(position, data.duration)]]%"></div>
            </div>
            <div class="controls">
                <button aria-label$="[[msg('PLAY')]]"><vp-icon icon="play"></vp-icon></button>
                <button aria-label$="[[msg('NEXT')]]"><vp-icon icon="next"></vp-icon></button>
                <button aria-label$="[[msg('MUTE')]]"><vp-icon icon="volume"></vp-icon></button>
                <span class="time">[[_timeDisplay(position, data.duration)]]</span>
                <span class="chapter-title" hidden$="[[!currentChapter]]">• [[currentChapter]]</span>
                <span class="spacer"></span>
                <button aria-label$="[[msg('SUBTITLES')]]" hidden$="[[!data.captions]]"><vp-icon icon="captions"></vp-icon></button>
                <button aria-label$="[[msg('SETTINGS')]]" class="relative"><vp-icon icon="settings"></vp-icon><span class="quality" hidden$="[[!_hd(data.qualities)]]">HD</span></button>
                <button aria-label$="[[msg('MINIPLAYER')]]"><vp-icon icon="miniplayer"></vp-icon></button>
                <button aria-label$="[[msg('THEATER')]]"><vp-icon icon="theater"></vp-icon></button>
                <button aria-label$="[[msg('FULLSCREEN')]]"><vp-icon icon="fullscreen"></vp-icon></button>
            </div>
        </div>
    `,
    behaviors: [RendererBehavior],
    properties: {
        poster: Object,
        position: { type: Number, value: 0 },
        segments: Array,
        currentChapter: String,
    },
    dataChanged(data) {
        this.poster = { best: data.poster.sources[0] };
        this.position = data.startAt ?? 0;
        const chapters = flags.isEnabled("watch_player_chapters_bar") && data.chapters.length ? data.chapters : [{ title: "", start: 0 }];
        const segments = [];
        for (let i = 0; i < chapters.length; i++) {
            const start = chapters[i].start;
            const end = i + 1 < chapters.length ? chapters[i + 1].start : data.duration;
            const loadedUntil = Math.min(data.duration, this.position + 120);
            segments.push({
                weight: Math.max(1, end - start),
                played: this._fraction(this.position, start, end),
                loaded: this._fraction(loadedUntil, start, end),
            });
        }
        this.segments = segments;
        const current = chapters.filter((chapter) => chapter.start <= this.position).pop();
        this.currentChapter = current ? current.title : "";
    },
    _fraction(value, start, end) {
        if (value <= start)
            return 0;
        if (value >= end)
            return 100;
        return Math.round(((value - start) / (end - start)) * 100);
    },
    _percent(position, duration) {
        return duration ? (position / duration) * 100 : 0;
    },
    _timeDisplay(position, duration) {
        return msg("TIME_DISPLAY", { current: formatDuration(position), total: formatDuration(duration ?? 0) });
    },
    _hd(qualities) {
        return !!qualities && qualities.includes("1080p");
    },
});

Polymer({
    is: "vp-description",
    _template: html`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: block;
                margin-top: 12px;
                padding: 12px;
                border-radius: 12px;
                background: var(--vp-chip);
                font-size: 1.4rem;
                line-height: 2rem;
                cursor: pointer;
            }
            :host([expanded]) {
                cursor: default;
            }
            .info {
                font-weight: 500;
            }
            .hashtag {
                color: var(--vp-link);
                margin-left: 4px;
            }
            p {
                margin: 0 0 12px;
            }
            :host(:not([expanded])) .body {
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: var(--vp-description-lines, 3);
                overflow: hidden;
            }
            :host(:not([expanded])) .extra {
                display: none;
            }
            .chapters {
                display: flex;
                gap: 8px;
                overflow-x: auto;
                padding: 8px 0;
            }
            .chapter {
                display: flex;
                flex-direction: column;
                width: 168px;
                flex: none;
                gap: 4px;
            }
            .chapter .thumb {
                height: 94px;
                border-radius: 8px;
                background: rgba(0, 0, 0, 0.1);
            }
            .chapter .name {
                font-weight: 500;
            }
            .chapter .time {
                color: var(--vp-link);
                font-size: 1.2rem;
            }
            .links a {
                display: block;
                color: var(--vp-link);
            }
            .more {
                font-weight: 500;
            }
        </style>
        <div class="info">
            <span>[[_views(data.views)]]</span>
            <span>[[_date(data.ageSeconds, nowSeconds)]]</span>
            <template is="dom-repeat" items="[[data.hashtags]]" as="tag"><a class="hashtag" href$="[[_tagHref(tag)]]">#[[tag]]</a></template>
        </div>
        <div class="body">
            <template is="dom-repeat" items="[[paragraphs]]" as="paragraph"
                ><p><vp-formatted-string text="[[paragraph]]"></vp-formatted-string></p
            ></template>
        </div>
        <div class="extra">
            <template is="dom-if" if="[[!isEmpty(data.description.chapters)]]">
                <h4>[[msg('CHAPTERS')]]</h4>
                <div class="chapters">
                    <template is="dom-repeat" items="[[data.description.chapters]]" as="chapter">
                        <div class="chapter" aria-label$="[[_chapterLabel(chapter, index)]]">
                            <div class="thumb"></div>
                            <span class="name">[[chapter.title]]</span><span class="time">[[_time(chapter.start)]]</span>
                        </div>
                    </template>
                </div>
            </template>
            <div class="links">
                <template is="dom-repeat" items="[[data.description.links]]" as="link"><a href$="https://[[link.host]]" rel="nofollow">[[link.title]]: [[link.host]]</a></template>
            </div>
        </div>
        <button class="more" on-click="_toggle">[[_toggleLabel(expanded)]]</button>
    `,
    behaviors: [RendererBehavior],
    properties: {
        expanded: { type: Boolean, value: false, reflectToAttribute: true },
        nowSeconds: Number,
        paragraphs: Array,
    },
    listeners: {
        click: "_expand",
    },
    dataChanged(data) {
        this.expanded = false;
        this.style.setProperty("--vp-description-lines", String(flags.getNumber("description_collapsed_lines", 3)));
        const linkifyEnabled = flags.isEnabled("description_linkify");
        this.paragraphs = data.description.paragraphs.map((paragraph) => ({ runs: linkifyEnabled ? linkify(paragraph, { videoId: data.videoId }) : [{ text: paragraph }] }));
    },
    _views(views) {
        return formatViews(views);
    },
    _date(ageSeconds, nowSeconds) {
        if (ageSeconds === undefined)
            return "";
        return nowSeconds ? formatDate(nowSeconds, ageSeconds) : this.ageText(ageSeconds);
    },
    _tagHref(tag) {
        return `/hashtag/${tag}`;
    },
    _time(start) {
        return formatDuration(start);
    },
    _chapterLabel(chapter, index) {
        return msg("CHAPTER_A11Y", { index: index + 1, title: chapter.title, time: formatDuration(chapter.start) });
    },
    _toggleLabel(expanded) {
        return expanded ? msg("SHOW_LESS") : msg("SHOW_MORE");
    },
    _expand() {
        if (!this.expanded)
            this.expanded = true;
    },
    _toggle(event) {
        event.stopPropagation();
        this.expanded = !this.expanded;
    },
});

Polymer({
    is: "vp-watch-metadata",
    _template: html`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: block;
                margin-top: 12px;
            }
            h1 {
                font-size: 2rem;
                line-height: 2.8rem;
                font-weight: 700;
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: 2;
                overflow: hidden;
            }
            .top-row {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
                margin-top: 12px;
            }
            .owner {
                display: flex;
                align-items: center;
                gap: 12px;
                min-width: 0;
            }
            .owner vp-avatar {
                --vp-avatar-size: 40px;
            }
            .owner .name {
                font-size: 1.6rem;
                font-weight: 500;
                color: var(--vp-text-primary);
            }
            .owner .subs {
                font-size: 1.2rem;
                color: var(--vp-text-secondary);
            }
            .actions {
                display: flex;
                align-items: center;
                gap: 8px;
                flex-wrap: nowrap;
                overflow: hidden;
            }
            .badges {
                display: flex;
                gap: 4px;
                margin-bottom: 4px;
            }
        </style>
        <div class="badges" hidden$="[[isEmpty(data.badges)]]">
            <template is="dom-repeat" items="[[data.badges]]" as="badge"><vp-badge label="[[badge.label]]"></vp-badge></template>
        </div>
        <h1 title$="[[textOf(data.title)]]"><vp-formatted-string text="[[data.title]]"></vp-formatted-string></h1>
        <div class="top-row">
            <div class="owner">
                <vp-avatar image="[[data.owner.avatar]]" label="[[data.owner.name]]" command="[[data.owner.onTap]]"></vp-avatar>
                <div class="column">
                    <vp-channel-name class="name" owner="[[data.owner]]"></vp-channel-name>
                    <span class="subs">[[subscribersText(data.owner.subscribers)]]</span>
                </div>
                <vp-subscribe-button entity-key="[[_subscriptionKey(data.owner.channelId)]]" channel-name="[[data.owner.name]]"></vp-subscribe-button>
            </div>
            <div class="actions">
                <template is="dom-repeat" items="[[data.actions]]" as="action">
                    <template is="dom-if" if="[[_isLike(action)]]"><vp-like-buttons entity-key="[[action.entityKey]]"></vp-like-buttons></template>
                    <template is="dom-if" if="[[!_isLike(action)]]"><vp-button icon="[[action.icon]]" label="[[action.label]]" command="[[action.command]]"></vp-button></template>
                </template>
                <vp-button icon="more" aria-text="[[msg('MORE_ACTIONS')]]"></vp-button>
            </div>
        </div>
        <vp-description data="[[data]]" now-seconds="[[nowSeconds]]"></vp-description>
    `,
    behaviors: [RendererBehavior],
    properties: {
        nowSeconds: Number,
    },
    _subscriptionKey(channelId) {
        return `subscription:${channelId}`;
    },
    _isLike(action) {
        return action.kind === "like";
    },
});

Polymer({
    is: "vp-compact-video",
    behaviors: [RendererBehavior, ArrayStamperBehavior],
    _template: html`
        <style include="vp-shared-styles vp-lockup-styles">
            :host {
                display: block;
                margin-bottom: 8px;
            }
            .lockup {
                gap: 8px;
            }
            .thumb-wrap {
                width: 168px;
            }
            vp-thumbnail {
                --vp-thumbnail-radius: 8px;
            }
            .title {
                --vp-lockup-title-size: 1.4rem;
                --vp-lockup-title-line: 2rem;
                margin-bottom: 4px;
                padding-right: 24px;
            }
            vp-channel-name {
                font-size: 1.2rem;
            }
            .badge-row {
                margin-top: 4px;
            }
        </style>
        <div class="lockup">
            <div class="thumb-wrap"><vp-thumbnail image="[[data.thumbnail]]" overlays="[[data.overlays]]" command="[[data.onTap]]" video-id="[[data.videoId]]" ve="[[data.ve]]"></vp-thumbnail></div>
            <div class="details">
                <a class="title" href$="[[hrefFor(data.onTap)]]" title$="[[textOf(data.title)]]" aria-label$="[[lockupLabel(data)]]" on-click="_onTitle"><vp-formatted-string text="[[data.title]]"></vp-formatted-string></a>
                <vp-channel-name owner="[[data.owner]]"></vp-channel-name>
                <div class="metadata"><span>[[viewsText(data.views)]]</span><span>[[ageText(data.ageSeconds)]]</span></div>
                <div id="badges" class="badge-row" hidden$="[[isEmpty(data.badges)]]"></div>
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
    _onTitle(event) {
        this.onLinkClick(event, this.data.onTap);
    },
});

Polymer({
    is: "vp-related",
    behaviors: [RendererBehavior, ItemListBehavior],
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
            }
            vp-chip-cloud {
                margin-bottom: 4px;
            }
        </style>
        <vp-chip-cloud chips="[[data.chips]]" hidden$="[[!_chipsEnabled()]]"></vp-chip-cloud>
        <div id="items"></div>
    `,
    dataChanged(data) {
        this.targetId = data.target;
        this.setItems(data.items);
    },
    _chipsEnabled() {
        return flags.isEnabled("watch_related_chips");
    },
});

registerItemTag("compactVideo", "vp-compact-video");
