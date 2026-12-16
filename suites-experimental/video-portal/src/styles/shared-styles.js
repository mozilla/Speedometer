import "@polymer/polymer/lib/elements/dom-module.js";

// Style modules included by the components. ShadyCSS rewrites a copy of each
// included module for every component that includes it, which is how a large
// Polymer site ends up with tens of thousands of document-level rules.

const SHARED = `
:host { display: block; box-sizing: border-box; }
:host([hidden]), [hidden] { display: none !important; }
* { box-sizing: border-box; }
a { color: inherit; text-decoration: none; }
button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; }
h1, h2, h3, h4, p { margin: 0; }
.flex { display: flex; }
.flex-1 { flex: 1 1 0; min-width: 0; }
.flex-none { flex: none; }
.row { display: flex; flex-direction: row; align-items: center; }
.column { display: flex; flex-direction: column; }
.wrap { flex-wrap: wrap; }
.center { align-items: center; justify-content: center; }
.start { align-items: flex-start; }
.space-between { justify-content: space-between; }
.gap-4 { gap: 4px; }
.gap-8 { gap: 8px; }
.gap-12 { gap: 12px; }
.gap-16 { gap: 16px; }
.relative { position: relative; }
.absolute { position: absolute; }
.fill { position: absolute; inset: 0; }
.ellipsis { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.clamp-1, .clamp-2, .clamp-3, .clamp-4 { display: -webkit-box; -webkit-box-orient: vertical; overflow: hidden; }
.clamp-1 { -webkit-line-clamp: 1; line-clamp: 1; }
.clamp-2 { -webkit-line-clamp: 2; line-clamp: 2; }
.clamp-3 { -webkit-line-clamp: 3; line-clamp: 3; }
.clamp-4 { -webkit-line-clamp: 4; line-clamp: 4; }
.text-title { font-size: var(--vp-title-size, 1.6rem); line-height: 2.2rem; font-weight: 500; color: var(--vp-text-primary); }
.text-body { font-size: 1.4rem; line-height: 2rem; color: var(--vp-text-primary); }
.text-secondary { font-size: 1.2rem; line-height: 1.8rem; color: var(--vp-text-secondary); }
.text-caption { font-size: 1.2rem; line-height: 1.6rem; color: var(--vp-text-secondary); }
.text-strong { font-weight: 500; }
.text-bold { font-weight: 600; }
.muted { color: var(--vp-text-secondary); }
.dot::before { content: "•"; margin: 0 4px; }
.separator { height: 1px; background: var(--vp-divider); margin: 8px 0; }
.round { border-radius: 50%; }
.rounded { border-radius: var(--vp-radius, 8px); }
.rounded-lg { border-radius: 12px; }
.hidden-a11y { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.surface { background: var(--vp-surface); }
.raised { background: var(--vp-surface-raised); box-shadow: 0 4px 32px rgba(0, 0, 0, 0.1); }
.hover-surface:hover { background: var(--vp-hover); }
.focus-ring:focus-visible { outline: 2px solid var(--vp-focus); outline-offset: 2px; }
.badge-row { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; }
.chip-like { display: inline-flex; align-items: center; height: 32px; padding: 0 12px; border-radius: 8px; background: var(--vp-chip); font-size: 1.4rem; font-weight: 500; white-space: nowrap; }
.chip-like.selected { background: var(--vp-text-primary); color: var(--vp-surface); }
.spacer-8 { height: 8px; }
.spacer-16 { height: 16px; }
.spacer-24 { height: 24px; }
.mt-4 { margin-top: 4px; }
.mt-8 { margin-top: 8px; }
.mt-12 { margin-top: 12px; }
.mt-16 { margin-top: 16px; }
.mb-8 { margin-bottom: 8px; }
.mb-16 { margin-bottom: 16px; }
.ml-8 { margin-left: 8px; }
.mr-8 { margin-right: 8px; }
.p-8 { padding: 8px; }
.p-12 { padding: 12px; }
.p-16 { padding: 16px; }
.px-16 { padding-left: 16px; padding-right: 16px; }
.py-8 { padding-top: 8px; padding-bottom: 8px; }
.w-full { width: 100%; }
.h-full { height: 100%; }
.pointer { cursor: pointer; }
.no-select { user-select: none; -webkit-user-select: none; }
.bold { font-weight: 600; }
.italic { font-style: italic; }
.vp-link { color: var(--vp-link); cursor: pointer; }
.vp-link:hover { text-decoration: underline; }
.transition { transition: background-color 0.1s cubic-bezier(0.05, 0, 0, 1), opacity 0.1s; }
`;

const BUTTONS = `
.button { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 36px; padding: 0 16px; border-radius: 18px; font-size: 1.4rem; font-weight: 500; line-height: 36px; white-space: nowrap; }
.button.tonal { background: var(--vp-chip); }
.button.tonal:hover { background: var(--vp-chip-hover); }
.button.filled { background: var(--vp-text-primary); color: var(--vp-surface); }
.button.filled:hover { opacity: 0.9; }
.button.text { background: transparent; color: var(--vp-link); }
.button.text:hover { background: var(--vp-link-hover); }
.button.small { height: 32px; line-height: 32px; padding: 0 12px; border-radius: 16px; font-size: 1.2rem; }
.button.icon-only { width: 40px; padding: 0; border-radius: 50%; }
.button.icon-only.small { width: 32px; }
.button .icon { width: 24px; height: 24px; flex: none; margin-left: -6px; }
.button.icon-only .icon { margin: 0; }
.button.small .icon { width: 20px; height: 20px; }
.button[disabled] { opacity: 0.4; pointer-events: none; }
.segmented { display: inline-flex; border-radius: 18px; background: var(--vp-chip); overflow: hidden; }
.segmented > .button { border-radius: 0; background: transparent; }
.segmented > .button:hover { background: var(--vp-chip-hover); }
.segmented > .divider { width: 1px; margin: 6px 0; background: var(--vp-divider-strong); }
`;

const LOCKUP = `
.lockup { position: relative; display: flex; gap: 16px; }
.lockup .thumb-wrap { position: relative; flex: none; }
.lockup .details { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; }
.lockup .title { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; font-size: var(--vp-lockup-title-size, 1.6rem); line-height: var(--vp-lockup-title-line, 2.2rem); font-weight: 500; color: var(--vp-text-primary); max-height: calc(2 * var(--vp-lockup-title-line, 2.2rem)); }
.lockup .metadata { font-size: 1.2rem; line-height: 1.8rem; color: var(--vp-text-secondary); display: flex; flex-wrap: wrap; }
.lockup .metadata > span + span::before { content: "•"; margin: 0 4px; }
.lockup .owner-row { display: flex; align-items: center; gap: 8px; margin: 12px 0; font-size: 1.2rem; color: var(--vp-text-secondary); }
.lockup .menu { position: absolute; top: 0; right: -8px; opacity: 0; }
.lockup:hover .menu, .lockup:focus-within .menu, .lockup .menu.open { opacity: 1; }
.lockup.vertical { flex-direction: column; gap: 12px; }
.lockup.vertical .thumb-wrap { width: 100%; }
`;

function registerStyleModule(id, css) {
    const template = document.createElement("template");
    template.innerHTML = `<dom-module id="${id}"><template><style>${css}</style></template></dom-module>`;
    document.head.appendChild(template.content);
}

registerStyleModule("vp-shared-styles", SHARED);
registerStyleModule("vp-button-styles", BUTTONS);
registerStyleModule("vp-lockup-styles", LOCKUP);
