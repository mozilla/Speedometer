// One place to import the parts of Polymer the components use, configured the
// way large Polymer sites ship it.
import { setLegacyOptimizations, setLegacyWarnings, setPassiveTouchGestures } from "@polymer/polymer/lib/utils/settings.js";

setLegacyOptimizations(true);
setLegacyWarnings(false);
setPassiveTouchGestures(true);

export { Polymer } from "@polymer/polymer/lib/legacy/polymer-fn.js";
export { html } from "@polymer/polymer/lib/utils/html-tag.js";
export { wrap } from "@polymer/polymer/lib/utils/wrap.js";
import "@polymer/polymer/lib/elements/dom-repeat.js";
import "@polymer/polymer/lib/elements/dom-if.js";
import "./styles/shared-styles.js";
