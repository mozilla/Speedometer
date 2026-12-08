## Description

Online graphing calculators are a popular kind of web app, used every day in
classrooms. A user types expressions into a list on the left, and the graph on
the right redraws on every keystroke. They drag sliders, zoom and pan the
graph, hover curves to read off points, and animate a parameter.

This workload is an original, self-contained app built to reproduce the kind
of work such a calculator does. It was modeled on profiles of a production
graphing calculator taken from the outside (with the Firefox Profiler while
typing, dragging sliders, animating, zooming and panning). It is **not**
derived from any existing product's source code. All names and expressions
are made up for it, and it has no third-party runtime code.

## What are we testing

-   A hand-rolled, binding-based view layer: every state change walks the
    whole expression list and re-reads every binding, and only bindings
    whose value changed touch the DOM. Rows are keyed and reconciled with
    `insertBefore`
-   Math typesetting to HTML: each expression is tokenized and parsed
    (Pratt parser, implicit multiplication, user-defined functions), then
    rendered with `innerHTML` as nested spans for fractions, powers, roots
    and brackets. Brackets are stretched to their contents after one batch
    of `getBoundingClientRect` reads, which forces a layout
-   A main-thread model of the graph: on every text change the panel
    re-analyzes all expressions itself to highlight the rows the selected
    row reads from and feeds into
-   A module worker that re-analyzes the whole graph on every request,
    generates JavaScript for each expression with slider values inlined
    (`new Function`, with an LRU cache), and samples the curves for the
    current viewport:
    -   adaptive subdivision for explicit curves, with golden-section
        extrema and bisection roots as points of interest
    -   polar curves
    -   implicit curves by marching squares with quadtree refinement
        Curves whose generated code and viewport are unchanged reuse the last
        request's samples, so a keystroke resamples only what it affects, while
        zooming and panning resample everything
-   One request in flight at a time, with coalescing, and transferred
    `Float32Array` buffers back to the main thread
-   Canvas 2D drawing of the grid, labels, curves and point lists. The grid
    is cached on an offscreen canvas per viewport, each curve keeps a
    `Path2D`, and results from the previous viewport are transformed and
    redrawn while the next ones are computed. The hover marker is drawn on a
    separate overlay canvas
-   A bucket-grid index of all curve segments, rebuilt on the main thread
    for each result, for hover tracing

## How are we testing

The initial graph (four sliders, explicit, polar and implicit curves, a
200-element list, a point spiral and a user function) is part of the app and
is deterministic. There is no `Math.random` and no clock.

The app fires `graph-settled` on `window` once the latest change has been
evaluated by the worker and drawn. The steps wait for it after each event,
not on timers. A playing slider advances one step as soon as the previous
frame has settled (via `MessageChannel`, not `requestAnimationFrame`), so its
step measures frames of work, not vsync waits.

-   `TypeExpressions`: types seven new expressions one key at a time into
    the selected row, pressing Enter after each. Undefined names get sliders.
-   `EditSharedFunction`: selects the user-defined function and rewrites the
    end of its body. Two curves call it, so each key resamples both of
    them; the intermediate keys leave the body invalid for a moment, as
    real typing does.
-   `DragSlider`: drags the first slider back and forth over 40 moves.
-   `ZoomGraph`: zooms in and back out with 30 wheel events.
-   `PanAndHoverGraph`: drags the graph over 30 moves, then hovers along
    the curves over 120 moves. Each hover finds the nearest curve point and
    moves the marker (on an overlay canvas) and the coordinate label.
-   `PlaySliderAnimation`: plays the `d` slider for 40 frames, then pauses it.
-   `HideDeleteAndUndo`: hides eight plotted expressions, deletes six rows,
    then undoes all fourteen changes.

The number of typed expressions, slider moves, zoom and pan events, hover
moves, animation frames, hides and deletes scale with the harness's
`getNumberOfItemsToAdd()` (100 by default).

## Developer Documentation

The app is plain JavaScript built with Vite, which is the only dependency
(a dev dependency). Sources are under `src/`:

-   `math/`: the tokenizer, parser, graph analysis and typesetter
-   `worker/`: code generation, curve sampling and the worker entry point
-   `state/`: the store, the worker connection and the dependency model
-   `view/`: the view layer, the expression list, the graph and the trace
    index

It can be previewed during development with `npm run dev`. To update the
files run in the harness, run `npm install --ignore-scripts` and then
`npm run build`. This regenerates the committed `dist/` directory and its
`resources.txt`. The build is minified like production code, and it keeps
source maps so profiles can be mapped back to the source.

The built workload can be loaded within the harness at e.g.
`http://localhost:8080/?developerMode&suites=GraphingCalculator-VanillaJS`,
or directly at
`http://localhost:8080/suites-experimental/graphing-calculator/dist/index.html`.
