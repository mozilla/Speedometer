// Turns analyzed expressions into JavaScript functions. Slider and value
// constants are folded into the generated source, so moving a slider
// produces new source for every dependent expression and the engine compiles
// it again. That is the cost a live graphing calculator pays per update.

import { CONSTANTS } from "../math/analyze.js";

const MATH = {
    sin: "Math.sin",
    cos: "Math.cos",
    tan: "Math.tan",
    arcsin: "Math.asin",
    arccos: "Math.acos",
    arctan: "Math.atan",
    sinh: "Math.sinh",
    cosh: "Math.cosh",
    tanh: "Math.tanh",
    sqrt: "Math.sqrt",
    abs: "Math.abs",
    exp: "Math.exp",
    ln: "Math.log",
    log: "Math.log10",
    floor: "Math.floor",
    ceil: "Math.ceil",
    round: "Math.round",
    sign: "Math.sign",
    min: "Math.min",
    max: "Math.max",
};

const CONSTANT_VALUES = { e: Math.E, π: Math.PI, τ: 2 * Math.PI };
const PRELUDE = '"use strict"; const mod = (a, b) => ((a % b) + b) % b;\n';
const MAX_LIST_LENGTH = 10000;

export class CompileError extends Error {}

function literal(value) {
    if (Number.isNaN(value))
        return "NaN";
    if (!Number.isFinite(value))
        return value > 0 ? "Infinity" : "-Infinity";
    return value < 0 ? `(${value})` : String(value);
}

export class Compiler {
    #cache = new Map();
    compiledCount = 0;

    // Bounded so a long editing session doesn't hold every function it ever made.
    makeFunction(params, body) {
        const source = PRELUDE + body;
        const key = `${params.join(",")}|${source}`;
        let fn = this.#cache.get(key);
        if (fn) {
            this.#cache.delete(key);
            this.#cache.set(key, fn);
            return fn;
        }
        fn = new Function(...params, source);
        this.compiledCount++;
        this.#cache.set(key, fn);
        if (this.#cache.size > 400)
            this.#cache.delete(this.#cache.keys().next().value);
        return fn;
    }
}

// Resolves the numbers and lists every plotted expression can read.
export class Environment {
    constructor(analysis, compiler) {
        this.analysis = analysis;
        this.compiler = compiler;
        this.values = new Map();
        this.lists = new Map();
        this.functions = new Map();
        this.errors = new Map();
        for (const [name, item] of analysis.symbols) {
            if (item.definition.kind === "function")
                this.functions.set(name, { param: item.definition.param, body: item.ast.right });
        }

        for (const name of analysis.symbols.keys())
            this.resolve(name, new Set());
    }

    resolve(name, visiting) {
        if (this.values.has(name) || this.lists.has(name))
            return;
        const item = this.analysis.symbols.get(name);
        if (!item || item.kind === "error")
            return;
        const def = item.definition;
        if (def.kind === "function")
            return;
        if (visiting.has(name))
            throw new CompileError(`"${name}" refers to itself`);
        visiting.add(name);
        if (def.kind === "slider") {
            this.values.set(name, def.value);
        } else if (def.kind === "value") {
            const code = this.scalar(item.ast.right, new Map(), visiting);
            this.values.set(name, this.compiler.makeFunction([], `return ${code};`)());
        } else if (def.kind === "list") {
            this.lists.set(name, this.evaluateList(item.ast.right, visiting));
        }
        visiting.delete(name);
    }

    evaluateList(node, visiting) {
        if (node.type === "range") {
            const from = this.compiler.makeFunction([], `return ${this.scalar(node.from, new Map(), visiting)};`)();
            const to = this.compiler.makeFunction([], `return ${this.scalar(node.to, new Map(), visiting)};`)();
            const length = Math.max(0, Math.min(MAX_LIST_LENGTH, Math.floor(to - from) + 1));
            const values = new Float64Array(length);
            for (let i = 0; i < length; i++)
                values[i] = from + i;
            return values;
        }
        const values = new Float64Array(node.items.length);
        node.items.forEach((itemNode, i) => {
            values[i] = this.compiler.makeFunction([], `return ${this.scalar(itemNode, new Map(), visiting)};`)();
        });
        return values;
    }

    // `bound` maps names to JS expressions: plot variables, function
    // parameters, and list elements inside a broadcast loop.
    scalar(node, bound, visiting = new Set()) {
        switch (node.type) {
            case "num":
                return literal(node.value);
            case "var": {
                if (bound.has(node.name))
                    return bound.get(node.name);
                if (CONSTANTS.has(node.name))
                    return literal(CONSTANT_VALUES[node.name]);
                this.resolve(node.name, visiting);
                if (this.values.has(node.name))
                    return literal(this.values.get(node.name));
                if (this.lists.has(node.name))
                    throw new CompileError(`List "${node.name}" used where a number is needed`);
                throw new CompileError(`Undefined: ${node.name}`);
            }
            case "bin": {
                const left = this.scalar(node.left, bound, visiting);
                const right = this.scalar(node.right, bound, visiting);
                if (node.op === "^")
                    return node.right.type === "num" && node.right.value === 2 ? `((${left})*(${left}))` : `Math.pow(${left},${right})`;
                return `(${left}${node.op}${right})`;
            }
            case "neg":
                return `(-${this.scalar(node.arg, bound, visiting)})`;
            case "paren":
                return this.scalar(node.arg, bound, visiting);
            case "call": {
                const args = node.args.map((arg) => this.scalar(arg, bound, visiting));
                if (node.user) {
                    const fn = this.functions.get(node.name);
                    if (!fn)
                        throw new CompileError(`Undefined function: ${node.name}`);
                    // Functions are inlined, so a function that calls itself
                    // (directly or through another) would expand forever.
                    const key = `${node.name}()`;
                    if (visiting.has(key))
                        throw new CompileError(`"${node.name}" calls itself`);
                    visiting.add(key);
                    const inner = new Map(bound);
                    inner.set(fn.param, `(${args[0]})`);
                    const code = this.scalar(fn.body, inner, visiting);
                    visiting.delete(key);
                    return `(${code})`;
                }
                switch (node.name) {
                    case "sec":
                        return `(1/Math.cos(${args[0]}))`;
                    case "csc":
                        return `(1/Math.sin(${args[0]}))`;
                    case "cot":
                        return `(1/Math.tan(${args[0]}))`;
                    case "mod":
                        return `mod(${args[0]},${args[1] ?? "1"})`;
                }
                return `${MATH[node.name]}(${args.join(",")})`;
            }
        }
        throw new CompileError("Can't evaluate this");
    }

    // Lists a broadcast expression reads, so its loop can index them.
    listsUsed(node) {
        const names = [];
        const walk = (n) => {
            if (!n)
                return;
            if (n.type === "var" && this.lists.has(n.name) && !names.includes(n.name))
                names.push(n.name);
            for (const key of ["left", "right", "arg", "from", "to"])
                walk(n[key]);
            for (const child of n.args ?? n.items ?? [])
                walk(child);
        };
        walk(node);
        return names;
    }

    // Returns { fn, lists, length } where fn(out, ...lists) fills out with
    // one value (or an x, y pair) per list element.
    broadcast(nodes) {
        const lists = [...new Set(nodes.flatMap((n) => this.listsUsed(n)))];
        const bound = new Map(lists.map((name, i) => [name, `L${i}[i]`]));
        const length = lists.length ? Math.min(...lists.map((name) => this.lists.get(name).length)) : 1;
        const width = nodes.length;
        const stores = nodes.map((n, k) => `out[${width}*i+${k}]=${this.scalar(n, bound)};`).join("");
        const params = ["out", "n", ...lists.map((_, i) => `L${i}`)];
        const fn = this.compiler.makeFunction(params, `for(let i=0;i<n;i++){${stores}}`);
        return { fn, lists: lists.map((name) => this.lists.get(name)), length, width };
    }
}
