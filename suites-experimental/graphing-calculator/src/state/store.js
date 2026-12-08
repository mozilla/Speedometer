// Application state and the dispatcher. Every action updates state, then the
// whole view tree is refreshed; actions that change the graph also ask the
// worker for a new evaluation.

import { findUserFunctions } from "../math/parse.js";
import { formatSliderValue } from "./format.js";
import { DependencyModel } from "./dependencies.js";

export const PALETTE = ["#b5179e", "#0f7b8a", "#5a8f29", "#e4572e", "#3d5a98", "#7a5c3e"];
const DEFAULT_SLIDER = { min: -10, max: 10, step: 0.01 };

const GRAPH_ACTIONS = new Set(["set-text", "commit", "insert-row", "delete", "toggle-hidden", "set-slider", "set-viewport", "undo", "redo", "load", "animate-step"]);

export class Store {
    #listeners = [];
    #nextId = 1;
    #userFunctionsKey = null;
    #userFunctions = new Set();
    #dependencies = new DependencyModel();

    state = {
        expressions: [],
        selectedId: null,
        viewport: { cx: 0, cy: 0, scale: 40 },
        results: new Map(),
        geometry: new Map(),
        undefinedNames: [],
        rev: 0,
        renderedRev: -1,
        undo: [],
        redo: [],
        playingId: null,
        compiled: 0,
    };

    subscribe(listener) {
        this.#listeners.push(listener);
    }

    makeExpression(text, extra = {}) {
        const id = String(this.#nextId++);
        const color = PALETTE[(Number(id) - 1) % PALETTE.length];
        return { id, text, hidden: false, color, slider: null, ...extra };
    }

    #indexedFor = null;
    #byId = new Map();
    #positions = new Map();

    #reindex() {
        if (this.#indexedFor === this.state.expressions)
            return;
        this.#indexedFor = this.state.expressions;
        this.#byId = new Map(this.state.expressions.map((e) => [e.id, e]));
        this.#positions = new Map(this.state.expressions.map((e, i) => [e.id, i]));
    }

    byId() {
        this.#reindex();
        return this.#byId;
    }

    positions() {
        this.#reindex();
        return this.#positions;
    }

    expression(id) {
        return this.state.expressions.find((e) => e.id === id);
    }

    index(id) {
        return this.state.expressions.findIndex((e) => e.id === id);
    }

    // Recomputed only when some expression's text changes.
    userFunctions() {
        const key = this.state.expressions.map((e) => e.text).join("\n");
        if (key !== this.#userFunctionsKey) {
            this.#userFunctionsKey = key;
            this.#userFunctions = findUserFunctions(this.state.expressions.map((e) => e.text));
        }
        return this.#userFunctions;
    }

    // How row `id` relates to the selected row: "input", "output" or null.
    relation(id) {
        return this.#dependencies.relation(this.state.expressions, this.state.selectedId, id);
    }

    // Defined names row `id` reads, and how many rows read what it defines.
    usage(id) {
        return this.#dependencies.usage(this.state.expressions, id);
    }

    #snapshot() {
        this.state.undo.push(this.state.expressions.map((e) => ({ ...e })));
        if (this.state.undo.length > 50)
            this.state.undo.shift();
        this.state.redo = [];
    }

    #withSliders(list) {
        return list.map((e) => {
            const match = /^\s*([a-zA-Z])\s*=\s*(-?\d*\.?\d+)\s*$/.exec(e.text);
            if (match && !"xyre".includes(match[1]))
                return e.slider ? e : { ...e, slider: { ...DEFAULT_SLIDER } };
            return e.slider ? { ...e, slider: null } : e;
        });
    }

    dispatch(action) {
        const s = this.state;
        switch (action.type) {
            case "load":
                s.expressions = this.#withSliders(action.texts.map((text) => this.makeExpression(text)));
                // Like a fresh calculator, the trailing empty row has focus.
                s.selectedId = s.expressions.at(-1)?.id ?? null;
                break;
            case "select":
                s.selectedId = action.id;
                break;
            case "set-text": {
                s.expressions = this.#withSliders(s.expressions.map((e) => e.id === action.id ? { ...e, text: action.text } : e));
                break;
            }
            case "commit": {
                // Enter: undefined names in the row get sliders, then a new row opens below.
                this.#snapshot();
                const at = this.index(action.id);
                const missing = s.results.get(action.id)?.missing ?? [];
                const defined = new Set(s.expressions.map((e) => /^\s*([a-zA-Z])\s*=/.exec(e.text)?.[1]));
                const sliders = missing.filter((name, i) => name.length === 1 && !defined.has(name) && missing.indexOf(name) === i).map((name) => this.makeExpression(`${name}=1`));
                const blank = this.makeExpression("");
                const list = [...s.expressions];
                list.splice(at + 1, 0, ...sliders, blank);
                s.expressions = this.#withSliders(list);
                s.selectedId = blank.id;
                break;
            }
            case "insert-row": {
                const blank = this.makeExpression("");
                s.expressions = [...s.expressions, blank];
                s.selectedId = blank.id;
                break;
            }
            case "delete": {
                this.#snapshot();
                const at = this.index(action.id);
                s.expressions = s.expressions.filter((e) => e.id !== action.id);
                if (s.selectedId === action.id)
                    s.selectedId = s.expressions[Math.min(at, s.expressions.length - 1)]?.id ?? null;
                break;
            }
            case "toggle-hidden":
                this.#snapshot();
                s.expressions = s.expressions.map((e) => e.id === action.id ? { ...e, hidden: !e.hidden } : e);
                break;
            case "set-slider":
            case "animate-step": {
                const e = this.expression(action.id);
                const name = /^\s*([a-zA-Z])/.exec(e.text)[1];
                const { min, max, step } = e.slider;
                const value = Math.min(max, Math.max(min, Math.round(action.value / step) * step));
                s.expressions = s.expressions.map((x) => x.id === action.id ? { ...x, text: `${name}=${formatSliderValue(value)}` } : x);
                break;
            }
            case "set-viewport":
                s.viewport = { ...s.viewport, ...action.viewport };
                break;
            case "toggle-play":
                s.playingId = s.playingId === action.id ? null : action.id;
                break;
            case "undo":
            case "redo": {
                const from = action.type === "undo" ? s.undo : s.redo;
                const to = action.type === "undo" ? s.redo : s.undo;
                if (!from.length)
                    return;
                to.push(s.expressions);
                s.expressions = from.pop();
                // The selected row may not exist in the restored list.
                if (!s.expressions.some((e) => e.id === s.selectedId))
                    s.selectedId = s.expressions.at(-1)?.id ?? null;
                break;
            }
            case "graph-computed": {
                const results = new Map();
                for (const result of action.message.results)
                    results.set(result.id, result);
                // The graph draws whatever arrived last. The panel only takes a
                // result for the current revision, so a response that a newer
                // edit has already overtaken can't bring back old values or errors.
                s.geometry = results;
                if (action.message.rev === s.rev) {
                    s.results = results;
                    s.undefinedNames = action.message.undefinedNames;
                }
                s.renderedRev = action.message.rev;
                s.compiled = action.message.compiled;
                break;
            }
            default:
                throw new Error(`Unknown action ${action.type}`);
        }
        if (GRAPH_ACTIONS.has(action.type))
            s.rev++;
        for (const listener of this.#listeners)
            listener(action, GRAPH_ACTIONS.has(action.type));
    }
}
