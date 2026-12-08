// Evaluation worker: re-analyzes the whole graph on every request, compiles
// what changed, and samples the visible curves for the current viewport.
// A curve whose generated code and viewport match the previous request reuses
// that request's samples, so a keystroke or slider move resamples only the
// curves it affects, while zooming and panning resample everything.

import { analyzeGraph } from "../math/analyze.js";
import { Compiler, Environment, CompileError } from "./compile.js";
import { sampleExplicit, samplePolar, sampleImplicit } from "./sample.js";

const compiler = new Compiler();
const LIST_PREVIEW = 10;
let previousSamples = new Map();
let currentSamples = new Map();

function sampleCached(key, sample) {
    let sampled = previousSamples.get(key) ?? currentSamples.get(key);
    if (!sampled)
        sampled = sample();
    currentSamples.set(key, sampled);
    // The cached arrays stay here; the copies are transferred.
    return { path: sampled.path.slice(), pois: sampled.pois.slice() };
}

function evaluate({ expressions, view }) {
    previousSamples = currentSamples;
    currentSamples = new Map();
    const analysis = analyzeGraph(expressions);
    let env;
    try {
        env = new Environment(analysis, compiler);
    } catch (error) {
        const message = error instanceof CompileError ? error.message : "Can't evaluate this";
        return { results: analysis.items.map((item) => ({ id: item.id, kind: "error", error: message })), undefinedNames: [] };
    }

    const hidden = new Set(expressions.filter((e) => e.hidden).map((e) => e.id));
    const results = [];
    const transfer = [];

    for (const item of analysis.items) {
        const result = { id: item.id, kind: item.kind, error: item.error, missing: item.missing };
        results.push(result);
        if (item.error || item.kind === "empty")
            continue;
        try {
            switch (item.kind) {
                case "slider":
                    result.value = env.values.get(item.definition.name);
                    break;
                case "value":
                    result.value = item.definition ? env.values.get(item.definition.name) : compiler.makeFunction([], `return ${env.scalar(item.ast, new Map())};`)();
                    break;
                case "list": {
                    const values = env.lists.get(item.definition.name);
                    result.length = values.length;
                    result.preview = Array.from(values.subarray(0, LIST_PREVIEW));
                    break;
                }
                case "list-value": {
                    const { fn, lists, length } = env.broadcast([item.ast]);
                    const out = new Float64Array(length);
                    fn(out, length, ...lists);
                    result.length = length;
                    result.preview = Array.from(out.subarray(0, LIST_PREVIEW));
                    break;
                }
                case "function":
                    break;
                default:
                    if (!hidden.has(item.id))
                        plot(item, env, view, result, transfer);
            }
        } catch (error) {
            // Anything else that fails is still reported on its row: a result
            // must go back for every request, or the page waits forever.
            result.kind = "error";
            result.error = error instanceof CompileError ? error.message : "Can't evaluate this";
        }
    }
    return { results, undefinedNames: [...analysis.undefinedNames], transfer };
}

function plot(item, env, view, result, transfer) {
    const xy = new Map([
        ["x", "x"],
        ["y", "y"],
    ]);
    const viewKey = `${view.xmin},${view.xmax},${view.ymin},${view.ymax},${view.width},${view.height}`;
    let sampled;
    switch (item.kind) {
        case "explicit-x": {
            const body = item.ast.type === "eq" ? item.ast.right : item.ast;
            const params = ["x"];
            const source = `return ${env.scalar(body, new Map([["x", "x"]]))};`;
            sampled = sampleCached(`sampleExplicit|${params}|${source}|${viewKey}`, () => sampleExplicit(env.compiler.makeFunction(params, source), view));
            break;
        }
        case "explicit-y": {
            const params = ["y"];
            const source = `return ${env.scalar(item.ast.right, new Map([["y", "y"]]))};`;
            sampled = sampleCached(`sampleExplicit|${params}|${source}|${viewKey}`, () => sampleExplicit(env.compiler.makeFunction(params, source), view, true));
            break;
        }
        case "polar": {
            const params = ["t"];
            const source = `return ${env.scalar(item.ast.right, new Map([["θ", "t"]]))};`;
            sampled = sampleCached(`samplePolar|${params}|${source}|${viewKey}`, () => samplePolar(env.compiler.makeFunction(params, source), view));
            break;
        }
        case "implicit": {
            const bound = new Map([...xy, ["r", "Math.hypot(x,y)"], ["θ", "Math.atan2(y,x)"]]);
            const left = env.scalar(item.ast.left, bound);
            const right = env.scalar(item.ast.right, bound);
            const params = ["x", "y"];
            const source = `return (${left})-(${right});`;
            sampled = sampleCached(`sampleImplicit|${params}|${source}|${viewKey}`, () => sampleImplicit(env.compiler.makeFunction(params, source), view));
            break;
        }
        case "point":
        case "point-list": {
            const { fn, lists, length } = env.broadcast(item.ast.items);
            const out = new Float64Array(2 * length);
            fn(out, length, ...lists);
            const sx = view.width / (view.xmax - view.xmin);
            const sy = view.height / (view.ymax - view.ymin);
            const points = new Float32Array(2 * length);
            for (let i = 0; i < length; i++) {
                points[2 * i] = (out[2 * i] - view.xmin) * sx;
                points[2 * i + 1] = (view.ymax - out[2 * i + 1]) * sy;
            }
            result.points = points;
            result.length = length;
            transfer.push(points.buffer);
            return;
        }
        default:
            return;
    }
    result.path = sampled.path;
    result.pois = sampled.pois;
    transfer.push(sampled.path.buffer, sampled.pois.buffer);
}

self.onmessage = (event) => {
    const message = event.data;
    if (message.type === "hello") {
        self.postMessage({ type: "ready" });
        return;
    }
    if (message.type !== "evaluate")
        return;
    const { results, undefinedNames, transfer } = evaluate(message);
    self.postMessage({ type: "result", rev: message.rev, view: message.view, results, undefinedNames, compiled: compiler.compiledCount }, transfer ?? []);
};
