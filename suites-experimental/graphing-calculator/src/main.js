import "./styles.css";
import { Store } from "./state/store.js";
import { GraphConnection } from "./state/graph-connection.js";
import { INITIAL_GRAPH } from "./state/initial-graph.js";
import { ExpressionList } from "./view/expression-list.js";
import { GraphPaper } from "./view/graph-paper.js";
import { TraceIndex } from "./view/trace-index.js";

// The benchmark waits for this after each interaction: it fires once the
// latest edit has been evaluated by the worker and drawn.
const SETTLED_EVENT = "graph-settled";
// Fires once a stopped animation has no step left queued.
const ANIMATION_STOPPED_EVENT = "graph-animation-stopped";

// One channel for every animation step; each message resolves the oldest wait.
const taskChannel = new MessageChannel();
const taskWaits = [];
taskChannel.port1.onmessage = () => taskWaits.shift()();

function nextTask() {
    return new Promise((resolve) => {
        taskWaits.push(resolve);
        taskChannel.port2.postMessage(0);
    });
}

async function start() {
    const root = document.getElementById("app");
    const workspace = root.querySelector(".workspace");
    const store = new Store();
    const input = { panning: false };

    const worker = new Worker(new URL("./worker/worker.js", import.meta.url), { type: "module" });
    await GraphConnection.handshake(worker);

    const handlers = {
        onKey: (id, event) => handleKey(id, event),
        onSliderDown: (id, track, event) => beginSliderDrag(id, track, event),
        onPlay: (id) => store.dispatch({ type: "toggle-play", id }),
    };
    const panel = new ExpressionList({ store, input, ...handlers }).mount(workspace);
    const graph = new GraphPaper({ store, input }).mount(workspace);

    let traceIndex = null;
    const connection = new GraphConnection(
        worker,
        () => ({
            rev: store.state.rev,
            expressions: store.state.expressions.map((e) => ({ id: e.id, text: e.text, hidden: e.hidden })),
            view: graph.bounds(store.state.viewport),
        }),
        (message) => {
            store.dispatch({ type: "graph-computed", message });
            graph.computedFor = message.view;
            traceIndex = new TraceIndex(message.results, message.view, store.state.expressions);
            graph.setTrace(null);
            graph.draw();
            settleIfIdle();
        }
    );

    function settleIfIdle() {
        if (connection.busy || store.state.renderedRev !== store.state.rev)
            return;
        window.dispatchEvent(new Event(SETTLED_EVENT));
        if (store.state.playingId)
            animate(store.state.playingId);
    }

    store.subscribe((action, changesGraph) => {
        panel.update();
        graph.update();
        if (action.type === "set-viewport")
            graph.draw();
        if (changesGraph)
            connection.schedule();
        else if (action.type === "toggle-play" && store.state.playingId)
            animate(store.state.playingId);
        else if (action.type === "toggle-play" && !animating)
            window.dispatchEvent(new Event(ANIMATION_STOPPED_EVENT));
    });

    // A playing slider advances one step each time the previous frame has been
    // evaluated and drawn, instead of on animation frames, so a measured step
    // is all work and no waiting for vsync.
    let animating = false;
    async function animate(id) {
        if (animating)
            return;
        animating = true;
        await nextTask();
        animating = false;
        if (store.state.playingId !== id) {
            window.dispatchEvent(new Event(ANIMATION_STOPPED_EVENT));
            return;
        }
        const e = store.expression(id);
        const value = Number(/=\s*(-?[\d.]+)/.exec(e.text)?.[1] ?? 0);
        const { min, max } = e.slider;
        const stepSize = (max - min) / 200;
        store.dispatch({ type: "animate-step", id, value: value + stepSize > max ? min : value + stepSize });
    }

    function handleKey(id, event) {
        if (store.state.selectedId !== id)
            store.dispatch({ type: "select", id });
        const e = store.expression(id);
        const position = store.index(id);
        switch (event.key) {
            case "Enter":
                event.preventDefault();
                store.dispatch({ type: "commit", id });
                panel.row(store.state.selectedId)?.focus();
                return;
            case "Backspace":
                event.preventDefault();
                if (e.text)
                    store.dispatch({ type: "set-text", id, text: e.text.slice(0, -1) });
                else if (position > 0)
                    store.dispatch({ type: "delete", id });
                return;
            case "ArrowUp":
            case "ArrowDown": {
                const next = store.state.expressions[position + (event.key === "ArrowUp" ? -1 : 1)];
                if (next)
                    store.dispatch({ type: "select", id: next.id });
                return;
            }
        }
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey) {
            event.preventDefault();
            store.dispatch({ type: "set-text", id, text: e.text + event.key });
        }
    }

    function beginSliderDrag(id, track, event) {
        event.preventDefault();
        const rect = track.getBoundingClientRect();
        const valueAt = (clientX) => {
            const { min, max } = store.expression(id).slider;
            const fraction = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
            return min + fraction * (max - min);
        };
        store.dispatch({ type: "select", id });
        store.dispatch({ type: "set-slider", id, value: valueAt(event.clientX) });
        const move = (e) => store.dispatch({ type: "set-slider", id, value: valueAt(e.clientX) });
        const up = () => {
            window.removeEventListener("mousemove", move);
            window.removeEventListener("mouseup", up);
        };
        window.addEventListener("mousemove", move);
        window.addEventListener("mouseup", up);
    }

    function zoomAbout(factor, px, py) {
        const v = store.state.viewport;
        const scale = Math.min(5000, Math.max(0.5, v.scale * factor));
        const wx = v.cx + (px - graph.width / 2) / v.scale;
        const wy = v.cy - (py - graph.height / 2) / v.scale;
        store.dispatch({ type: "set-viewport", viewport: { scale, cx: wx - (px - graph.width / 2) / scale, cy: wy + (py - graph.height / 2) / scale } });
    }

    graph.node.addEventListener(
        "wheel",
        (event) => {
            event.preventDefault();
            const rect = graph.node.getBoundingClientRect();
            zoomAbout(Math.exp(-event.deltaY * 0.0015), event.clientX - rect.left, event.clientY - rect.top);
        },
        { passive: false }
    );
    graph.zoomIn.addEventListener("click", () => zoomAbout(1.5, graph.width / 2, graph.height / 2));
    graph.zoomOut.addEventListener("click", () => zoomAbout(1 / 1.5, graph.width / 2, graph.height / 2));
    graph.home.addEventListener("click", () => store.dispatch({ type: "set-viewport", viewport: { cx: 0, cy: 0, scale: 40 } }));
    graph.canvas.addEventListener("mousedown", (event) => {
        event.preventDefault();
        let lastX = event.clientX;
        let lastY = event.clientY;
        input.panning = true;
        const move = (e) => {
            const v = store.state.viewport;
            store.dispatch({ type: "set-viewport", viewport: { cx: v.cx - (e.clientX - lastX) / v.scale, cy: v.cy + (e.clientY - lastY) / v.scale } });
            lastX = e.clientX;
            lastY = e.clientY;
        };
        const up = () => {
            input.panning = false;
            window.removeEventListener("mousemove", move);
            window.removeEventListener("mouseup", up);
            store.dispatch({ type: "select", id: store.state.selectedId });
        };
        window.addEventListener("mousemove", move);
        window.addEventListener("mouseup", up);
    });
    graph.canvas.addEventListener("mousemove", (event) => {
        if (input.panning || !traceIndex)
            return;
        const rect = graph.canvas.getBoundingClientRect();
        graph.setTrace(traceIndex.nearest(event.clientX - rect.left, event.clientY - rect.top));
    });
    graph.canvas.addEventListener("mouseleave", () => graph.setTrace(null));
    window.addEventListener("resize", () => {
        graph.measure();
        connection.schedule();
    });

    window.addEventListener(SETTLED_EVENT, () => root.setAttribute("data-ready", ""), { once: true });
    store.dispatch({ type: "load", texts: INITIAL_GRAPH });
}

start();
