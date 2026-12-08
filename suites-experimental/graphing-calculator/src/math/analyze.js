// Works out what each expression means in the context of the whole graph:
// which ones define sliders, lists or functions, which ones plot, and which
// names are still undefined.

import { parse, findUserFunctions, collectVariables, collectCalls, ParseError } from "./parse.js";

export const PLOT_VARIABLES = new Set(["x", "y", "r", "θ"]);
export const CONSTANTS = new Set(["e", "π", "τ"]);

function isNumberLiteral(node) {
    return node && (node.type === "num" || (node.type === "neg" && node.arg.type === "num"));
}

function numberValue(node) {
    return node.type === "num" ? node.value : -node.arg.value;
}

function definitionOf(ast) {
    if (ast?.type !== "eq")
        return null;
    const { left, right } = ast;
    if (left.type === "var" && !PLOT_VARIABLES.has(left.name) && !CONSTANTS.has(left.name)) {
        if (isNumberLiteral(right))
            return { kind: "slider", name: left.name, value: numberValue(right) };
        if (right.type === "list" || right.type === "range")
            return { kind: "list", name: left.name };
        return { kind: "value", name: left.name };
    }
    if (left.type === "call" && left.user && left.args.length === 1 && left.args[0].type === "var")
        return { kind: "function", name: left.name, param: left.args[0].name };
    return null;
}

function classifyPlot(ast, listNames, variables) {
    const uses = (name) => variables.has(name);
    const readsList = [...variables].some((name) => listNames.has(name));
    if (ast.type === "tuple")
        return ast.items.length === 2 ? readsList ? "point-list" : "point" : "error";
    if (ast.type === "eq") {
        const { left, right } = ast;
        const rightVars = collectVariables(right);
        if (left.type === "var" && left.name === "y" && !rightVars.has("y"))
            return "explicit-x";
        if (left.type === "var" && left.name === "x" && !rightVars.has("x"))
            return "explicit-y";
        if (left.type === "var" && left.name === "r" && !rightVars.has("r"))
            return "polar";
        if (uses("x") || uses("y") || uses("r") || uses("θ"))
            return "implicit";
        return "equation";
    }
    if (uses("x") && !uses("y"))
        return "explicit-x";
    if (uses("x") || uses("y"))
        return "error";
    return readsList ? "list-value" : "value";
}

export function analyzeGraph(expressions) {
    const userFunctions = findUserFunctions(expressions.map((e) => e.text));
    const items = [];
    const symbols = new Map();

    for (const expression of expressions) {
        const item = { id: expression.id, text: expression.text, ast: null, error: null, kind: "empty", definition: null };
        items.push(item);
        try {
            item.ast = parse(expression.text, userFunctions);
        } catch (error) {
            if (!(error instanceof ParseError))
                throw error;
            item.error = error.message;
            item.kind = "error";
            continue;
        }
        if (!item.ast)
            continue;
        item.definition = definitionOf(item.ast);
        if (item.definition) {
            if (symbols.has(item.definition.name)) {
                item.error = `"${item.definition.name}" is defined more than once`;
                item.kind = "error";
                continue;
            }
            symbols.set(item.definition.name, item);
            item.kind = item.definition.kind;
        }
    }

    const listNames = new Set([...symbols.values()].filter((s) => s.definition.kind === "list").map((s) => s.definition.name));
    const undefinedNames = new Set();

    for (const item of items) {
        if (!item.ast || item.kind === "error")
            continue;
        const body = item.definition && item.definition.kind !== "slider" ? item.ast.right : item.ast;
        const variables = collectVariables(body);
        const missing = [];
        for (const name of variables) {
            if (PLOT_VARIABLES.has(name) || CONSTANTS.has(name) || symbols.has(name))
                continue;
            if (item.definition?.kind === "function" && name === item.definition.param)
                continue;
            missing.push(name);
        }
        for (const name of collectCalls(body)) {
            if (!symbols.has(name))
                missing.push(name);
        }

        if (missing.length) {
            item.error = `Undefined: ${missing.join(", ")}`;
            item.kind = "error";
            item.missing = missing;
            for (const name of missing)
                undefinedNames.add(name);
            continue;
        }
        item.variables = variables;
        if (!item.definition) {
            item.kind = classifyPlot(item.ast, listNames, variables);
            if (item.kind === "error")
                item.error = "Can't graph this";
        } else if (item.definition.kind === "value" || item.definition.kind === "list") {
            const plotted = [...variables].some((name) => PLOT_VARIABLES.has(name));
            if (plotted) {
                item.kind = "error";
                item.error = `"${item.definition.name}" can't depend on x or y`;
            }
        }
    }

    return { items, symbols, undefinedNames };
}
