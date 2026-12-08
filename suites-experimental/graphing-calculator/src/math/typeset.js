// Renders expressions as nested HTML (fractions, exponents, stretchy
// brackets). The markup is rebuilt as a string and assigned with innerHTML on
// every change; the brackets are then sized from measured content heights.

import { tokenize, BUILTINS } from "./parse.js";

const OPERATOR_NAMES = new Set([...BUILTINS]);

function escapeText(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function variable(name) {
    const greek = name.length === 1 && name.charCodeAt(0) > 0x370;
    return greek ? `<span class="mi mi-greek">${name}</span>` : `<var class="mi">${escapeText(name)}</var>`;
}

function bracket(open, close, inner, extra = "") {
    return `<span class="mbracket${extra}"><span class="mparen mparen-l">${open}</span><span class="mbracket-body">${inner}</span><span class="mparen mparen-r">${close}</span></span>`;
}

function unwrap(node) {
    return node.type === "paren" ? node.arg : node;
}

function needsParens(node, parentOp, side) {
    if (node.type !== "bin")
        return false;
    const precedence = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3 };
    const mine = node.op === "/" ? 4 : precedence[node.op];
    const parent = precedence[parentOp];
    return mine < parent || (mine === parent && side === "right" && (parentOp === "-" || parentOp === "/"));
}

function render(node) {
    switch (node.type) {
        case "num":
            return `<span class="mn">${node.text ?? node.value}</span>`;
        case "var":
            return variable(node.name);
        case "neg":
            return `<span class="mo mo-unary">−</span>${render(node.arg)}`;
        case "paren":
            return bracket("(", ")", render(node.arg));
        case "eq":
            return `${render(node.left)}<span class="mo mo-rel">=</span>${render(node.right)}`;
        case "tuple":
            return bracket("(", ")", node.items.map(render).join('<span class="mpunct">,</span>'));
        case "list":
            return bracket("[", "]", node.items.map(render).join('<span class="mpunct">,</span>'), " mbracket-square");
        case "range":
            return bracket("[", "]", `${render(node.from)}<span class="mpunct">,</span><span class="mo">…</span><span class="mpunct">,</span>${render(node.to)}`, " mbracket-square");
        case "call":
            if (node.name === "sqrt")
                return `<span class="msqrt"><span class="mradical">√</span><span class="mradicand">${render(unwrap(node.args[0]))}</span></span>`;
            if (node.name === "abs")
                return bracket("|", "|", render(unwrap(node.args[0])), " mbracket-abs");
            return `<span class="${node.user ? "mi mi-fn" : "mop"}">${escapeText(node.name)}</span>${bracket("(", ")", node.args.map((a) => render(unwrap(a))).join('<span class="mpunct">,</span>'))}`;
        case "bin": {
            if (node.op === "/")
                return `<span class="mfrac"><span class="mfrac-num">${render(unwrap(node.left))}</span><span class="mfrac-den">${render(unwrap(node.right))}</span></span>`;
            if (node.op === "^")
                return `<span class="mbase">${render(node.left)}</span><sup class="msup">${render(unwrap(node.right))}</sup>`;
            const left = needsParens(node.left, node.op, "left") ? bracket("(", ")", render(node.left)) : render(node.left);
            const right = needsParens(node.right, node.op, "right") ? bracket("(", ")", render(node.right)) : render(node.right);
            if (node.op === "*")
                return node.implicit ? `${left}${right}` : `${left}<span class="mo mo-bin">·</span>${right}`;
            return `${left}<span class="mo mo-bin">${node.op === "-" ? "−" : "+"}</span>${right}`;
        }
    }
    return "";
}

// Flat rendering for text that doesn't parse yet, as it is while typing.
function renderTokens(src) {
    return tokenize(src)
        .map((t) => {
            if (t.type === "num")
                return `<span class="mn">${t.value}</span>`;
            if (t.type === "ident")
                return variable(t.value);
            if (t.type === "fn")
                return `<span class="${OPERATOR_NAMES.has(t.value) ? "mop" : "mi"}">${t.value}</span>`;
            if (t.value === "=")
                return '<span class="mo mo-rel">=</span>';
            if (t.value === "*")
                return '<span class="mo mo-bin">·</span>';
            if (t.value === "-")
                return '<span class="mo mo-bin">−</span>';
            if ("+/^".includes(t.value))
                return `<span class="mo mo-bin">${t.value}</span>`;
            if (t.value === "...")
                return '<span class="mo">…</span>';
            if (t.value === ",")
                return '<span class="mpunct">,</span>';
            return `<span class="mparen mparen-flat">${escapeText(t.value)}</span>`;
        })
        .join("");
}

export function typeset(ast, src) {
    if (ast)
        return render(ast);
    return renderTokens(src ?? "");
}

// Stretches each bracket pair to the height of what it encloses. All reads
// happen before any write, so a render costs one forced layout.
export function sizeBrackets(root) {
    const groups = root.querySelectorAll(".mbracket, .msqrt");
    if (!groups.length)
        return;
    const heights = [];
    for (const group of groups) {
        const body = group.classList.contains("msqrt") ? group.lastElementChild : group.children[1];
        heights.push(body.getBoundingClientRect().height);
    }
    groups.forEach((group, i) => {
        const scale = Math.max(1, heights[i] / 18);
        const value = scale > 1.05 ? `scale(1, ${scale.toFixed(2)})` : "";
        if (group.classList.contains("msqrt")) {
            group.firstElementChild.style.transform = value;
        } else {
            group.firstElementChild.style.transform = value;
            group.lastElementChild.style.transform = value;
        }
    });
}

export function formatNumber(value) {
    if (!Number.isFinite(value))
        return Number.isNaN(value) ? "undefined" : value > 0 ? "∞" : "−∞";
    if (value === 0)
        return "0";
    const abs = Math.abs(value);
    if (abs >= 1e6 || abs < 1e-4)
        return value.toExponential(4).replace("e+", "×10^").replace("e-", "×10^-");
    const text = Number(value.toPrecision(6)).toString();
    return text.startsWith("-") ? `−${text.slice(1)}` : text;
}
