// Experiment flags, delivered the way large sites inline them into the page:
// one serialized string that is parsed at startup and then read through typed
// getters from all over the code base.

const SERIALIZED_FLAGS = [
    "lazy_list_initial_chunk=6",
    "lazy_list_chunk_size=4",
    "lazy_list_max_chunks_per_slice=3",
    "continuation_trigger_margin_px=800",
    "continuation_retry_limit=2",
    "search_suggest_max=10",
    "search_suggest_highlight=true",
    "search_snippet_highlight=true",
    "search_snippet_max_runs=24",
    "search_inline_chapters=true",
    "search_shorts_shelf=true",
    "thumbnail_hover_overlays=true",
    "thumbnail_resume_progress=true",
    "thumbnail_target_width_ratio=1.5",
    "image_lazy_load_margin_px=600",
    "image_fade_in=true",
    "rich_grid_min_item_width=246",
    "rich_grid_max_items_per_row=4",
    "rich_grid_gutter_px=16",
    "horizontal_list_arrow_buttons=true",
    "comments_line_clamp=4",
    "comments_show_creator_heart=true",
    "comments_reply_page_size=10",
    "comments_sort_menu=true",
    "description_collapsed_lines=3",
    "description_linkify=true",
    "description_hashtags=true",
    "watch_related_chips=true",
    "watch_related_lockup_layout=compact",
    "watch_player_chrome=true",
    "watch_player_chapters_bar=true",
    "watch_like_count_animation=false",
    "watch_reuse_page=true",
    "channel_header_banner=true",
    "channel_header_links_count=2",
    "channel_tabs_overflow_menu=true",
    "channel_home_shelves=true",
    "logging_impressions=true",
    "logging_impression_threshold=0.5",
    "logging_batch_size=40",
    "logging_flush_priority=low",
    "logging_checksum=true",
    "logging_interaction_events=true",
    "logging_graft_events=true",
    "navigation_response_cache_size=12",
    "navigation_cache_back_forward=true",
    "navigation_marks=true",
    "network_client_name=WEB_PORTAL",
    "network_client_version=2.20261216.01.00",
    "network_request_compression=false",
    "network_attach_screen_info=true",
    "entity_store_batch_notifications=true",
    "tooltips_enabled=true",
    "menus_lazy_popup=true",
    "accessibility_labels=true",
    "i18n_compact_numbers=true",
    "i18n_relative_dates=true",
    "masthead_voice_button=true",
    "masthead_notifications_count=9",
    "guide_mini_below_px=1312",
    "guide_subscriptions_count=7",
    "experiment_kiosk=false",
    "experiment_new_comment_composer=true",
    "experiment_rounded_thumbnails=true",
    "experiment_compact_metadata=false",
].join("&");

class FlagSet {
    #values = new Map();
    #reads = new Map();

    constructor(serialized) {
        for (const entry of serialized.split("&")) {
            const separator = entry.indexOf("=");
            if (separator <= 0)
                throw new Error(`Malformed flag entry "${entry}"`);
            this.#values.set(entry.slice(0, separator), parseValue(decodeURIComponent(entry.slice(separator + 1))));
        }
    }

    #read(name) {
        this.#reads.set(name, (this.#reads.get(name) ?? 0) + 1);
        return this.#values.get(name);
    }

    isEnabled(name) {
        return this.#read(name) === true;
    }

    getNumber(name, fallback) {
        const value = this.#read(name);
        return typeof value === "number" ? value : fallback;
    }

    getString(name, fallback) {
        const value = this.#read(name);
        return value === undefined ? fallback : String(value);
    }

    override(name, value) {
        this.#values.set(name, value);
    }

    get readCounts() {
        return this.#reads;
    }
}

function parseValue(raw) {
    if (raw === "true")
        return true;
    if (raw === "false")
        return false;
    if (/^-?\d+(\.\d+)?$/.test(raw))
        return Number(raw);
    return raw;
}

export const flags = new FlagSet(SERIALIZED_FLAGS);
