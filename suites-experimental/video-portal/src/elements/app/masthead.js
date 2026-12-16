import { Polymer, html } from "../../polymer.js";
import { executeCommand } from "../../core/commands.js";
import { flags } from "../../core/flags.js";
import { msg } from "../../core/i18n.js";
import { logger } from "../../core/logging.js";
import { fetchJson } from "../../core/network.js";
import { Topics, pubsub } from "../../core/pubsub.js";
import { processResponse } from "../../core/response-processor.js";
import { addToHistory, matchHistory, mergeSuggestions, removeFromHistory } from "../../core/search-history.js";
import { suggestionRuns } from "../../core/text.js";

Polymer({
    is: "vp-suggestion",
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
            }
            .row {
                display: flex;
                align-items: center;
                gap: 10px;
                height: 34px;
                padding: 0 14px;
                font-size: 1.5rem;
                line-height: 2.2rem;
                cursor: default;
            }
            :host([selected]) .row,
            .row:hover {
                background: var(--vp-accent-soft);
            }
            vp-icon {
                --vp-icon-size: 18px;
                color: var(--vp-text-disabled);
            }
            .text {
                flex: 1 1 0;
                min-width: 0;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .text .bold {
                font-weight: 650;
            }
            .remove {
                font-size: 1.2rem;
                color: var(--vp-text-secondary);
                text-decoration: underline;
                visibility: hidden;
            }
            .row:hover .remove {
                visibility: visible;
            }
            :host([history]) vp-icon {
                color: var(--vp-highlight);
            }
        </style>
        <div class="row" role="option" aria-selected$="[[_bool(selected)]]" aria-label$="[[label]]" on-mousedown="_choose">
            <vp-icon icon="[[_icon(suggestion.history)]]"></vp-icon>
            <vp-formatted-string class="text" text="[[_text(suggestion, query)]]"></vp-formatted-string>
            <button class="remove" tabindex="-1" hidden$="[[!suggestion.history]]" on-mousedown="_onRemove">[[_remove()]]</button>
        </div>
    `,
    properties: {
        suggestion: Object,
        query: String,
        index: Number,
        total: Number,
        selected: { type: Boolean, value: false, reflectToAttribute: true },
        label: { type: String, computed: "_label(suggestion, index, total)" },
    },
    observers: ["_historyChanged(suggestion.history)"],
    _historyChanged(history) {
        this.toggleAttribute("history", !!history);
    },
    _icon(history) {
        return history ? "history" : "search";
    },
    _onRemove(event) {
        event.preventDefault();
        event.stopPropagation();
        removeFromHistory(this.suggestion.text);
        this.dispatchEvent(new CustomEvent("vp-suggestion-removed", { bubbles: true, composed: true, detail: { text: this.suggestion.text } }));
    },
    _bool(value) {
        return String(!!value);
    },
    _text(suggestion, query) {
        if (!flags.isEnabled("search_suggest_highlight"))
            return { text: suggestion.text };
        return { runs: suggestionRuns(suggestion.text, query) };
    },
    _label(suggestion, index, total) {
        return msg("SUGGESTION_A11Y", { text: suggestion.text, index: index + 1, total });
    },
    _remove() {
        return msg("REMOVE_SUGGESTION");
    },
    _choose(event) {
        event.preventDefault();
        this.dispatchEvent(new CustomEvent("vp-suggestion-chosen", { bubbles: true, composed: true, detail: { text: this.suggestion.text } }));
    },
});

Polymer({
    is: "vp-searchbox",
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: flex;
                flex: 1 1 0;
                max-width: 640px;
                min-width: 0;
                position: relative;
                align-items: center;
            }
            form {
                display: flex;
                flex: 1 1 0;
                min-width: 0;
                height: 38px;
            }
            .box {
                position: relative;
                display: flex;
                align-items: center;
                gap: 8px;
                flex: 1 1 0;
                min-width: 0;
                padding: 0 4px 0 12px;
                border: 1px solid var(--vp-border);
                border-right: 0;
                border-radius: 10px 0 0 10px;
                background: var(--vp-background);
            }
            :host([focused]) .box {
                border-color: var(--vp-accent);
                background: var(--vp-surface-raised);
            }
            .lens {
                --vp-icon-size: 16px;
                color: var(--vp-text-disabled);
            }
            input {
                flex: 1 1 0;
                min-width: 0;
                border: 0;
                outline: 0;
                font: inherit;
                font-size: 1.5rem;
                background: transparent;
                color: var(--vp-text-primary);
            }
            input::placeholder {
                color: var(--vp-text-disabled);
            }
            .clear {
                visibility: hidden;
            }
            :host([has-query]) .clear {
                visibility: visible;
            }
            .submit {
                width: 56px;
                flex: none;
                border-radius: 0 10px 10px 0;
                background: var(--vp-accent);
                color: var(--vp-accent-contrast);
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .submit vp-icon {
                --vp-icon-size: 20px;
            }
            .voice {
                margin-left: 10px;
            }
            .suggestions {
                position: absolute;
                top: 44px;
                left: 0;
                right: 56px;
                z-index: 50;
                padding: 6px 0;
                border: 1px solid var(--vp-border);
                border-radius: 10px;
                background: var(--vp-surface-raised);
                box-shadow: 0 12px 32px rgba(29, 28, 36, 0.14);
            }
        </style>
        <form id="form" role="search" on-submit="_onSubmit">
            <div class="box">
                <vp-icon class="lens" icon="search"></vp-icon>
                <input
                    id="input"
                    name="search_query"
                    type="text"
                    autocomplete="off"
                    autocorrect="off"
                    spellcheck="false"
                    placeholder$="[[_placeholder()]]"
                    aria-label$="[[_placeholder()]]"
                    role="combobox"
                    aria-expanded$="[[_bool(showSuggestions)]]"
                    aria-autocomplete="list"
                    on-input="_onInput"
                    on-keydown="_onKeyDown"
                    on-focus="_onFocus"
                    on-blur="_onBlur"
                />
                <vp-button class="clear" icon="close" variant="text" size="small" aria-text="[[_clearLabel()]]" on-vp-button-tap="_clear"></vp-button>
            </div>
            <button class="submit" id="submit" type="submit" aria-label$="[[_submitLabel()]]"><vp-icon icon="search"></vp-icon></button>
        </form>
        <vp-button class="voice" icon="mic" aria-text="[[_voiceLabel()]]" hidden$="[[!_voiceEnabled()]]"></vp-button>
        <div class="suggestions" role="listbox" hidden$="[[!showSuggestions]]" on-vp-suggestion-chosen="_onChosen" on-vp-suggestion-removed="_onRemoved">
            <template is="dom-repeat" items="[[suggestions]]" as="suggestion">
                <vp-suggestion suggestion="[[suggestion]]" query="[[suggestionsQuery]]" index="[[index]]" total="[[suggestions.length]]" selected="[[_isSelected(index, selectedIndex)]]"></vp-suggestion>
            </template>
        </div>
    `,
    properties: {
        query: { type: String, value: "", observer: "_queryChanged" },
        suggestions: { type: Array, value: () => [] },
        suggestionsQuery: String,
        selectedIndex: { type: Number, value: -1 },
        focused: { type: Boolean, value: false, reflectToAttribute: true },
        hasQuery: { type: Boolean, value: false, reflectToAttribute: true },
        showSuggestions: { type: Boolean, computed: "_shouldShow(focused, suggestions.length)" },
    },
    created() {
        this.__suggestRequest = 0;
    },
    attached() {
        this.__querySubscription = pubsub.subscribe(Topics.SEARCH_QUERY_CHANGED, (query) => {
            this.$.input.value = query;
            this.query = query;
        });
    },
    detached() {
        pubsub.unsubscribe(this.__querySubscription);
    },
    _bool(value) {
        return String(!!value);
    },
    _placeholder() {
        return msg("SEARCH_PLACEHOLDER");
    },
    _clearLabel() {
        return msg("SEARCH_CLEAR");
    },
    _submitLabel() {
        return msg("SEARCH_BUTTON");
    },
    _voiceLabel() {
        return msg("SEARCH_WITH_VOICE");
    },
    _voiceEnabled() {
        return flags.isEnabled("masthead_voice_button");
    },
    _shouldShow(focused, count) {
        return focused && count > 0;
    },
    _isSelected(index, selectedIndex) {
        return index === selectedIndex;
    },
    _queryChanged(query) {
        this.hasQuery = query.length > 0;
    },
    _onFocus() {
        this.focused = true;
    },
    _onBlur() {
        this.focused = false;
    },
    _onInput() {
        this.query = this.$.input.value;
        this.selectedIndex = -1;
        this._requestSuggestions(this.query);
    },
    async _requestSuggestions(query) {
        const requestId = ++this.__suggestRequest;
        if (!query.trim()) {
            this.suggestions = [];
            return;
        }
        const response = processResponse(await fetchJson("suggest", { query }));
        if (requestId !== this.__suggestRequest)
            return;
        const max = flags.getNumber("search_suggest_max", 10);
        this.suggestionsQuery = query;
        this.suggestions = mergeSuggestions(matchHistory(query), response.suggestions, max);
        logger.logTiming("suggest", { length: query.length, count: this.suggestions.length, bytes: response.responseBytes });
        window.dispatchEvent(new CustomEvent("vp-suggestions-updated", { detail: { query, count: this.suggestions.length } }));
    },
    _onKeyDown(event) {
        switch (event.key) {
            case "ArrowDown":
                event.preventDefault();
                this.selectedIndex = Math.min(this.suggestions.length - 1, this.selectedIndex + 1);
                break;
            case "ArrowUp":
                event.preventDefault();
                this.selectedIndex = Math.max(-1, this.selectedIndex - 1);
                break;
            case "Escape":
                this.suggestions = [];
                break;
            case "Enter":
                event.preventDefault();
                this._submit(this.selectedIndex >= 0 ? this.suggestions[this.selectedIndex].text : this.$.input.value);
                break;
        }
    },
    _onRemoved(event) {
        this.suggestions = this.suggestions.filter((suggestion) => suggestion.text !== event.detail.text);
    },
    _onChosen(event) {
        this._submit(event.detail.text);
    },
    _onSubmit(event) {
        event.preventDefault();
        this._submit(this.$.input.value);
    },
    _submit(text) {
        const query = text.trim();
        if (!query)
            return;
        this.__suggestRequest++;
        addToHistory(query);
        this.$.input.value = query;
        this.query = query;
        this.suggestions = [];
        this.$.input.blur();
        executeCommand({ navigate: { route: "search", params: { query, filter: "all" } } }, { source: this });
    },
    _clear() {
        this.$.input.value = "";
        this.query = "";
        this.suggestions = [];
        this.$.input.focus();
    },
});

Polymer({
    is: "vp-masthead",
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: flex;
                align-items: center;
                height: var(--vp-masthead-height);
                padding: 0 16px;
                gap: 16px;
                background: var(--vp-surface);
                border-bottom: 1px solid var(--vp-border);
                position: relative;
                z-index: 10;
            }
            .start {
                display: flex;
                align-items: center;
                gap: 12px;
                flex: none;
            }
            .logo {
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: 1.9rem;
                letter-spacing: -0.4px;
                color: var(--vp-text-primary);
            }
            .logo .word {
                font-weight: 400;
            }
            .logo .word b {
                font-weight: 800;
                color: var(--vp-accent);
            }
            .logo .mark {
                position: relative;
                width: 26px;
                height: 26px;
                border-radius: 50%;
                background: var(--vp-accent);
                overflow: hidden;
            }
            .logo .mark .tab {
                position: absolute;
                right: -6px;
                bottom: -6px;
                width: 18px;
                height: 18px;
                border-radius: 50%;
                background: var(--vp-highlight);
                box-shadow: 0 0 0 3px var(--vp-surface);
            }
            .center {
                flex: 1 1 0;
                display: flex;
                justify-content: center;
                min-width: 0;
            }
            .end {
                display: flex;
                align-items: center;
                gap: 4px;
                flex: none;
            }
            .notifications {
                position: relative;
            }
            .count {
                position: absolute;
                top: 0;
                right: 0;
                min-width: 16px;
                height: 16px;
                padding: 0 4px;
                border-radius: 4px;
                background: var(--vp-highlight);
                color: var(--vp-text-primary);
                font-size: 1rem;
                font-weight: 700;
                line-height: 16px;
                text-align: center;
            }
        </style>
        <div class="start">
            <vp-button icon="menu" variant="text" aria-text="[[_label('GUIDE_MENU')]]" on-vp-button-tap="_toggleGuide"></vp-button>
            <a class="logo" href="/" aria-label="VideoPortal home" on-click="_goHome"
                ><span class="mark"><span class="tab"></span></span><span class="word">video<b>portal</b></span></a
            >
        </div>
        <div class="center"><vp-searchbox id="searchbox"></vp-searchbox></div>
        <div class="end">
            <vp-button icon="create" label="Upload" size="small" aria-text="[[_label('CREATE')]]"></vp-button>
            <div class="notifications">
                <vp-button icon="bell" variant="text" aria-text="[[_notifications(notificationCount)]]"></vp-button>
                <span class="count" hidden$="[[!notificationCount]]">[[notificationCount]]</span>
            </div>
            <vp-button class="account" icon="avatar" variant="text" aria-text="[[_label('ACCOUNT')]]"></vp-button>
        </div>
    `,
    properties: {
        notificationCount: { type: Number, value: () => flags.getNumber("masthead_notifications_count", 0) },
    },
    _label(id) {
        return msg(id);
    },
    _notifications(count) {
        return msg("NOTIFICATIONS", { count });
    },
    _toggleGuide() {
        pubsub.publish(Topics.GUIDE_TOGGLED);
    },
    _goHome(event) {
        event.preventDefault();
        executeCommand({ navigate: { route: "home", params: {} } }, { source: this });
    },
});
