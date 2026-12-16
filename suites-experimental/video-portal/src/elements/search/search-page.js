import { Polymer, html } from "../../polymer.js";
import { ItemListBehavior } from "../../behaviors/item-list-behavior.js";
import { PageBehavior } from "../app/page-behavior.js";
import { msg } from "../../core/i18n.js";
import { Topics, pubsub } from "../../core/pubsub.js";

Polymer({
    is: "vp-search-page",
    behaviors: [PageBehavior, ItemListBehavior],
    _template: html`
        <style include="vp-shared-styles">
            :host {
                display: block;
                max-width: 1096px;
                margin: 0 auto;
                padding: 0 24px 24px;
            }
            .header {
                position: sticky;
                top: 0;
                z-index: 2;
                background: var(--vp-surface);
            }
            .summary {
                font-size: 1.2rem;
                color: var(--vp-text-secondary);
                padding-bottom: 4px;
            }
            .refinements {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
                margin: 8px 0;
            }
        </style>
        <div class="header">
            <vp-chip-cloud chips="[[chips]]" label="[[_filtersLabel()]]"></vp-chip-cloud>
            <div class="summary">[[_summary(response.estimatedResults)]]</div>
        </div>
        <div id="items"></div>
        <div class="refinements" hidden$="[[isEmpty(refinements)]]">
            <template is="dom-repeat" items="[[refinements]]" as="refinement">
                <a class="chip-like" href$="[[_refinementHref(refinement)]]" on-click="_onRefinement">[[refinement]]</a>
            </template>
        </div>
    `,
    properties: {
        chips: Array,
        refinements: Array,
    },
    created() {
        this.minSyncItems = 1;
    },
    attached() {
        this.__headerSubscription = pubsub.subscribe("header:search-results", (header) => {
            this.chips = header.chips;
        });
    },
    detached() {
        pubsub.unsubscribe(this.__headerSubscription);
    },
    responseChanged(response) {
        this.chips = response.header.chips;
        this.refinements = response.refinements;
        this.setItems(response.contents.sections);
        pubsub.publish(Topics.SEARCH_QUERY_CHANGED, response.query);
    },
    _filtersLabel() {
        return msg("FILTERS");
    },
    _summary(estimated) {
        return estimated ? msg("RESULTS_FOR", { count: Number(estimated) }) : "";
    },
    _refinementHref(refinement) {
        return `/results?search_query=${encodeURIComponent(refinement)}`;
    },
    _onRefinement(event) {
        event.preventDefault();
        this.executeItemCommand({ navigate: { route: "search", params: { query: event.model.refinement } } });
    },
});
