import { wrap } from "@polymer/polymer/lib/utils/wrap.js";

// Renders a small array (badges, overlays, chapters) as one component per
// entry, reusing the components already in the container. Cheaper than a
// dom-repeat, which creates a template instance class per repeater.
export const ArrayStamperBehavior = {
    stampArray(container, items, tag, assign) {
        const host = wrap(container);
        let elements = container.__stampedElements;
        if (!elements) {
            elements = [];
            container.__stampedElements = elements;
        }
        const list = items ?? [];
        for (let i = 0; i < list.length; i++) {
            let element = elements[i];
            if (!element) {
                element = document.createElement(tag);
                assign(element, list[i], i);
                host.appendChild(element);
                elements.push(element);
            } else {
                assign(element, list[i], i);
            }
        }
        while (elements.length > list.length)
            host.removeChild(elements.pop());
        return elements;
    },
};
