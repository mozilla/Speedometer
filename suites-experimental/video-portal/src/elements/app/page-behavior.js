import { RendererBehavior } from "../../behaviors/renderer-behavior.js";
import { logger } from "../../core/logging.js";

// Pages are kept alive by the page manager and only hidden when another page
// is shown, so going back to one only updates it.
const PageBehaviorImpl = {
    properties: {
        response: { type: Object, observer: "_pageResponseChanged" },
        active: { type: Boolean, value: false, reflectToAttribute: true, observer: "_activeChanged" },
        savedScrollTop: { type: Number, value: 0 },
    },

    _pageResponseChanged(response, previous) {
        if (!response)
            return;
        if (this.responseChanged)
            this.responseChanged(response, previous);
        if (response.rootVe)
            logger.graft([response.rootVe]);
    },

    _activeChanged(active) {
        this.hidden = !active;
        if (this.activeChanged)
            this.activeChanged(active);
    },
};

export const PageBehavior = [RendererBehavior, PageBehaviorImpl];
