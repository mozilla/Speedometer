import { Polymer, html, wrap } from "../../polymer.js";
import { PageBehavior } from "../app/page-behavior.js";
import { flags } from "../../core/flags.js";
import { logger } from "../../core/logging.js";
import { pickSource } from "../../core/response-processor.js";

const TWO_COLUMN_MIN_WIDTH = 1000;

// The watch page is reused from one video to the next: a new response only
// updates the components that are already there. Below 1000px the related
// list moves out of the second column to sit between the description and the
// comments.
Polymer({
    is: "vp-watch-page",
    behaviors: [PageBehavior],
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
                padding: 20px;
            }
            .columns {
                display: flex;
                gap: 20px;
                max-width: 1600px;
                margin: 0 auto;
            }
            #primary {
                flex: 1 1 0;
                min-width: 0;
            }
            #secondary {
                width: 380px;
                flex: none;
            }
            :host(:not([two-columns])) #secondary {
                display: none;
            }
            #below {
                margin-top: 20px;
            }
        </style>
        <div class="columns">
            <div id="primary">
                <vp-player-shell id="player" data="[[player]]"></vp-player-shell>
                <vp-watch-metadata id="metadata" data="[[primary]]" now-seconds="[[nowSeconds]]"></vp-watch-metadata>
                <div id="below"></div>
                <vp-comments id="comments" continuation="[[comments]]"></vp-comments>
            </div>
            <div id="secondary">
                <vp-related id="related" data="[[secondary]]"></vp-related>
            </div>
        </div>
    `,
    properties: {
        player: Object,
        primary: Object,
        secondary: Object,
        comments: Object,
        owner: Object,
        nowSeconds: Number,
        twoColumns: { type: Boolean, value: false, reflectToAttribute: true },
    },
    activeChanged(active) {
        if (active && this.response)
            this._updateLayout();
    },
    responseChanged(response) {
        if (!flags.isEnabled("watch_reuse_page") && this.primary)
            this.comments = null;
        this._updateLayout();
        response.primary.owner.avatar.best = pickSource(response.primary.owner.avatar, 40);
        this.owner = response.primary.owner;
        this.nowSeconds = response.context.serverNow;
        this.player = response.player;
        this.primary = response.primary;
        this.secondary = response.secondary;
        this.comments = response.comments;
        logger.graft([response.primary.ve]);
    },
    _updateLayout() {
        const twoColumns = this.offsetWidth >= TWO_COLUMN_MIN_WIDTH;
        if (twoColumns === this.twoColumns && this.__layoutApplied)
            return;
        this.__layoutApplied = true;
        this.twoColumns = twoColumns;
        const related = this.$.related;
        const destination = twoColumns ? this.$.secondary : this.$.below;
        if (wrap(related).parentNode !== destination)
            wrap(destination).appendChild(related);
    },
});
