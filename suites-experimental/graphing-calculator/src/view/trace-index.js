// A bucket grid over every sampled curve, rebuilt on the main thread for each
// worker result, so hovering the graph can find the nearest curve point
// without walking every path.

const CELL = 24;

export class TraceIndex {
    constructor(results, view, expressions) {
        this.view = view;
        this.cols = Math.max(1, Math.ceil(view.width / CELL));
        this.rows = Math.max(1, Math.ceil(view.height / CELL));
        const cellCount = this.cols * this.rows;
        const hidden = new Set(expressions.filter((e) => e.hidden).map((e) => e.id));
        this.paths = results.filter((r) => r.path && r.path.length >= 4 && !hidden.has(r.id));

        // Two passes: count the segments in each cell, then fill a flat array
        // of (path, segment) pairs laid out cell by cell.
        const counts = new Uint32Array(cellCount + 1);
        this.#forEachSegment((cell) => counts[cell + 1]++);
        for (let i = 0; i < cellCount; i++)
            counts[i + 1] += counts[i];
        this.offsets = counts;
        this.entries = new Uint32Array(2 * counts[cellCount]);
        const fill = counts.slice(0, cellCount);
        this.#forEachSegment((cell, p, s) => {
            const at = 2 * fill[cell]++;
            this.entries[at] = p;
            this.entries[at + 1] = s;
        });
    }

    // Visits every cell a segment's bounding box overlaps, so a long segment
    // is found from any cell along it.
    #forEachSegment(visit) {
        const { width, height } = this.view;
        for (let p = 0; p < this.paths.length; p++) {
            const path = this.paths[p].path;
            for (let s = 0; s + 3 < path.length; s += 2) {
                const x0 = path[s];
                const y0 = path[s + 1];
                const x1 = path[s + 2];
                const y1 = path[s + 3];
                if (Number.isNaN(x0) || Number.isNaN(x1))
                    continue;
                if (Math.max(x0, x1) < 0 || Math.max(y0, y1) < 0 || Math.min(x0, x1) > width || Math.min(y0, y1) > height)
                    continue;
                const i0 = Math.max(0, Math.floor(Math.min(x0, x1) / CELL));
                const i1 = Math.min(this.cols - 1, Math.floor(Math.max(x0, x1) / CELL));
                const j0 = Math.max(0, Math.floor(Math.min(y0, y1) / CELL));
                const j1 = Math.min(this.rows - 1, Math.floor(Math.max(y0, y1) / CELL));
                for (let j = j0; j <= j1; j++) {
                    for (let i = i0; i <= i1; i++)
                        visit(j * this.cols + i, p, s);
                }

            }
        }
    }

    // The closest point on any curve within `radius` px of (x, y), or null.
    nearest(x, y, radius = 14) {
        let best = null;
        let bestDistance = radius * radius;
        const i0 = Math.floor((x - radius) / CELL);
        const i1 = Math.floor((x + radius) / CELL);
        const j0 = Math.floor((y - radius) / CELL);
        const j1 = Math.floor((y + radius) / CELL);
        for (let j = Math.max(0, j0); j <= Math.min(this.rows - 1, j1); j++) {
            for (let i = Math.max(0, i0); i <= Math.min(this.cols - 1, i1); i++) {
                const cell = j * this.cols + i;
                for (let e = this.offsets[cell]; e < this.offsets[cell + 1]; e++) {
                    const p = this.entries[2 * e];
                    const s = this.entries[2 * e + 1];
                    const path = this.paths[p].path;
                    const ax = path[s];
                    const ay = path[s + 1];
                    const dx = path[s + 2] - ax;
                    const dy = path[s + 3] - ay;
                    const length = dx * dx + dy * dy;
                    const t = length ? Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / length)) : 0;
                    const px = ax + t * dx;
                    const py = ay + t * dy;
                    const distance = (px - x) ** 2 + (py - y) ** 2;
                    if (distance < bestDistance) {
                        bestDistance = distance;
                        best = { id: this.paths[p].id, px, py };
                    }
                }
            }
        }
        if (!best)
            return null;
        const v = this.view;
        best.x = v.xmin + (best.px / v.width) * (v.xmax - v.xmin);
        best.y = v.ymax - (best.py / v.height) * (v.ymax - v.ymin);
        return best;
    }
}
