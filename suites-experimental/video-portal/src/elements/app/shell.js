import { Polymer, html, wrap } from "../../polymer.js";
import { executeCommand } from "../../core/commands.js";
import { flags } from "../../core/flags.js";
import { Topics, pubsub } from "../../core/pubsub.js";
import { pageNavigator } from "../../core/navigation.js";
import { buildUrl, history } from "../../core/router.js";
import { scrollService } from "../../core/viewport.js";

Polymer({
    is: "vp-guide-entry",
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
            }
            a {
                display: flex;
                align-items: center;
                gap: 14px;
                height: 36px;
                padding: 0 12px;
                border-radius: var(--vp-radius);
                font-size: 1.4rem;
                color: var(--vp-text-primary);
            }
            a:hover {
                background: var(--vp-hover);
            }
            :host([active]) a {
                background: var(--vp-accent-soft);
                color: var(--vp-accent);
                font-weight: 650;
            }
            vp-icon {
                --vp-icon-size: 20px;
            }
            :host([mini]) a {
                flex-direction: column;
                justify-content: center;
                gap: 4px;
                height: 66px;
                margin: 4px 6px;
                padding: 8px 0 6px;
                border-radius: 12px;
                font-size: 1.05rem;
                font-weight: 600;
                letter-spacing: 0.02em;
                color: var(--vp-text-secondary);
            }
            :host([mini]) vp-icon {
                --vp-icon-size: 20px;
            }
            :host([mini][active]) a {
                background: var(--vp-accent);
                color: var(--vp-accent-contrast);
            }
            img {
                width: 22px;
                height: 22px;
                border-radius: 6px;
            }
            .presence {
                width: 6px;
                height: 6px;
                border-radius: 50%;
                background: var(--vp-highlight);
                margin-left: auto;
            }
        </style>
        <a href$="[[_href(entry)]]" title$="[[entry.label]]" on-click="_onTap">
            <template is="dom-if" if="[[entry.avatar]]"><img src$="[[entry.avatar]]" alt="" /></template>
            <template is="dom-if" if="[[!entry.avatar]]"><vp-icon icon="[[entry.icon]]"></vp-icon></template>
            <span class="ellipsis">[[entry.label]]</span>
            <template is="dom-if" if="[[entry.presence]]"><span class="presence"></span></template>
        </a>
    `,
    properties: {
        entry: Object,
        mini: { type: Boolean, reflectToAttribute: true, value: false },
        active: { type: Boolean, reflectToAttribute: true, value: false },
    },
    _href(entry) {
        const navigate = entry.command.navigate;
        return navigate ? buildUrl(navigate.route, navigate.params) : "#";
    },
    _onTap(event) {
        event.preventDefault();
        executeCommand(this.entry.command, { source: this });
    },
});

Polymer({
    is: "vp-guide",
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
                width: var(--vp-guide-width);
                align-self: stretch;
                overflow-y: auto;
                padding: 8px;
                background: var(--vp-surface);
                border-right: 1px solid var(--vp-border);
                scrollbar-width: thin;
            }
            :host([mini]) {
                width: var(--vp-mini-guide-width);
                padding: 4px 0;
                overflow: hidden;
            }
            .section {
                padding: 8px 0;
                border-bottom: 1px dashed var(--vp-divider);
            }
            .section:last-child {
                border-bottom: 0;
            }
            .title {
                padding: 8px 12px 4px;
                font-size: 1.15rem;
                font-weight: 700;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                color: var(--vp-text-secondary);
            }
            .footer {
                padding: 16px 12px;
                font-size: 1.15rem;
                color: var(--vp-text-disabled);
                line-height: 1.8rem;
            }
        </style>
        <template is="dom-if" if="[[mini]]" restamp>
            <template is="dom-repeat" items="[[_miniEntries(sections)]]" as="entry">
                <vp-guide-entry entry="[[entry]]" mini active="[[_isActive(entry, activeId)]]"></vp-guide-entry>
            </template>
        </template>
        <template is="dom-if" if="[[!mini]]" restamp>
            <template is="dom-repeat" items="[[sections]]" as="section">
                <div class="section">
                    <template is="dom-if" if="[[section.title]]"><div class="title">[[section.title]]</div></template>
                    <template is="dom-repeat" items="[[_limit(section.entries)]]" as="entry">
                        <vp-guide-entry entry="[[entry]]" active="[[_isActive(entry, activeId)]]"></vp-guide-entry>
                    </template>
                </div>
            </template>
            <div class="footer">VideoPortal · About · For creators · Developers<br />Terms · Privacy · Accessibility</div>
        </template>
    `,
    properties: {
        sections: { type: Array, value: () => [] },
        mini: { type: Boolean, reflectToAttribute: true, value: true },
        activeId: { type: String, value: "home" },
    },
    _miniEntries(sections) {
        if (!sections.length)
            return [];
        const first = sections[0].entries.slice(0, 3);
        const library = sections[1].entries.slice(0, 1);
        return first.concat(library);
    },
    _limit(entries) {
        return entries.slice(0, flags.getNumber("guide_subscriptions_count", 7) + 3);
    },
    _isActive(entry, activeId) {
        return entry.id === activeId;
    },
});

Polymer({
    is: "vp-toast",
    _template: html`
        <style>
            :host {
                position: fixed;
                left: 24px;
                bottom: 24px;
                z-index: 200;
                padding: 14px 16px;
                border-radius: 8px;
                background: #0f0f0f;
                color: #fff;
                font-size: 1.4rem;
                opacity: 0;
                pointer-events: none;
                transform: translateY(16px);
                transition: opacity 0.2s, transform 0.2s;
            }
            :host([open]) {
                opacity: 1;
                transform: none;
            }
        </style>
        <span>[[text]]</span>
    `,
    properties: {
        text: String,
        open: { type: Boolean, reflectToAttribute: true, value: false },
    },
    show(text) {
        this.text = text;
        this.open = true;
    },
    hide() {
        this.open = false;
    },
});

const PAGE_TAGS = {
    home: "vp-home-page",
    search: "vp-search-page",
    watch: "vp-watch-page",
    channel: "vp-channel-page",
};

// Owns one page element per page type and shows the one for the current
// navigation. Hidden pages stay in the document so that going back is cheap.
Polymer({
    is: "vp-page-manager",
    _template: html`
        <style>
            :host {
                display: block;
                min-height: 100%;
            }
        </style>
        <div id="pages"></div>
    `,
    properties: {
        activePageType: { type: String, value: "" },
    },
    created() {
        this.__pages = new Map();
    },
    attached() {
        this.__subscription = pubsub.subscribe(Topics.NAVIGATE_RESPONSE, (navigation) => this._show(navigation));
    },
    detached() {
        pubsub.unsubscribe(this.__subscription);
    },
    pageFor(pageType) {
        let page = this.__pages.get(pageType);
        if (!page) {
            const tag = PAGE_TAGS[pageType];
            if (!tag)
                throw new Error(`No page for ${pageType}`);
            page = document.createElement(tag);
            page.hidden = true;
            this.__pages.set(pageType, page);
            wrap(this.$.pages).appendChild(page);
        }
        return page;
    },
    _show({ pageType, response, fromCache }) {
        const page = this.pageFor(pageType);
        const previous = this.activePageType ? this.__pages.get(this.activePageType) : null;
        if (previous && previous !== page) {
            previous.savedScrollTop = scrollService.scrollTop;
            previous.active = false;
        }
        page.active = true;
        page.response = response;
        this.activePageType = pageType;
        scrollService.scrollTo(fromCache && previous !== page ? page.savedScrollTop : 0);
        pubsub.publish(Topics.PAGE_SHOWN, { pageType, page });
    },
});

Polymer({
    is: "vp-app",
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: flex;
                flex-direction: column;
                height: 100%;
            }
            .body {
                display: flex;
                flex: 1 1 0;
                min-height: 0;
            }
            #scroller {
                flex: 1 1 0;
                min-width: 0;
                overflow-y: auto;
                overflow-x: hidden;
                position: relative;
            }
            #guide {
                flex: none;
            }
        </style>
        <vp-masthead id="masthead"></vp-masthead>
        <div class="body">
            <vp-guide id="guide" sections="[[guideSections]]" mini="[[miniGuide]]" active-id="[[activeGuideId]]"></vp-guide>
            <div id="scroller" role="main">
                <vp-page-manager id="pageManager"></vp-page-manager>
            </div>
        </div>
        <vp-toast id="toast"></vp-toast>
    `,
    properties: {
        guideSections: { type: Array, value: () => [] },
        miniGuide: { type: Boolean, value: true },
        guideOpen: { type: Boolean, value: false },
        activeGuideId: { type: String, value: "home" },
        loaded: { type: Boolean, value: false, reflectToAttribute: true },
    },
    attached() {
        scrollService.attach(this.$.scroller);
        this.__subscriptions = [
            pubsub.subscribe(Topics.GUIDE_TOGGLED, () => this._toggleGuide()),
            pubsub.subscribe(Topics.TOAST, ({ text }) => this.$.toast.show(text)),
            pubsub.subscribe(Topics.NAVIGATE_START, ({ route }) => {
                this.activeGuideId = route === "home" ? "home" : "";
                this.$.toast.hide();
            }),
        ];
        this.__resizeObserver = new ResizeObserver(() => this._updateGuideMode());
        this.__resizeObserver.observe(this);
        this.__onKeyDown = (event) => this._onKeyDown(event);
        window.addEventListener("keydown", this.__onKeyDown);
    },
    detached() {
        pubsub.unsubscribeAll(this.__subscriptions);
        this.__resizeObserver.disconnect();
        window.removeEventListener("keydown", this.__onKeyDown);
    },
    // The app keeps its own history, so it handles the browser's back and
    // forward shortcuts itself.
    _onKeyDown(event) {
        if (!event.altKey)
            return;
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            pageNavigator.back();
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            history.forward();
        }
    },
    _updateGuideMode() {
        const wide = this.clientWidth >= flags.getNumber("guide_mini_below_px", 1312);
        this.miniGuide = !(wide || this.guideOpen);
    },
    _toggleGuide() {
        this.guideOpen = !this.guideOpen;
        this._updateGuideMode();
    },
});
