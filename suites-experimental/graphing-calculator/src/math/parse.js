// Tokenizer and Pratt-style parser for the calculator's input language.
// Shared by the main thread (typesetting) and the worker (evaluation), the
// way a real calculator parses the same text on both sides.

export const BUILTINS = new Set(["arcsin", "arccos", "arctan", "sinh", "cosh", "tanh", "sin", "cos", "tan", "sec", "csc", "cot", "sqrt", "abs", "exp", "ln", "log", "floor", "ceil", "round", "sign", "min", "max", "mod"]);

export const GREEK = { theta: "θ", pi: "π", phi: "φ", tau: "τ", alpha: "α", beta: "β" };

// Longest first, so "arcsin" wins over "sin" and "theta" over "t".
// Known names grouped by first letter, longest first, so a letter is only
// checked against the names that could start there.
const WORDS_BY_LETTER = new Map();
for (const word of [...BUILTINS, ...Object.keys(GREEK)].sort((a, b) => b.length - a.length)) {
    if (!WORDS_BY_LETTER.has(word[0]))
        WORDS_BY_LETTER.set(word[0], []);
    WORDS_BY_LETTER.get(word[0]).push(word);
}

export class ParseError extends Error {
    constructor(message, pos) {
        super(message);
        this.pos = pos;
    }
}

function isDigit(c) {
    return c >= "0" && c <= "9";
}

function isLetter(c) {
    return (c >= "a" && c <= "z") || (c >= "A" && c <= "Z");
}

export function tokenize(src) {
    const tokens = [];
    let i = 0;
    while (i < src.length) {
        const c = src[i];
        if (c === " ") {
            i++;
            continue;
        }
        if (src.startsWith("...", i)) {
            tokens.push({ type: "op", value: "...", pos: i });
            i += 3;
            continue;
        }
        if (isDigit(c) || (c === "." && isDigit(src[i + 1] ?? ""))) {
            let j = i;
            while (j < src.length && isDigit(src[j]))
                j++;
            if (src[j] === "." && src[j + 1] !== ".") {
                j++;
                while (j < src.length && isDigit(src[j]))
                    j++;
            }
            tokens.push({ type: "num", value: src.slice(i, j), pos: i });
            i = j;
            continue;
        }
        if (isLetter(c)) {
            let j = i;
            while (j < src.length && isLetter(src[j]))
                j++;
            const word = src.slice(i, j);
            // Letters run together ("xy", "bx") are separate variables, as in
            // handwritten math; only known names stay whole.
            let k = 0;
            while (k < word.length) {
                const name = WORDS_BY_LETTER.get(word[k])?.find((w) => word.startsWith(w, k));
                if (name) {
                    tokens.push({ type: BUILTINS.has(name) ? "fn" : "ident", value: GREEK[name] ?? name, pos: i + k });
                    k += name.length;
                } else {
                    tokens.push({ type: "ident", value: word[k], pos: i + k });
                    k++;
                }
            }
            i = j;
            continue;
        }
        if ("+-*/^()[],=".includes(c)) {
            tokens.push({ type: "op", value: c, pos: i });
            i++;
            continue;
        }
        tokens.push({ type: "bad", value: c, pos: i });
        i++;
    }
    return tokens;
}

const FUNCTION_DEFINITION = /^\s*([a-wA-Z])\s*\(\s*([a-z]+)\s*\)\s*=/;

// User functions must be known before parsing, so "f(x)" reads as a call
// and not as f times (x).
export function findUserFunctions(sources) {
    const names = new Set();
    for (const src of sources) {
        const match = FUNCTION_DEFINITION.exec(src);
        if (match && !BUILTINS.has(match[1]))
            names.add(match[1]);
    }
    return names;
}

export function parse(src, userFunctions = new Set()) {
    const tokens = tokenize(src);
    let p = 0;

    const peek = () => tokens[p];
    const isOp = (value) => tokens[p]?.type === "op" && tokens[p].value === value;
    const endPos = () => tokens[p] ? tokens[p].pos : src.length;
    function expect(value) {
        if (!isOp(value))
            throw new ParseError(`Expected "${value}"`, endPos());
        p++;
    }
    function startsOperand(t) {
        return t && (t.type === "num" || t.type === "ident" || t.type === "fn" || (t.type === "op" && (t.value === "(" || t.value === "[")));
    }

    function equation() {
        const left = additive();
        if (isOp("=")) {
            p++;
            return { type: "eq", left, right: additive() };
        }
        return left;
    }
    function additive() {
        let left = term();
        while (isOp("+") || isOp("-")) {
            const op = tokens[p++].value;
            left = { type: "bin", op, left, right: term() };
        }
        return left;
    }
    function term() {
        let left = unary();
        for (;;) {
            if (isOp("*") || isOp("/")) {
                const op = tokens[p++].value;
                left = { type: "bin", op, left, right: unary() };
            } else if (startsOperand(peek())) {
                left = { type: "bin", op: "*", implicit: true, left, right: power() };
            } else {
                return left;
            }
        }
    }
    function unary() {
        if (isOp("-")) {
            p++;
            return { type: "neg", arg: unary() };
        }
        return power();
    }
    function power() {
        const base = primary();
        if (isOp("^")) {
            p++;
            return { type: "bin", op: "^", left: base, right: unary() };
        }
        return base;
    }
    function args() {
        const list = [additive()];
        while (isOp(",")) {
            p++;
            list.push(additive());
        }
        return list;
    }
    function primary() {
        const t = tokens[p++];
        if (!t)
            throw new ParseError("Unexpected end of input", src.length);
        if (t.type === "num")
            return { type: "num", value: Number(t.value), text: t.value };
        if (t.type === "fn") {
            if (isOp("(")) {
                p++;
                const list = args();
                expect(")");
                return { type: "call", name: t.value, args: list };
            }
            return { type: "call", name: t.value, args: [power()] };
        }
        if (t.type === "ident") {
            if (userFunctions.has(t.value) && isOp("(")) {
                p++;
                const list = args();
                expect(")");
                return { type: "call", name: t.value, user: true, args: list };
            }
            return { type: "var", name: t.value };
        }
        if (t.type === "op" && t.value === "(") {
            const items = args();
            expect(")");
            return items.length === 1 ? { type: "paren", arg: items[0] } : { type: "tuple", items };
        }
        if (t.type === "op" && t.value === "[") {
            if (isOp("]")) {
                p++;
                return { type: "list", items: [] };
            }
            const first = additive();
            if (isOp("...")) {
                p++;
                const to = additive();
                expect("]");
                return { type: "range", from: first, to };
            }
            const items = [first];
            while (isOp(",")) {
                p++;
                items.push(additive());
            }
            expect("]");
            return { type: "list", items };
        }
        throw new ParseError(`Unexpected "${t.value}"`, t.pos);
    }

    if (!tokens.length)
        return null;
    const ast = equation();
    if (p < tokens.length)
        throw new ParseError(`Unexpected "${tokens[p].value}"`, tokens[p].pos);
    return ast;
}

// Every variable name an expression reads, in first-use order.
export function collectVariables(node, out = new Set()) {
    if (!node)
        return out;
    switch (node.type) {
        case "var":
            out.add(node.name);
            break;
        case "bin":
        case "eq":
            collectVariables(node.left, out);
            collectVariables(node.right, out);
            break;
        case "neg":
        case "paren":
            collectVariables(node.arg, out);
            break;
        case "call":
            for (const arg of node.args)
                collectVariables(arg, out);
            break;
        case "tuple":
        case "list":
            for (const item of node.items)
                collectVariables(item, out);
            break;
        case "range":
            collectVariables(node.from, out);
            collectVariables(node.to, out);
            break;
    }
    return out;
}

export function collectCalls(node, out = new Set()) {
    if (!node)
        return out;
    switch (node.type) {
        case "call":
            if (node.user)
                out.add(node.name);
            for (const arg of node.args)
                collectCalls(arg, out);
            break;
        case "bin":
        case "eq":
            collectCalls(node.left, out);
            collectCalls(node.right, out);
            break;
        case "neg":
        case "paren":
            collectCalls(node.arg, out);
            break;
        case "tuple":
        case "list":
            for (const item of node.items)
                collectCalls(item, out);
            break;
        case "range":
            collectCalls(node.from, out);
            collectCalls(node.to, out);
            break;
    }
    return out;
}
