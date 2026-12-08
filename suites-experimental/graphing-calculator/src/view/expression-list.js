// The expression list: one row per expression, each a small tree of views
// (gutter, math field, slider, evaluation, list preview, error).

import { View, KeyedList, el } from "./view.js";
import { parse, ParseError } from "../math/parse.js";
import { typeset, sizeBrackets, formatNumber } from "../math/typeset.js";

const ICONS = {
    curve: (c) => `<svg viewBox="0 0 24 24" class="icon-svg"><path d="M2 17 C 7 2, 11 2, 13 12 S 19 22, 22 7" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/></svg>`,
    implicit: (c) => `<svg viewBox="0 0 24 24" class="icon-svg"><ellipse cx="12" cy="12" rx="9" ry="6" fill="none" stroke="${c}" stroke-width="3"/></svg>`,
    points: (c) => `<svg viewBox="0 0 24 24" class="icon-svg"><circle cx="6" cy="16" r="3" fill="${c}"/><circle cx="12" cy="9" r="3" fill="${c}"/><circle cx="18" cy="14" r="3" fill="${c}"/></svg>`,
    hidden: () => '<svg viewBox="0 0 24 24" class="icon-svg"><circle cx="12" cy="12" r="8" fill="none" stroke="#b5b5b5" stroke-width="2"/></svg>',
    error: () => '<svg viewBox="0 0 24 24" class="icon-svg"><path d="M12 3 L22 20 H2 Z" fill="#e2694a"/><rect x="11" y="9" width="2" height="6" fill="#fff"/><rect x="11" y="16.5" width="2" height="2" fill="#fff"/></svg>',
    none: () => "",
};

function iconType(expression, result) {
    if (!result)
        return "none";
    if (result.error)
        return "error";
    switch (result.kind) {
        case "explicit-x":
        case "explicit-y":
        case "polar":
            return expression.hidden ? "hidden" : "curve";
        case "implicit":
            return expression.hidden ? "hidden" : "implicit";
        case "point":
        case "point-list":
            return expression.hidden ? "hidden" : "points";
    }
    return "none";
}

class IconView extends View {
    build() {
        const node = el("button", "expr-icon", { type: "button" });
        const { row } = this.props;
        this.attr(node, "aria-label", () => `${row.expression().hidden ? "Show" : "Hide"} row ${row.position()}`);
        this.html(node, () => {
            const e = row.expression();
            const type = iconType(e, row.result());
            return ICONS[type](e.color);
        });
        node.addEventListener("click", () => this.props.store.dispatch({ type: "toggle-hidden", id: row.id }));
        return node;
    }
}

class PlayButtonView extends View {
    build() {
        const node = el("button", "expr-play", { type: "button" });
        const { row, store } = this.props;
        const name = () => /^\s*([a-zA-Z])/.exec(row.expression().text)?.[1] ?? "";
        this.shown(node, () => row.expression().slider);
        this.toggleClass(node, "is-playing", () => store.state.playingId === row.id);
        this.attr(node, "aria-label", () => `${store.state.playingId === row.id ? "Stop" : "Animate"} ${name()}`);
        this.text(node, () => store.state.playingId === row.id ? "❚❚" : "▶");
        node.addEventListener("click", () => this.props.onPlay(row.id));
        return node;
    }
}

class GutterView extends View {
    build() {
        const node = el("div", "expr-gutter");
        const index = el("span", "expr-index");
        node.append(index);
        this.text(index, () => String(this.props.row.position()));
        this.toggleClass(node, "is-selected", () => this.props.row.selected());
        return node;
    }
    didMount() {
        this.child(new IconView(this.props), this.node);
        this.child(new PlayButtonView(this.props), this.node);
    }
}

class CursorView extends View {
    build() {
        const node = el("span", "math-cursor");
        this.shown(node, () => this.props.row.selected());
        return node;
    }
}

class MathFieldView extends View {
    build() {
        const node = el("div", "math-field");
        const { row } = this.props;
        this.input = el("textarea", "math-input", { autocapitalize: "off", autocomplete: "off", spellcheck: "false", tabindex: "0", rows: "1" });
        this.root = el("span", "math-root");
        node.append(this.input, this.root);
        this.attr(this.input, "aria-label", () => `Formula ${row.position()}`);
        this.toggleClass(node, "is-empty", () => row.expression().text === "");
        // Typeset whenever the text changes, then size brackets from layout.
        this.bind(
            () => row.expression().text,
            (text) => {
                let ast = null;
                try {
                    ast = parse(text, this.props.store.userFunctions());
                } catch (error) {
                    if (!(error instanceof ParseError))
                        throw error;
                }
                this.root.innerHTML = typeset(ast, text);
                sizeBrackets(this.root);
            }
        );
        // Keeps the end of a long expression in view while typing.
        this.bind(
            () => row.selected() && row.expression().text,
            (active) => {
                if (active === false)
                    return;
                const field = node.getBoundingClientRect();
                const content = this.root.getBoundingClientRect();
                node.scrollLeft = Math.max(0, content.width - field.width + 24);
                this.cursor.node.style.left = `${Math.min(content.width, field.width - 8) + 10}px`;
            }
        );
        this.input.addEventListener("keydown", (event) => this.props.onKey(row.id, event));
        node.addEventListener("mousedown", () => this.props.store.dispatch({ type: "select", id: row.id }));
        return node;
    }
    didMount() {
        this.cursor = this.child(new CursorView(this.props), this.node);
    }
}

class SliderView extends View {
    build() {
        const node = el("div", "expr-slider");
        const { row } = this.props;
        const min = el("span", "slider-bound");
        this.track = el("div", "slider-track", { role: "slider" });
        const fill = el("div", "slider-fill");
        const thumb = el("div", "slider-thumb");
        this.track.append(fill, thumb);
        const max = el("span", "slider-bound");
        node.append(min, this.track, max);
        const slider = () => row.expression().slider;
        const fraction = () => {
            const s = slider();
            const value = Number(/=\s*(-?[\d.]+)/.exec(row.expression().text)?.[1] ?? 0);
            return s ? (value - s.min) / (s.max - s.min) : 0;
        };
        this.shown(node, slider);
        this.html(min, () => slider() ? typeset({ type: "num", value: slider().min, text: formatNumber(slider().min) }) : "");
        this.html(max, () => slider() ? typeset({ type: "num", value: slider().max, text: formatNumber(slider().max) }) : "");
        this.style(thumb, "left", () => `${(100 * fraction()).toFixed(2)}%`);
        this.style(fill, "width", () => `${(100 * fraction()).toFixed(2)}%`);
        this.attr(this.track, "aria-valuenow", () => /=\s*(-?[\d.]+)/.exec(row.expression().text)?.[1] ?? null);
        this.track.addEventListener("mousedown", (event) => this.props.onSliderDown(row.id, this.track, event));
        return node;
    }
}

class EvaluationView extends View {
    build() {
        const node = el("div", "expr-eval");
        const value = el("span", "expr-eval-value");
        node.append(value);
        const { row } = this.props;
        const shown = () => {
            const r = row.result();
            return r && !r.error && r.kind === "value" && r.value !== undefined;
        };
        this.shown(node, shown);
        this.html(value, () => shown() ? `<span class="mo mo-rel">=</span>${typeset({ type: "num", value: row.result().value, text: formatNumber(row.result().value) })}` : "");
        return node;
    }
}

class ListPreviewView extends View {
    build() {
        const node = el("div", "expr-list-preview");
        const { row } = this.props;
        const preview = () => {
            const r = row.result();
            return r && !r.error && r.preview ? r.preview : null;
        };
        this.shown(node, preview);
        for (let i = 0; i < 10; i++) {
            const chip = el("span", "list-chip");
            node.append(chip);
            this.shown(chip, () => preview() && i < preview().length);
            this.text(chip, () => preview() && i < preview().length ? formatNumber(preview()[i]) : "");
        }
        const more = el("span", "list-more");
        node.append(more);
        this.text(more, () => preview() ? `${row.result().length} element list` : "");
        return node;
    }
}

class ErrorView extends View {
    build() {
        const node = el("div", "expr-error", { role: "status" });
        const { row } = this.props;
        this.shown(node, () => row.result()?.error && !row.selected());
        this.text(node, () => row.result()?.error ?? "");
        return node;
    }
}

// Under the selected row: which defined names it reads and how many rows read it.
class UsageView extends View {
    build() {
        const node = el("div", "expr-usage");
        const reads = el("span", "expr-usage-reads");
        const readers = el("span", "expr-usage-readers");
        node.append(reads, readers);
        const { row, store } = this.props;
        const usage = () => row.selected() ? store.usage(row.id) : null;
        this.shown(node, () => {
            const u = usage();
            return u && (u.reads.length || u.readers);
        });
        this.text(reads, () => {
            const u = usage();
            return u?.reads.length ? `uses ${u.reads.join(", ")}` : "";
        });
        this.text(readers, () => {
            const u = usage();
            if (!u?.readers)
                return "";
            return u.readers === 1 ? "read by 1 row" : `read by ${u.readers} rows`;
        });
        return node;
    }
}

export class ExpressionRow extends View {
    build() {
        const { store, id } = this.props;
        this.id = id;
        const node = el("div", "expr-row", { role: "listitem" });
        this.attr(node, "aria-label", () => `Row ${this.position()}`);
        this.toggleClass(node, "is-selected", () => this.selected());
        this.toggleClass(node, "is-hidden", () => this.expression().hidden);
        this.toggleClass(node, "has-error", () => !!this.result()?.error);
        this.toggleClass(node, "is-input", () => store.relation(id) === "input");
        this.toggleClass(node, "is-output", () => store.relation(id) === "output");
        this.bind(
            () => this.result()?.kind ?? "pending",
            (kind) => {
                node.dataset.kind = kind;
            }
        );
        this.style(node, "--row-color", () => this.expression().color);
        this.main = el("div", "expr-main");
        this.remove = el("button", "expr-delete", { type: "button" });
        this.remove.textContent = "×";
        this.attr(this.remove, "aria-label", () => `Remove row ${this.position()}`);
        this.remove.addEventListener("click", () => store.dispatch({ type: "delete", id }));
        return node;
    }

    didMount() {
        const props = { ...this.props, row: this };
        this.child(new GutterView(props), this.node);
        this.node.append(this.main, this.remove);
        this.mathField = this.child(new MathFieldView(props), this.main);
        this.child(new SliderView(props), this.main);
        this.child(new EvaluationView(props), this.main);
        this.child(new ListPreviewView(props), this.main);
        this.child(new ErrorView(props), this.main);
        this.child(new UsageView(props), this.main);
    }

    expression() {
        return this.props.store.byId().get(this.id);
    }

    result() {
        return this.props.store.state.results.get(this.id);
    }

    position() {
        return this.props.store.positions().get(this.id) + 1;
    }

    selected() {
        return this.props.store.state.selectedId === this.id;
    }

    focus() {
        this.mathField.input.focus({ preventScroll: true });
    }
}

export class ExpressionList extends View {
    build() {
        const node = el("div", "expr-panel");
        const header = el("div", "expr-header");
        this.add = el("button", "toolbar-button", { type: "button", "aria-label": "New row" });
        this.add.textContent = "+";
        this.undo = el("button", "toolbar-button", { type: "button", "aria-label": "Undo" });
        this.undo.textContent = "↶";
        this.redo = el("button", "toolbar-button", { type: "button", "aria-label": "Redo" });
        this.redo.textContent = "↷";
        const count = el("span", "expr-count");
        header.append(this.add, this.undo, this.redo, count);
        const list = el("div", "expr-list", { role: "list", "aria-label": "Rows" });
        node.append(header, list);

        const { store } = this.props;
        this.attr(this.undo, "disabled", () => store.state.undo.length === 0);
        this.attr(this.redo, "disabled", () => store.state.redo.length === 0);
        this.text(count, () => `${store.state.expressions.length} items`);
        this.add.addEventListener("click", () => store.dispatch({ type: "insert-row" }));
        this.undo.addEventListener("click", () => store.dispatch({ type: "undo" }));
        this.redo.addEventListener("click", () => store.dispatch({ type: "redo" }));
        this.listNode = list;
        return node;
    }

    didMount() {
        const { store } = this.props;
        this.rows = this.child(
            new KeyedList(
                this.listNode,
                () => store.state.expressions,
                (e) => e.id,
                (e) => new ExpressionRow({ ...this.props, id: e.id })
            ),
            this.listNode
        );
    }

    row(id) {
        return this.rows.viewFor(id);
    }
}
