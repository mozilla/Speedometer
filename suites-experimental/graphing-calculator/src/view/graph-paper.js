// The graph: grid, axes and labels drawn with Canvas 2D, then every curve,
// point list and the selected curve's points of interest from the worker.
// The grid is cached per viewport and each curve keeps its Path2D, so a redraw
// for new results or a moved viewport only re-strokes; the hover marker lives
// on an overlay canvas and never redraws the graph.

import { View, el } from "./view.js";
import { formatNumber } from "../math/typeset.js";

function niceStep(raw) {
    const power = 10 ** Math.floor(Math.log10(raw));
    const fraction = raw / power;
    const nice = fraction < 1.5 ? 1 : fraction < 3.5 ? 2 : fraction < 7.5 ? 5 : 10;
    return { major: nice * power, minor: (nice * power) / (nice === 2 ? 4 : 5) };
}

export class GraphPaper extends View {
    width = 0;
    height = 0;

    build() {
        const node = el("section", "graph-paper", { "aria-label": "Graph" });
        this.canvas = el("canvas", "graph-canvas");
        this.overlay = el("canvas", "graph-canvas graph-overlay");
        this.gridLayer = document.createElement("canvas");
        node.append(this.canvas, this.overlay);
        const controls = el("div", "graph-controls");
        this.zoomIn = el("button", "graph-button", { "aria-label": "Zoom In", type: "button" });
        this.zoomIn.textContent = "+";
        this.zoomOut = el("button", "graph-button", { "aria-label": "Zoom Out", type: "button" });
        this.zoomOut.textContent = "−";
        this.home = el("button", "graph-button graph-home", { "aria-label": "Reset view", type: "button" });
        this.home.textContent = "⌂";
        controls.append(this.zoomIn, this.zoomOut, this.home);
        node.append(controls);
        this.readout = el("div", "graph-readout", { "aria-live": "polite" });
        node.append(this.readout);
        this.traceLabel = el("div", "graph-trace");
        this.traceLabel.hidden = true;
        node.append(this.traceLabel);
        return node;
    }

    didMount() {
        const { store } = this.props;
        this.toggleClass(this.node, "is-panning", () => this.props.input.panning);
        this.text(this.readout, () => {
            const s = store.state;
            const curves = [...s.geometry.values()].filter((r) => r.path || r.points).length;
            return `${curves} curves · ${s.expressions.length} expressions`;
        });
        this.measure();
    }

    // Hover tracing: a marker on the nearest curve and a label with its
    // coordinates, or nothing when `hit` is null.
    setTrace(hit) {
        const ctx = this.overlay.getContext("2d");
        ctx.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
        if (this.trace)
            ctx.clearRect(this.trace.px - 8, this.trace.py - 8, 16, 16);
        this.trace = hit;
        if (hit) {
            const color = this.props.store.byId().get(hit.id)?.color ?? "#333";
            this.traceLabel.textContent = `(${formatNumber(hit.x)}, ${formatNumber(hit.y)})`;
            this.traceLabel.style.setProperty("--trace-color", color);
            this.traceLabel.style.transform = `translate(${Math.round(hit.px + 10)}px, ${Math.round(hit.py - 28)}px)`;
        }
        this.traceLabel.hidden = !hit;
        if (hit) {
            ctx.beginPath();
            ctx.arc(hit.px, hit.py, 5, 0, 2 * Math.PI);
            ctx.fillStyle = this.props.store.byId().get(hit.id)?.color ?? "#333";
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = "#fff";
            ctx.stroke();
        }
    }

    measure() {
        const rect = this.node.getBoundingClientRect();
        this.width = Math.max(1, Math.round(rect.width));
        this.height = Math.max(1, Math.round(rect.height));
        const ratio = window.devicePixelRatio || 1;
        for (const canvas of [this.canvas, this.overlay, this.gridLayer]) {
            canvas.width = Math.round(this.width * ratio);
            canvas.height = Math.round(this.height * ratio);
            canvas.style.width = `${this.width}px`;
            canvas.style.height = `${this.height}px`;
        }
        this.ratio = ratio;
        this.gridKey = null;
    }

    bounds(viewport) {
        const halfW = this.width / 2 / viewport.scale;
        const halfH = this.height / 2 / viewport.scale;
        return { xmin: viewport.cx - halfW, xmax: viewport.cx + halfW, ymin: viewport.cy - halfH, ymax: viewport.cy + halfH, width: this.width, height: this.height };
    }

    // Results are in the pixel space of the viewport they were computed for;
    // drawing them under the current one keeps a pan or zoom responsive while
    // the next evaluation is in flight.
    draw() {
        const { store } = this.props;
        const s = store.state;
        const ctx = this.canvas.getContext("2d");
        const view = this.bounds(s.viewport);
        const gridKey = `${view.xmin},${view.xmax},${view.ymin},${view.ymax}`;
        if (gridKey !== this.gridKey) {
            this.gridKey = gridKey;
            const grid = this.gridLayer.getContext("2d");
            grid.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
            grid.clearRect(0, 0, this.width, this.height);
            this.drawGrid(grid, view);
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        ctx.drawImage(this.gridLayer, 0, 0);
        ctx.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);

        const computedFor = this.computedFor ?? view;
        const scale = (view.xmax - view.xmin) / (computedFor.xmax - computedFor.xmin);
        const dx = ((computedFor.xmin - view.xmin) / (view.xmax - view.xmin)) * this.width;
        const dy = ((view.ymax - computedFor.ymax) / (view.ymax - view.ymin)) * this.height;
        ctx.save();
        ctx.translate(dx, dy);
        ctx.scale(1 / scale, 1 / scale);
        const lineScale = scale;

        for (const e of s.expressions) {
            const result = s.geometry.get(e.id);
            if (!result || e.hidden)
                continue;
            if (result.path)
                this.drawPath(ctx, result, e.color, 2.5 * lineScale);
            if (result.points)
                this.drawPoints(ctx, result.points, e.color, lineScale);
            if (result.pois && e.id === s.selectedId)
                this.drawPoints(ctx, result.pois, "#7b7b7b", 0.8 * lineScale);
        }
        ctx.restore();
    }

    drawGrid(ctx, view) {
        const { major, minor } = niceStep(90 / (this.width / (view.xmax - view.xmin)));
        const sx = this.width / (view.xmax - view.xmin);
        const sy = this.height / (view.ymax - view.ymin);
        const X = (x) => (x - view.xmin) * sx;
        const Y = (y) => (view.ymax - y) * sy;

        const lines = (step, color, width) => {
            ctx.beginPath();
            for (let x = Math.ceil(view.xmin / step) * step; x <= view.xmax; x += step) {
                const px = Math.round(X(x)) + 0.5;
                ctx.moveTo(px, 0);
                ctx.lineTo(px, this.height);
            }
            for (let y = Math.ceil(view.ymin / step) * step; y <= view.ymax; y += step) {
                const py = Math.round(Y(y)) + 0.5;
                ctx.moveTo(0, py);
                ctx.lineTo(this.width, py);
            }
            ctx.strokeStyle = color;
            ctx.lineWidth = width;
            ctx.stroke();
        };
        lines(minor, "#ececec", 1);
        lines(major, "#cfcfcf", 1);

        const ox = Math.min(this.width - 1, Math.max(0, X(0)));
        const oy = Math.min(this.height - 1, Math.max(0, Y(0)));
        ctx.beginPath();
        ctx.moveTo(Math.round(ox) + 0.5, 0);
        ctx.lineTo(Math.round(ox) + 0.5, this.height);
        ctx.moveTo(0, Math.round(oy) + 0.5);
        ctx.lineTo(this.width, Math.round(oy) + 0.5);
        ctx.strokeStyle = "#3a3a3a";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Tick labels with a white halo so they stay readable over curves.
        ctx.font = "12px system-ui, sans-serif";
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#fff";
        ctx.fillStyle = "#2b2b2b";
        ctx.textBaseline = "top";
        for (let x = Math.ceil(view.xmin / major) * major; x <= view.xmax; x += major) {
            if (Math.abs(x) < major / 2)
                continue;
            const label = formatNumber(x);
            const w = ctx.measureText(label).width;
            const px = X(x) - w / 2;
            const py = Math.min(this.height - 16, oy + 4);
            ctx.strokeText(label, px, py);
            ctx.fillText(label, px, py);
        }
        ctx.textBaseline = "middle";
        for (let y = Math.ceil(view.ymin / major) * major; y <= view.ymax; y += major) {
            if (Math.abs(y) < major / 2)
                continue;
            const label = formatNumber(y);
            const w = ctx.measureText(label).width;
            const px = Math.max(2, ox - w - 5);
            ctx.strokeText(label, px, Y(y));
            ctx.fillText(label, px, Y(y));
        }
    }

    // Built once per result; redraws under a new viewport reuse it.
    #paths = new WeakMap();

    pathFor(result) {
        let shape = this.#paths.get(result);
        if (shape)
            return shape;
        shape = new Path2D();
        const path = result.path;
        let pen = false;
        for (let i = 0; i < path.length; i += 2) {
            const x = path[i];
            const y = path[i + 1];
            if (Number.isNaN(x)) {
                pen = false;
                continue;
            }
            if (pen) {
                shape.lineTo(x, y);
            } else {
                shape.moveTo(x, y);
                pen = true;
            }
        }
        this.#paths.set(result, shape);
        return shape;
    }

    drawPath(ctx, result, color, width) {
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.stroke(this.pathFor(result));
    }

    drawPoints(ctx, points, color, scale) {
        ctx.beginPath();
        const r = 3.5 * scale;
        for (let i = 0; i < points.length; i += 2) {
            ctx.moveTo(points[i] + r, points[i + 1]);
            ctx.arc(points[i], points[i + 1], r, 0, 2 * Math.PI);
        }
        ctx.fillStyle = color;
        ctx.fill();
        ctx.lineWidth = 1 * scale;
        ctx.strokeStyle = "#fff";
        ctx.stroke();
    }
}
