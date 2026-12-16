import { Polymer, html, wrap } from "../../polymer.js";
import { executeCommand } from "../../core/commands.js";
import { flags } from "../../core/flags.js";
import { iconPath } from "../../core/icons.js";
import { buildUrl } from "../../core/router.js";
import { observeImage, unobserveImage } from "../../core/viewport.js";

Polymer({
    is: "vp-icon",
    _template: html`
        <style>
            :host {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: var(--vp-icon-size, 24px);
                height: var(--vp-icon-size, 24px);
                flex: none;
                fill: currentColor;
                color: inherit;
            }
            svg {
                width: 100%;
                height: 100%;
                display: block;
                pointer-events: none;
            }
        </style>
        <svg viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet" focusable="false" aria-hidden="true"><path d$="[[_path(icon)]]"></path></svg>
    `,
    properties: {
        icon: String,
    },
    _path(icon) {
        return icon ? iconPath(icon) : "";
    },
});

Polymer({
    is: "vp-image",
    _template: html`
        <style>
            :host {
                display: block;
                overflow: hidden;
                background: var(--vp-image-placeholder, rgba(0, 0, 0, 0.06));
            }
            img {
                display: block;
                width: 100%;
                height: 100%;
                object-fit: cover;
                opacity: 0;
                transition: opacity 0.2s;
            }
            img.loaded {
                opacity: 1;
            }
            :host([no-fade]) img {
                opacity: 1;
                transition: none;
            }
        </style>
        <img id="img" alt$="[[alt]]" draggable="false" on-load="_onLoad" />
    `,
    properties: {
        image: { type: Object, observer: "_imageChanged" },
        alt: { type: String, value: "" },
        eager: { type: Boolean, value: false },
    },
    attached() {
        this._requestLoad();
    },
    detached() {
        unobserveImage(this);
    },
    _imageChanged() {
        this.$.img.classList.remove("loaded");
        if (this.isConnected)
            this._requestLoad();
    },
    _requestLoad() {
        const url = this.image && this.image.best ? this.image.best.url : "";
        if (!url) {
            this.$.img.removeAttribute("src");
            return;
        }
        if (this.eager || this.__loadedOnce) {
            this._assign(url);
            return;
        }
        observeImage(this, () => this._assign(url));
    },
    _assign(url) {
        this.__loadedOnce = true;
        if (this.$.img.getAttribute("src") !== url)
            this.$.img.src = url;
    },
    _onLoad() {
        if (flags.isEnabled("image_fade_in"))
            this.$.img.classList.add("loaded");
    },
});

// Renders formatted text runs. Runs with a command become links; clicks on
// them are delegated to the host.
Polymer({
    is: "vp-formatted-string",
    properties: {
        text: { type: Object, observer: "_textChanged" },
        // Plain string alternative to `text`.
        simple: { type: String, observer: "_simpleChanged" },
        linkClass: { type: String, value: "vp-link" },
    },
    listeners: {
        click: "_onClick",
    },
    created() {
        this.__commands = [];
    },
    _simpleChanged(value) {
        if (value !== undefined && value !== null)
            this._render([{ text: value }]);
    },
    _textChanged(text) {
        if (!text) {
            this._render([]);
            return;
        }
        this._render(text.runs ?? [{ text: text.text ?? "" }]);
    },
    _render(runs) {
        const host = wrap(this);
        this.__commands = [];
        if (runs.length === 1 && !runs[0].command && !runs[0].bold && !runs[0].italic) {
            host.textContent = runs[0].text;
            this.toggleAttribute("is-empty", !runs[0].text);
            return;
        }
        host.textContent = "";
        const fragment = document.createDocumentFragment();
        runs.forEach((run, index) => {
            let node;
            if (run.command) {
                node = document.createElement("a");
                node.className = this.linkClass;
                node.dataset.run = String(index);
                if (run.command.navigate) {
                    node.href = buildUrl(run.command.navigate.route, run.command.navigate.params);
                } else if (run.command.openUrl) {
                    node.href = run.command.openUrl.url;
                    node.rel = "nofollow";
                }
                this.__commands[index] = run.command;
            } else if (run.bold || run.italic) {
                node = document.createElement("span");
            } else {
                fragment.appendChild(document.createTextNode(run.text));
                return;
            }
            if (run.bold)
                node.classList.add("bold");
            if (run.italic)
                node.classList.add("italic");
            node.textContent = run.text;
            fragment.appendChild(node);
        });
        host.appendChild(fragment);
        this.toggleAttribute("is-empty", runs.length === 0);
    },
    _onClick(event) {
        const anchor = event.target.closest ? event.target.closest("a[data-run]") : null;
        if (!anchor)
            return;
        const command = this.__commands[Number(anchor.dataset.run)];
        if (!command)
            return;
        event.preventDefault();
        event.stopPropagation();
        executeCommand(command, { source: this });
    },
});

Polymer({
    is: "vp-badge",
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: inline-flex;
            }
            .badge {
                display: inline-flex;
                align-items: center;
                height: 18px;
                padding: 0 6px;
                border: 1px solid var(--vp-divider-strong);
                border-radius: 4px;
                background: transparent;
                color: var(--vp-text-secondary);
                font-size: 1.1rem;
                font-weight: 700;
                line-height: 16px;
                letter-spacing: 0.4px;
                text-transform: uppercase;
            }
            :host([kind="live"]) .badge {
                border-color: var(--vp-highlight);
                color: var(--vp-highlight);
            }
            :host([kind="verified"]) .badge {
                border: 0;
                padding: 0;
            }
        </style>
        <div class="badge" aria-label$="[[label]]">
            <vp-icon icon="[[icon]]" style="--vp-icon-size: 14px" hidden$="[[!icon]]"></vp-icon>
            <span>[[label]]</span>
        </div>
    `,
    properties: {
        label: String,
        icon: { type: String, value: "" },
        kind: { type: String, reflectToAttribute: true },
    },
});

Polymer({
    is: "vp-spinner",
    _template: html`
        <style>
            :host {
                display: inline-block;
                width: 32px;
                height: 32px;
            }
            .ring {
                width: 100%;
                height: 100%;
                border-radius: 50%;
                border: 3px solid rgba(0, 0, 0, 0.1);
                border-top-color: var(--vp-text-secondary);
            }
            :host([active]) .ring {
                animation: spin 1s linear infinite;
            }
            @keyframes spin {
                to {
                    transform: rotate(360deg);
                }
            }
        </style>
        <div class="ring" role="progressbar" aria-label="Loading"></div>
    `,
    properties: {
        active: { type: Boolean, reflectToAttribute: true, value: false },
    },
});

// A tooltip for its previous sibling, created on first hover.
Polymer({
    is: "vp-tooltip",
    _template: html`
        <style>
            :host {
                position: absolute;
                z-index: 10;
                pointer-events: none;
            }
            .bubble {
                padding: 8px;
                border-radius: 4px;
                background: rgba(97, 97, 97, 0.92);
                color: #fff;
                font-size: 1.2rem;
                white-space: nowrap;
                opacity: 0;
                transition: opacity 0.1s;
            }
            :host([visible]) .bubble {
                opacity: 1;
            }
        </style>
        <div class="bubble" role="tooltip">[[text]]</div>
    `,
    properties: {
        text: String,
        visible: { type: Boolean, reflectToAttribute: true, value: false },
    },
});

export const TooltipBehavior = {
    properties: {
        tooltip: String,
    },
    listeners: {
        mouseenter: "_showTooltip",
        mouseleave: "_hideTooltip",
    },
    _showTooltip() {
        if (!this.tooltip || !flags.isEnabled("tooltips_enabled"))
            return;
        if (!this.__tooltip) {
            this.__tooltip = document.createElement("vp-tooltip");
            wrap(this.root ?? this).appendChild(this.__tooltip);
        }
        this.__tooltip.text = this.tooltip;
        this.__tooltip.visible = true;
    },
    _hideTooltip() {
        if (this.__tooltip)
            this.__tooltip.visible = false;
    },
};

Polymer({
    is: "vp-button",
    behaviors: [TooltipBehavior],
    _template: html`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: inline-flex;
                position: relative;
            }
            :host([stretch]) .button {
                width: 100%;
            }
            .label:empty {
                display: none;
            }
        </style>
        <button id="button" class$="[[_classes(variant, size, iconOnly)]]" aria-label$="[[_ariaLabel(ariaText, label)]]" aria-pressed$="[[_pressed(toggled, toggleable)]]" disabled$="[[disabled]]" on-click="_onClick">
            <vp-icon class="icon" icon="[[_icon(icon, toggledIcon, toggled)]]" hidden$="[[!icon]]"></vp-icon>
            <span class="label">[[_label(label, toggledLabel, toggled)]]</span>
        </button>
    `,
    properties: {
        icon: { type: String, value: "" },
        toggledIcon: String,
        label: String,
        toggledLabel: String,
        ariaText: String,
        variant: { type: String, value: "tonal" },
        size: { type: String, value: "" },
        disabled: { type: Boolean, value: false },
        toggleable: { type: Boolean, value: false },
        toggled: { type: Boolean, value: false, notify: true, reflectToAttribute: true },
        command: Object,
        ve: Object,
        iconOnly: { type: Boolean, computed: "_isIconOnly(icon, label)" },
    },
    _isIconOnly(icon, label) {
        return !!icon && !label;
    },
    _classes(variant, size, iconOnly) {
        return ["button", variant, size, iconOnly ? "icon-only" : ""].filter(Boolean).join(" ");
    },
    _ariaLabel(ariaText, label) {
        return ariaText || label || "";
    },
    _pressed(toggled, toggleable) {
        return toggleable ? String(!!toggled) : null;
    },
    _icon(icon, toggledIcon, toggled) {
        return toggled && toggledIcon ? toggledIcon : icon;
    },
    _label(label, toggledLabel, toggled) {
        return toggled && toggledLabel ? toggledLabel : label ?? "";
    },
    _onClick(event) {
        event.stopPropagation();
        if (this.toggleable)
            this.toggled = !this.toggled;
        if (this.command)
            executeCommand(this.command, { ve: this.ve, source: this });
        this.dispatchEvent(new CustomEvent("vp-button-tap", { bubbles: true, composed: true, detail: { toggled: this.toggled } }));
    },
});
