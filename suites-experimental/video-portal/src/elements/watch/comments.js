import { Polymer, html } from "../../polymer.js";
import { EntityBehavior, RendererBehavior } from "../../behaviors/renderer-behavior.js";
import { ItemListBehavior, registerItemTag } from "../../behaviors/item-list-behavior.js";
import { executeCommand } from "../../core/commands.js";
import { flags } from "../../core/flags.js";
import { formatCompact } from "../../core/format.js";
import { msg } from "../../core/i18n.js";
import { loadContinuation } from "../../core/navigation.js";
import { pubsub } from "../../core/pubsub.js";

Polymer({
    is: "vp-comment-actions",
    behaviors: [EntityBehavior],
    _template: html`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: flex;
                align-items: center;
                gap: 4px;
                margin-top: 4px;
                margin-left: -8px;
            }
            .count {
                font-size: 1.2rem;
                color: var(--vp-text-secondary);
                margin-right: 8px;
                min-width: 8px;
            }
            .button[aria-pressed="true"] {
                color: var(--vp-text-primary);
            }
            .heart {
                position: relative;
                width: 32px;
                height: 32px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .heart img {
                width: 18px;
                height: 18px;
                border-radius: 50%;
            }
            .heart vp-icon {
                position: absolute;
                right: 2px;
                bottom: 2px;
                --vp-icon-size: 12px;
                color: var(--vp-accent);
            }
        </style>
        <button class="button icon-only small" aria-pressed$="[[_bool(entity.liked)]]" aria-label$="[[_likeLabel(entity.likes)]]" on-click="_like"><vp-icon class="icon" icon="like"></vp-icon></button>
        <span class="count">[[_count(entity.likes)]]</span>
        <button class="button icon-only small" aria-pressed$="[[_bool(entity.disliked)]]" aria-label$="[[msg('COMMENT_DISLIKE_A11Y')]]" on-click="_dislike"><vp-icon class="icon" icon="dislike"></vp-icon></button>
        <span class="heart" title$="[[_heartLabel(ownerName)]]" hidden$="[[!_showHeart(hearted)]]"><img src$="[[_heartAvatar(hearted, ownerAvatar)]]" alt="" /><vp-icon icon="heart"></vp-icon></span>
        <button class="button text small" style="color: var(--vp-text-primary)">[[msg('REPLY')]]</button>
    `,
    properties: {
        hearted: Boolean,
        ownerName: String,
        ownerAvatar: String,
    },
    msg(id, values) {
        return msg(id, values);
    },
    _bool(value) {
        return String(!!value);
    },
    _count(likes) {
        return likes ? formatCompact(likes) : "";
    },
    _likeLabel(likes) {
        return msg("COMMENT_LIKE_A11Y", { count: likes ?? 0 });
    },
    _showHeart(hearted) {
        return hearted && flags.isEnabled("comments_show_creator_heart");
    },
    _heartAvatar(hearted, ownerAvatar) {
        return hearted ? ownerAvatar : "";
    },
    _heartLabel(ownerName) {
        return msg("HEARTED_BY", { owner: ownerName });
    },
    _like(event) {
        event.stopPropagation();
        executeCommand({ signal: { name: "toggleCommentLike", key: this.entityKey, value: "like" } }, { source: this });
    },
    _dislike(event) {
        event.stopPropagation();
        executeCommand({ signal: { name: "toggleCommentLike", key: this.entityKey, value: "dislike" } }, { source: this });
    },
});

Polymer({
    is: "vp-comment",
    behaviors: [RendererBehavior],
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
                margin-bottom: 16px;
            }
            .comment {
                display: flex;
                gap: 16px;
            }
            vp-avatar {
                --vp-avatar-size: 40px;
            }
            :host([is-reply]) vp-avatar {
                --vp-avatar-size: 24px;
            }
            .pinned {
                display: flex;
                align-items: center;
                gap: 4px;
                margin-bottom: 2px;
                font-size: 1.2rem;
                color: var(--vp-text-secondary);
            }
            .pinned vp-icon {
                --vp-icon-size: 14px;
            }
            .header {
                display: flex;
                align-items: baseline;
                gap: 4px;
                margin-bottom: 2px;
            }
            .author {
                font-size: 1.3rem;
                font-weight: 500;
            }
            .author.creator {
                padding: 0 6px;
                border-radius: 12px;
                background: rgba(0, 0, 0, 0.6);
                color: #fff;
            }
            .time {
                font-size: 1.2rem;
                color: var(--vp-text-secondary);
            }
            .time:hover {
                color: var(--vp-text-primary);
            }
            .content {
                font-size: 1.4rem;
                line-height: 2rem;
                word-break: break-word;
            }
            .content vp-formatted-string {
                white-space: pre-wrap;
            }
        </style>
        <div class="comment">
            <vp-avatar image="[[data.author.avatar]]" label="[[data.author.name]]" command="[[data.author.onTap]]"></vp-avatar>
            <div class="flex-1">
                <div class="pinned" hidden$="[[!data.pinned]]"><vp-icon icon="pin"></vp-icon><span>[[_pinnedLabel(ownerName)]]</span></div>
                <div class="header">
                    <a class="author" href$="[[hrefFor(data.author.onTap)]]" on-click="_onAuthor">[[data.author.handle]]</a>
                    <a class="time" href$="[[_permalink(data.commentId)]]">[[ageText(data.ageSeconds)]] [[_edited(data.edited)]]</a>
                </div>
                <vp-expander id="expander" lines="[[_lines()]]" class="content">
                    <vp-formatted-string text="[[data.content]]"></vp-formatted-string>
                </vp-expander>
                <vp-comment-actions entity-key="[[data.entityKey]]" hearted="[[data.hearted]]" owner-name="[[ownerName]]" owner-avatar="[[ownerAvatar]]"></vp-comment-actions>
            </div>
        </div>
    `,
    properties: {
        isReply: { type: Boolean, reflectToAttribute: true, value: false },
        ownerName: String,
        ownerAvatar: String,
    },
    dataChanged(data) {
        this.isReply = !!data.isReply;
        if (this.$.expander.isConnected)
            this.$.expander.scheduleMeasure();
    },
    _lines() {
        return flags.getNumber("comments_line_clamp", 4);
    },
    _pinnedLabel(ownerName) {
        return msg("PINNED_BY", { owner: ownerName ?? "" });
    },
    _edited(edited) {
        return edited ? msg("EDITED") : "";
    },
    _permalink(commentId) {
        return `#comment-${commentId}`;
    },
    _onAuthor(event) {
        this.onLinkClick(event, this.data.author.onTap);
    },
});

// The replies under a thread: a toggle, then pages of replies loaded on
// demand into a list that is the target "replies:<commentId>".
Polymer({
    is: "vp-comment-replies",
    behaviors: [ItemListBehavior],
    _template: html`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: block;
                margin-left: 56px;
            }
            .toggle {
                color: var(--vp-link);
                margin-left: -12px;
            }
            .toggle vp-icon {
                color: var(--vp-link);
            }
            #items {
                margin-top: 8px;
            }
        </style>
        <button class="button text toggle" aria-expanded$="[[_bool(expanded)]]" on-click="_toggle"><vp-icon class="icon" icon="[[_icon(expanded)]]"></vp-icon><span>[[_label(replies.count, expanded)]]</span></button>
        <div id="items" hidden$="[[!expanded]]"></div>
    `,
    properties: {
        replies: { type: Object, observer: "_repliesChanged" },
        expanded: { type: Boolean, value: false },
        loaded: { type: Boolean, value: false },
    },
    _repliesChanged(replies) {
        this.expanded = false;
        this.loaded = false;
        this.clearItems();
        this.targetId = replies ? replies.target : null;
    },
    _bool(value) {
        return String(!!value);
    },
    _icon(expanded) {
        return expanded ? "chevronUp" : "chevronDown";
    },
    _label(count, expanded) {
        return expanded ? msg("HIDE_REPLIES") : msg("REPLIES", { count });
    },
    async _toggle(event) {
        event.stopPropagation();
        if (!this.replies)
            return;
        this.expanded = !this.expanded;
        if (this.expanded && !this.loaded) {
            this.loaded = true;
            await loadContinuation(this.replies.token, this.replies.target);
            window.dispatchEvent(new CustomEvent("vp-replies-loaded", { detail: { target: this.replies.target } }));
        }
    },
});

Polymer({
    is: "vp-comment-thread",
    behaviors: [RendererBehavior],
    _template: html`
        <style>
            :host {
                display: block;
                margin-bottom: 8px;
            }
        </style>
        <vp-comment data="[[data.comment]]" owner-name="[[ownerName]]" owner-avatar="[[ownerAvatar]]"></vp-comment>
        <vp-comment-replies replies="[[data.replies]]" hidden$="[[!data.replies]]"></vp-comment-replies>
    `,
    properties: {
        ownerName: String,
        ownerAvatar: String,
    },
    attached() {
        const watch = this.closest ? this.closest("vp-watch-page") : null;
        if (watch && watch.owner) {
            this.ownerName = watch.owner.name;
            this.ownerAvatar = watch.owner.avatar.sources[0].url;
        }
    },
});

// The first page of comments of recently shown videos, so that going back to
// a video shows its comments right away, like a client-side query cache.
const COMMENTS_CACHE_SIZE = 6;
const commentsCache = new Map();

function cacheFirstPage(videoId, header, items) {
    commentsCache.delete(videoId);
    commentsCache.set(videoId, { header, items });
    while (commentsCache.size > COMMENTS_CACHE_SIZE)
        commentsCache.delete(commentsCache.keys().next().value);
}

Polymer({
    is: "vp-comments",
    behaviors: [ItemListBehavior],
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
                margin-top: 24px;
            }
            .header {
                display: flex;
                align-items: center;
                gap: 32px;
                margin-bottom: 24px;
            }
            h2 {
                font-size: 2rem;
                font-weight: 700;
            }
            .composer {
                display: flex;
                gap: 16px;
                margin-bottom: 32px;
            }
            .composer vp-avatar {
                --vp-avatar-size: 40px;
            }
            .composer .input {
                flex: 1 1 0;
                padding-bottom: 4px;
                border-bottom: 1px solid var(--vp-divider);
                font-size: 1.4rem;
                color: var(--vp-text-secondary);
            }
            .placeholder {
                display: flex;
                justify-content: center;
                padding: 24px;
            }
        </style>
        <template is="dom-if" if="[[header]]">
            <div class="header">
                <h2>[[_count(header.count)]]</h2>
                <vp-sort-menu options="[[header.sortOptions]]" label="[[_sortLabel()]]" hidden$="[[!_sortEnabled()]]"></vp-sort-menu>
            </div>
            <div class="composer">
                <vp-avatar image="[[_composerAvatar(header)]]"></vp-avatar>
                <div class="input" role="textbox" tabindex="0">[[header.composer.placeholder]]</div>
            </div>
        </template>
        <div id="items"></div>
        <div class="placeholder" id="placeholder" hidden$="[[started]]"><vp-spinner></vp-spinner></div>
    `,
    properties: {
        // Where the first page comes from; it is requested once the section
        // scrolls near the viewport.
        continuation: { type: Object, observer: "_continuationChanged" },
        header: { type: Object, value: null },
        started: { type: Boolean, value: false },
    },
    created() {
        this.targetId = "comments";
    },
    _continuationChanged(continuation) {
        this.header = null;
        this.started = false;
        this.__firstPagePending = !!continuation;
        const cached = continuation ? commentsCache.get(continuation.videoId) : null;
        if (cached) {
            this.__firstPagePending = false;
            this.header = cached.header;
            this.started = true;
            this.setItems(cached.items);
            return;
        }
        this.clearItems();
        if (continuation)
            this.setItems([{ continuation: { token: continuation.token, target: "comments", trigger: "scroll" } }]);
    },
    attached() {
        this.__headerSubscription = pubsub.subscribe("header:comments", (header) => {
            this.header = header;
        });
    },
    detached() {
        pubsub.unsubscribe(this.__headerSubscription);
    },
    appendItems(items) {
        this.started = true;
        if (this.__firstPagePending) {
            this.__firstPagePending = false;
            cacheFirstPage(this.continuation.videoId, this.header, items);
        }
        ItemListBehavior.appendItems.call(this, items);
    },
    _count(count) {
        return msg("COMMENTS_COUNT", { count });
    },
    _sortLabel() {
        return msg("SORT_BY");
    },
    _sortEnabled() {
        return flags.isEnabled("comments_sort_menu");
    },
    _composerAvatar(header) {
        return { best: header.composer.avatar.sources[0] };
    },
});

registerItemTag("commentThread", "vp-comment-thread");
registerItemTag("comment", "vp-comment");
