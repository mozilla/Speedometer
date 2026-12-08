// The panel's own reading of the graph: which rows read which names, so the
// rows that feed into or depend on the selected row can be highlighted. It is
// rebuilt on the main thread whenever any expression's text changes (a slider
// move changes its row's text), independently of the worker's analysis.

import { analyzeGraph } from "../math/analyze.js";
import { collectCalls } from "../math/parse.js";

export class DependencyModel {
    #expressions = null;
    #analysis = null;
    #reads = new Map();
    #readers = new Map();
    #relatedFor = null;
    #related = new Map();

    #rebuild(expressions) {
        if (this.#expressions === expressions)
            return;
        this.#expressions = expressions;
        this.#relatedFor = null;
        this.#analysis = analyzeGraph(expressions);
        this.#reads = new Map();
        this.#readers = new Map();
        for (const item of this.#analysis.items) {
            if (!item.ast)
                continue;
            const body = item.definition && item.definition.kind !== "slider" ? item.ast.right : item.ast;
            const names = new Set([...item.variables ?? [], ...collectCalls(body)]);
            this.#reads.set(item.id, names);
            for (const name of names) {
                const defining = this.#analysis.symbols.get(name);
                if (!defining)
                    continue;
                let readers = this.#readers.get(defining.id);
                if (!readers)
                    this.#readers.set(defining.id, readers = new Set());
                readers.add(item.id);
            }
        }
    }

    analysis(expressions) {
        this.#rebuild(expressions);
        return this.#analysis;
    }

    usage(expressions, id) {
        this.#rebuild(expressions);
        const reads = this.#reads.get(id);
        if (!reads)
            return null;
        return {
            reads: [...reads].filter((name) => this.#analysis.symbols.has(name)),
            readers: this.#readers.get(id)?.size ?? 0,
        };
    }

    // "input" for rows the selected row reads from (transitively), "output"
    // for rows that read from it, nothing otherwise.
    relation(expressions, selectedId, id) {
        this.#rebuild(expressions);
        if (this.#relatedFor !== selectedId) {
            this.#relatedFor = selectedId;
            this.#related = this.#walk(selectedId);
        }
        return this.#related.get(id) ?? null;
    }

    #walk(selectedId) {
        const related = new Map();
        if (!selectedId)
            return related;
        const inputs = [selectedId];
        while (inputs.length) {
            const id = inputs.pop();
            for (const name of this.#reads.get(id) ?? []) {
                const defining = this.#analysis.symbols.get(name);
                if (defining && defining.id !== selectedId && !related.has(defining.id)) {
                    related.set(defining.id, "input");
                    inputs.push(defining.id);
                }
            }
        }
        const outputs = [selectedId];
        while (outputs.length) {
            const id = outputs.pop();
            for (const reader of this.#readers.get(id) ?? []) {
                if (reader !== selectedId && !related.has(reader)) {
                    related.set(reader, "output");
                    outputs.push(reader);
                }
            }
        }
        return related;
    }
}
