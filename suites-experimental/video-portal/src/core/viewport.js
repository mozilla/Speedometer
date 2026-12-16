import { flags } from "./flags.js";
import { Topics, pubsub } from "./pubsub.js";

// Viewport services: lazy image loading through one shared
// IntersectionObserver, and scroll-driven continuation triggers.
//
// Triggers check their position on every scroll event of the page scroller
// instead of using an IntersectionObserver: an observer reports after the next
// rendering update, and loading more items must start from the scroll event.

let imageObserver = null;
const pendingImages = new WeakMap();

export function observeImage(element, load) {
    if (!imageObserver) {
        const margin = flags.getNumber("image_lazy_load_margin_px", 600);
        imageObserver = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting)
                        continue;
                    const callback = pendingImages.get(entry.target);
                    pendingImages.delete(entry.target);
                    imageObserver.unobserve(entry.target);
                    if (callback)
                        callback();
                }
            },
            { rootMargin: `${margin}px 0px` }
        );
    }
    pendingImages.set(element, load);
    imageObserver.observe(element);
}

export function unobserveImage(element) {
    if (imageObserver && pendingImages.has(element)) {
        pendingImages.delete(element);
        imageObserver.unobserve(element);
    }
}

class ScrollService {
    #scroller = null;
    #triggers = new Set();
    #maxDepth = 0;
    #lastTop = 0;
    #onScroll = () => this.check();

    attach(scroller) {
        if (this.#scroller)
            this.#scroller.removeEventListener("scroll", this.#onScroll);
        this.#scroller = scroller;
        scroller.addEventListener("scroll", this.#onScroll, { passive: true });
    }

    get scroller() {
        return this.#scroller;
    }

    get scrollTop() {
        return this.#scroller ? this.#scroller.scrollTop : 0;
    }

    scrollTo(top) {
        if (this.#scroller)
            this.#scroller.scrollTo({ top, behavior: "instant" });
    }

    addTrigger(element, callback) {
        const trigger = { element, callback, fired: false };
        this.#triggers.add(trigger);
        return () => this.#triggers.delete(trigger);
    }

    check() {
        if (!this.#scroller)
            return;
        const top = this.#scroller.scrollTop;
        const viewportBottom = this.#scroller.getBoundingClientRect().bottom;
        const margin = flags.getNumber("continuation_trigger_margin_px", 800);
        if (top > this.#maxDepth)
            this.#maxDepth = top;
        const direction = top >= this.#lastTop ? "down" : "up";
        this.#lastTop = top;
        for (const trigger of [...this.#triggers]) {
            if (trigger.fired || !trigger.element.isConnected)
                continue;
            const rect = trigger.element.getBoundingClientRect();
            if (rect.height === 0 && rect.width === 0)
                continue;
            if (rect.top - margin <= viewportBottom) {
                trigger.fired = true;
                trigger.callback();
            }
        }
        pubsub.publish(Topics.LAYOUT_CHANGED, { scrollTop: top, direction, maxDepth: this.#maxDepth });
    }
}

export const scrollService = new ScrollService();
