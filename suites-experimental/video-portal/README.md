# VideoPortal-Polymer

## Description

Video sharing sites are among the most visited pages on the web, and some of
the largest are built with Polymer. This workload is a video portal: a
masthead with a search box and suggestions, a guide, search results with
filters and shelves, a watch page with related videos and threaded comments,
and channel pages with a home tab and a video grid. It has no media: the player
area shows a poster frame and its control bar only.

The app is original, written for this workload with Polymer 3, and is **not**
derived from any existing product's source code. Its structure was modeled on
what a large production video site does, measured from the outside with Firefox
and Chrome performance profiles: the JavaScript/layout split, the DOM APIs it
calls and the shape of its data. All names, text and pictures are generated;
the icons were drawn for it. It ships no third-party assets.

## What are we testing

-   Polymer 3 legacy elements (`Polymer({...})` with behaviors and
    `legacyOptimizations`) on the ShadyDOM polyfill, forced on in `noPatch`
    mode as large Polymer sites ship it: every component tree is light DOM
    managed through `ShadyDOM.wrap()`, and ShadyCSS rewrites each component's
    styles into document-level rules, including a copy of the shared style
    modules per component.
-   Server-driven UI: responses are JSON trees of items keyed by the component
    that renders them. Lists stamp one component per item, reuse components in
    place when a list is replaced, and render long lists in chunks from a
    cooperative scheduler that runs time-boxed slices through a
    `MessageChannel`.
-   Response processing in JavaScript before anything renders: every item is
    validated against a runtime schema and copied, text becomes runs (query
    highlighting, links for timestamps, hashtags and mentions), thumbnails are
    resolved for the current layout, commands are checked, and entity mutations
    (likes, subscriptions, watch-later state) go to a keyed store that
    components subscribe to.
-   A command resolver, pub/sub, an in-memory router and a response cache for
    back navigation, so the watch page is reused from one video to the next and
    going back restores the cached response and comments.
-   Client logging: every rendered item is a visual element grafted under its
    parent, impressions are observed with an `IntersectionObserver`, and
    batches are encoded as protocol-buffers style binary messages, checksummed
    and base64 encoded before they are sent.
-   Forced layouts the way the real site does them: the video grid reads its
    width to decide how many items go in a row, the watch page reads its own
    width to move the related list between columns, and comment expanders are
    measured together to decide whether they need a "Read more" button.
-   ICU-style message formatting, compact numbers, relative dates and
    accessibility labels for every lockup.

## How are we testing

All content is generated deterministically at load time from fixed seeds (no
`Math.random`, no `Date.now`). An in-page server answers each request with a
JSON string, one `MessageChannel` task after it is made, so every iteration
renders identical data without a network. Item payloads are serialized once at
load time so that measured steps only pay for what the browser would do with a
response.

The app fires a window event once the result of an interaction has rendered,
including every chunk the scheduler split it into (`vp-suggestions-updated`,
`vp-navigate-finish`, `vp-continuation-applied`, `vp-reload-applied`,
`vp-replies-loaded`), and the steps wait on those instead of on timers.

-   `TypeSearchQuery`: types a query one key at a time; every key fetches
    suggestions, merges them with matching search history and renders the list.
-   `SubmitSearch`: presses Enter and renders the search results: a channel
    card, videos with chapters and badges, a shorts shelf and a "People also
    watched" shelf.
-   `LoadMoreSearchResults`: scrolls to the end of the results to load the next
    page.
-   `ApplySearchFilter`: selects the "Recently uploaded" filter, which replaces
    the results in place.
-   `NavigateToWatch`: opens the first result: player chrome, metadata,
    description and the related videos.
-   `LoadComments`: scrolls to the comments to load their first page.
-   `ExpandCommentReplies`: opens the replies of the first seven threads that
    have them.
-   `LoadMoreComments`: scrolls to load two more pages of comments.
-   `NavigateToRelatedVideo`: opens the first related video, reusing the watch
    page.
-   `NavigateBack`: goes back with Alt+Left; the app restores the previous
    video from its response and comments caches.
-   `NavigateToChannel`: opens the video owner's channel home: header, tabs,
    featured video and shelves.
-   `NavigateToChannelVideos`: switches to the Videos tab and its grid.
-   `LoadMoreChannelVideos`: scrolls the grid to load two more pages.

The number of continuation pages scales with the `complexity` parameter.

## Developer Documentation

The app is built with Vite. It can be previewed during development with
`npm run dev`. To update the files run in the harness you have to run
`npm run build`, which regenerates the committed `dist/` directory.

The built workload can be loaded within the harness at e.g.
`http://localhost:8080/?developerMode&suites=VideoPortal-Polymer`, or directly at
`http://localhost:8080/suites-experimental/video-portal/dist/index.html`.

The source is organized as:

-   `src/server/`: the catalog generator and the in-page server.
-   `src/core/`: services shared by the components (scheduler, network,
    response processing, schemas, entity store, commands, navigation, logging,
    formatting).
-   `src/behaviors/`: Polymer behaviors for rendering items and lists.
-   `src/elements/`: the components, grouped by page.
