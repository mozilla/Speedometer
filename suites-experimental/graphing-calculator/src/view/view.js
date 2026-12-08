// A small binding-based view layer. Every store change walks the whole view
// tree and re-reads each binding; only bindings whose value changed touch
// the DOM. Cheap per binding, but the walk itself grows with the tree, which
// is how calculator-style apps with hand-rolled view layers behave.

const UNSET = Symbol("unset");

export class View {
    node = null;
    children = [];
    bindings = [];

    constructor(props = {}) {
        this.props = props;
    }

    build() {
        throw new Error("View subclasses build their node");
    }

    mount(parent, before = null) {
        this.node = this.build();
        parent.insertBefore(this.node, before);
        this.didMount?.();
        this.update();
        return this;
    }

    unmount() {
        for (const child of this.children)
            child.willUnmount?.();
        this.willUnmount?.();
        this.node.remove();
    }

    child(view, parent, before = null) {
        this.children.push(view);
        view.mount(parent, before);
        return view;
    }

    bind(read, write) {
        this.bindings.push({ read, write, last: UNSET });
    }

    text(node, read) {
        this.bind(read, (value) => {
            node.textContent = value;
        });
    }

    html(node, read) {
        this.bind(read, (value) => {
            node.innerHTML = value;
        });
    }

    attr(node, name, read) {
        this.bind(read, (value) => {
            if (value === null || value === false)
                node.removeAttribute(name);
            else
                node.setAttribute(name, value === true ? "" : value);
        });
    }

    toggleClass(node, name, read) {
        this.bind(
            () => !!read(),
            (value) => node.classList.toggle(name, value)
        );
    }

    style(node, property, read) {
        this.bind(read, (value) => {
            if (property.startsWith("--"))
                node.style.setProperty(property, value);
            else
                node.style[property] = value;
        });
    }

    shown(node, read) {
        this.bind(
            () => !!read(),
            (value) => {
                node.hidden = !value;
            }
        );
    }

    update() {
        for (const binding of this.bindings) {
            const value = binding.read();
            if (value !== binding.last) {
                binding.last = value;
                binding.write(value);
            }
        }
        for (const child of this.children)
            child.update();
    }
}

// Keyed children of an existing container, kept in the order `items()` gives.
export class KeyedList extends View {
    #views = new Map();

    constructor(container, items, key, create) {
        super();
        this.node = container;
        this.items = items;
        this.key = key;
        this.create = create;
    }

    // The container already exists; mounting just renders the items.
    mount() {
        this.update();
        return this;
    }

    update() {
        const items = this.items();
        const keep = new Set(items.map(this.key));
        for (const [key, view] of this.#views) {
            if (!keep.has(key)) {
                view.unmount();
                this.#views.delete(key);
            }
        }
        const ordered = [];
        let cursor = this.node.firstChild;
        for (const item of items) {
            const key = this.key(item);
            let view = this.#views.get(key);
            if (!view) {
                view = this.create(item);
                this.#views.set(key, view);
                view.mount(this.node, cursor);
            } else if (view.node !== cursor) {
                this.node.insertBefore(view.node, cursor);
            } else {
                cursor = cursor.nextSibling;
            }
            if (view.node === cursor)
                cursor = cursor.nextSibling;
            ordered.push(view);
        }
        this.children = ordered;
        super.update();
    }

    viewFor(key) {
        return this.#views.get(key);
    }
}

export function el(tag, className, attributes) {
    const node = document.createElement(tag);
    if (className)
        node.className = className;
    if (attributes) {
        for (const [name, value] of Object.entries(attributes))
            node.setAttribute(name, value);
    }

    return node;
}
