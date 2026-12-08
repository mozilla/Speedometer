// Curve sampling. Everything is produced in screen pixels so the main thread
// only has to stroke what it receives.

const MAX_DEPTH = 10;
const TOLERANCE = 0.35;
const MAX_POIS = 200;

export class PathBuilder {
    data = new Float32Array(8192);
    length = 0;
    run = 0;
    merged = 0;

    #push(x, y) {
        if (this.length + 2 > this.data.length) {
            const bigger = new Float32Array(this.data.length * 2);
            bigger.set(this.data);
            this.data = bigger;
        }
        this.data[this.length++] = x;
        this.data[this.length++] = y;
    }

    // Drops the middle point of three that lie on one line, so long straight
    // runs cost one segment.
    addPoint(x, y) {
        if (this.run >= 2) {
            const n = this.length;
            const ax = this.data[n - 4];
            const ay = this.data[n - 3];
            const bx = this.data[n - 2];
            const by = this.data[n - 1];
            // Only the latest point is checked, so cap how many merge in a row
            // before the error along a gentle curve adds up.
            if (this.merged < 4 && colinear(ax, ay, bx, by, x, y)) {
                this.data[n - 2] = x;
                this.data[n - 1] = y;
                this.merged++;
                return;
            }
        }
        this.#push(x, y);
        this.merged = 0;
        this.run++;
    }

    breakPath() {
        if (this.run) {
            this.#push(NaN, NaN);
            this.run = 0;
        }
    }

    get isOpen() {
        return this.run > 0;
    }

    result() {
        return this.data.slice(0, this.length);
    }
}

function colinear(ax, ay, bx, by, cx, cy) {
    const abx = bx - ax;
    const aby = by - ay;
    const bcx = cx - bx;
    const bcy = cy - by;
    if (abx * bcx + aby * bcy <= 0)
        return false;
    const cross = Math.abs(abx * (cy - ay) - aby * (cx - ax));
    const length = Math.hypot(cx - ax, cy - ay);
    return length === 0 || cross / length < 0.2;
}

function clampPixel(value, extent) {
    return value < -10 * extent ? -10 * extent : value > 11 * extent ? 11 * extent : value;
}

class Viewport {
    constructor(view) {
        Object.assign(this, view);
        this.sx = view.width / (view.xmax - view.xmin);
        this.sy = view.height / (view.ymax - view.ymin);
    }
    mapX(x) {
        return clampPixel((x - this.xmin) * this.sx, this.width);
    }
    mapY(y) {
        return clampPixel((this.ymax - y) * this.sy, this.height);
    }
}

// y = f(x), or x = f(y) when `swap` is set.
export function sampleExplicit(fn, view, swap = false) {
    const vp = new Viewport(view);
    const path = new PathBuilder();
    const pois = [];
    const lo = swap ? vp.ymin : vp.xmin;
    const hi = swap ? vp.ymax : vp.xmax;
    const extent = swap ? vp.width : vp.height;
    const steps = Math.ceil((swap ? vp.height : vp.width) / 2);

    const sx = (u, v) => swap ? vp.mapX(v) : vp.mapX(u);
    const sy = (u, v) => swap ? vp.mapY(u) : vp.mapY(v);
    const emit = (u, v) => path.addPoint(sx(u, v), sy(u, v));
    const along = (u, v) => swap ? sx(u, v) : sy(u, v);

    function domainEdge(u0, u1, finiteAtStart) {
        let a = u0;
        let b = u1;
        for (let i = 0; i < 14; i++) {
            const m = (a + b) / 2;
            if (Number.isFinite(fn(m)) === finiteAtStart)
                a = m;
            else
                b = m;
        }
        return finiteAtStart ? a : b;
    }

    function extremum(u0, u1) {
        // Golden-section search for the turning point between u0 and u1.
        const ratio = 0.6180339887;
        let a = u0;
        let b = u1;
        const sign = fn((a + b) / 2) > fn(a) ? 1 : -1;
        for (let i = 0; i < 18; i++) {
            const c = b - ratio * (b - a);
            const d = a + ratio * (b - a);
            if (sign * fn(c) > sign * fn(d))
                b = d;
            else
                a = c;
        }
        const u = (a + b) / 2;
        pois.push(sx(u, fn(u)), sy(u, fn(u)));
    }

    function zero(u0, v0, u1) {
        let a = u0;
        let b = u1;
        let fa = v0;
        for (let i = 0; i < 26; i++) {
            const m = (a + b) / 2;
            const fm = fn(m);
            if (fa * fm <= 0) {
                b = m;
            } else {
                a = m;
                fa = fm;
            }
        }
        const u = (a + b) / 2;
        pois.push(sx(u, 0), sy(u, 0));
    }

    function segment(u0, v0, u1, v1, depth) {
        const finite0 = Number.isFinite(v0);
        const finite1 = Number.isFinite(v1);
        if (!finite0 && !finite1) {
            path.breakPath();
            return;
        }
        if (finite0 !== finite1) {
            const edge = domainEdge(u0, u1, finite0);
            if (finite0) {
                emit(edge, fn(edge));
                path.breakPath();
            } else {
                emit(edge, fn(edge));
                emit(u1, v1);
            }
            return;
        }
        if (!path.isOpen)
            emit(u0, v0);

        const um = (u0 + u1) / 2;
        const vm = fn(um);
        const x0 = sx(u0, v0);
        const y0 = sy(u0, v0);
        const x1 = sx(u1, v1);
        const y1 = sy(u1, v1);
        const xm = sx(um, vm);
        const ym = sy(um, vm);
        const chord = Math.hypot(x1 - x0, y1 - y0);
        const deviation = chord === 0 ? 0 : Math.abs((x1 - x0) * (ym - y0) - (y1 - y0) * (xm - x0)) / chord;
        const jump = Math.abs(along(u1, v1) - along(u0, v0));
        const offscreen = (y0 < -extent && y1 < -extent && ym < -extent) || (y0 > 2 * extent && y1 > 2 * extent && ym > 2 * extent);

        if (depth < MAX_DEPTH && !offscreen && (deviation > TOLERANCE || !Number.isFinite(vm) || jump > extent / 2)) {
            segment(u0, v0, um, vm, depth + 1);
            segment(um, vm, u1, v1, depth + 1);
            return;
        }
        if (depth >= MAX_DEPTH && jump > extent / 2) {
            // Still jumping at full depth: a vertical asymptote, so lift the pen.
            path.breakPath();
            emit(u1, v1);
            return;
        }
        if (pois.length < 2 * MAX_POIS) {
            if ((vm - v0) * (v1 - vm) < 0)
                extremum(u0, u1);
            if (v0 * v1 < 0)
                zero(u0, v0, u1);
        }
        emit(u1, v1);
    }

    let u0 = lo;
    let v0 = fn(lo);
    for (let k = 1; k <= steps; k++) {
        const u1 = lo + ((hi - lo) * k) / steps;
        const v1 = fn(u1);
        segment(u0, v0, u1, v1, 0);
        u0 = u1;
        v0 = v1;
    }
    return { path: path.result(), pois: new Float32Array(pois) };
}

// r = f(θ) for θ from 0 to 2π.
export function samplePolar(fn, view) {
    const vp = new Viewport(view);
    const path = new PathBuilder();
    const steps = 360;
    const end = 2 * Math.PI;
    const point = (t) => {
        const r = fn(t);
        return [vp.mapX(r * Math.cos(t)), vp.mapY(r * Math.sin(t))];
    };
    function segment(t0, p0, t1, p1, depth) {
        const finite = Number.isFinite(p0[0]) && Number.isFinite(p0[1]) && Number.isFinite(p1[0]) && Number.isFinite(p1[1]);
        if (!finite) {
            path.breakPath();
            return;
        }
        const tm = (t0 + t1) / 2;
        const pm = point(tm);
        const chord = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
        const deviation = chord === 0 ? 0 : Math.abs((p1[0] - p0[0]) * (pm[1] - p0[1]) - (p1[1] - p0[1]) * (pm[0] - p0[0])) / chord;
        if (depth < 8 && (deviation > TOLERANCE || chord > 6)) {
            segment(t0, p0, tm, pm, depth + 1);
            segment(tm, pm, t1, p1, depth + 1);
            return;
        }
        if (!path.isOpen)
            path.addPoint(p0[0], p0[1]);
        path.addPoint(p1[0], p1[1]);
    }
    let t0 = 0;
    let p0 = point(0);
    for (let k = 1; k <= steps; k++) {
        const t1 = (end * k) / steps;
        const p1 = point(t1);
        segment(t0, p0, t1, p1, 0);
        t0 = t1;
        p0 = p1;
    }
    return { path: path.result(), pois: new Float32Array(0) };
}

// F(x, y) = 0 by marching squares on a grid that is refined only in cells
// the curve passes through.
export function sampleImplicit(fn, view, cell = 12) {
    const vp = new Viewport(view);
    const cols = Math.ceil(vp.width / cell);
    const rows = Math.ceil(vp.height / cell);
    const toX = (px) => vp.xmin + px / vp.sx;
    const toY = (py) => vp.ymax - py / vp.sy;
    // An exact zero on a grid corner would count as a crossing on both of its
    // edges; nudging it to the positive side keeps every cell to 0, 2 or 4 hits.
    const F = (px, py) => {
        const v = fn(toX(px), toY(py));
        return v === 0 ? Number.MIN_VALUE : v;
    };

    const corners = new Float64Array((cols + 1) * (rows + 1));
    for (let j = 0; j <= rows; j++) {
        for (let i = 0; i <= cols; i++)
            corners[j * (cols + 1) + i] = F(i * cell, j * cell);
    }

    const segments = [];
    const crossing = (a, b) => Number.isFinite(a) && Number.isFinite(b) && a < 0 !== b < 0;
    const lerp = (p0, p1, v0, v1) => p0 + ((p1 - p0) * v0) / (v0 - v1);

    function leaf(x, y, size, v00, v10, v01, v11) {
        // Corners: 00 top-left, 10 top-right, 01 bottom-left, 11 bottom-right.
        const hits = [];
        if (crossing(v00, v10))
            hits.push(lerp(x, x + size, v00, v10), y);
        if (crossing(v10, v11))
            hits.push(x + size, lerp(y, y + size, v10, v11));
        if (crossing(v01, v11))
            hits.push(lerp(x, x + size, v01, v11), y + size);
        if (crossing(v00, v01))
            hits.push(x, lerp(y, y + size, v00, v01));
        if (hits.length === 4) {
            pushSegment(hits[0], hits[1], hits[2], hits[3], Math.max(Math.abs(v00), Math.abs(v10), Math.abs(v01), Math.abs(v11)));
        } else if (hits.length === 8) {
            // Saddle: the centre value decides which edges pair up.
            const centre = F(x + size / 2, y + size / 2);
            const bound = Math.max(Math.abs(v00), Math.abs(v10), Math.abs(v01), Math.abs(v11));
            if (centre * v00 > 0) {
                pushSegment(hits[0], hits[1], hits[2], hits[3], bound);
                pushSegment(hits[4], hits[5], hits[6], hits[7], bound);
            } else {
                pushSegment(hits[0], hits[1], hits[6], hits[7], bound);
                pushSegment(hits[2], hits[3], hits[4], hits[5], bound);
            }
        }
    }

    function pushSegment(x0, y0, x1, y1, bound) {
        // A sign change across a pole looks like a root; the value at the
        // segment's midpoint tells them apart.
        if (Math.abs(F((x0 + x1) / 2, (y0 + y1) / 2)) > 2 * bound)
            return;
        segments.push(x0, y0, x1, y1);
    }

    function refine(x, y, size, v00, v10, v01, v11, depth, force = false) {
        const any = crossing(v00, v10) || crossing(v10, v11) || crossing(v01, v11) || crossing(v00, v01);
        if (!any && !force)
            return;
        if (depth === 0) {
            leaf(x, y, size, v00, v10, v01, v11);
            return;
        }
        const h = size / 2;
        const top = F(x + h, y);
        const left = F(x, y + h);
        const centre = F(x + h, y + h);
        const right = F(x + size, y + h);
        const bottom = F(x + h, y + size);
        refine(x, y, h, v00, top, left, centre, depth - 1);
        refine(x + h, y, h, top, v10, centre, right, depth - 1);
        refine(x, y + h, h, left, centre, v01, bottom, depth - 1);
        refine(x + h, y + h, h, centre, right, bottom, v11, depth - 1);
    }

    // A curve can dip into a cell and leave through the same edge without any
    // corner changing sign, so cells next to a crossing are refined too.
    const marked = new Uint8Array(cols * rows);
    for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
            const k = j * (cols + 1) + i;
            const v00 = corners[k];
            const v10 = corners[k + 1];
            const v01 = corners[k + cols + 1];
            const v11 = corners[k + cols + 2];
            if (crossing(v00, v10) || crossing(v10, v11) || crossing(v01, v11) || crossing(v00, v01)) {
                for (let dj = -1; dj <= 1; dj++) {
                    for (let di = -1; di <= 1; di++) {
                        const ii = i + di;
                        const jj = j + dj;
                        if (ii >= 0 && jj >= 0 && ii < cols && jj < rows)
                            marked[jj * cols + ii] = 1;
                    }
                }
            }
        }
    }
    for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
            if (!marked[j * cols + i])
                continue;
            const k = j * (cols + 1) + i;
            refine(i * cell, j * cell, cell, corners[k], corners[k + 1], corners[k + cols + 1], corners[k + cols + 2], 2, true);
        }
    }
    return { path: linkSegments(segments), pois: new Float32Array(0) };
}

// Joins segments that share endpoints into polylines.
function linkSegments(segments) {
    const count = segments.length / 4;
    // Endpoints are matched on a 1/64 px grid, packed into one number.
    const key = (x, y) => (Math.round(x * 64) + 65536) * 262144 + Math.round(y * 64) + 65536;
    const ends = new Map();
    const addEnd = (k, s) => {
        const list = ends.get(k);
        if (list)
            list.push(s);
        else
            ends.set(k, [s]);
    };
    for (let s = 0; s < count; s++) {
        addEnd(key(segments[4 * s], segments[4 * s + 1]), s);
        addEnd(key(segments[4 * s + 2], segments[4 * s + 3]), s);
    }
    const used = new Uint8Array(count);
    const path = new PathBuilder();
    const nextFrom = (x, y) => {
        const list = ends.get(key(x, y));
        if (!list)
            return -1;
        for (const s of list) {
            if (!used[s])
                return s;
        }

        return -1;
    };
    for (let start = 0; start < count; start++) {
        if (used[start])
            continue;
        used[start] = 1;
        // Walk forward from the segment's second end, then backward from its first.
        const forward = [segments[4 * start], segments[4 * start + 1], segments[4 * start + 2], segments[4 * start + 3]];
        let x = forward[2];
        let y = forward[3];
        for (let s = nextFrom(x, y); s !== -1; s = nextFrom(x, y)) {
            used[s] = 1;
            const sameStart = key(segments[4 * s], segments[4 * s + 1]) === key(x, y);
            x = sameStart ? segments[4 * s + 2] : segments[4 * s];
            y = sameStart ? segments[4 * s + 3] : segments[4 * s + 1];
            forward.push(x, y);
        }
        const backward = [];
        x = forward[0];
        y = forward[1];
        for (let s = nextFrom(x, y); s !== -1; s = nextFrom(x, y)) {
            used[s] = 1;
            const sameStart = key(segments[4 * s], segments[4 * s + 1]) === key(x, y);
            x = sameStart ? segments[4 * s + 2] : segments[4 * s];
            y = sameStart ? segments[4 * s + 3] : segments[4 * s + 1];
            backward.push(x, y);
        }
        for (let i = backward.length - 2; i >= 0; i -= 2)
            path.addPoint(backward[i], backward[i + 1]);
        for (let i = 0; i < forward.length; i += 2)
            path.addPoint(forward[i], forward[i + 1]);
        path.breakPath();
    }
    return path.result();
}
