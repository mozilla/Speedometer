var bs=(e,t,i)=>{if(!t.has(e))throw TypeError("Cannot "+i)};var u=(e,t,i)=>(bs(e,t,"read from private field"),i?i.call(e):t.get(e)),b=(e,t,i)=>{if(t.has(e))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(e):t.set(e,i)},D=(e,t,i,n)=>(bs(e,t,"write to private field"),n?n.call(e,i):t.set(e,i),i);var M=(e,t,i,n)=>({set _(s){D(e,t,s,i)},get _(){return u(e,t,n)}}),P=(e,t,i)=>(bs(e,t,"access private method"),i);/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/class Ph{toJSON(){return{}}}function j(e){return e.__shady||(e.__shady=new Ph),e.__shady}function C(e){return e&&e.__shady}/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const w=window.ShadyDOM||{};w.hasNativeShadowDOM=!!(Element.prototype.attachShadow&&Node.prototype.getRootNode);const Nh=()=>!!(window.customElements&&window.customElements.define),kh=()=>!!(window.customElements&&window.customElements.polyfillWrapFlushCallback),ws=Object.getOwnPropertyDescriptor(Node.prototype,"firstChild");w.hasDescriptors=!!(ws&&ws.configurable&&ws.get);w.inUse=w.force||!w.hasNativeShadowDOM;w.noPatch=w.noPatch||!1;w.preferPerformance=w.preferPerformance;w.patchOnDemand=w.noPatch==="on-demand";w.querySelectorImplementation=(()=>{const e=["native","selectorEngine"],t=w.querySelectorImplementation;if(e.indexOf(t)>-1)return t})();const Ah=navigator.userAgent.match("Trident");w.IS_IE=Ah;const Bl=(e,t)=>{const i=`ms${t[0].toUpperCase()+t.slice(1)}`;return e[i]?i:t},Ih=()=>!w.IS_IE,Ze=e=>{const t=C(e);return t&&t.firstChild!==void 0},W=e=>e instanceof ShadowRoot,nr=e=>{const t=C(e);let i=t&&t.root;return i&&i._hasInsertionPoint()};let wt=Element.prototype,Oh=wt.matches||wt.matchesSelector||wt.mozMatchesSelector||wt.msMatchesSelector||wt.oMatchesSelector||wt.webkitMatchesSelector;const sr=(e,t)=>Oh.call(e,t);let rr=document.createTextNode(""),Ul=0,or=[];new MutationObserver(()=>{for(;or.length;)try{or.shift()()}catch(e){throw rr.textContent=Ul++,e}}).observe(rr,{characterData:!0});const jl=e=>{or.push(e),rr.textContent=Ul++},Vl=(()=>document.contains?(e,t)=>e[m+"contains"](t):(e,t)=>e===t||e.documentElement&&e.documentElement[m+"contains"](t))(),Gl=(e,t)=>{for(;t;){if(t==e)return!0;t=t[h+"parentNode"]}return!1},ra=e=>e.getAttribute("id")||e.getAttribute("name"),oa=e=>e!=="length"&&isNaN(e),wi=e=>{for(let t=e.length-1;t>=0;t--){const i=e[t],n=ra(i);n&&oa(n)&&(e[n]=i)}return e.item=function(t){return e[t]},e.namedItem=function(t){if(oa(t)&&e[t])return e[t];for(const i of e)if(ra(i)==t)return i;return null},e},m="__shady_native_",h="__shady_",Wl=e=>{const t=[];for(let i=e[m+"firstChild"];i;i=i[m+"nextSibling"])t.push(i);return t},no=e=>{const t=[];for(let i=e[h+"firstChild"];i;i=i[h+"nextSibling"])t.push(i);return t},ql=(e,t,i)=>{if(i.configurable=!0,i.value)e[t]=i.value;else try{Object.defineProperty(e,t,i)}catch{}},ee=(e,t,i="",n)=>{for(let s in t)n&&n.indexOf(s)>=0||ql(e,i+s,t[s])},ar=(e,t)=>{for(let i in t)i in e&&ql(e,i,t[i])},V=e=>{const t={};return Object.getOwnPropertyNames(e).forEach(i=>{t[i]=Object.getOwnPropertyDescriptor(e,i)}),t},so=(e,t)=>{const i=Object.getOwnPropertyNames(t);for(let n=0,s;n<i.length;n++)s=i[n],e[s]=t[s]},Jl=e=>[].slice.call(e),aa=e=>e instanceof Node?e:document.createTextNode(""+e),At=(...e)=>{if(e.length===1)return aa(e[0]);const t=document.createDocumentFragment();for(const i of e)t.appendChild(aa(i));return t},Ss=(e,t=1)=>{for(;t>0;t--)e=e.reduce((i,n)=>(Array.isArray(n)?i.push(...n):i.push(n),i),[]);return e},Mh=e=>{const t=[],i=new Set;for(const n of e)i.has(n)||(t.push(n),i.add(n));return t};/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/let Si=[],lr;function Yl(e){lr||(lr=!0,jl(ps)),Si.push(e)}function ps(){lr=!1;let e=!!Si.length;for(;Si.length;)Si.shift()();return e}ps.list=Si;/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/class Rh{constructor(){this._scheduled=!1,this.addedNodes=[],this.removedNodes=[],this.callbacks=new Set}schedule(){this._scheduled||(this._scheduled=!0,jl(()=>{this.flush()}))}flush(){if(this._scheduled){this._scheduled=!1;let t=this.takeRecords();t.length&&this.callbacks.forEach(function(i){i(t)})}}takeRecords(){if(this.addedNodes.length||this.removedNodes.length){let t=[{addedNodes:this.addedNodes,removedNodes:this.removedNodes}];return this.addedNodes=[],this.removedNodes=[],t}return[]}}let Dh=function(e,t){const i=j(e);i.observer||(i.observer=new Rh),i.observer.callbacks.add(t);let n=i.observer;return{_callback:t,_observer:n,_node:e,takeRecords(){return n.takeRecords()}}},Lh=function(e){let t=e&&e._observer;t&&(t.callbacks.delete(e._callback),t.callbacks.size||(j(e._node).observer=null))};function $h(e,t){const i=t.getRootNode();return e.map(function(n){const s=i===n.target.getRootNode();if(s&&n.addedNodes){let r=Jl(n.addedNodes).filter(function(o){return i===o.getRootNode()});if(r.length)return n=Object.create(n),Object.defineProperty(n,"addedNodes",{value:r,configurable:!0}),n}else if(s)return n}).filter(function(n){return n})}/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/let Hh=/[&\u00A0"]/g,zh=/[&\u00A0<>]/g;function Kl(e){switch(e){case"&":return"&amp;";case"<":return"&lt;";case">":return"&gt;";case'"':return"&quot;";case" ":return"&nbsp;"}}function Fh(e){return e.replace(Hh,Kl)}function Bh(e){return e.replace(zh,Kl)}function Xl(e){let t={};for(let i=0;i<e.length;i++)t[e[i]]=!0;return t}let Uh=Xl(["area","base","br","col","command","embed","hr","img","input","keygen","link","meta","param","source","track","wbr"]),jh=Xl(["style","script","xmp","iframe","noembed","noframes","plaintext","noscript"]);function Vh(e,t,i){switch(e.nodeType){case Node.ELEMENT_NODE:{let n=e.localName,s="<"+n,r=e.attributes;for(let o=0,a;a=r[o];o++)s+=" "+a.name+'="'+Fh(a.value)+'"';return s+=">",Uh[n]?s:s+ro(e,i)+"</"+n+">"}case Node.TEXT_NODE:{let n=e.data;return t&&jh[t.localName]?n:Bh(n)}case Node.COMMENT_NODE:return"<!--"+e.data+"-->";default:throw window.console.error(e),new Error("not implemented")}}function ro(e,t){e.localName==="template"&&(e=e.content);let i="",n=t?t(e):e.childNodes;for(let s=0,r=n.length,o;s<r&&(o=n[s]);s++)i+=Vh(o,e,t);return i}/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const pn=w.hasDescriptors,be=m,cr={querySelector(e){return this[be+"querySelector"](e)},querySelectorAll(e){return this[be+"querySelectorAll"](e)}},Ql={},Zl=e=>{Ql[e]=t=>t[be+e]},Gh=(e,t)=>{cr[e]||(cr[e]=t)},li=(e,t)=>{ee(e,t,be);for(let i in t)Zl(i)},H=(e,t=[])=>{for(let i=0;i<t.length;i++){const n=t[i],s=Object.getOwnPropertyDescriptor(e,n);s&&(Object.defineProperty(e,be+n,s),s.value?Gh(n,s.value):Zl(n))}},ae=document.createTreeWalker(document,NodeFilter.SHOW_ALL,null,!1),le=document.createTreeWalker(document,NodeFilter.SHOW_ELEMENT,null,!1),xs=document.implementation.createHTMLDocument("inert"),la=e=>{let t;for(;t=e[be+"firstChild"];)e[be+"removeChild"](t)},Es=["firstElementChild","lastElementChild","children","childElementCount"],Cs=["querySelector","querySelectorAll","append","prepend","replaceChildren"],Wh=()=>{const e=["dispatchEvent","addEventListener","removeEventListener"];window.EventTarget?(H(window.EventTarget.prototype,e),window[be+"addEventListener"]===void 0&&H(Window.prototype,e)):(H(Node.prototype,e),H(Window.prototype,e),H(XMLHttpRequest.prototype,e)),pn?H(Node.prototype,["parentNode","firstChild","lastChild","previousSibling","nextSibling","childNodes","parentElement","textContent"]):li(Node.prototype,{parentNode:{get(){return ae.currentNode=this,ae.parentNode()}},firstChild:{get(){return ae.currentNode=this,ae.firstChild()}},lastChild:{get(){return ae.currentNode=this,ae.lastChild()}},previousSibling:{get(){return ae.currentNode=this,ae.previousSibling()}},nextSibling:{get(){return ae.currentNode=this,ae.nextSibling()}},childNodes:{get(){const i=[];ae.currentNode=this;let n=ae.firstChild();for(;n;)i.push(n),n=ae.nextSibling();return i}},parentElement:{get(){return le.currentNode=this,le.parentNode()}},textContent:{get(){switch(this.nodeType){case Node.ELEMENT_NODE:case Node.DOCUMENT_FRAGMENT_NODE:const i=document.createTreeWalker(this,NodeFilter.SHOW_TEXT,null,!1);let n="",s;for(;s=i.nextNode();)n+=s.nodeValue;return n;default:return this.nodeValue}},set(i){switch((typeof i>"u"||i===null)&&(i=""),this.nodeType){case Node.ELEMENT_NODE:case Node.DOCUMENT_FRAGMENT_NODE:la(this),(i.length>0||this.nodeType===Node.ELEMENT_NODE)&&this[be+"insertBefore"](document.createTextNode(i),void 0);break;default:this.nodeValue=i;break}}}}),H(Node.prototype,["appendChild","insertBefore","removeChild","replaceChild","cloneNode","contains"]),H(HTMLElement.prototype,["parentElement","contains"]);const t={firstElementChild:{get(){return le.currentNode=this,le.firstChild()}},lastElementChild:{get(){return le.currentNode=this,le.lastChild()}},children:{get(){let i=[];le.currentNode=this;let n=le.firstChild();for(;n;)i.push(n),n=le.nextSibling();return wi(i)}},childElementCount:{get(){return this.children?this.children.length:0}}};pn?(H(Element.prototype,Es),H(Element.prototype,["previousElementSibling","nextElementSibling","innerHTML","className"]),H(HTMLElement.prototype,["children","innerHTML","className"])):(li(Element.prototype,t),li(Element.prototype,{previousElementSibling:{get(){return le.currentNode=this,le.previousSibling()}},nextElementSibling:{get(){return le.currentNode=this,le.nextSibling()}},innerHTML:{get(){return ro(this,Wl)},set(i){const n=this.localName==="template"?this.content:this;la(n);const s=this.localName||"div";let r;!this.namespaceURI||this.namespaceURI===xs.namespaceURI?r=xs.createElement(s):r=xs.createElementNS(this.namespaceURI,s),r.innerHTML=i;const o=this.localName==="template"?r.content:r;let a;for(;a=o[be+"firstChild"];)n[be+"insertBefore"](a,void 0)}},className:{get(){return this.getAttribute("class")||""},set(i){this.setAttribute("class",i)}}})),H(Element.prototype,["setAttribute","getAttribute","hasAttribute","removeAttribute","toggleAttribute","focus","blur"]),H(Element.prototype,Cs),H(HTMLElement.prototype,["focus","blur"]),window.HTMLTemplateElement&&H(window.HTMLTemplateElement.prototype,["innerHTML"]),pn?H(DocumentFragment.prototype,Es):li(DocumentFragment.prototype,t),H(DocumentFragment.prototype,Cs),pn?(H(Document.prototype,Es),H(Document.prototype,["activeElement"])):li(Document.prototype,t),H(Document.prototype,["importNode","getElementById","elementFromPoint",Bl(Document.prototype,"elementsFromPoint")]),H(Document.prototype,Cs)};/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const oo=V({get childNodes(){return this[h+"childNodes"]},get firstChild(){return this[h+"firstChild"]},get lastChild(){return this[h+"lastChild"]},get childElementCount(){return this[h+"childElementCount"]},get children(){return this[h+"children"]},get firstElementChild(){return this[h+"firstElementChild"]},get lastElementChild(){return this[h+"lastElementChild"]},get shadowRoot(){return this[h+"shadowRoot"]}}),ao=V({get textContent(){return this[h+"textContent"]},set textContent(e){this[h+"textContent"]=e},get innerHTML(){return this[h+"innerHTML"]},set innerHTML(e){this[h+"innerHTML"]=e}}),lo=V({get parentElement(){return this[h+"parentElement"]},get parentNode(){return this[h+"parentNode"]},get nextSibling(){return this[h+"nextSibling"]},get previousSibling(){return this[h+"previousSibling"]},get nextElementSibling(){return this[h+"nextElementSibling"]},get previousElementSibling(){return this[h+"previousElementSibling"]},get className(){return this[h+"className"]},set className(e){this[h+"className"]=e}}),co=e=>{for(let t in e){const i=e[t];i&&(i.enumerable=!1)}};co(oo);co(ao);co(lo);const ec=w.hasDescriptors||w.noPatch===!0;let tc=ec?function(){}:function(e){const t=j(e);t.__outsideAccessors||(t.__outsideAccessors=!0,ar(e,lo))},ic=ec?function(){}:function(e){const t=j(e);t.__insideAccessors||(t.__insideAccessors=!0,ar(e,oo),(!kh()||w.noPatch)&&ar(e,ao))};/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const xi=`__eventWrappers${Date.now()}`,dr=(()=>{const e=Object.getOwnPropertyDescriptor(Event.prototype,"composed");return e?t=>e.get.call(t):null})(),qh=(()=>{let e=!1,t={get capture(){return e=!0,!1}};const i=()=>{};return window.addEventListener("test",i,t),window.removeEventListener("test",i,t),e})(),nc=e=>{let t,i,n;return e!==null&&(typeof e=="object"||typeof e=="function")?(t=!!e.capture,i=!!e.once,n=e.__shadyTarget):(t=!!e,i=!1),{shadyTarget:n,capture:t,once:i,nativeEventOptions:qh?e:t}},Jh={blur:!0,focus:!0,focusin:!0,focusout:!0,click:!0,dblclick:!0,mousedown:!0,mouseenter:!0,mouseleave:!0,mousemove:!0,mouseout:!0,mouseover:!0,mouseup:!0,wheel:!0,beforeinput:!0,input:!0,keydown:!0,keyup:!0,compositionstart:!0,compositionupdate:!0,compositionend:!0,touchstart:!0,touchend:!0,touchmove:!0,touchcancel:!0,pointerover:!0,pointerenter:!0,pointerdown:!0,pointermove:!0,pointerup:!0,pointercancel:!0,pointerout:!0,pointerleave:!0,gotpointercapture:!0,lostpointercapture:!0,dragstart:!0,drag:!0,dragenter:!0,dragleave:!0,dragover:!0,drop:!0,dragend:!0,DOMActivate:!0,DOMFocusIn:!0,DOMFocusOut:!0,keypress:!0},sc={DOMAttrModified:!0,DOMAttributeNameChanged:!0,DOMCharacterDataModified:!0,DOMElementNameChanged:!0,DOMNodeInserted:!0,DOMNodeInsertedIntoDocument:!0,DOMNodeRemoved:!0,DOMNodeRemovedFromDocument:!0,DOMSubtreeModified:!0};function rc(e){return e instanceof Node?e[h+"getRootNode"]():e}function In(e,t){let i=[],n=e,s=rc(e);for(;n;)i.push(n),n[h+"assignedSlot"]?n=n[h+"assignedSlot"]:n.nodeType===Node.DOCUMENT_FRAGMENT_NODE&&n.host&&(t||n!==s)?n=n.host:n=n[h+"parentNode"];return i[i.length-1]===document&&i.push(window),i}const Yh=e=>(e.__composedPath||(e.__composedPath=In(e.target,!0)),e.__composedPath);function hr(e,t){if(!W)return e;let i=In(e,!0),n=t;for(let s=0,r,o,a,l;s<n.length;s++)if(r=n[s],a=rc(r),a!==o&&(l=i.indexOf(a),o=a),!W(a)||l>-1)return r}let pr={get composed(){return this.__composed===void 0&&(dr?this.__composed=this.type==="focusin"||this.type==="focusout"||dr(this):this.isTrusted!==!1&&(this.__composed=Jh[this.type])),this.__composed||!1},composedPath(){return this.__composedPath||(this.__composedPath=In(this.__target,this.composed)),this.__composedPath},get target(){return hr(this.currentTarget||this.__previousCurrentTarget,this.composedPath())},get relatedTarget(){return this.__relatedTarget?(this.__relatedTargetComposedPath||(this.__relatedTargetComposedPath=In(this.__relatedTarget,!0)),hr(this.currentTarget||this.__previousCurrentTarget,this.__relatedTargetComposedPath)):null},stopPropagation(){Event.prototype.stopPropagation.call(this),this.__propagationStopped=!0},stopImmediatePropagation(){Event.prototype.stopImmediatePropagation.call(this),this.__immediatePropagationStopped=!0,this.__propagationStopped=!0}};const ca=w.hasDescriptors&&Object.getOwnPropertyDescriptor(Event.prototype,"eventPhase");ca&&(Object.defineProperty(pr,"eventPhase",{get(){return this.currentTarget===this.target?Event.AT_TARGET:this[m+"eventPhase"]},enumerable:!0,configurable:!0}),Object.defineProperty(pr,m+"eventPhase",ca));function ho(e){let t=function(i,n){let s=new e(i,n);return s.__composed=n&&!!n.composed,s};return t.__proto__=e,t.prototype=e.prototype,t}let oc={focus:!0,blur:!0};function ac(e){return e.__target!==e.target||e.__relatedTarget!==e.relatedTarget}function da(e,t,i){let n=t.__handlers&&t.__handlers[e.type]&&t.__handlers[e.type][i];if(n){for(let s=0,r;r=n[s];s++)if(ac(e)&&e.target===e.relatedTarget||(r.call(t,e),e.__immediatePropagationStopped))return}}const ha=new Event("e").hasOwnProperty("currentTarget");function lc(e){const t=ha?Object.create(e):e,i=t.composedPath(),n=i.map(c=>hr(c,i)),s=t.bubbles;let r;const o=Object.getOwnPropertyDescriptor(t,"currentTarget");Object.defineProperty(t,"currentTarget",{configurable:!0,enumerable:!0,get:function(){return r}});let a=Event.CAPTURING_PHASE;const l=Object.getOwnPropertyDescriptor(t,"eventPhase");Object.defineProperty(t,"eventPhase",{configurable:!0,enumerable:!0,get:function(){return a}});try{for(let c=i.length-1;c>=0;c--)if(r=i[c],a=r===n[c]?Event.AT_TARGET:Event.CAPTURING_PHASE,da(t,r,"capture"),t.__propagationStopped)return;for(let c=0;c<i.length;c++){r=i[c];const d=r===n[c];if((d||s)&&(a=d?Event.AT_TARGET:Event.BUBBLING_PHASE,da(t,r,"bubble"),t.__propagationStopped))return}}finally{ha||(o?Object.defineProperty(t,"currentTarget",o):delete t.currentTarget,l?Object.defineProperty(t,"eventPhase",l):delete t.eventPhase)}}function Kh(e,t,i,n){let{node:s,type:r,capture:o}=e;return t===s&&i===r&&n===o}function cc(e,t,i,n){for(let s=0;s<e.length;s++)if(Kh(e[s],t,i,n))return s;return-1}function Xh(e){let t=null;try{t=e[xi]}catch{}return t}function Qh(e){return W(e)||e.localName==="slot"}function dc(e){return ps(),!w.preferPerformance&&this instanceof Node&&!Vl(document,this)?(e.__target||fo(e,this),lc(e)):this[m+"dispatchEvent"](e)}function po(e,t,i){const{capture:n,once:s,shadyTarget:r,nativeEventOptions:o}=nc(i);if(!t)return;const a=typeof t;if(a!=="function"&&a!=="object"||a==="object"&&(!t.handleEvent||typeof t.handleEvent!="function"))return;if(sc[e])return this[m+"addEventListener"](e,t,o);let l=r||this,c=t[xi];if(c){if(cc(c,l,e,n)>-1)return}else t[xi]=[];const d=p=>{s&&this[h+"removeEventListener"](e,t,i),p.__target||fo(p);let f,_;if(l!==this&&(f=Object.getOwnPropertyDescriptor(p,"currentTarget"),Object.defineProperty(p,"currentTarget",{get(){return l},configurable:!0}),_=Object.getOwnPropertyDescriptor(p,"eventPhase"),Object.defineProperty(p,"eventPhase",{configurable:!0,enumerable:!0,get(){return n?Event.CAPTURING_PHASE:Event.BUBBLING_PHASE}})),p.__previousCurrentTarget=p.currentTarget,!(Qh(l)&&p.composedPath().indexOf(l)==-1)&&(p.composed||p.composedPath().indexOf(l)>-1)){if(ac(p)&&p.target===p.relatedTarget){p.eventPhase===Event.BUBBLING_PHASE&&p.stopImmediatePropagation();return}if(p.eventPhase!==Event.CAPTURING_PHASE&&!p.bubbles&&p.target!==l&&!(l instanceof Window))return;let E=a==="function"?t.call(l,p):t.handleEvent&&t.handleEvent(p);return l!==this&&(f?(Object.defineProperty(p,"currentTarget",f),f=null):delete p.currentTarget,_?(Object.defineProperty(p,"eventPhase",_),_=null):delete p.eventPhase),E}};t[xi].push({node:l,type:e,capture:n,wrapperFn:d}),this.__handlers=this.__handlers||{},this.__handlers[e]=this.__handlers[e]||{capture:[],bubble:[]},this.__handlers[e][n?"capture":"bubble"].push(d),oc[e]||this[m+"addEventListener"](e,d,o)}function uo(e,t,i){if(!t)return;const{capture:n,shadyTarget:s,nativeEventOptions:r}=nc(i);if(sc[e])return this[m+"removeEventListener"](e,t,r);let o=s||this,a,l=Xh(t);if(l){let c=cc(l,o,e,n);c>-1&&(a=l.splice(c,1)[0].wrapperFn,l.length||(t[xi]=void 0))}if(this[m+"removeEventListener"](e,a||t,r),a&&this.__handlers&&this.__handlers[e]){const c=this.__handlers[e][n?"capture":"bubble"],d=c.indexOf(a);d>-1&&c.splice(d,1)}}function Zh(){for(let e in oc)window[m+"addEventListener"](e,function(t){t.__target||(fo(t),lc(t))},!0)}const pa=V(pr),Ts="__shady_patchedProto",ep="__shady_sourceProto";function fo(e,t=e.target){if(e.__target=t,e.__relatedTarget=e.relatedTarget,w.hasDescriptors){const i=Object.getPrototypeOf(e);if(!i.hasOwnProperty(Ts)){const n=Object.create(i);n[ep]=i,ee(n,pa),i[Ts]=n}e.__proto__=i[Ts]}else ee(e,pa)}let tp=ho(Event),ip=ho(CustomEvent),np=ho(MouseEvent);function sp(){Zh(),window.Event=tp,window.CustomEvent=ip,window.MouseEvent=np}function rp(){if(!dr&&Object.getOwnPropertyDescriptor(Event.prototype,"isTrusted")){const e=function(){const t=new MouseEvent("click",{bubbles:!0,cancelable:!0,composed:!0});this[h+"dispatchEvent"](t)};Element.prototype.click?Element.prototype.click=e:HTMLElement.prototype.click&&(HTMLElement.prototype.click=e)}}const hc=Object.getOwnPropertyNames(Element.prototype).filter(e=>e.substring(0,2)==="on"),pc=Object.getOwnPropertyNames(HTMLElement.prototype).filter(e=>e.substring(0,2)==="on"),uc=e=>({set:function(t){const i=j(this),n=e.substring(2);i.__onCallbackListeners||(i.__onCallbackListeners={}),i.__onCallbackListeners[e]&&this.removeEventListener(n,i.__onCallbackListeners[e]),this[h+"addEventListener"](n,t),i.__onCallbackListeners[e]=t},get(){const t=C(this);return t&&t.__onCallbackListeners&&t.__onCallbackListeners[e]},configurable:!0});/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/function ci(e,t,i){return{index:e,removed:t,addedCount:i}}const fc=0,mc=1,ur=2,fr=3;function op(e,t,i,n,s,r){let o=r-s+1,a=i-t+1,l=new Array(o);for(let c=0;c<o;c++)l[c]=new Array(a),l[c][0]=c;for(let c=0;c<a;c++)l[0][c]=c;for(let c=1;c<o;c++)for(let d=1;d<a;d++)if(mo(e[t+d-1],n[s+c-1]))l[c][d]=l[c-1][d-1];else{let p=l[c-1][d]+1,f=l[c][d-1]+1;l[c][d]=p<f?p:f}return l}function ap(e){let t=e.length-1,i=e[0].length-1,n=e[t][i],s=[];for(;t>0||i>0;){if(t==0){s.push(ur),i--;continue}if(i==0){s.push(fr),t--;continue}let r=e[t-1][i-1],o=e[t-1][i],a=e[t][i-1],l;o<a?l=o<r?o:r:l=a<r?a:r,l==r?(r==n?s.push(fc):(s.push(mc),n=r),t--,i--):l==o?(s.push(fr),t--,n=o):(s.push(ur),i--,n=a)}return s.reverse(),s}function lp(e,t,i,n,s,r){let o=0,a=0,l,c=Math.min(i-t,r-s);if(t==0&&s==0&&(o=cp(e,n,c)),i==e.length&&r==n.length&&(a=dp(e,n,c-o)),t+=o,s+=o,i-=a,r-=a,i-t==0&&r-s==0)return[];if(t==i){for(l=ci(t,[],0);s<r;)l.removed.push(n[s++]);return[l]}else if(s==r)return[ci(t,[],i-t)];let d=ap(op(e,t,i,n,s,r));l=void 0;let p=[],f=t,_=s;for(let E=0;E<d.length;E++)switch(d[E]){case fc:l&&(p.push(l),l=void 0),f++,_++;break;case mc:l||(l=ci(f,[],0)),l.addedCount++,f++,l.removed.push(n[_]),_++;break;case ur:l||(l=ci(f,[],0)),l.addedCount++,f++;break;case fr:l||(l=ci(f,[],0)),l.removed.push(n[_]),_++;break}return l&&p.push(l),p}function cp(e,t,i){for(let n=0;n<i;n++)if(!mo(e[n],t[n]))return n;return i}function dp(e,t,i){let n=e.length,s=t.length,r=0;for(;r<i&&mo(e[--n],t[--s]);)r++;return r}function mo(e,t){return e===t}function hp(e,t){return lp(e,0,e.length,t,0,t.length)}/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Ps=V({dispatchEvent:dc,addEventListener:po,removeEventListener:uo});/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/let Ns=null;function _t(){return Ns||(Ns=window.ShadyCSS&&window.ShadyCSS.ScopingShim),Ns||null}function ks(e,t,i){const n=_t();return n&&t==="class"?(n.setElementClass(e,i),!0):!1}function pp(e,t){const i=_t();i&&i.scopeNode(e,t)}function gc(e,t){const i=_t();i&&i.unscopeNode(e,t)}function up(e,t,i){_t()&&(i&&gc(e,i),pp(e,t))}function _c(e,t){const i=_t();if(!i)return!0;if(e.nodeType===Node.DOCUMENT_FRAGMENT_NODE){let s=!0;for(let r=e[h+"firstChild"];r;r=r[h+"nextSibling"])s=s&&_c(r,t);return s}return e.nodeType!==Node.ELEMENT_NODE?!0:i.currentScopeForNode(e)===t}function un(e){if(e.nodeType!==Node.ELEMENT_NODE)return"";const t=_t();return t?t.currentScopeForNode(e):""}function mr(e,t){if(e){e.nodeType===Node.ELEMENT_NODE&&t(e);for(let i=e[h+"firstChild"];i;i=i[h+"nextSibling"])i.nodeType===Node.ELEMENT_NODE&&mr(i,t)}}/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const As=window.document,Is=w.preferPerformance,ua=Object.getOwnPropertyDescriptor(Node.prototype,"isConnected"),fa=ua&&ua.get;function gr(e){let t;for(;t=e[h+"firstChild"];)e[h+"removeChild"](t)}function yc(e){if(fp(e))for(let i=e[h+"firstChild"];i;i=i[h+"nextSibling"])yc(i);const t=C(e);t&&(t.ownerShadyRoot=void 0)}function fp(e){const t=C(e);return!!(t&&t.ownerShadyRoot!==void 0)}function vc(e){let t=e;if(e&&e.localName==="slot"){const i=C(e),n=i&&i.flattenedNodes;n&&(t=n.length?n[0]:vc(e[h+"nextSibling"]))}return t}function ma(e,t,i){const n=C(e),s=n&&n.observer;if(s){if(t)if(t.nodeType===Node.DOCUMENT_FRAGMENT_NODE)for(let r=0,o=t.childNodes.length;r<o;r++)s.addedNodes.push(t.childNodes[r]);else s.addedNodes.push(t);i&&s.removedNodes.push(i),s.schedule()}}const us=V({get parentNode(){const e=C(this),t=e&&e.parentNode;return t!==void 0?t:this[m+"parentNode"]},get firstChild(){const e=C(this),t=e&&e.firstChild;return t!==void 0?t:this[m+"firstChild"]},get lastChild(){const e=C(this),t=e&&e.lastChild;return t!==void 0?t:this[m+"lastChild"]},get nextSibling(){const e=C(this),t=e&&e.nextSibling;return t!==void 0?t:this[m+"nextSibling"]},get previousSibling(){const e=C(this),t=e&&e.previousSibling;return t!==void 0?t:this[m+"previousSibling"]},get childNodes(){let e;if(Ze(this)){const t=C(this);if(!t.childNodes){t.childNodes=[];for(let i=this[h+"firstChild"];i;i=i[h+"nextSibling"])t.childNodes.push(i)}e=t.childNodes}else e=this[m+"childNodes"];return e.item=function(t){return e[t]},e},get parentElement(){const e=C(this);let t=e&&e.parentNode;return t&&t.nodeType!==Node.ELEMENT_NODE&&(t=null),t!==void 0?t:this[m+"parentElement"]},get isConnected(){if(fa&&fa.call(this))return!0;if(this.nodeType==Node.DOCUMENT_FRAGMENT_NODE)return!1;const e=this.ownerDocument;if(e===null||Vl(e,this))return!0;let t=this;for(;t&&!(t instanceof Document);)t=t[h+"parentNode"]||(W(t)?t.host:void 0);return!!(t&&t instanceof Document)},get textContent(){if(Ze(this)){let e=[];for(let t=this[h+"firstChild"];t;t=t[h+"nextSibling"])t.nodeType!==Node.COMMENT_NODE&&e.push(t[h+"textContent"]);return e.join("")}else return this[m+"textContent"]},set textContent(e){switch((typeof e>"u"||e===null)&&(e=""),this.nodeType){case Node.ELEMENT_NODE:case Node.DOCUMENT_FRAGMENT_NODE:if(!Ze(this)&&w.hasDescriptors){const t=this[h+"firstChild"];(t!=this[h+"lastChild"]||t&&t.nodeType!=Node.TEXT_NODE)&&gr(this),this[m+"textContent"]=e}else gr(this),(e.length>0||this.nodeType===Node.ELEMENT_NODE)&&this[h+"insertBefore"](document.createTextNode(e));break;default:this.nodeValue=e;break}},insertBefore(e,t){if(this.ownerDocument!==As&&e.ownerDocument!==As)return this[m+"insertBefore"](e,t),e;if(e===this)throw Error("Failed to execute 'appendChild' on 'Node': The new child element contains the parent.");if(t){const d=C(t),p=d&&d.parentNode;if(p!==void 0&&p!==this||p===void 0&&t[m+"parentNode"]!==this)throw Error("Failed to execute 'insertBefore' on 'Node': The node before which the new node is to be inserted is not a child of this node.")}if(t===e)return e;ma(this,e);const i=[],n=It(this),s=n?n.host.localName:un(this);let r;const o=e[h+"parentNode"];if(o){r=un(e);const d=!!n||!It(e)||Is&&this.__noInsertionPoint!==void 0;o[h+"removeChild"](e,d)}let a=!0;const l=(!Is||e.__noInsertionPoint===void 0&&this.__noInsertionPoint===void 0)&&!_c(e,s),c=n&&!e.__noInsertionPoint&&(!Is||e.nodeType===Node.DOCUMENT_FRAGMENT_NODE);if((c||l)&&(l&&(r=r||un(e)),mr(e,d=>{c&&d.localName==="slot"&&i.push(d),l&&up(d,s,r)})),i.length&&(n._addSlots(i),n._asyncRender()),Ze(this)){Op(e,this,t);const d=C(this);d.root?(a=!1,nr(this)&&d.root._asyncRender()):n&&this.localName==="slot"&&(a=!1,n._asyncRender())}if(a){let d=W(this)?this.host:this;t?(t=vc(t),d[m+"insertBefore"](e,t)):d[m+"appendChild"](e)}else e.ownerDocument!==this.ownerDocument&&this.ownerDocument.adoptNode(e);return e},appendChild(e){if(!(this==e&&W(e)))return this[h+"insertBefore"](e)},removeChild(e,t=!1){if(this.ownerDocument!==As)return this[m+"removeChild"](e);if(e[h+"parentNode"]!==this)throw Error("The node to be removed is not a child of this node: "+e);ma(this,null,e);let i,n=It(e);const s=n&&n._removeContainedSlots(e),r=C(this);if(Ze(this)&&(Mp(e,this),nr(this)&&(r.root._asyncRender(),i=!0)),_t()&&!t&&n&&e.nodeType!==Node.TEXT_NODE){const o=un(e);mr(e,a=>{gc(a,o)})}if(yc(e),n){let o=this.localName==="slot";o&&(i=!0),(s||o)&&n._asyncRender()}if(!i){let o=W(this)?this.host:this;(!(r.root||e.localName==="slot")||o===e[m+"parentNode"])&&o[m+"removeChild"](e)}return e},replaceChild(e,t){return this[h+"insertBefore"](e,t),this[h+"removeChild"](t),e},cloneNode(e){if(this.localName=="template")return this[m+"cloneNode"](e);{const t=this[m+"cloneNode"](!1);if(e&&t.nodeType!==Node.ATTRIBUTE_NODE)for(let i=this[h+"firstChild"],n;i;i=i[h+"nextSibling"])n=i[h+"cloneNode"](!0),t[h+"appendChild"](n);return t}},getRootNode(e){if(!this||!this.nodeType)return;const t=j(this);let i=t.ownerShadyRoot;if(i===void 0)if(W(this))i=this,t.ownerShadyRoot=i;else{let n=this[h+"parentNode"];i=n?n[h+"getRootNode"](e):this,document.documentElement[m+"contains"](this)&&(t.ownerShadyRoot=i)}return i},contains(e){return Gl(this,e)}});/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const di=V({get assignedSlot(){const e=this[h+"parentNode"],t=e&&e[h+"shadowRoot"];t&&t._render();const i=C(this);return i&&i.assignedSlot||null}});/**
 * @license
 * Copyright (c) 2022 The Polymer Project Authors
 * SPDX-License-Identifier: BSD-3-Clause
 */const _r=new Map;[["(",{end:")",matchNestedParens:!0}],["[",{end:"]",matchNestedParens:!0}],['"',{end:'"',matchNestedParens:!1}],["'",{end:"'",matchNestedParens:!1}]].forEach(([e,t])=>{_r.set(e,t)});const bc=(e,t,i,n=!0)=>{for(let s=t;s<e.length;s++)if(e[s]==="\\"&&s<e.length-1&&e[s+1]!==`
`)s++;else{if(i.indexOf(e[s])!==-1)return s;if(n&&_r.has(e[s])){const r=_r.get(e[s]);s=bc(e,s+1,[r.end],r.matchNestedParens);continue}}return e.length},mp=e=>{const t=[],i=[],n=()=>{if(i.length>0){for(;i[i.length-1]===" ";)i.pop();t.push({compoundSelectors:i.filter((s,r)=>r%2===0),combinators:i.filter((s,r)=>r%2===1)}),i.length=0}};for(let s=0;s<e.length;){const r=i[i.length-1],o=bc(e,s,[","," ",">","+","~"]),a=o===s?e[s]:e.substring(s,o);a===","?n():[void 0," ",">","+","~"].indexOf(r)!==-1&&a===" "||(r===" "&&[">","+","~"].indexOf(a)!==-1?i[i.length-1]=a:i.push(a)),s=o+(o===s?1:0)}return n(),t};/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/function On(e,t,i){let n=[];return wc(e,t,i,n),n}function wc(e,t,i,n){for(let s=e[h+"firstChild"];s;s=s[h+"nextSibling"])if(s.nodeType===Node.ELEMENT_NODE&&gp(s,t,i,n))return!0}function gp(e,t,i,n){let s=t(e);if(s&&n.push(e),i&&i(s))return s;wc(e,t,i,n)}const Yt=V({get firstElementChild(){const e=C(this);if(e&&e.firstChild!==void 0){let t=this[h+"firstChild"];for(;t&&t.nodeType!==Node.ELEMENT_NODE;)t=t[h+"nextSibling"];return t}else return this[m+"firstElementChild"]},get lastElementChild(){const e=C(this);if(e&&e.lastChild!==void 0){let t=this[h+"lastChild"];for(;t&&t.nodeType!==Node.ELEMENT_NODE;)t=t[h+"previousSibling"];return t}else return this[m+"lastElementChild"]},get children(){return Ze(this)?wi(Array.prototype.filter.call(no(this),e=>e.nodeType===Node.ELEMENT_NODE)):this[m+"children"]},get childElementCount(){let e=this[h+"children"];return e?e.length:0},append(...e){this[h+"insertBefore"](At(...e),null)},prepend(...e){this[h+"insertBefore"](At(...e),this[h+"firstChild"])},replaceChildren(...e){let t;for(;(t=this[h+"firstChild"])!==null;)this[h+"removeChild"](t);this[h+"insertBefore"](At(...e),null)}}),ga=(e,t)=>{const i=mp(t);if(i.length<1)return[];const n=(r,o)=>(r===e||o.indexOf(":scope")===-1)&&sr(r,o);let s=Ss(On(e,r=>!0).map(r=>Ss(i.map(o=>{const{compoundSelectors:a}=o,l=a.length-1;return n(r,a[l])?{target:r,complexSelectorParts:o,matchedElement:r,index:l}:[]}))));for(;s.some(r=>r.index>0);)s=Ss(s.map(r=>{if(r.index<=0)return r;const{target:o,matchedElement:a,complexSelectorParts:l,index:c}=r,d=c-1,p=l.combinators[d],f=l.compoundSelectors[d];if(p===" "){const _=[];for(let E=a[h+"parentElement"];E;E=E[h+"parentElement"])n(E,f)&&_.push({target:o,complexSelectorParts:l,matchedElement:E,index:d});return _}else if(p===">"){const _=a[h+"parentElement"];return n(_,f)?{target:o,complexSelectorParts:l,matchedElement:_,index:d}:[]}else if(p==="+"){const _=a[h+"previousElementSibling"];return _&&n(_,f)?{target:o,complexSelectorParts:l,matchedElement:_,index:d}:[]}else if(p==="~"){const _=[];for(let E=a[h+"previousElementSibling"];E;E=E[h+"previousElementSibling"])n(E,f)&&_.push({target:o,complexSelectorParts:l,matchedElement:E,index:d});return _}else throw new Error(`Unrecognized combinator: '${p}'.`)}));return Mh(s.map(({target:r})=>r))},Fe=w.querySelectorImplementation,_p=V({querySelector(e){if(Fe==="native"){const t=this instanceof ShadowRoot?this.host:this,i=Array.prototype.slice.call(t[m+"querySelectorAll"](e)),n=this[h+"getRootNode"]();for(const s of i)if(s[h+"getRootNode"]()==n)return s;return null}else{if(Fe==="selectorEngine")return ga(this,e)[0]||null;if(Fe===void 0)return On(this,function(i){return sr(i,e)},function(i){return!!i})[0]||null;throw new Error(`Unrecognized value of ShadyDOM.querySelectorImplementation: '${Fe}'`)}},querySelectorAll(e,t){if(t||Fe==="native"){const i=this instanceof ShadowRoot?this.host:this,n=Array.prototype.slice.call(i[m+"querySelectorAll"](e)),s=this[h+"getRootNode"]();return wi(n.filter(r=>r[h+"getRootNode"]()==s))}else{if(Fe==="selectorEngine")return wi(ga(this,e));if(Fe===void 0)return wi(On(this,function(i){return sr(i,e)}));throw new Error(`Unrecognized value of ShadyDOM.querySelectorImplementation: '${Fe}'`)}}}),_a=w.preferPerformance&&!w.noPatch?so({},Yt):Yt;so(Yt,_p);/**
@license
Copyright (c) 2020 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const ya=V({after(...e){const t=this[h+"parentNode"];if(t===null)return;const i=this[h+"nextSibling"];t[h+"insertBefore"](At(...e),i)},before(...e){const t=this[h+"parentNode"];t!==null&&t[h+"insertBefore"](At(...e),this)},remove(){const e=this[h+"parentNode"];e!==null&&e[h+"removeChild"](this)},replaceWith(...e){const t=this[h+"parentNode"];if(t===null)return;const i=this[h+"nextSibling"];t[h+"removeChild"](this),t[h+"insertBefore"](At(...e),i)}});/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Os=window.document;function Ms(e,t){if(t==="slot"){const i=e[h+"parentNode"];nr(i)&&C(i).root._asyncRender()}else if(e.localName==="slot"&&t==="name"){let i=It(e);i&&(i._updateSlotName(e),i._asyncRender())}}const fs=V({get previousElementSibling(){const e=C(this);if(e&&e.previousSibling!==void 0){let t=this[h+"previousSibling"];for(;t&&t.nodeType!==Node.ELEMENT_NODE;)t=t[h+"previousSibling"];return t}else return this[m+"previousElementSibling"]},get nextElementSibling(){const e=C(this);if(e&&e.nextSibling!==void 0){let t=this[h+"nextSibling"];for(;t&&t.nodeType!==Node.ELEMENT_NODE;)t=t[h+"nextSibling"];return t}else return this[m+"nextElementSibling"]},get slot(){return this.getAttribute("slot")},set slot(e){this[h+"setAttribute"]("slot",e)},get className(){return this.getAttribute("class")||""},set className(e){this[h+"setAttribute"]("class",e)},setAttribute(e,t){this.ownerDocument!==Os?this[m+"setAttribute"](e,t):ks(this,e,t)||(this[m+"setAttribute"](e,t),Ms(this,e))},removeAttribute(e){this.ownerDocument!==Os?this[m+"removeAttribute"](e):ks(this,e,"")?this.getAttribute(e)===""&&this[m+"removeAttribute"](e):(this[m+"removeAttribute"](e),Ms(this,e))},toggleAttribute(e,t){if(this.ownerDocument!==Os)return this[m+"toggleAttribute"](e,t);if(ks(this,e,"")){if(this.getAttribute(e)===""&&!t)return this[m+"toggleAttribute"](e,t)}else{const i=this[m+"toggleAttribute"](e,t);return Ms(this,e),i}}});w.preferPerformance||hc.forEach(e=>{fs[e]=uc(e)});const Sc=V({attachShadow(e){const t=$p(this,e);return this.__CE_shadowRoot=t,t},get shadowRoot(){const e=C(this);return e&&e.publicRoot||null}});so(fs,Sc);/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Rs=document.implementation.createHTMLDocument("inert"),go=V({get innerHTML(){if(Ze(this)){const e=this.localName==="template"?this.content:this;return ro(e,no)}else return this[m+"innerHTML"]},set innerHTML(e){if(this.localName==="template")this[m+"innerHTML"]=e;else{gr(this);const t=this.localName||"div";let i;!this.namespaceURI||this.namespaceURI===Rs.namespaceURI?i=Rs.createElement(t):i=Rs.createElementNS(this.namespaceURI,t),w.hasDescriptors?i[m+"innerHTML"]=e:i.innerHTML=e;let n;for(;n=i[h+"firstChild"];)this[h+"insertBefore"](n)}}});/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const xc=V({blur(){const e=C(this);let t=e&&e.root,i=t&&t.activeElement;i?i[h+"blur"]():this[m+"blur"]()}});w.preferPerformance||pc.forEach(e=>{xc[e]=uc(e)});/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const va=V({assignedNodes(e){if(this.localName==="slot"){const t=this[h+"getRootNode"]();t&&W(t)&&t._render();const i=C(this);return i?(e&&e.flatten?i.flattenedNodes:i.assignedNodes)||[]:[]}},addEventListener(e,t,i){if(this.localName!=="slot"||e==="slotchange")po.call(this,e,t,i);else{typeof i!="object"&&(i={capture:!!i});const n=this[h+"parentNode"];if(!n)throw new Error("ShadyDOM cannot attach event to slot unless it has a `parentNode`");i.__shadyTarget=this,n[h+"addEventListener"](e,t,i)}},removeEventListener(e,t,i){if(this.localName!=="slot"||e==="slotchange")uo.call(this,e,t,i);else{typeof i!="object"&&(i={capture:!!i});const n=this[h+"parentNode"];if(!n)throw new Error("ShadyDOM cannot attach event to slot unless it has a `parentNode`");i.__shadyTarget=this,n[h+"removeEventListener"](e,t,i)}}});/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const yr=V({getElementById(e){return e===""?null:On(this,function(i){return i.id==e},function(i){return!!i})[0]||null}});/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/function yp(){return w.hasDescriptors?document[m+"activeElement"]:document.activeElement}function vp(e,t){let i;for(;t&&!e.has(i=t[h+"getRootNode"]());)t=i.host;return t}function bp(e){const t=new Set;for(t.add(e);W(e)&&e.host;)e=e.host[h+"getRootNode"](),t.add(e);return t}const ba="useNativeDocumentEFP",wp=m+Bl(Document.prototype,"elementsFromPoint"),_o=V({get activeElement(){let e=yp();if(!e||!e.nodeType)return null;let t=!!W(this);if(this!==document&&(!t||this.host===e||!this.host[m+"contains"](e)))return null;let i=It(e);for(;i&&i!==this;)e=i.host,i=It(e);return this===document?i?null:e:i===this?e:null},elementsFromPoint(e,t){const i=document[wp](e,t);if(this===document&&w[ba])return i;const n=Jl(i),s=bp(this),r=new Set;for(let a=0;a<n.length;a++)r.add(vp(s,n[a]));const o=[];return r.forEach(a=>o.push(a)),o},elementFromPoint(e,t){return this===document&&w[ba]?this[m+"elementFromPoint"](e,t):this[h+"elementsFromPoint"](e,t)[0]||null}});/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Sp=window.document,xp=V({importNode(e,t){if(e.ownerDocument!==Sp||e.localName==="template")return this[m+"importNode"](e,t);let i=this[m+"importNode"](e,!1);if(t)for(let n=e[h+"firstChild"],s;n;n=n[h+"nextSibling"])s=this[h+"importNode"](n,!0),i[h+"appendChild"](s);return i}});/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Ec=V({dispatchEvent:dc,addEventListener:po.bind(window),removeEventListener:uo.bind(window)});/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const ni={};Object.getOwnPropertyDescriptor(HTMLElement.prototype,"parentElement")&&(ni.parentElement=us.parentElement);Object.getOwnPropertyDescriptor(HTMLElement.prototype,"contains")&&(ni.contains=us.contains);Object.getOwnPropertyDescriptor(HTMLElement.prototype,"children")&&(ni.children=Yt.children);Object.getOwnPropertyDescriptor(HTMLElement.prototype,"innerHTML")&&(ni.innerHTML=go.innerHTML);Object.getOwnPropertyDescriptor(HTMLElement.prototype,"className")&&(ni.className=fs.className);const Ep=!w.hasDescriptors||"innerHTML"in Element.prototype,ve={EventTarget:[Ps],Node:[us,window.EventTarget?null:Ps],Text:[di],Comment:[di],CDATASection:[di],ProcessingInstruction:[di],Element:[fs,Yt,ya,di,Ep?go:null,window.HTMLSlotElement?null:va],HTMLElement:[xc,ni],HTMLSlotElement:[va],DocumentFragment:[_a,yr],Document:[xp,_a,yr,_o],Window:[Ec],CharacterData:[ya],XMLHttpRequest:[window.EventTarget?null:Ps]},Cp=e=>window[e]&&window[e].prototype,Tp=w.hasDescriptors?null:["innerHTML","textContent"];function Oe(e,t,i,n){t.forEach(s=>e&&s&&ee(e,s,i,n))}const Cc=e=>{const t=e?null:Tp;for(let i in ve){const n=Cp(i);Oe(n,ve[i],e,t)}},yo=h+"protoIsPatched",Cn=h+"patchedProto";["Text","Comment","CDATASection","ProcessingInstruction"].forEach(e=>{const t=window[e],i=Object.create(t.prototype);i[yo]=!0,Oe(i,ve.EventTarget),Oe(i,ve.Node),ve[e]&&Oe(i,ve[e]),t.prototype[Cn]=i});const Tc=e=>(e[yo]=!0,Oe(e,ve.EventTarget),Oe(e,ve.Node),Oe(e,ve.Element),Oe(e,ve.HTMLElement),Oe(e,ve.HTMLSlotElement),e),Pp=e=>{if(e[yo]||W(e))return;const t=Object.getPrototypeOf(e);let i=t.hasOwnProperty(Cn)&&t[Cn];i||(i=Object.create(t),Tc(i),t[Cn]=i),Object.setPrototypeOf(e,i)},Np=()=>{ee(Element.prototype,Sc)},kp=()=>{Cc(h);const e=_o.activeElement;Object.defineProperty(document,"_activeElement",e),ee(Window.prototype,Ec,h)};/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const vo=1,bo=2,Ap=w.patchOnDemand,Ip=w.hasDescriptors;function Mn(e,t){Ap&&Pp(e),Ip||(t===vo?tc(e):t===bo&&ic(e))}function wa(e,t,i,n){Mn(e,vo),n=n||null;const s=j(e),r=n?j(n):null;s.previousSibling=n?r.previousSibling:t[h+"lastChild"];let o=C(s.previousSibling);o&&(o.nextSibling=e);let a=C(s.nextSibling=n);a&&(a.previousSibling=e),s.parentNode=t,n?n===i.firstChild&&(i.firstChild=e):(i.lastChild=e,i.firstChild||(i.firstChild=e)),i.childNodes=null}const Op=(e,t,i)=>{Mn(t,bo);const n=j(t);if(n.firstChild!==void 0&&(n.childNodes=null),e.nodeType===Node.DOCUMENT_FRAGMENT_NODE){const s=e[m+"firstChild"];for(let r=s;r;r=r[m+"nextSibling"])wa(r,t,n,i)}else wa(e,t,n,i)},Mp=(e,t)=>{const i=j(e),n=j(t);e===n.firstChild&&(n.firstChild=i.nextSibling),e===n.lastChild&&(n.lastChild=i.previousSibling);let s=i.previousSibling,r=i.nextSibling;s&&(j(s).nextSibling=r),r&&(j(r).previousSibling=s),i.parentNode=i.previousSibling=i.nextSibling=void 0,n.childNodes!==void 0&&(n.childNodes=null)},Tn=(e,t)=>{const i=j(e);if(!t&&i.firstChild!==void 0)return;i.childNodes=null;const n=i.firstChild=e[m+"firstChild"];i.lastChild=e[m+"lastChild"],Mn(e,bo);for(let s=n,r;s;s=s[m+"nextSibling"]){const o=j(s);o.parentNode=t||e,o.nextSibling=s[m+"nextSibling"],o.previousSibling=r||null,r=s,Mn(s,vo)}};/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Rp=V({addEventListener(e,t,i){typeof i!="object"&&(i={capture:!!i}),i.__shadyTarget=i.__shadyTarget||this,this.host[h+"addEventListener"](e,t,i)},removeEventListener(e,t,i){typeof i!="object"&&(i={capture:!!i}),i.__shadyTarget=i.__shadyTarget||this,this.host[h+"removeEventListener"](e,t,i)}});/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Sa=(e,t)=>{ee(e,Rp,t),ee(e,_o,t),ee(e,go,t),ee(e,Yt,t),w.noPatch&&!t?(ee(e,us,t),ee(e,yr,t)):w.hasDescriptors||(ee(e,lo),ee(e,oo),ee(e,ao))},Dp=e=>{e.__proto__=DocumentFragment.prototype,Sa(e,h),Sa(e),Object.defineProperties(e,{nodeType:{value:Node.DOCUMENT_FRAGMENT_NODE,configurable:!0},nodeName:{value:"#document-fragment",configurable:!0},nodeValue:{value:null,configurable:!0}}),["localName","namespaceURI","prefix"].forEach(t=>{Object.defineProperty(e,t,{value:void 0,configurable:!0})}),["ownerDocument","baseURI","isConnected"].forEach(t=>{Object.defineProperty(e,t,{get(){return this.host[t]},configurable:!0})})};/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Pc={},xa="__catchall",Lp="closed";let tt=w.deferConnectionCallbacks&&document.readyState==="loading",Rn;function Ea(e){let t=[];do t.unshift(e);while(e=e[h+"parentNode"]);return t}class wo{constructor(t,i,n){if(t!==Pc)throw new TypeError("Illegal constructor");this._renderPending,this._hasRendered,this._slotList=null,this._slotMap,this._pendingSlots,this._init(i,n)}_init(t,i){this.host=t,this.mode=i&&i.mode,Tn(this.host);const n=j(this.host);n.root=this,n.publicRoot=this.mode!==Lp?this:null;const s=j(this);if(s.firstChild=s.lastChild=s.parentNode=s.nextSibling=s.previousSibling=null,w.preferPerformance){let r;for(;r=this.host[m+"firstChild"];)this.host[m+"removeChild"](r)}else this._asyncRender()}_asyncRender(){this._renderPending||(this._renderPending=!0,Yl(()=>this._render()))}_getPendingDistributionRoot(){let t,i=this;for(;i;)i._renderPending&&(t=i),i=i._getDistributionParent();return t}_getDistributionParent(){let t=this.host[h+"getRootNode"]();if(!W(t))return;const i=C(this.host);if(i&&i.__childSlotCount>0)return t}_render(){const t=this._renderPending&&this._getPendingDistributionRoot();t&&t._renderSelf()}_flushInitial(){!this._hasRendered&&this._renderPending&&this._render()}_renderSelf(){const t=tt;if(tt=!0,this._renderPending=!1,this._slotList&&(this._distribute(),this._compose()),!w.preferPerformance&&!this._hasRendered)for(let i=this.host[h+"firstChild"];i;i=i[h+"nextSibling"]){const n=C(i);i[m+"parentNode"]===this.host&&(i.localName==="slot"||!n.assignedSlot)&&this.host[m+"removeChild"](i)}this._hasRendered=!0,tt=t,Rn&&Rn()}_distribute(){this._validateSlots();for(let t=0,i;t<this._slotList.length;t++)i=this._slotList[t],this._clearSlotAssignedNodes(i);for(let t=this.host[h+"firstChild"];t;t=t[h+"nextSibling"])this._distributeNodeToSlot(t);for(let t=0;t<this._slotList.length;t++){const i=this._slotList[t],n=C(i);if(!n.assignedNodes.length)for(let a=i[h+"firstChild"];a;a=a[h+"nextSibling"])this._distributeNodeToSlot(a,i);const s=C(i[h+"parentNode"]),r=s&&s.root;r&&(r._hasInsertionPoint()||r._renderPending)&&r._renderSelf(),this._addAssignedToFlattenedNodes(n.flattenedNodes,n.assignedNodes);let o=n._previouslyAssignedNodes;if(o){for(let a=0;a<o.length;a++)C(o[a])._prevAssignedSlot=null;n._previouslyAssignedNodes=null,o.length>n.assignedNodes.length&&(n.dirty=!0)}n.dirty&&(n.dirty=!1,this._fireSlotChange(i))}}_distributeNodeToSlot(t,i){const n=j(t);let s=n._prevAssignedSlot;n._prevAssignedSlot=null;let r=i;if(!r){let o=t[h+"slot"]||xa;const a=this._slotMap[o];r=a&&a[0]}r?(j(r).assignedNodes.push(t),n.assignedSlot=r):n.assignedSlot=void 0,s!==n.assignedSlot&&n.assignedSlot&&(j(n.assignedSlot).dirty=!0)}_clearSlotAssignedNodes(t){const i=C(t);let n=i.assignedNodes;if(i.assignedNodes=[],i.flattenedNodes=[],i._previouslyAssignedNodes=n,n)for(let s=0;s<n.length;s++){let r=C(n[s]);r._prevAssignedSlot=r.assignedSlot,r.assignedSlot===t&&(r.assignedSlot=null)}}_addAssignedToFlattenedNodes(t,i){for(let n=0,s;n<i.length&&(s=i[n]);n++)if(s.localName=="slot"){const r=C(s).assignedNodes;r&&r.length&&this._addAssignedToFlattenedNodes(t,r)}else t.push(i[n])}_fireSlotChange(t){t[m+"dispatchEvent"](new Event("slotchange"));const i=C(t);i.assignedSlot&&this._fireSlotChange(i.assignedSlot)}_compose(){const t=this._slotList;let i=[];for(let n=0;n<t.length;n++){const s=t[n][h+"parentNode"],r=C(s);!(r&&r.root)&&i.indexOf(s)<0&&i.push(s)}for(let n=0;n<i.length;n++){const s=i[n],r=s===this?this.host:s;this._updateChildNodes(r,this._composeNode(s))}}_composeNode(t){let i=[];for(let n=t[h+"firstChild"];n;n=n[h+"nextSibling"])if(this._isInsertionPoint(n)){let s=C(n).flattenedNodes;for(let r=0;r<s.length;r++){let o=s[r];i.push(o)}}else i.push(n);return i}_isInsertionPoint(t){return t.localName=="slot"}_updateChildNodes(t,i){let n=Wl(t),s=hp(i,n);for(let r=0,o=0,a;r<s.length&&(a=s[r]);r++){for(let l=0,c;l<a.removed.length&&(c=a.removed[l]);l++)c[m+"parentNode"]===t&&t[m+"removeChild"](c),n.splice(a.index+o,1);o-=a.addedCount}for(let r=0,o,a;r<s.length&&(o=s[r]);r++){a=n[o.index];for(let l=o.index,c;l<o.index+o.addedCount;l++)c=i[l],t[m+"insertBefore"](c,a),n.splice(l,0,c)}}_ensureSlotData(){this._pendingSlots=this._pendingSlots||[],this._slotList=this._slotList||[],this._slotMap=this._slotMap||{}}_addSlots(t){this._ensureSlotData(),this._pendingSlots.push(...t)}_validateSlots(){this._pendingSlots&&this._pendingSlots.length&&(this._mapSlots(this._pendingSlots),this._pendingSlots=[])}_mapSlots(t){let i;for(let n=0;n<t.length;n++){const s=t[n];Tn(s);const r=s[h+"parentNode"];Tn(r);const o=C(r);o.__childSlotCount=(o.__childSlotCount||0)+1;let a=this._nameForSlot(s);this._slotMap[a]?(i=i||{},i[a]=!0,this._slotMap[a].push(s)):this._slotMap[a]=[s],this._slotList.push(s)}if(i)for(let n in i)this._slotMap[n]=this._sortSlots(this._slotMap[n])}_nameForSlot(t){const i=t.name||t.getAttribute("name")||xa;return t.__slotName=i,i}_sortSlots(t){return t.sort((i,n)=>{let s=Ea(i),r=Ea(n);for(var o=0;o<s.length;o++){let a=s[o],l=r[o];if(a!==l){let c=no(a[h+"parentNode"]);return c.indexOf(a)-c.indexOf(l)}}})}_removeContainedSlots(t){if(!this._slotList)return;this._validateSlots();let i;const n=this._slotMap;for(let s in n){const r=n[s];for(let o=0;o<r.length;o++){const a=r[o];if(Gl(t,a)){r.splice(o,1);const l=this._slotList.indexOf(a);if(l>=0){this._slotList.splice(l,1);const c=C(a[h+"parentNode"]);c&&c.__childSlotCount&&c.__childSlotCount--}o--,this._removeFlattenedNodes(a),i=!0}}}return i}_updateSlotName(t){if(!this._slotList)return;this._validateSlots();const i=t.__slotName,n=this._nameForSlot(t);if(n===i)return;let s=this._slotMap[i];const r=s.indexOf(t);r>=0&&s.splice(r,1);let o=this._slotMap[n]||(this._slotMap[n]=[]);o.push(t),o.length>1&&(this._slotMap[n]=this._sortSlots(o))}_removeFlattenedNodes(t){const i=C(t);let n=i.flattenedNodes;if(n)for(let s=0;s<n.length;s++){let r=n[s],o=r[m+"parentNode"];o&&o[m+"removeChild"](r)}i.flattenedNodes=[],i.assignedNodes=[]}_hasInsertionPoint(){return this._validateSlots(),!!(this._slotList&&this._slotList.length)}}Dp(wo.prototype);const $p=(e,t)=>{if(!e)throw new Error("Must provide a host.");if(!t)throw new Error("Not enough arguments.");let i;if(t.shadyUpgradeFragment&&Ih()){i=t.shadyUpgradeFragment,i.__proto__=ShadowRoot.prototype,i._init(e,t),Tn(i,i);const n=i.__noInsertionPoint?null:i.querySelectorAll("slot");i.__noInsertionPoint=void 0,n&&n.length&&(i._addSlots(n),i._asyncRender()),i.host[m+"appendChild"](i)}else i=new wo(Pc,e,t);return i};if(Nh()&&w.inUse&&!w.preferPerformance){let e=new Map;Rn=function(){const s=[];e.forEach((r,o)=>{s.push([o,r])}),e.clear();for(let r=0;r<s.length;r++){const o=s[r][0];s[r][1]?o.__shadydom_connectedCallback():o.__shadydom_disconnectedCallback()}},tt&&document.addEventListener("readystatechange",()=>{tt=!1,Rn()},{once:!0});const t=(s,r,o)=>{let a=0;const l=`__isConnected${a++}`;return(r||o)&&(s.prototype.connectedCallback=s.prototype.__shadydom_connectedCallback=function(){tt?e.set(this,!0):this[l]||(this[l]=!0,r&&r.call(this))},s.prototype.disconnectedCallback=s.prototype.__shadydom_disconnectedCallback=function(){tt?this.isConnected||e.set(this,!1):this[l]&&(this[l]=!1,o&&o.call(this))}),s},i=window.customElements.define,n=function(s,r){const o=r.prototype.connectedCallback,a=r.prototype.disconnectedCallback;i.call(window.customElements,s,t(r,o,a)),r.prototype.connectedCallback=o,r.prototype.disconnectedCallback=a};window.customElements.define=n,Object.defineProperty(window.CustomElementRegistry.prototype,"define",{value:n,configurable:!0})}const It=e=>{let t=e[h+"getRootNode"]();if(W(t))return t};/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/class Dn{constructor(t){this.node=t}addEventListener(t,i,n){return this.node[h+"addEventListener"](t,i,n)}removeEventListener(t,i,n){return this.node[h+"removeEventListener"](t,i,n)}appendChild(t){return this.node[h+"appendChild"](t)}insertBefore(t,i){return this.node[h+"insertBefore"](t,i)}removeChild(t){return this.node[h+"removeChild"](t)}replaceChild(t,i){return this.node[h+"replaceChild"](t,i)}cloneNode(t){return this.node[h+"cloneNode"](t)}getRootNode(t){return this.node[h+"getRootNode"](t)}contains(t){return this.node[h+"contains"](t)}dispatchEvent(t){return this.node[h+"dispatchEvent"](t)}setAttribute(t,i){this.node[h+"setAttribute"](t,i)}getAttribute(t){return this.node[m+"getAttribute"](t)}hasAttribute(t){return this.node[m+"hasAttribute"](t)}removeAttribute(t){this.node[h+"removeAttribute"](t)}toggleAttribute(t,i){return this.node[h+"toggleAttribute"](t,i)}attachShadow(t){return this.node[h+"attachShadow"](t)}get activeElement(){if(W(this.node)||this.node.nodeType===Node.DOCUMENT_NODE)return this.node[h+"activeElement"]}get _activeElement(){return this.activeElement}focus(){this.node[m+"focus"]()}blur(){this.node[h+"blur"]()}importNode(t,i){if(this.node.nodeType===Node.DOCUMENT_NODE)return this.node[h+"importNode"](t,i)}getElementById(t){if(this.node.nodeType===Node.DOCUMENT_NODE)return this.node[h+"getElementById"](t)}elementsFromPoint(t,i){return this.node[h+"elementsFromPoint"](t,i)}elementFromPoint(t,i){return this.node[h+"elementFromPoint"](t,i)}querySelector(t){return this.node[h+"querySelector"](t)}querySelectorAll(t,i){return this.node[h+"querySelectorAll"](t,i)}assignedNodes(t){if(this.node.localName==="slot")return this.node[h+"assignedNodes"](t)}get host(){if(W(this.node))return this.node.host}get parentNode(){return this.node[h+"parentNode"]}get firstChild(){return this.node[h+"firstChild"]}get lastChild(){return this.node[h+"lastChild"]}get nextSibling(){return this.node[h+"nextSibling"]}get previousSibling(){return this.node[h+"previousSibling"]}get childNodes(){return this.node[h+"childNodes"]}get parentElement(){return this.node[h+"parentElement"]}get firstElementChild(){return this.node[h+"firstElementChild"]}get lastElementChild(){return this.node[h+"lastElementChild"]}get nextElementSibling(){return this.node[h+"nextElementSibling"]}get previousElementSibling(){return this.node[h+"previousElementSibling"]}get children(){return this.node[h+"children"]}get childElementCount(){return this.node[h+"childElementCount"]}get shadowRoot(){return this.node[h+"shadowRoot"]}get assignedSlot(){return this.node[h+"assignedSlot"]}get isConnected(){return this.node[h+"isConnected"]}get innerHTML(){return this.node[h+"innerHTML"]}set innerHTML(t){this.node[h+"innerHTML"]=t}get textContent(){return this.node[h+"textContent"]}set textContent(t){this.node[h+"textContent"]=t}get slot(){return this.node[h+"slot"]}set slot(t){this.node[h+"slot"]=t}get className(){return this.node[h+"className"]}set className(t){this.node[h+"className"]=t}append(...t){return this.node[h+"append"](...t)}prepend(...t){return this.node[h+"prepend"](...t)}replaceChildren(...t){return this.node[h+"replaceChildren"](...t)}after(...t){return this.node[h+"after"](...t)}before(...t){return this.node[h+"before"](...t)}remove(){return this.node[h+"remove"]()}replaceWith(...t){return this.node[h+"replaceWith"](...t)}}const Nc=e=>{Object.defineProperty(Dn.prototype,e,{get(){return this.node[h+e]},set(t){this.node[h+e]=t},configurable:!0})};hc.forEach(e=>Nc(e));pc.forEach(e=>Nc(e));const Ca=new WeakMap;function Ta(e){if(W(e)||e instanceof Dn)return e;let t=Ca.get(e);return t||(t=new Dn(e),Ca.set(e,t)),t}/**
@license
Copyright (c) 2016 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/if(w.inUse){const e=w.hasDescriptors?i=>i:i=>(ic(i),tc(i),i);let t={inUse:w.inUse,patch:e,isShadyRoot:W,enqueue:Yl,flush:ps,flushInitial:i=>{i._flushInitial()},settings:w,filterMutations:$h,observeChildren:Dh,unobserveChildren:Lh,deferConnectionCallbacks:w.deferConnectionCallbacks,preferPerformance:w.preferPerformance,handlesDynamicScoping:!0,wrap:w.noPatch?Ta:e,wrapIfNeeded:w.noPatch===!0?Ta:i=>i,Wrapper:Dn,composedPath:Yh,noPatch:w.noPatch,patchOnDemand:w.patchOnDemand,nativeMethods:cr,nativeTree:Ql,patchElementProto:Tc,querySelectorImplementation:w.querySelectorImplementation};window.ShadyDOM=t,Wh(),kp(),w.noPatch?w.patchOnDemand&&Np():(Cc(),rp()),sp(),window.ShadowRoot=wo}/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/class vr{constructor(){this.start=0,this.end=0,this.previous=null,this.parent=null,this.rules=null,this.parsedCssText="",this.cssText="",this.atRule=!1,this.type=0,this.keyframesName="",this.selector="",this.parsedSelector=""}}function So(e){return e=Hp(e),kc(zp(e),e)}function Hp(e){return e.replace(Re.comments,"").replace(Re.port,"")}function zp(e){let t=new vr;t.start=0,t.end=e.length;let i=t;for(let n=0,s=e.length;n<s;n++)if(e[n]===Oc){i.rules||(i.rules=[]);let r=i,o=r.rules[r.rules.length-1]||null;i=new vr,i.start=n+1,i.parent=r,i.previous=o,r.rules.push(i)}else e[n]===Mc&&(i.end=n+1,i=i.parent||t);return t}function kc(e,t){let i=t.substring(e.start,e.end-1);if(e.parsedCssText=e.cssText=i.trim(),e.parent){let s=e.previous?e.previous.end:e.parent.start;i=t.substring(s,e.start-1),i=Fp(i),i=i.replace(Re.multipleSpaces," "),i=i.substring(i.lastIndexOf(";")+1);let r=e.parsedSelector=e.selector=i.trim();e.atRule=r.indexOf(Gp)===0,e.atRule?r.indexOf(Vp)===0?e.type=Me.MEDIA_RULE:r.match(Re.keyframesRule)&&(e.type=Me.KEYFRAMES_RULE,e.keyframesName=e.selector.split(Re.multipleSpaces).pop()):r.indexOf(Rc)===0?e.type=Me.MIXIN_RULE:e.type=Me.STYLE_RULE}let n=e.rules;if(n)for(let s=0,r=n.length,o;s<r&&(o=n[s]);s++)kc(o,t);return e}function Fp(e){return e.replace(/\\([0-9a-f]{1,6})\s/gi,function(){let t=arguments[1],i=6-t.length;for(;i--;)t="0"+t;return"\\"+t})}function Ac(e,t,i=""){let n="";if(e.cssText||e.rules){let s=e.rules;if(s&&!Bp(s))for(let r=0,o=s.length,a;r<o&&(a=s[r]);r++)n=Ac(a,t,n);else n=t?e.cssText:Up(e.cssText),n=n.trim(),n&&(n="  "+n+`
`)}return n&&(e.selector&&(i+=e.selector+" "+Oc+`
`),i+=n,e.selector&&(i+=Mc+`

`)),i}function Bp(e){let t=e[0];return!!t&&!!t.selector&&t.selector.indexOf(Rc)===0}function Up(e){return e=Ic(e),jp(e)}function Ic(e){return e.replace(Re.customProp,"").replace(Re.mixinProp,"")}function jp(e){return e.replace(Re.mixinApply,"").replace(Re.varApply,"")}const Me={STYLE_RULE:1,KEYFRAMES_RULE:7,MEDIA_RULE:4,MIXIN_RULE:1e3},Oc="{",Mc="}",Re={comments:/\/\*[^*]*\*+([^/*][^*]*\*+)*\//gim,port:/@import[^;]*;/gim,customProp:/(?:^[^;\-\s}]+)?--[^;{}]*?:[^{};]*?(?:[;\n]|$)/gim,mixinProp:/(?:^[^;\-\s}]+)?--[^;{}]*?:[^{};]*?{[^}]*?}(?:[;\n]|$)?/gim,mixinApply:/@apply\s*\(?[^);]*\)?\s*(?:[;\n]|$)?/gim,varApply:/[^;:]*?:[^;]*?var\([^;]*\)(?:[;\n]|$)?/gim,keyframesRule:/^@[^\s]*keyframes/,multipleSpaces:/\s+/g},Rc="--",Vp="@media",Gp="@";/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const U=!(window.ShadyDOM&&window.ShadyDOM.inUse);let Ln;function Pa(e){e&&e.shimcssproperties?Ln=!1:Ln=U||!!(!navigator.userAgent.match(/AppleWebKit\/601|Edge\/15/)&&window.CSS&&CSS.supports&&CSS.supports("box-shadow","0 0 0 var(--foo)"))}let Ii;window.ShadyCSS&&window.ShadyCSS.cssBuild!==void 0&&(Ii=window.ShadyCSS.cssBuild);const it=!!(window.ShadyCSS&&window.ShadyCSS.disableRuntime);window.ShadyCSS&&window.ShadyCSS.nativeCss!==void 0?Ln=window.ShadyCSS.nativeCss:window.ShadyCSS?(Pa(window.ShadyCSS),window.ShadyCSS=void 0):Pa(window.WebComponents&&window.WebComponents.flags);const Z=Ln;/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Oi=/(?:^|[;\s{]\s*)(--[\w-]*?)\s*:\s*(?:((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};{])+)|\{([^}]*)\}(?:(?=[;\s}])|$))/gi,Kt=/(?:^|\W+)@apply\s*\(?([^);\n]*)\)?/gi,Wp=/(--[\w-]+)\s*([:,;)]|$)/gi,qp=/(animation\s*:)|(animation-name\s*:)/,Jp=/@media\s(.*)/,Yp=/\{[^}]*\}/g,Kp="(?:^|[^.#[:])",Xp="($|[.:[\\s>+~])";/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Na=new Set,Qp="shady-unscoped";function Zp(e){const t=e.textContent;if(!Na.has(t)){Na.add(t);const i=document.createElement("style");i.setAttribute("shady-unscoped",""),i.textContent=t,document.head.appendChild(i)}}function eu(e){return e.hasAttribute(Qp)}/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/function De(e,t){return e?(typeof e=="string"&&(e=So(e)),t&&Le(e,t),Ac(e,Z)):""}function nt(e){return!e.__cssRules&&e.textContent&&(e.__cssRules=So(e.textContent)),e.__cssRules||null}function Dc(e){return!!e.parent&&e.parent.type===Me.KEYFRAMES_RULE}function Le(e,t,i,n){if(!e)return;let s=!1,r=e.type;if(n&&r===Me.MEDIA_RULE){let a=e.selector.match(Jp);a&&(window.matchMedia(a[1]).matches||(s=!0))}r===Me.STYLE_RULE?t(e):i&&r===Me.KEYFRAMES_RULE?i(e):r===Me.MIXIN_RULE&&(s=!0);let o=e.rules;if(o&&!s)for(let a=0,l=o.length,c;a<l&&(c=o[a]);a++)Le(c,t,i,n)}function br(e,t,i,n){let s=tu(e,t);return Lc(s,i,n),s}function tu(e,t){let i=document.createElement("style");return t&&i.setAttribute("scope",t),i.textContent=e,i}let st=null;function iu(e){let t=document.createComment(" Shady DOM styles for "+e+" "),i=st?st.nextSibling:null,n=document.head;return n.insertBefore(t,i||n.firstChild),st=t,t}function Lc(e,t,i){t=t||document.head;let n=i&&i.nextSibling||t.firstChild;t.insertBefore(e,n),st?e.compareDocumentPosition(st)===Node.DOCUMENT_POSITION_PRECEDING&&(st=e):st=e}function xo(e,t){let i=0;for(let n=t,s=e.length;n<s;n++)if(e[n]==="(")i++;else if(e[n]===")"&&--i===0)return n;return-1}function Eo(e,t){let i=e.indexOf("var(");if(i===-1)return t(e,"","","");let n=xo(e,i+3),s=e.substring(i+4,n),r=e.substring(0,i),o=Eo(e.substring(n+1),t),a=s.indexOf(",");if(a===-1)return t(r,s.trim(),"",o);let l=s.substring(0,a).trim(),c=s.substring(a+1).trim();return t(r,l,c,o)}function $n(e,t){U?e.setAttribute("class",t):window.ShadyDOM.nativeMethods.setAttribute.call(e,"class",t)}const mi=window.ShadyDOM&&window.ShadyDOM.wrap||(e=>e);function qe(e){let t=e.localName,i="",n="";return t?t.indexOf("-")>-1?i=t:(n=t,i=e.getAttribute&&e.getAttribute("is")||""):(i=e.is,n=e.extends),{is:i,typeExtension:n}}function $c(e){const t=[],i=e.querySelectorAll("style");for(let n=0;n<i.length;n++){const s=i[n];eu(s)?U||(Zp(s),s.parentNode.removeChild(s)):(t.push(s.textContent),s.parentNode.removeChild(s))}return t.join("").trim()}function Hc(e){const t=[];let i="";for(let n=0;n>=0&&n<e.length;n++)if(e[n]==="("){const s=xo(e,n);i+=e.slice(n,s+1),n=s}else e[n]===","?(t.push(i),i=""):i+=e[n];return i&&t.push(i),t}const zc="css-build";function gi(e){if(Ii!==void 0)return Ii;if(e.__cssBuild===void 0){const t=e.getAttribute(zc);if(t)e.__cssBuild=t;else{const i=nu(e);i!==""&&su(e),e.__cssBuild=i}}return e.__cssBuild||""}function Hn(e){return gi(e)!==""}function nu(e){const t=e.localName==="template"?e.content.firstChild:e.firstChild;if(t instanceof Comment){const i=t.textContent.trim().split(":");if(i[0]===zc)return i[1]}return""}function Ds(e=""){return e===""||!Z?!1:U?e==="shadow":e==="shady"}function su(e){const t=e.localName==="template"?e.content.firstChild:e.firstChild;t.parentNode.removeChild(t)}/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Ct="style-scope";class ru{get SCOPE_NAME(){return Ct}dom(t,i,n){const s=r=>{this.element(r,i||"",n)};this._transformDom(t,s)}domAddScope(t,i){const n=s=>{this.element(s,i||"")};this._transformDom(t,n)}_transformDom(t,i){t.nodeType===Node.ELEMENT_NODE&&i(t);let n;if(t.localName==="template"){const s=t;n=(s.content||s._content||s).childNodes}else n=t.children||t.childNodes;if(n)for(let s=0;s<n.length;s++)this._transformDom(n[s],i)}element(t,i,n){if(i){if(t.classList)n?(t.classList.remove(Ct),t.classList.remove(i)):(t.classList.add(Ct),t.classList.add(i));else if(t.getAttribute){let s=t.getAttribute(uu);if(n){if(s){let r=s.replace(Ct,"").replace(i,"");$n(t,r)}}else{let r=(s?s+" ":"")+Ct+" "+i;$n(t,r)}}}}domReplaceScope(t,i,n){const s=r=>{this.element(r,i,!0),this.element(r,n)};this._transformDom(t,s)}domRemoveScope(t,i){const n=s=>{this.element(s,i||"",!0)};this._transformDom(t,n)}elementStyles(t,i,n,s="",r=""){if(r==="")if(U||s==="shady")r=De(i,n);else{let{is:o,typeExtension:a}=qe(t);r=this.css(i,o,a,n)+`

`}return r.trim()}css(t,i,n,s){let r=this._calcHostScope(i,n);i=this._calcElementScope(i);let o=this;return De(t,function(a){a.isScoped||(o.rule(a,i,r),a.isScoped=!0),s&&s(a,i,r)})}_calcElementScope(t){return t?pu+t:""}_calcHostScope(t,i){return i?`[is=${t}]`:t}rule(t,i,n){this._transformRule(t,this._transformComplexSelector,i,n)}_transformRule(t,i,n,s){t.selector=t.transformedSelector=this._transformRuleCss(t,i,n,s)}_transformRuleCss(t,i,n,s){let r=Hc(t.selector);if(!Dc(t))for(let o=0,a=r.length,l;o<a&&(l=r[o]);o++)r[o]=i.call(this,l,n,s);return r.filter(o=>!!o).join(ou)}_twiddleNthPlus(t){return t.replace(Ls,(i,n,s)=>(s.indexOf("+")>-1?s=s.replace(/\+/g,"___"):s.indexOf("___")>-1&&(s=s.replace(/___/g,"+")),`:${n}(${s})`))}_preserveMatchesPseudo(t){const i=[];let n;for(;n=t.match(Ma);){const s=n.index,r=xo(t,s);if(r===-1)throw new Error(`${n.input} selector missing ')'`);const o=t.slice(s,r+1);t=t.replace(o,Ra),i.push(o)}return{selector:t,matches:i}}_replaceMatchesPseudo(t,i){const n=t.split(Ra);return i.reduce((s,r,o)=>s+r+n[o+1],n[0])}_transformComplexSelector(t,i,n){let s=!1;t=t.trim();let r=Ls.test(t);r&&(t=t.replace(Ls,(l,c,d)=>`:${c}(${d.replace(/\s/g,"")})`),t=this._twiddleNthPlus(t));const o=Ma.test(t);let a;return o&&({selector:t,matches:a}=this._preserveMatchesPseudo(t)),t=t.replace(cu,`${fn} $1`),t=t.replace(au,(l,c,d)=>{if(!s){let p=this._transformCompoundSelector(d,c,i,n);s=s||p.stop,c=p.combinator,d=p.value}return c+d}),o&&(t=this._replaceMatchesPseudo(t,a)),r&&(t=this._twiddleNthPlus(t)),t=t.replace(hu,(l,c,d,p)=>`[dir="${d}"] ${c}${p}, ${c}[dir="${d}"]${p}`),t}_transformCompoundSelector(t,i,n,s){let r=t.indexOf(wr);t.indexOf(fn)>=0?t=this._transformHostSelector(t,s):r!==0&&(t=n?this._transformSimpleSelector(t,n):t);let o=!1;r>=0&&(i="",o=!0);let a;return o&&(a=!0,o&&(t=t.replace(du,(l,c)=>` > ${c}`))),{value:t,combinator:i,stop:a}}_transformSimpleSelector(t,i){const n=t.split(/(\[.+?\])/),s=[];for(let r=0;r<n.length;r++)if(r%2===1)s.push(n[r]);else{const o=n[r];if(!(o===""&&r===n.length-1)){let a=o.split(Oa);a[0]+=i,s.push(a.join(Oa))}}return s.join("")}_transformHostSelector(t,i){let n=t.match(Ia),s=n&&n[2].trim()||"";return s?s[0].match(Aa)?t.replace(Ia,function(r,o,a){return i+a}):s.split(Aa)[0]===i?s:fu:t.replace(fn,i)}documentRule(t){t.selector=t.parsedSelector,this.normalizeRootSelector(t),this._transformRule(t,this._transformDocumentSelector)}normalizeRootSelector(t){t.selector===lu&&(t.selector="html")}_transformDocumentSelector(t){return t.match(fn)?"":t.match(wr)?this._transformComplexSelector(t,ka):this._transformSimpleSelector(t.trim(),ka)}}const Ls=/:(nth[-\w]+)\(([^)]+)\)/,ka=`:not(.${Ct})`,ou=",",au=/(^|[\s>+~]+)((?:\[.+?\]|[^\s>+~=[])+)/g,Aa=/[[.:#*]/,fn=":host",lu=":root",wr="::slotted",cu=new RegExp(`^(${wr})`),Ia=/(:host)(?:\(((?:\([^)(]*\)|[^)(]*)+?)\))/,du=/(?:::slotted)(?:\(((?:\([^)(]*\)|[^)(]*)+?)\))/,hu=/(.*):dir\((?:(ltr|rtl))\)(.*)/,pu=".",Oa=":",uu="class",fu="should_not_match",Ma=/:(?:matches|any|-(?:webkit|moz)-any)/,Ra="",z=new ru;/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Da="__styleInfo";class G{static get(t){return t?t[Da]:null}static set(t,i){return t[Da]=i,i}constructor(t,i,n,s,r,o){this.styleRules=t||null,this.placeholder=i||null,this.ownStylePropertyNames=n||[],this.overrideStyleProperties=null,this.elementName=s||"",this.cssBuild=o||"",this.typeExtension=r||"",this.styleProperties=null,this.scopeSelector=null,this.customStyle=null}_getStyleRules(){return this.styleRules}}G.prototype._getStyleRules=G.prototype._getStyleRules;/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const La=function(e){const t=this.matches||this.matchesSelector||this.mozMatchesSelector||this.msMatchesSelector||this.oMatchesSelector||this.webkitMatchesSelector;return t&&t.call(this,e)},mu=/:host\s*>\s*/;function gu(e,t){return!!t.match(mu)||e==="html"&&t.indexOf("html")>-1}const _u=navigator.userAgent.match("Trident"),$s="x-scope";class yu{get XSCOPE_NAME(){return $s}decorateStyles(t){let i=this,n={},s=[],r=0;Le(t,function(a){i.decorateRule(a),a.index=r++,i.collectPropertiesInCssText(a.propertyInfo.cssText,n)},function(l){s.push(l)}),t._keyframes=s;let o=[];for(let a in n)o.push(a);return o}decorateRule(t){if(t.propertyInfo)return t.propertyInfo;let i={},n={};return this.collectProperties(t,n)&&(i.properties=n,t.rules=null),i.cssText=this.collectCssText(t),t.propertyInfo=i,i}collectProperties(t,i){let n=t.propertyInfo;if(n){if(n.properties)return Object.assign(i,n.properties),!0}else{let s,r=Oi,o=t.parsedCssText,a,l;for(;s=r.exec(o);)a=(s[2]||s[3]).trim(),(a!=="inherit"||a!=="unset")&&(i[s[1].trim()]=a),l=!0;return l}}collectCssText(t){return this.collectConsumingCssText(t.parsedCssText)}collectConsumingCssText(t){return t.replace(Yp,"").replace(Oi,"")}collectPropertiesInCssText(t,i){let n;for(;n=Wp.exec(t);){let s=n[1];n[2]!==":"&&(i[s]=!0)}}reify(t){let i=Object.getOwnPropertyNames(t);for(let n=0,s;n<i.length;n++)s=i[n],t[s]=this.valueForProperty(t[s],t)}valueForProperty(t,i){if(t)if(t.indexOf(";")>=0)t=this.valueForProperties(t,i);else{let n=this;t=Eo(t,function(r,o,a,l){if(!o)return r+l;let c=n.valueForProperty(i[o],i);return!c||c==="initial"?c=n.valueForProperty(i[a]||a,i)||a:c==="apply-shim-inherit"&&(c="inherit"),r+(c||"")+l})}return t&&t.trim()||""}valueForProperties(t,i){let n=t.split(";");for(let s=0,r,o;s<n.length;s++)if(r=n[s]){if(Kt.lastIndex=0,o=Kt.exec(r),o)r=this.valueForProperty(i[o[1]],i);else{let a=r.indexOf(":");if(a!==-1){let l=r.substring(a);l=l.trim(),l=this.valueForProperty(l,i)||l,r=r.substring(0,a)+l}}n[s]=r&&r.lastIndexOf(";")===r.length-1?r.slice(0,-1):r||""}return n.join(";")}applyProperties(t,i){let n="";t.propertyInfo||this.decorateRule(t),t.propertyInfo.cssText&&(n=this.valueForProperties(t.propertyInfo.cssText,i)),t.cssText=n}applyKeyframeTransforms(t,i){let n=t.cssText,s=t.cssText;if(t.hasAnimations==null&&(t.hasAnimations=qp.test(n)),t.hasAnimations){let r;if(t.keyframeNamesToTransform==null){t.keyframeNamesToTransform=[];for(let o in i)r=i[o],s=r(n),n!==s&&(n=s,t.keyframeNamesToTransform.push(o))}else{for(let o=0;o<t.keyframeNamesToTransform.length;++o)r=i[t.keyframeNamesToTransform[o]],n=r(n);s=n}}t.cssText=s}propertyDataFromStyles(t,i){let n={},s=[];return Le(t,r=>{r.propertyInfo||this.decorateRule(r);let o=r.transformedSelector||r.parsedSelector;i&&r.propertyInfo.properties&&o&&La.call(i,o)&&(this.collectProperties(r,n),vu(r.index,s))},null,!0),{properties:n,key:s}}whenHostOrRootRule(t,i,n,s){if(i.propertyInfo||this.decorateRule(i),!i.propertyInfo.properties)return;let{is:r,typeExtension:o}=qe(t),a=r?z._calcHostScope(r,o):"html",l=i.parsedSelector,c=gu(a,l),d=l.indexOf(":host")===0&&!c;if(n==="shady"&&(c=l===a+" > *."+a||l.indexOf("html")!==-1,d=!c&&l.indexOf(a)===0),!c&&!d)return;let p=a;d&&(i.transformedSelector||(i.transformedSelector=z._transformRuleCss(i,z._transformComplexSelector,z._calcElementScope(r),a)),p=i.transformedSelector||a),c&&a==="html"&&(p=i.transformedSelector||i.parsedSelector),s({selector:p,isHost:d,isRoot:c})}hostAndRootPropertiesForScope(t,i,n){let s={},r={};return Le(i,o=>{this.whenHostOrRootRule(t,o,n,a=>{let l=t._element||t;La.call(l,a.selector)&&(a.isHost?this.collectProperties(o,s):this.collectProperties(o,r))})},null,!0),{rootProps:r,hostProps:s}}transformStyles(t,i,n){let s=this,{is:r,typeExtension:o}=qe(t),a=z._calcHostScope(r,o),l=t.extends?"\\"+a.slice(0,-1)+"\\]":a,c=new RegExp(Kp+l+Xp),{styleRules:d,cssBuild:p}=G.get(t),f=this._elementKeyframeTransforms(t,d,n);return z.elementStyles(t,d,function(_){s.applyProperties(_,i),!U&&!Dc(_)&&_.cssText&&(s.applyKeyframeTransforms(_,f),s._scopeSelector(_,c,a,n))},p)}_elementKeyframeTransforms(t,i,n){let s=i._keyframes,r={};if(!U&&s)for(let o=0,a=s[o];o<s.length;a=s[++o])this._scopeKeyframes(a,n),r[a.keyframesName]=this._keyframesRuleTransformer(a);return r}_keyframesRuleTransformer(t){return function(i){return i.replace(t.keyframesNameRx,t.transformedKeyframesName)}}_scopeKeyframes(t,i){t.keyframesNameRx=new RegExp(`\\b${t.keyframesName}(?!\\B|-)`,"g"),t.transformedKeyframesName=t.keyframesName+"-"+i,t.transformedSelector=t.transformedSelector||t.selector,t.selector=t.transformedSelector.replace(t.keyframesName,t.transformedKeyframesName)}_scopeSelector(t,i,n,s){t.transformedSelector=t.transformedSelector||t.selector;let r=t.transformedSelector,o="."+s,a=Hc(r);for(let l=0,c=a.length,d;l<c&&(d=a[l]);l++)a[l]=d.match(i)?d.replace(n,o):o+" "+d;t.selector=a.join(",")}applyElementScopeSelector(t,i,n){let s=t.getAttribute("class")||"",r=s;n&&(r=s.replace(new RegExp("\\s*"+$s+"\\s*"+n+"\\s*","g")," ")),r+=(r?" ":"")+$s+" "+i,s!==r&&$n(t,r)}applyElementStyle(t,i,n,s){let r=s?s.textContent||"":this.transformStyles(t,i,n),o=G.get(t),a=o.customStyle;return a&&!U&&a!==s&&(a._useCount--,a._useCount<=0&&a.parentNode&&a.parentNode.removeChild(a)),U?o.customStyle?(o.customStyle.textContent=r,s=o.customStyle):r&&(s=br(r,n,t.shadowRoot,o.placeholder)):s?s.parentNode||(_u&&r.indexOf("@media")>-1&&(s.textContent=r),Lc(s,null,o.placeholder)):r&&(s=br(r,n,null,o.placeholder)),s&&(s._useCount=s._useCount||0,o.customStyle!=s&&s._useCount++,o.customStyle=s),s}applyCustomStyle(t,i){let n=nt(t),s=this;t.textContent=De(n,function(r){let o=r.cssText=r.parsedCssText;r.propertyInfo&&r.propertyInfo.cssText&&(o=Ic(o),r.cssText=s.valueForProperties(o,i))})}}function vu(e,t){let i=parseInt(e/32,10),n=1<<e%32;t[i]=(t[i]||0)|n}const Be=new yu;/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Sr={};function $a(e){return Sr[e]||null}function Fc(e){Sr[e]||(Sr[e]=iu(e))}const mn=window.customElements;if(mn&&!U&&!it){const e=mn.define,t=(i,n,s)=>{Fc(i),e.call(mn,i,n,s)};mn.define=t}/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/class bu{constructor(t=100){this.cache={},this.typeMax=t}_validate(t,i,n){for(let s=0;s<n.length;s++){let r=n[s];if(t.properties[r]!==i[r])return!1}return!0}store(t,i,n,s){let r=this.cache[t]||[];r.push({properties:i,styleElement:n,scopeSelector:s}),r.length>this.typeMax&&r.shift(),this.cache[t]=r}fetch(t,i,n){let s=this.cache[t];if(s)for(let r=s.length-1;r>=0;r--){let o=s[r];if(this._validate(o,i,n))return o}}}/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/let Bc=function(){};function wu(e){return e.classList&&e.classList.value?e.classList.value:e.getAttribute("class")||""}const Su=new RegExp(`${z.SCOPE_NAME}\\s*([^\\s]*)`);function Uc(e){const t=wu(e).match(Su);return t?t[1]:""}function Co(e){const t=mi(e).getRootNode();if(t===e||t===e.ownerDocument)return"";const i=t.host;return i?qe(i).is:""}function xu(e){const t=window.ShadyDOM.nativeMethods.querySelectorAll.call(e,`:not(.${z.SCOPE_NAME})`);for(let i=0;i<t.length;i++){const n=t[i],s=Co(n);s&&z.element(n,s)}}function Eu(e){return e.localName==="style"||e.localName==="template"?Hn(e):!1}function Ha(e){for(let t=0;t<e.length;t++){let i=e[t];if(!(i.target===document.documentElement||i.target===document.head))for(let n=0;n<i.addedNodes.length;n++){let s=i.addedNodes[n];if(s.nodeType!==Node.ELEMENT_NODE)continue;s=s;let r=s.getRootNode(),o=Uc(s);if(o&&r===s.ownerDocument&&!Eu(s))z.domRemoveScope(s,o);else if(r instanceof ShadowRoot){const a=Co(s);a!==o&&z.domReplaceScope(s,o,a),xu(s)}}}}if(!U&&!(window.ShadyDOM&&window.ShadyDOM.handlesDynamicScoping)){let e=new MutationObserver(Ha),t=n=>{e.observe(n,{childList:!0,subtree:!0})};if(window.customElements&&!window.customElements.polyfillWrapFlushCallback)t(document);else{let n=()=>{t(document.body)};window.HTMLImports?window.HTMLImports.whenReady(n):requestAnimationFrame(function(){if(document.readyState==="loading"){let s=function(){n(),document.removeEventListener("readystatechange",s)};document.addEventListener("readystatechange",s)}else n()})}Bc=function(){Ha(e.takeRecords())}}/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Ot={};/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const zn="_applyShimCurrentVersion",Xt="_applyShimNextVersion",Fn="_applyShimValidatingVersion",Cu=Promise.resolve();function jc(e){let t=Ot[e];t&&Tu(t)}function Tu(e){e[zn]=e[zn]||0,e[Fn]=e[Fn]||0,e[Xt]=(e[Xt]||0)+1}function To(e){return e[zn]===e[Xt]}function Vc(e){return!To(e)&&e[Fn]===e[Xt]}function Gc(e){e[Fn]=e[Xt],e._validating||(e._validating=!0,Cu.then(function(){e[zn]=e[Xt],e._validating=!1}))}/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/function Wc(e,t){for(let i in t)i===null?e.style.removeProperty(i):e.style.setProperty(i,t[i])}function Pu(e,t){const i=window.getComputedStyle(e).getPropertyValue(t);return i?i.trim():""}function qc(e){const t=Kt.test(e)||Oi.test(e);return Kt.lastIndex=0,Oi.lastIndex=0,t}/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/let Hs=null,za=window.HTMLImports&&window.HTMLImports.whenReady||null,zs;function Fa(e){requestAnimationFrame(function(){za?za(e):(Hs||(Hs=new Promise(t=>{zs=t}),document.readyState==="complete"?zs():document.addEventListener("readystatechange",()=>{document.readyState==="complete"&&zs()})),Hs.then(function(){e&&e()}))})}/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Ba="__seenByShadyCSS",gn="__shadyCSSCachedStyle";let Bn=null,Ei=null,ft=class{constructor(){this.customStyles=[],this.enqueued=!1,Fa(()=>{window.ShadyCSS.flushCustomStyles&&window.ShadyCSS.flushCustomStyles()})}enqueueDocumentValidation(){this.enqueued||!Ei||(this.enqueued=!0,Fa(Ei))}addCustomStyle(t){t[Ba]||(t[Ba]=!0,this.customStyles.push(t),this.enqueueDocumentValidation())}getStyleForCustomStyle(t){if(t[gn])return t[gn];let i;return t.getStyle?i=t.getStyle():i=t,i}processStyles(){const t=this.customStyles;for(let i=0;i<t.length;i++){const n=t[i];if(n[gn])continue;const s=this.getStyleForCustomStyle(n);if(s){const r=s.__appliedElement||s;Bn&&Bn(r),n[gn]=r}}return t}};ft.prototype.addCustomStyle=ft.prototype.addCustomStyle;ft.prototype.getStyleForCustomStyle=ft.prototype.getStyleForCustomStyle;ft.prototype.processStyles=ft.prototype.processStyles;Object.defineProperties(ft.prototype,{transformCallback:{get(){return Bn},set(e){Bn=e}},validateCallback:{get(){return Ei},set(e){let t=!1;Ei||(t=!0),Ei=e,t&&this.enqueueDocumentValidation()}}});/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Ua={},ja=new bu;class T{constructor(){this._scopeCounter={},this._documentOwner=document.documentElement;let t=new vr;t.rules=[],this._documentOwnerStyleInfo=G.set(this._documentOwner,new G(t)),this._elementsHaveApplied=!1,this._applyShim=null,this._customStyleInterface=null}flush(){Bc()}_generateScopeSelector(t){let i=this._scopeCounter[t]=(this._scopeCounter[t]||0)+1;return`${t}-${i}`}getStyleAst(t){return nt(t)}styleAstToString(t){return De(t)}_gatherStyles(t){return $c(t.content)}prepareTemplate(t,i,n){this.prepareTemplateDom(t,i),this.prepareTemplateStyles(t,i,n)}prepareTemplateStyles(t,i,n){if(t._prepared||it)return;U||Fc(i),t._prepared=!0,t.name=i,t.extends=n,Ot[i]=t;let s=gi(t);const r=Ds(s);let o={is:i,extends:n},a=this._gatherStyles(t)+(Ua[i]||"");if(this._ensure(),!r){let c=!s&&qc(a),d=So(a);c&&Z&&this._applyShim&&this._applyShim.transformRules(d,i),t._styleAst=d}let l=[];if(Z||(l=Be.decorateStyles(t._styleAst)),!l.length||Z){let c=U?t.content:null,d=$a(i),p=this._generateStaticStyle(o,t._styleAst,c,d,s,r?a:"");t._style=p}t._ownPropertyNames=l}prepareAdoptedCssText(t,i){Ua[i]=t.join(" ")}prepareTemplateDom(t,i){if(it)return;const n=gi(t);!U&&n!=="shady"&&!t._domPrepared&&(t._domPrepared=!0,z.domAddScope(t.content,i))}_generateStaticStyle(t,i,n,s,r,o){return o=z.elementStyles(t,i,null,r,o),o.length?br(o,t.is,n,s):null}_prepareHost(t){const{is:i,typeExtension:n}=qe(t),s=$a(i),r=Ot[i];if(!r)return;const o=r._styleAst,a=r._ownPropertyNames,l=gi(r),c=new G(o,s,a,i,n,l);return G.set(t,c),c}_ensureApplyShim(){return!this._applyShim&&window.ShadyCSS&&window.ShadyCSS.ApplyShim?(this._applyShim=window.ShadyCSS.ApplyShim,this._applyShim.invalidCallback=jc,!0):!1}_ensureCustomStyleInterface(){this._customStyleInterface||window.ShadyCSS&&window.ShadyCSS.CustomStyleInterface&&(this._customStyleInterface=window.ShadyCSS.CustomStyleInterface,this._customStyleInterface.transformCallback=t=>{this.transformCustomStyleForDocument(t)},this._customStyleInterface.validateCallback=()=>{requestAnimationFrame(()=>{(this._customStyleInterface.enqueued||this._elementsHaveApplied)&&this.flushCustomStyles()})})}_ensure(){const t=this._ensureApplyShim();return this._ensureCustomStyleInterface(),t}flushCustomStyles(){if(it)return;const t=this._ensure();if(!this._customStyleInterface)return;let i=this._customStyleInterface.processStyles();!t&&!this._customStyleInterface.enqueued||Ds(this._documentOwnerStyleInfo.cssBuild)||(Z?this._documentOwnerStyleInfo.cssBuild||this._revalidateCustomStyleApplyShim(i):(this._reorderCustomStylesRules(i),this._updateProperties(this._documentOwner,this._documentOwnerStyleInfo),this._applyCustomStyles(i),this._elementsHaveApplied&&this.styleDocument()),this._customStyleInterface.enqueued=!1)}_reorderCustomStylesRules(t){const i=t.map(n=>this._customStyleInterface.getStyleForCustomStyle(n)).filter(n=>!!n);i.sort((n,s)=>{const r=s.compareDocumentPosition(n);return r&Node.DOCUMENT_POSITION_FOLLOWING?1:r&Node.DOCUMENT_POSITION_PRECEDING?-1:0}),this._documentOwnerStyleInfo.styleRules.rules=i.map(n=>nt(n))}styleElement(t,i){if(it){if(i){G.get(t)||G.set(t,new G(null));const s=G.get(t);this._mixOverrideStyleProps(s,i),this.styleElementNativeVariables(t,s)}return}const n=G.get(t)||this._prepareHost(t);n&&(this._isRootOwner(t)||(this._elementsHaveApplied=!0),i&&this._mixOverrideStyleProps(n,i),Z?this.styleElementNativeVariables(t,n):this.styleElementShimVariables(t,n))}_mixOverrideStyleProps(t,i){t.overrideStyleProperties=t.overrideStyleProperties||{},Object.assign(t.overrideStyleProperties,i)}styleElementShimVariables(t,i){this.flush(),this._updateProperties(t,i),i.ownStylePropertyNames&&i.ownStylePropertyNames.length&&this._applyStyleProperties(t,i)}styleElementNativeVariables(t,i){const{is:n}=qe(t);i.overrideStyleProperties&&Wc(t,i.overrideStyleProperties);const s=Ot[n];if(!(!s&&!this._isRootOwner(t))&&!(s&&Hn(s))&&s&&s._style&&!To(s)){if(Vc(s)||(this._ensure(),this._applyShim&&this._applyShim.transformRules(s._styleAst,n),s._style.textContent=z.elementStyles(t,i.styleRules),Gc(s)),U){let r=t.shadowRoot;if(r){let o=r.querySelector("style");o&&(o.textContent=z.elementStyles(t,i.styleRules))}}i.styleRules=s._styleAst}}_styleOwnerForNode(t){let n=mi(t).getRootNode().host;return n?G.get(n)||this._prepareHost(n)?n:this._styleOwnerForNode(n):this._documentOwner}_isRootOwner(t){return t===this._documentOwner}_applyStyleProperties(t,i){let n=qe(t).is,s=ja.fetch(n,i.styleProperties,i.ownStylePropertyNames),r=s&&s.scopeSelector,o=s?s.styleElement:null,a=i.scopeSelector;i.scopeSelector=r||this._generateScopeSelector(n);let l=Be.applyElementStyle(t,i.styleProperties,i.scopeSelector,o);return U||Be.applyElementScopeSelector(t,i.scopeSelector,a),s||ja.store(n,i.styleProperties,l,i.scopeSelector),l}_updateProperties(t,i){let n=this._styleOwnerForNode(t),s=G.get(n),r=s.styleProperties;n!==this._documentOwner&&!r&&(this._updateProperties(n,s),r=s.styleProperties);let o=Object.create(r||null),a=Be.hostAndRootPropertiesForScope(t,i.styleRules,i.cssBuild),c=Be.propertyDataFromStyles(s.styleRules,t).properties;Object.assign(o,a.hostProps,c,a.rootProps),this._mixinOverrideStyles(o,i.overrideStyleProperties),Be.reify(o),i.styleProperties=o}_mixinOverrideStyles(t,i){for(let n in i){let s=i[n];(s||s===0)&&(t[n]=s)}}styleDocument(t){this.styleSubtree(this._documentOwner,t)}styleSubtree(t,i){const n=mi(t),s=n.shadowRoot,r=this._isRootOwner(t);(s||r)&&this.styleElement(t,i);const o=r?n:s;if(o){const a=Array.from(o.querySelectorAll("*")).filter(l=>mi(l).shadowRoot);for(let l=0;l<a.length;l++)this.styleSubtree(a[l])}}_revalidateCustomStyleApplyShim(t){for(let i=0;i<t.length;i++){let n=t[i],s=this._customStyleInterface.getStyleForCustomStyle(n);s&&this._revalidateApplyShim(s)}}_applyCustomStyles(t){for(let i=0;i<t.length;i++){let n=t[i],s=this._customStyleInterface.getStyleForCustomStyle(n);s&&Be.applyCustomStyle(s,this._documentOwnerStyleInfo.styleProperties)}}transformCustomStyleForDocument(t){const i=gi(t);if(i!==this._documentOwnerStyleInfo.cssBuild&&(this._documentOwnerStyleInfo.cssBuild=i),Ds(i))return;let n=nt(t);Le(n,s=>{U?z.normalizeRootSelector(s):z.documentRule(s),Z&&i===""&&(this._ensure(),this._applyShim&&this._applyShim.transformRule(s))}),Z?t.textContent=De(n):this._documentOwnerStyleInfo.styleRules.rules.push(n)}_revalidateApplyShim(t){if(Z&&this._applyShim){let i=nt(t);this._ensure(),this._applyShim.transformRules(i),t.textContent=De(i)}}getComputedStyleValue(t,i){let n;return Z||(n=(G.get(t)||G.get(this._styleOwnerForNode(t))).styleProperties[i]),n=n||window.getComputedStyle(t).getPropertyValue(i),n?n.trim():""}setElementClass(t,i){let n=mi(t).getRootNode(),s;i?s=(typeof i=="string"?i:String(i)).split(/\s/):s=[];let r=n.host&&n.host.localName;if(!r){var o=t.getAttribute("class");if(o){let a=o.split(/\s/);for(let l=0;l<a.length;l++)if(a[l]===z.SCOPE_NAME){r=a[l+1];break}}}if(r&&s.push(z.SCOPE_NAME,r),!Z){let a=G.get(t);a&&a.scopeSelector&&s.push(Be.XSCOPE_NAME,a.scopeSelector)}$n(t,s.join(" "))}_styleInfoForNode(t){return G.get(t)}scopeNode(t,i){z.element(t,i)}unscopeNode(t,i){z.element(t,i,!0)}scopeForNode(t){return Co(t)}currentScopeForNode(t){return Uc(t)}}T.prototype.flush=T.prototype.flush;T.prototype.prepareTemplate=T.prototype.prepareTemplate;T.prototype.styleElement=T.prototype.styleElement;T.prototype.styleDocument=T.prototype.styleDocument;T.prototype.styleSubtree=T.prototype.styleSubtree;T.prototype.getComputedStyleValue=T.prototype.getComputedStyleValue;T.prototype.setElementClass=T.prototype.setElementClass;T.prototype._styleInfoForNode=T.prototype._styleInfoForNode;T.prototype.transformCustomStyleForDocument=T.prototype.transformCustomStyleForDocument;T.prototype.getStyleAst=T.prototype.getStyleAst;T.prototype.styleAstToString=T.prototype.styleAstToString;T.prototype.flushCustomStyles=T.prototype.flushCustomStyles;T.prototype.scopeNode=T.prototype.scopeNode;T.prototype.unscopeNode=T.prototype.unscopeNode;T.prototype.scopeForNode=T.prototype.scopeForNode;T.prototype.currentScopeForNode=T.prototype.currentScopeForNode;T.prototype.prepareAdoptedCssText=T.prototype.prepareAdoptedCssText;Object.defineProperties(T.prototype,{nativeShadow:{get(){return U}},nativeCss:{get(){return Z}}});/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const se=new T;let xr,Er;window.ShadyCSS&&(xr=window.ShadyCSS.ApplyShim,Er=window.ShadyCSS.CustomStyleInterface);window.ShadyCSS={ScopingShim:se,prepareTemplate(e,t,i){se.flushCustomStyles(),se.prepareTemplate(e,t,i)},prepareTemplateDom(e,t){se.prepareTemplateDom(e,t)},prepareTemplateStyles(e,t,i){se.flushCustomStyles(),se.prepareTemplateStyles(e,t,i)},styleSubtree(e,t){se.flushCustomStyles(),se.styleSubtree(e,t)},styleElement(e){se.flushCustomStyles(),se.styleElement(e)},styleDocument(e){se.flushCustomStyles(),se.styleDocument(e)},flushCustomStyles(){se.flushCustomStyles()},getComputedStyleValue(e,t){return se.getComputedStyleValue(e,t)},nativeCss:Z,nativeShadow:U,cssBuild:Ii,disableRuntime:it};xr&&(window.ShadyCSS.ApplyShim=xr);Er&&(window.ShadyCSS.CustomStyleInterface=Er);/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/window.JSCompiler_renameProperty=function(e,t){return e};/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/let Nu=/(url\()([^)]*)(\))/g,ku=/(^\/[^\/])|(^#)|(^[\w-\d]*:)/,_n,ce;function Ci(e,t){if(e&&ku.test(e)||e==="//")return e;if(_n===void 0){_n=!1;try{const i=new URL("b","http://a");i.pathname="c%20d",_n=i.href==="http://a/c%20d"}catch{}}if(t||(t=document.baseURI||window.location.href),_n)try{return new URL(e,t).href}catch{return e}return ce||(ce=document.implementation.createHTMLDocument("temp"),ce.base=ce.createElement("base"),ce.head.appendChild(ce.base),ce.anchor=ce.createElement("a"),ce.body.appendChild(ce.anchor)),ce.base.href=t,ce.anchor.href=e,ce.anchor.href||e}function Po(e,t){return e.replace(Nu,function(i,n,s,r){return n+"'"+Ci(s.replace(/["']/g,""),t)+"'"+r})}function No(e){return e.substring(0,e.lastIndexOf("/")+1)}/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Jc=!window.ShadyDOM||!window.ShadyDOM.inUse;!window.ShadyCSS||window.ShadyCSS.nativeCss;const Au=Jc&&"adoptedStyleSheets"in Document.prototype&&"replaceSync"in CSSStyleSheet.prototype&&(()=>{try{const e=new CSSStyleSheet;e.replaceSync("");const t=document.createElement("div");return t.attachShadow({mode:"open"}),t.shadowRoot.adoptedStyleSheets=[e],t.shadowRoot.adoptedStyleSheets[0]===e}catch{return!1}})();let Iu=window.Polymer&&window.Polymer.rootPath||No(document.baseURI||window.location.href),Un=window.Polymer&&window.Polymer.sanitizeDOMValue||void 0,Yc=window.Polymer&&window.Polymer.setPassiveTouchGestures||!1;const Ou=function(e){Yc=e};let Mi=window.Polymer&&window.Polymer.strictTemplatePolicy||!1,Mu=window.Polymer&&window.Polymer.allowTemplateFromDomModule||!1,Qt=window.Polymer&&window.Polymer.legacyOptimizations||!1;const Ru=function(e){Qt=e};let ko=window.Polymer&&window.Polymer.legacyWarnings||!1;const Du=function(e){ko=e};let Lu=window.Polymer&&window.Polymer.syncInitialRender||!1,Cr=window.Polymer&&window.Polymer.legacyUndefined||!1,$u=window.Polymer&&window.Polymer.orderedComputed||!1,Va=window.Polymer&&window.Polymer.removeNestedTemplates||!1,Kc=window.Polymer&&window.Polymer.fastDomIf||!1,Tr=window.Polymer&&window.Polymer.suppressTemplateNotifications||!1,yn=window.Polymer&&window.Polymer.legacyNoObservedAttributes||!1,Hu=window.Polymer&&window.Polymer.useAdoptedStyleSheetsWithBuiltCSS||!1;/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const zu=/;\s*/m,Fu=/^\s*(initial)|(inherit)\s*$/,Ga=/\s*!important/,Pr="_-_";class Bu{constructor(){this._map={}}set(t,i){t=t.trim(),this._map[t]={properties:i,dependants:{}}}get(t){return t=t.trim(),this._map[t]||null}}let jn=null;class te{constructor(){this._currentElement=null,this._measureElement=null,this._map=new Bu}detectMixin(t){return qc(t)}gatherStyles(t){const i=$c(t.content);if(i){const n=document.createElement("style");return n.textContent=i,t.content.insertBefore(n,t.content.firstChild),n}return null}transformTemplate(t,i){t._gatheredStyle===void 0&&(t._gatheredStyle=this.gatherStyles(t));const n=t._gatheredStyle;return n?this.transformStyle(n,i):null}transformStyle(t,i=""){let n=nt(t);return this.transformRules(n,i),t.textContent=De(n),n}transformCustomStyle(t){let i=nt(t);return Le(i,n=>{n.selector===":root"&&(n.selector="html"),this.transformRule(n)}),t.textContent=De(i),i}transformRules(t,i){this._currentElement=i,Le(t,n=>{this.transformRule(n)}),this._currentElement=null}transformRule(t){t.cssText=this.transformCssText(t.parsedCssText,t),t.selector===":root"&&(t.selector=":host > *")}transformCssText(t,i){return t=t.replace(Oi,(n,s,r,o)=>this._produceCssProperties(n,s,r,o,i)),this._consumeCssProperties(t,i)}_getInitialValueForProperty(t){return this._measureElement||(this._measureElement=document.createElement("meta"),this._measureElement.setAttribute("apply-shim-measure",""),this._measureElement.style.all="initial",document.head.appendChild(this._measureElement)),window.getComputedStyle(this._measureElement).getPropertyValue(t)}_fallbacksFromPreviousRules(t){let i=t;for(;i.parent;)i=i.parent;const n={};let s=!1;return Le(i,r=>{s=s||r===t,!s&&r.selector===t.selector&&Object.assign(n,this._cssTextToMap(r.parsedCssText))}),n}_consumeCssProperties(t,i){let n=null;for(;n=Kt.exec(t);){let s=n[0],r=n[1],o=n.index,a=o+s.indexOf("@apply"),l=o+s.length,c=t.slice(0,a),d=t.slice(l),p=i?this._fallbacksFromPreviousRules(i):{};Object.assign(p,this._cssTextToMap(c));let f=this._atApplyToCssProperties(r,p);t=`${c}${f}${d}`,Kt.lastIndex=o+f.length}return t}_atApplyToCssProperties(t,i){t=t.replace(zu,"");let n=[],s=this._map.get(t);if(s||(this._map.set(t,{}),s=this._map.get(t)),s){this._currentElement&&(s.dependants[this._currentElement]=!0);let r,o,a;const l=s.properties;for(r in l)a=i&&i[r],o=[r,": var(",t,Pr,r],a&&o.push(",",a.replace(Ga,"")),o.push(")"),Ga.test(l[r])&&o.push(" !important"),n.push(o.join(""))}return n.join("; ")}_replaceInitialOrInherit(t,i){let n=Fu.exec(i);return n&&(n[1]?i=this._getInitialValueForProperty(t):i="apply-shim-inherit"),i}_cssTextToMap(t,i=!1){let n=t.split(";"),s,r,o={};for(let a=0,l,c;a<n.length;a++)l=n[a],l&&(c=l.split(":"),c.length>1&&(s=c[0].trim(),r=c.slice(1).join(":"),i&&(r=this._replaceInitialOrInherit(s,r)),o[s]=r));return o}_invalidateMixinEntry(t){if(jn)for(let i in t.dependants)i!==this._currentElement&&jn(i)}_produceCssProperties(t,i,n,s,r){if(n&&Eo(n,(ue,Y)=>{Y&&this._map.get(Y)&&(s=`@apply ${Y};`)}),!s)return t;let o=this._consumeCssProperties(""+s,r),a=t.slice(0,t.indexOf("--")),l=this._cssTextToMap(o,!0),c=l,d=this._map.get(i),p=d&&d.properties;p?c=Object.assign(Object.create(p),l):this._map.set(i,c);let f=[],_,E,ne=!1;for(_ in c)E=l[_],E===void 0&&(E="initial"),p&&!(_ in p)&&(ne=!0),f.push(`${i}${Pr}${_}: ${E}`);return ne&&this._invalidateMixinEntry(d),d&&(d.properties=c),n&&(a=`${t};${a}`),`${a}${f.join("; ")};`}}te.prototype.detectMixin=te.prototype.detectMixin;te.prototype.transformStyle=te.prototype.transformStyle;te.prototype.transformCustomStyle=te.prototype.transformCustomStyle;te.prototype.transformRules=te.prototype.transformRules;te.prototype.transformRule=te.prototype.transformRule;te.prototype.transformTemplate=te.prototype.transformTemplate;te.prototype._separator=Pr;Object.defineProperty(te.prototype,"invalidCallback",{get(){return jn},set(e){jn=e}});/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const _i=new te;class Uu{constructor(){this.customStyleInterface=null,_i.invalidCallback=jc}ensure(){this.customStyleInterface||window.ShadyCSS.CustomStyleInterface&&(this.customStyleInterface=window.ShadyCSS.CustomStyleInterface,this.customStyleInterface.transformCallback=t=>{_i.transformCustomStyle(t)},this.customStyleInterface.validateCallback=()=>{requestAnimationFrame(()=>{this.customStyleInterface.enqueued&&this.flushCustomStyles()})})}prepareTemplate(t,i){if(this.ensure(),Hn(t))return;Ot[i]=t;let n=_i.transformTemplate(t,i);t._styleAst=n}flushCustomStyles(){if(this.ensure(),!this.customStyleInterface)return;let t=this.customStyleInterface.processStyles();if(this.customStyleInterface.enqueued){for(let i=0;i<t.length;i++){let n=t[i],s=this.customStyleInterface.getStyleForCustomStyle(n);s&&_i.transformCustomStyle(s)}this.customStyleInterface.enqueued=!1}}styleSubtree(t,i){if(this.ensure(),i&&Wc(t,i),t.shadowRoot){this.styleElement(t);let n=t.shadowRoot.children||t.shadowRoot.childNodes;for(let s=0;s<n.length;s++)this.styleSubtree(n[s])}else{let n=t.children||t.childNodes;for(let s=0;s<n.length;s++)this.styleSubtree(n[s])}}styleElement(t){this.ensure();let{is:i}=qe(t),n=Ot[i];if(!(n&&Hn(n))&&n&&!To(n)){Vc(n)||(this.prepareTemplate(n,i),Gc(n));let s=t.shadowRoot;if(s){let r=s.querySelector("style");r&&(r.__cssRules=n._styleAst,r.textContent=De(n._styleAst))}}}styleDocument(t){this.ensure(),this.styleSubtree(document.body,t)}}if(!window.ShadyCSS||!window.ShadyCSS.ScopingShim){const e=new Uu;let t=window.ShadyCSS&&window.ShadyCSS.CustomStyleInterface;window.ShadyCSS={prepareTemplate(i,n,s){e.flushCustomStyles(),e.prepareTemplate(i,n)},prepareTemplateStyles(i,n,s){window.ShadyCSS.prepareTemplate(i,n,s)},prepareTemplateDom(i,n){},styleSubtree(i,n){e.flushCustomStyles(),e.styleSubtree(i,n)},styleElement(i){e.flushCustomStyles(),e.styleElement(i)},styleDocument(i){e.flushCustomStyles(),e.styleDocument(i)},getComputedStyleValue(i,n){return Pu(i,n)},flushCustomStyles(){e.flushCustomStyles()},nativeCss:Z,nativeShadow:U,cssBuild:Ii,disableRuntime:it},t&&(window.ShadyCSS.CustomStyleInterface=t)}window.ShadyCSS.ApplyShim=_i;/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/let ju=0;const me=function(e){let t=e.__mixinApplications;t||(t=new WeakMap,e.__mixinApplications=t);let i=ju++;function n(s){let r=s.__mixinSet;if(r&&r[i])return s;let o=t,a=o.get(s);if(!a){a=e(s),o.set(s,a);let l=Object.create(a.__mixinSet||r||null);l[i]=!0,a.__mixinSet=l}return a}return n};/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/let Ao={},Xc={};function Wa(e,t){Ao[e]=Xc[e.toLowerCase()]=t}function qa(e){return Ao[e]||Xc[e.toLowerCase()]}function Vu(e){e.querySelector("style")&&console.warn("dom-module %s has style outside template",e.id)}class Ri extends HTMLElement{static get observedAttributes(){return["id"]}static import(t,i){if(t){let n=qa(t);return n&&i?n.querySelector(i):n}return null}attributeChangedCallback(t,i,n,s){i!==n&&this.register()}get assetpath(){if(!this.__assetpath){const t=window.HTMLImports&&HTMLImports.importForElement?HTMLImports.importForElement(this)||document:this.ownerDocument,i=Ci(this.getAttribute("assetpath")||"",t.baseURI);this.__assetpath=No(i)}return this.__assetpath}register(t){if(t=t||this.id,t){if(Mi&&qa(t)!==void 0)throw Wa(t,null),new Error(`strictTemplatePolicy: dom-module ${t} re-registered`);this.id=t,Wa(t,this),Vu(this)}}}Ri.prototype.modules=Ao;customElements.define("dom-module",Ri);/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Gu="link[rel=import][type~=css]",Wu="include",Ja="shady-unscoped";function Qc(e){return Ri.import(e)}function Ya(e){let t=e.body?e.body:e;const i=Po(t.textContent,e.baseURI),n=document.createElement("style");return n.textContent=i,n}function qu(e){const t=e.trim().split(/\s+/),i=[];for(let n=0;n<t.length;n++)i.push(...Ju(t[n]));return i}function Ju(e){const t=Qc(e);if(!t)return console.warn("Could not find style data in module named",e),[];if(t._styles===void 0){const i=[];i.push(...ed(t));const n=t.querySelector("template");n&&i.push(...Zc(n,t.assetpath)),t._styles=i}return t._styles}function Zc(e,t){if(!e._styles){const i=[],n=e.content.querySelectorAll("style");for(let s=0;s<n.length;s++){let r=n[s],o=r.getAttribute(Wu);o&&i.push(...qu(o).filter(function(a,l,c){return c.indexOf(a)===l})),t&&(r.textContent=Po(r.textContent,t)),i.push(r)}e._styles=i}return e._styles}function Yu(e){let t=Qc(e);return t?ed(t):[]}function ed(e){const t=[],i=e.querySelectorAll(Gu);for(let n=0;n<i.length;n++){let s=i[n];if(s.import){const r=s.import,o=s.hasAttribute(Ja);if(o&&!r._unscopedStyle){const a=Ya(r);a.setAttribute(Ja,""),r._unscopedStyle=a}else r._style||(r._style=Ya(r));t.push(o?r._unscopedStyle:r._style)}}return t}/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const g=window.ShadyDOM&&window.ShadyDOM.noPatch&&window.ShadyDOM.wrap?window.ShadyDOM.wrap:window.ShadyDOM?e=>ShadyDOM.patch(e):e=>e;/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/function Nr(e){return e.indexOf(".")>=0}function He(e){let t=e.indexOf(".");return t===-1?e:e.slice(0,t)}function td(e,t){return e.indexOf(t+".")===0}function Di(e,t){return t.indexOf(e+".")===0}function Li(e,t,i){return t+i.slice(e.length)}function Ku(e,t){return e===t||td(e,t)||Di(e,t)}function yi(e){if(Array.isArray(e)){let t=[];for(let i=0;i<e.length;i++){let n=e[i].toString().split(".");for(let s=0;s<n.length;s++)t.push(n[s])}return t.join(".")}else return e}function id(e){return Array.isArray(e)?yi(e).split("."):e.toString().split(".")}function X(e,t,i){let n=e,s=id(t);for(let r=0;r<s.length;r++){if(!n)return;let o=s[r];n=n[o]}return i&&(i.path=s.join(".")),n}function Ka(e,t,i){let n=e,s=id(t),r=s[s.length-1];if(s.length>1){for(let o=0;o<s.length-1;o++){let a=s[o];if(n=n[a],!n)return}n[r]=i}else n[t]=i;return s.join(".")}/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Vn={},Xu=/-[a-z]/g,Qu=/([A-Z])/g;function nd(e){return Vn[e]||(Vn[e]=e.indexOf("-")<0?e:e.replace(Xu,t=>t[1].toUpperCase()))}function ms(e){return Vn[e]||(Vn[e]=e.replace(Qu,"-$1").toLowerCase())}/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/let Zu=0,sd=0,Mt=[],ef=0,kr=!1,rd=document.createTextNode("");new window.MutationObserver(tf).observe(rd,{characterData:!0});function tf(){kr=!1;const e=Mt.length;for(let t=0;t<e;t++){let i=Mt[t];if(i)try{i()}catch(n){setTimeout(()=>{throw n})}}Mt.splice(0,e),sd+=e}const Ti={after(e){return{run(t){return window.setTimeout(t,e)},cancel(t){window.clearTimeout(t)}}},run(e,t){return window.setTimeout(e,t)},cancel(e){window.clearTimeout(e)}},Je={run(e){return kr||(kr=!0,rd.textContent=ef++),Mt.push(e),Zu++},cancel(e){const t=e-sd;if(t>=0){if(!Mt[t])throw new Error("invalid async handle: "+e);Mt[t]=null}}};/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const nf=Je,od=me(e=>{class t extends e{static createProperties(n){const s=this.prototype;for(let r in n)r in s||s._createPropertyAccessor(r)}static attributeNameForProperty(n){return n.toLowerCase()}static typeForProperty(n){}_createPropertyAccessor(n,s){this._addPropertyToAttributeMap(n),this.hasOwnProperty(JSCompiler_renameProperty("__dataHasAccessor",this))||(this.__dataHasAccessor=Object.assign({},this.__dataHasAccessor)),this.__dataHasAccessor[n]||(this.__dataHasAccessor[n]=!0,this._definePropertyAccessor(n,s))}_addPropertyToAttributeMap(n){this.hasOwnProperty(JSCompiler_renameProperty("__dataAttributes",this))||(this.__dataAttributes=Object.assign({},this.__dataAttributes));let s=this.__dataAttributes[n];return s||(s=this.constructor.attributeNameForProperty(n),this.__dataAttributes[s]=n),s}_definePropertyAccessor(n,s){Object.defineProperty(this,n,{get(){return this.__data[n]},set:s?function(){}:function(r){this._setPendingProperty(n,r,!0)&&this._invalidateProperties()}})}constructor(){super(),this.__dataEnabled=!1,this.__dataReady=!1,this.__dataInvalid=!1,this.__data={},this.__dataPending=null,this.__dataOld=null,this.__dataInstanceProps=null,this.__dataCounter=0,this.__serializing=!1,this._initializeProperties()}ready(){this.__dataReady=!0,this._flushProperties()}_initializeProperties(){for(let n in this.__dataHasAccessor)this.hasOwnProperty(n)&&(this.__dataInstanceProps=this.__dataInstanceProps||{},this.__dataInstanceProps[n]=this[n],delete this[n])}_initializeInstanceProperties(n){Object.assign(this,n)}_setProperty(n,s){this._setPendingProperty(n,s)&&this._invalidateProperties()}_getProperty(n){return this.__data[n]}_setPendingProperty(n,s,r){let o=this.__data[n],a=this._shouldPropertyChange(n,s,o);return a&&(this.__dataPending||(this.__dataPending={},this.__dataOld={}),this.__dataOld&&!(n in this.__dataOld)&&(this.__dataOld[n]=o),this.__data[n]=s,this.__dataPending[n]=s),a}_isPropertyPending(n){return!!(this.__dataPending&&this.__dataPending.hasOwnProperty(n))}_invalidateProperties(){!this.__dataInvalid&&this.__dataReady&&(this.__dataInvalid=!0,nf.run(()=>{this.__dataInvalid&&(this.__dataInvalid=!1,this._flushProperties())}))}_enableProperties(){this.__dataEnabled||(this.__dataEnabled=!0,this.__dataInstanceProps&&(this._initializeInstanceProperties(this.__dataInstanceProps),this.__dataInstanceProps=null),this.ready())}_flushProperties(){this.__dataCounter++;const n=this.__data,s=this.__dataPending,r=this.__dataOld;this._shouldPropertiesChange(n,s,r)&&(this.__dataPending=null,this.__dataOld=null,this._propertiesChanged(n,s,r)),this.__dataCounter--}_shouldPropertiesChange(n,s,r){return!!s}_propertiesChanged(n,s,r){}_shouldPropertyChange(n,s,r){return r!==s&&(r===r||s===s)}attributeChangedCallback(n,s,r,o){s!==r&&this._attributeToProperty(n,r),super.attributeChangedCallback&&super.attributeChangedCallback(n,s,r,o)}_attributeToProperty(n,s,r){if(!this.__serializing){const o=this.__dataAttributes,a=o&&o[n]||n;this[a]=this._deserializeValue(s,r||this.constructor.typeForProperty(a))}}_propertyToAttribute(n,s,r){this.__serializing=!0,r=arguments.length<3?this[n]:r,this._valueToNodeAttribute(this,r,s||this.constructor.attributeNameForProperty(n)),this.__serializing=!1}_valueToNodeAttribute(n,s,r){const o=this._serializeValue(s);(r==="class"||r==="name"||r==="slot")&&(n=g(n)),o===void 0?n.removeAttribute(r):n.setAttribute(r,o===""&&window.trustedTypes?window.trustedTypes.emptyScript:o)}_serializeValue(n){switch(typeof n){case"boolean":return n?"":void 0;default:return n!=null?n.toString():void 0}}_deserializeValue(n,s){switch(s){case Boolean:return n!==null;case Number:return Number(n);default:return n}}}return t});/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const ad={};let vn=HTMLElement.prototype;for(;vn;){let e=Object.getOwnPropertyNames(vn);for(let t=0;t<e.length;t++)ad[e[t]]=!0;vn=Object.getPrototypeOf(vn)}const sf=(()=>window.trustedTypes?e=>trustedTypes.isHTML(e)||trustedTypes.isScript(e)||trustedTypes.isScriptURL(e):()=>!1)();function rf(e,t){if(!ad[t]){let i=e[t];i!==void 0&&(e.__data?e._setPendingProperty(t,i):(e.__dataProto?e.hasOwnProperty(JSCompiler_renameProperty("__dataProto",e))||(e.__dataProto=Object.create(e.__dataProto)):e.__dataProto={},e.__dataProto[t]=i))}}const ld=me(e=>{const t=od(e);class i extends t{static createPropertiesForAttributes(){let s=this.observedAttributes;for(let r=0;r<s.length;r++)this.prototype._createPropertyAccessor(nd(s[r]))}static attributeNameForProperty(s){return ms(s)}_initializeProperties(){this.__dataProto&&(this._initializeProtoProperties(this.__dataProto),this.__dataProto=null),super._initializeProperties()}_initializeProtoProperties(s){for(let r in s)this._setProperty(r,s[r])}_ensureAttribute(s,r){const o=this;o.hasAttribute(s)||this._valueToNodeAttribute(o,r,s)}_serializeValue(s){switch(typeof s){case"object":if(s instanceof Date)return s.toString();if(s){if(sf(s))return s;try{return JSON.stringify(s)}catch{return""}}default:return super._serializeValue(s)}}_deserializeValue(s,r){let o;switch(r){case Object:try{o=JSON.parse(s)}catch{o=s}break;case Array:try{o=JSON.parse(s)}catch{o=null,console.warn(`Polymer::Attributes: couldn't decode Array as JSON: ${s}`)}break;case Date:o=isNaN(s)?String(s):Number(s),o=new Date(o);break;default:o=super._deserializeValue(s,r);break}return o}_definePropertyAccessor(s,r){rf(this,s),super._definePropertyAccessor(s,r)}_hasAccessor(s){return this.__dataHasAccessor&&this.__dataHasAccessor[s]}_isPropertyPending(s){return!!(this.__dataPending&&s in this.__dataPending)}}return i});/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const of={"dom-if":!0,"dom-repeat":!0};let Xa=!1,Qa=!1;function af(){if(!Xa){Xa=!0;const e=document.createElement("textarea");e.placeholder="a",Qa=e.placeholder===e.textContent}return Qa}function lf(e){af()&&e.localName==="textarea"&&e.placeholder&&e.placeholder===e.textContent&&(e.textContent=null)}const cf=(()=>{const e=window.trustedTypes&&window.trustedTypes.createPolicy("polymer-template-event-attribute-policy",{createScript:t=>t});return(t,i,n)=>{const s=i.getAttribute(n);if(e&&n.startsWith("on-")){t.setAttribute(n,e.createScript(s,n));return}t.setAttribute(n,s)}})();function df(e){let t=e.getAttribute("is");if(t&&of[t]){let i=e;for(i.removeAttribute("is"),e=i.ownerDocument.createElement(t),i.parentNode.replaceChild(e,i),e.appendChild(i);i.attributes.length;){const{name:n}=i.attributes[0];cf(e,i,n),i.removeAttribute(n)}}return e}function cd(e,t){let i=t.parentInfo&&cd(e,t.parentInfo);if(i){for(let n=i.firstChild,s=0;n;n=n.nextSibling)if(t.parentIndex===s++)return n}else return e}function hf(e,t,i,n){n.id&&(t[n.id]=i)}function pf(e,t,i){if(i.events&&i.events.length)for(let n=0,s=i.events,r;n<s.length&&(r=s[n]);n++)e._addMethodEventListenerToNode(t,r.name,r.value,e)}function uf(e,t,i,n){i.templateInfo&&(t._templateInfo=i.templateInfo,t._parentTemplateInfo=n)}function ff(e,t,i){return e=e._methodHost||e,function(s){e[i]?e[i](s,s.detail):console.warn("listener method `"+i+"` not defined")}}const mf=me(e=>{class t extends e{static _parseTemplate(n,s){if(!n._templateInfo){let r=n._templateInfo={};r.nodeInfoList=[],r.nestedTemplate=!!s,r.stripWhiteSpace=s&&s.stripWhiteSpace||n.hasAttribute&&n.hasAttribute("strip-whitespace"),this._parseTemplateContent(n,r,{parent:null})}return n._templateInfo}static _parseTemplateContent(n,s,r){return this._parseTemplateNode(n.content,s,r)}static _parseTemplateNode(n,s,r){let o=!1,a=n;return a.localName=="template"&&!a.hasAttribute("preserve-content")?o=this._parseTemplateNestedTemplate(a,s,r)||o:a.localName==="slot"&&(s.hasInsertionPoint=!0),lf(a),a.firstChild&&this._parseTemplateChildNodes(a,s,r),a.hasAttributes&&a.hasAttributes()&&(o=this._parseTemplateNodeAttributes(a,s,r)||o),o||r.noted}static _parseTemplateChildNodes(n,s,r){if(!(n.localName==="script"||n.localName==="style"))for(let o=n.firstChild,a=0,l;o;o=l){if(o.localName=="template"&&(o=df(o)),l=o.nextSibling,o.nodeType===Node.TEXT_NODE){let d=l;for(;d&&d.nodeType===Node.TEXT_NODE;)o.textContent+=d.textContent,l=d.nextSibling,n.removeChild(d),d=l;if(s.stripWhiteSpace&&!o.textContent.trim()){n.removeChild(o);continue}}let c={parentIndex:a,parentInfo:r};this._parseTemplateNode(o,s,c)&&(c.infoIndex=s.nodeInfoList.push(c)-1),o.parentNode&&a++}}static _parseTemplateNestedTemplate(n,s,r){let o=n,a=this._parseTemplate(o,s);return(a.content=o.content.ownerDocument.createDocumentFragment()).appendChild(o.content),r.templateInfo=a,!0}static _parseTemplateNodeAttributes(n,s,r){let o=!1,a=Array.from(n.attributes);for(let l=a.length-1,c;c=a[l];l--)o=this._parseTemplateNodeAttribute(n,s,r,c.name,c.value)||o;return o}static _parseTemplateNodeAttribute(n,s,r,o,a){return o.slice(0,3)==="on-"?(n.removeAttribute(o),r.events=r.events||[],r.events.push({name:o.slice(3),value:a}),!0):o==="id"?(r.id=a,!0):!1}static _contentForTemplate(n){let s=n._templateInfo;return s&&s.content||n.content}_stampTemplate(n,s){n&&!n.content&&window.HTMLTemplateElement&&HTMLTemplateElement.decorate&&HTMLTemplateElement.decorate(n),s=s||this.constructor._parseTemplate(n);let r=s.nodeInfoList,o=s.content||n.content,a=document.importNode(o,!0);a.__noInsertionPoint=!s.hasInsertionPoint;let l=a.nodeList=new Array(r.length);a.$={};for(let c=0,d=r.length,p;c<d&&(p=r[c]);c++){let f=l[c]=cd(a,p);hf(this,a.$,f,p),uf(this,f,p,s),pf(this,f,p)}return a=a,a}_addMethodEventListenerToNode(n,s,r,o){o=o||n;let a=ff(o,s,r);return this._addEventListenerToNode(n,s,a),a}_addEventListenerToNode(n,s,r){n.addEventListener(s,r)}_removeEventListenerFromNode(n,s,r){n.removeEventListener(s,r)}}return t});/**
 * @fileoverview
 * @suppress {checkPrototypalTypes}
 * @license Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt The complete set of authors may be found
 * at http://polymer.github.io/AUTHORS.txt The complete set of contributors may
 * be found at http://polymer.github.io/CONTRIBUTORS.txt Code distributed by
 * Google as part of the polymer project is also subject to an additional IP
 * rights grant found at http://polymer.github.io/PATENTS.txt
 */let $i=0;const Hi=[],N={COMPUTE:"__computeEffects",REFLECT:"__reflectEffects",NOTIFY:"__notifyEffects",PROPAGATE:"__propagateEffects",OBSERVE:"__observeEffects",READ_ONLY:"__readOnly"},dd="__computeInfo",gf=/[A-Z]/;function Fs(e,t,i){let n=e[t];if(!n)n=e[t]={};else if(!e.hasOwnProperty(t)&&(n=e[t]=Object.create(e[t]),i))for(let s in n){let r=n[s],o=n[s]=Array(r.length);for(let a=0;a<r.length;a++)o[a]=r[a]}return n}function vi(e,t,i,n,s,r){if(t){let o=!1;const a=$i++;for(let l in i){let c=s?He(l):l,d=t[c];if(d)for(let p=0,f=d.length,_;p<f&&(_=d[p]);p++)(!_.info||_.info.lastRun!==a)&&(!s||Io(l,_.trigger))&&(_.info&&(_.info.lastRun=a),_.fn(e,l,i,n,_.info,s,r),o=!0)}return o}return!1}function _f(e,t,i,n,s,r,o,a){let l=!1,c=o?He(n):n,d=t[c];if(d)for(let p=0,f=d.length,_;p<f&&(_=d[p]);p++)(!_.info||_.info.lastRun!==i)&&(!o||Io(n,_.trigger))&&(_.info&&(_.info.lastRun=i),_.fn(e,n,s,r,_.info,o,a),l=!0);return l}function Io(e,t){if(t){let i=t.name;return i==e||!!(t.structured&&td(i,e))||!!(t.wildcard&&Di(i,e))}else return!0}function Za(e,t,i,n,s){let r=typeof s.method=="string"?e[s.method]:s.method,o=s.property;r?r.call(e,e.__data[o],n[o]):s.dynamicFn||console.warn("observer method `"+s.method+"` not defined")}function yf(e,t,i,n,s){let r=e[N.NOTIFY],o,a=$i++;for(let c in t)t[c]&&(r&&_f(e,r,a,c,i,n,s)||s&&vf(e,c,i))&&(o=!0);let l;o&&(l=e.__dataHost)&&l._invalidateProperties&&l._invalidateProperties()}function vf(e,t,i){let n=He(t);if(n!==t){let s=ms(n)+"-changed";return hd(e,s,i[t],t),!0}return!1}function hd(e,t,i,n){let s={value:i,queueProperty:!0};n&&(s.path=n),g(e).dispatchEvent(new CustomEvent(t,{detail:s}))}function bf(e,t,i,n,s,r){let a=(r?He(t):t)!=t?t:null,l=a?X(e,a):e.__data[t];a&&l===void 0&&(l=i[t]),hd(e,s.eventName,l,a)}function wf(e,t,i,n,s){let r,o=e.detail,a=o&&o.path;a?(n=Li(i,n,a),r=o&&o.value):r=e.currentTarget[i],r=s?!r:r,(!t[N.READ_ONLY]||!t[N.READ_ONLY][n])&&t._setPendingPropertyOrPath(n,r,!0,!!a)&&(!o||!o.queueProperty)&&t._invalidateProperties()}function Sf(e,t,i,n,s){let r=e.__data[t];Un&&(r=Un(r,s.attrName,"attribute",e)),e._propertyToAttribute(t,s.attrName,r)}function xf(e,t,i,n){let s=e[N.COMPUTE];if(s)if($u){$i++;const r=Cf(e),o=[];for(let l in t)el(l,s,o,r,n);let a;for(;a=o.shift();)pd(e,"",t,i,a)&&el(a.methodInfo,s,o,r,n);Object.assign(i,e.__dataOld),Object.assign(t,e.__dataPending),e.__dataPending=null}else{let r=t;for(;vi(e,s,r,i,n);)Object.assign(i,e.__dataOld),Object.assign(t,e.__dataPending),r=e.__dataPending,e.__dataPending=null}}const Ef=(e,t,i)=>{let n=0,s=t.length-1,r=-1;for(;n<=s;){const o=n+s>>1,a=i.get(t[o].methodInfo)-i.get(e.methodInfo);if(a<0)n=o+1;else if(a>0)s=o-1;else{r=o;break}}r<0&&(r=s+1),t.splice(r,0,e)},el=(e,t,i,n,s)=>{const r=s?He(e):e,o=t[r];if(o)for(let a=0;a<o.length;a++){const l=o[a];l.info.lastRun!==$i&&(!s||Io(e,l.trigger))&&(l.info.lastRun=$i,Ef(l.info,i,n))}};function Cf(e){let t=e.constructor.__orderedComputedDeps;if(!t){t=new Map;const i=e[N.COMPUTE];let{counts:n,ready:s,total:r}=Tf(e),o;for(;o=s.shift();){t.set(o,t.size);const a=i[o];a&&a.forEach(l=>{const c=l.info.methodInfo;--r,--n[c]===0&&s.push(c)})}r!==0&&console.warn(`Computed graph for ${e.localName} incomplete; circular?`),e.constructor.__orderedComputedDeps=t}return t}function Tf(e){const t=e[dd],i={},n=e[N.COMPUTE],s=[];let r=0;for(let o in t){const a=t[o];r+=i[o]=a.args.filter(l=>!l.literal).length+(a.dynamicFn?1:0)}for(let o in n)t[o]||s.push(o);return{counts:i,ready:s,total:r}}function pd(e,t,i,n,s){let r=Ar(e,t,i,n,s);if(r===Hi)return!1;let o=s.methodInfo;return e.__dataHasAccessor&&e.__dataHasAccessor[o]?e._setPendingProperty(o,r,!0):(e[o]=r,!1)}function Pf(e,t,i){let n=e.__dataLinkedPaths;if(n){let s;for(let r in n){let o=n[r];Di(r,t)?(s=Li(r,o,t),e._setPendingPropertyOrPath(s,i,!0,!0)):Di(o,t)&&(s=Li(o,r,t),e._setPendingPropertyOrPath(s,i,!0,!0))}}}function Bs(e,t,i,n,s,r,o){i.bindings=i.bindings||[];let a={kind:n,target:s,parts:r,literal:o,isCompound:r.length!==1};if(i.bindings.push(a),Of(a)){let{event:c,negate:d}=a.parts[0];a.listenerEvent=c||ms(s)+"-changed",a.listenerNegate=d}let l=t.nodeInfoList.length;for(let c=0;c<a.parts.length;c++){let d=a.parts[c];d.compoundIndex=c,Nf(e,t,a,d,l)}}function Nf(e,t,i,n,s){if(!n.literal)if(i.kind==="attribute"&&i.target[0]==="-")console.warn("Cannot set attribute "+i.target+' because "-" is not a valid attribute starting character');else{let r=n.dependencies,o={index:s,binding:i,part:n,evaluator:e};for(let a=0;a<r.length;a++){let l=r[a];typeof l=="string"&&(l=fd(l),l.wildcard=!0),e._addTemplatePropertyEffect(t,l.rootProperty,{fn:kf,info:o,trigger:l})}}}function kf(e,t,i,n,s,r,o){let a=o[s.index],l=s.binding,c=s.part;if(r&&c.source&&t.length>c.source.length&&l.kind=="property"&&!l.isCompound&&a.__isPropertyEffectsClient&&a.__dataHasAccessor&&a.__dataHasAccessor[l.target]){let d=i[t];t=Li(c.source,l.target,t),a._setPendingPropertyOrPath(t,d,!1,!0)&&e._enqueueClient(a)}else{let d=s.evaluator._evaluateBinding(e,c,t,i,n,r);d!==Hi&&Af(e,a,l,c,d)}}function Af(e,t,i,n,s){if(s=If(t,s,i,n),Un&&(s=Un(s,i.target,i.kind,t)),i.kind=="attribute")e._valueToNodeAttribute(t,s,i.target);else{let r=i.target;t.__isPropertyEffectsClient&&t.__dataHasAccessor&&t.__dataHasAccessor[r]?(!t[N.READ_ONLY]||!t[N.READ_ONLY][r])&&t._setPendingProperty(r,s)&&e._enqueueClient(t):e._setUnmanagedPropertyToNode(t,r,s)}}function If(e,t,i,n){if(i.isCompound){let s=e.__dataCompoundStorage[i.target];s[n.compoundIndex]=t,t=s.join("")}return i.kind!=="attribute"&&(i.target==="textContent"||i.target==="value"&&(e.localName==="input"||e.localName==="textarea"))&&(t=t??""),t}function Of(e){return!!e.target&&e.kind!="attribute"&&e.kind!="text"&&!e.isCompound&&e.parts[0].mode==="{"}function Mf(e,t){let{nodeList:i,nodeInfoList:n}=t;if(n.length)for(let s=0;s<n.length;s++){let r=n[s],o=i[s],a=r.bindings;if(a)for(let l=0;l<a.length;l++){let c=a[l];Rf(o,c),Df(o,e,c)}o.__dataHost=e}}function Rf(e,t){if(t.isCompound){let i=e.__dataCompoundStorage||(e.__dataCompoundStorage={}),n=t.parts,s=new Array(n.length);for(let o=0;o<n.length;o++)s[o]=n[o].literal;let r=t.target;i[r]=s,t.literal&&t.kind=="property"&&(r==="className"&&(e=g(e)),e[r]=t.literal)}}function Df(e,t,i){if(i.listenerEvent){let n=i.parts[0];e.addEventListener(i.listenerEvent,function(s){wf(s,t,i.target,n.source,n.negate)})}}function tl(e,t,i,n,s,r){r=t.static||r&&(typeof r!="object"||r[t.methodName]);let o={methodName:t.methodName,args:t.args,methodInfo:s,dynamicFn:r};for(let a=0,l;a<t.args.length&&(l=t.args[a]);a++)l.literal||e._addPropertyEffect(l.rootProperty,i,{fn:n,info:o,trigger:l});return r&&e._addPropertyEffect(t.methodName,i,{fn:n,info:o}),o}function Ar(e,t,i,n,s){let r=e._methodHost||e,o=r[s.methodName];if(o){let a=e._marshalArgs(s.args,t,i);return a===Hi?Hi:o.apply(r,a)}else s.dynamicFn||console.warn("method `"+s.methodName+"` not defined")}const Lf=[],ud="(?:[a-zA-Z_$][\\w.:$\\-*]*)",$f="(?:[-+]?[0-9]*\\.?[0-9]+(?:[eE][-+]?[0-9]+)?)",Hf="(?:'(?:[^'\\\\]|\\\\.)*')",zf='(?:"(?:[^"\\\\]|\\\\.)*")',Ff="(?:"+Hf+"|"+zf+")",il="(?:("+ud+"|"+$f+"|"+Ff+")\\s*)",Bf="(?:"+il+"(?:,\\s*"+il+")*)",Uf="(?:\\(\\s*(?:"+Bf+"?)\\)\\s*)",jf="("+ud+"\\s*"+Uf+"?)",Vf="(\\[\\[|{{)\\s*",Gf="(?:]]|}})",Wf="(?:(!)\\s*)?",qf=Vf+Wf+jf+Gf,nl=new RegExp(qf,"g");function sl(e){let t="";for(let i=0;i<e.length;i++){let n=e[i].literal;t+=n||""}return t}function Us(e){let t=e.match(/([^\s]+?)\(([\s\S]*)\)/);if(t){let n={methodName:t[1],static:!0,args:Lf};if(t[2].trim()){let s=t[2].replace(/\\,/g,"&comma;").split(",");return Jf(s,n)}else return n}return null}function Jf(e,t){return t.args=e.map(function(i){let n=fd(i);return n.literal||(t.static=!1),n},this),t}function fd(e){let t=e.trim().replace(/&comma;/g,",").replace(/\\(.)/g,"$1"),i={name:t,value:"",literal:!1},n=t[0];switch(n==="-"&&(n=t[1]),n>="0"&&n<="9"&&(n="#"),n){case"'":case'"':i.value=t.slice(1,-1),i.literal=!0;break;case"#":i.value=Number(t),i.literal=!0;break}return i.literal||(i.rootProperty=He(t),i.structured=Nr(t),i.structured&&(i.wildcard=t.slice(-2)==".*",i.wildcard&&(i.name=t.slice(0,-2)))),i}function rl(e,t,i){let n=X(e,i);return n===void 0&&(n=t[i]),n}function md(e,t,i,n){const s={indexSplices:n};Cr&&!e._overrideLegacyUndefined&&(t.splices=s),e.notifyPath(i+".splices",s),e.notifyPath(i+".length",t.length),Cr&&!e._overrideLegacyUndefined&&(s.indexSplices=[])}function hi(e,t,i,n,s,r){md(e,t,i,[{index:n,addedCount:s,removed:r,object:t,type:"splice"}])}function Yf(e){return e[0].toUpperCase()+e.substring(1)}const Oo=me(e=>{const t=mf(ld(e));class i extends t{constructor(){super(),this.__isPropertyEffectsClient=!0,this.__dataClientsReady,this.__dataPendingClients,this.__dataToNotify,this.__dataLinkedPaths,this.__dataHasPaths,this.__dataCompoundStorage,this.__dataHost,this.__dataTemp,this.__dataClientsInitialized,this.__data,this.__dataPending,this.__dataOld,this.__computeEffects,this.__computeInfo,this.__reflectEffects,this.__notifyEffects,this.__propagateEffects,this.__observeEffects,this.__readOnly,this.__templateInfo,this._overrideLegacyUndefined}get PROPERTY_EFFECT_TYPES(){return N}_initializeProperties(){super._initializeProperties(),this._registerHost(),this.__dataClientsReady=!1,this.__dataPendingClients=null,this.__dataToNotify=null,this.__dataLinkedPaths=null,this.__dataHasPaths=!1,this.__dataCompoundStorage=this.__dataCompoundStorage||null,this.__dataHost=this.__dataHost||null,this.__dataTemp={},this.__dataClientsInitialized=!1}_registerHost(){if(pi.length){let s=pi[pi.length-1];s._enqueueClient(this),this.__dataHost=s}}_initializeProtoProperties(s){this.__data=Object.create(s),this.__dataPending=Object.create(s),this.__dataOld={}}_initializeInstanceProperties(s){let r=this[N.READ_ONLY];for(let o in s)(!r||!r[o])&&(this.__dataPending=this.__dataPending||{},this.__dataOld=this.__dataOld||{},this.__data[o]=this.__dataPending[o]=s[o])}_addPropertyEffect(s,r,o){this._createPropertyAccessor(s,r==N.READ_ONLY);let a=Fs(this,r,!0)[s];a||(a=this[r][s]=[]),a.push(o)}_removePropertyEffect(s,r,o){let a=Fs(this,r,!0)[s],l=a.indexOf(o);l>=0&&a.splice(l,1)}_hasPropertyEffect(s,r){let o=this[r];return!!(o&&o[s])}_hasReadOnlyEffect(s){return this._hasPropertyEffect(s,N.READ_ONLY)}_hasNotifyEffect(s){return this._hasPropertyEffect(s,N.NOTIFY)}_hasReflectEffect(s){return this._hasPropertyEffect(s,N.REFLECT)}_hasComputedEffect(s){return this._hasPropertyEffect(s,N.COMPUTE)}_setPendingPropertyOrPath(s,r,o,a){if(a||He(Array.isArray(s)?s[0]:s)!==s){if(!a){let l=X(this,s);if(s=Ka(this,s,r),!s||!super._shouldPropertyChange(s,r,l))return!1}if(this.__dataHasPaths=!0,this._setPendingProperty(s,r,o))return Pf(this,s,r),!0}else{if(this.__dataHasAccessor&&this.__dataHasAccessor[s])return this._setPendingProperty(s,r,o);this[s]=r}return!1}_setUnmanagedPropertyToNode(s,r,o){(o!==s[r]||typeof o=="object")&&(r==="className"&&(s=g(s)),s[r]=o)}_setPendingProperty(s,r,o){let a=this.__dataHasPaths&&Nr(s),l=a?this.__dataTemp:this.__data;return this._shouldPropertyChange(s,r,l[s])?(this.__dataPending||(this.__dataPending={},this.__dataOld={}),s in this.__dataOld||(this.__dataOld[s]=this.__data[s]),a?this.__dataTemp[s]=r:this.__data[s]=r,this.__dataPending[s]=r,(a||this[N.NOTIFY]&&this[N.NOTIFY][s])&&(this.__dataToNotify=this.__dataToNotify||{},this.__dataToNotify[s]=o),!0):!1}_setProperty(s,r){this._setPendingProperty(s,r,!0)&&this._invalidateProperties()}_invalidateProperties(){this.__dataReady&&this._flushProperties()}_enqueueClient(s){this.__dataPendingClients=this.__dataPendingClients||[],s!==this&&this.__dataPendingClients.push(s)}_flushClients(){this.__dataClientsReady?this.__enableOrFlushClients():(this.__dataClientsReady=!0,this._readyClients(),this.__dataReady=!0)}__enableOrFlushClients(){let s=this.__dataPendingClients;if(s){this.__dataPendingClients=null;for(let r=0;r<s.length;r++){let o=s[r];o.__dataEnabled?o.__dataPending&&o._flushProperties():o._enableProperties()}}}_readyClients(){this.__enableOrFlushClients()}setProperties(s,r){for(let o in s)(r||!this[N.READ_ONLY]||!this[N.READ_ONLY][o])&&this._setPendingPropertyOrPath(o,s[o],!0);this._invalidateProperties()}ready(){this._flushProperties(),this.__dataClientsReady||this._flushClients(),this.__dataPending&&this._flushProperties()}_propertiesChanged(s,r,o){let a=this.__dataHasPaths;this.__dataHasPaths=!1;let l;xf(this,r,o,a),l=this.__dataToNotify,this.__dataToNotify=null,this._propagatePropertyChanges(r,o,a),this._flushClients(),vi(this,this[N.REFLECT],r,o,a),vi(this,this[N.OBSERVE],r,o,a),l&&yf(this,l,r,o,a),this.__dataCounter==1&&(this.__dataTemp={})}_propagatePropertyChanges(s,r,o){this[N.PROPAGATE]&&vi(this,this[N.PROPAGATE],s,r,o),this.__templateInfo&&this._runEffectsForTemplate(this.__templateInfo,s,r,o)}_runEffectsForTemplate(s,r,o,a){const l=(c,d)=>{vi(this,s.propertyEffects,c,o,d,s.nodeList);for(let p=s.firstChild;p;p=p.nextSibling)this._runEffectsForTemplate(p,c,o,d)};s.runEffects?s.runEffects(l,r,a):l(r,a)}linkPaths(s,r){s=yi(s),r=yi(r),this.__dataLinkedPaths=this.__dataLinkedPaths||{},this.__dataLinkedPaths[s]=r}unlinkPaths(s){s=yi(s),this.__dataLinkedPaths&&delete this.__dataLinkedPaths[s]}notifySplices(s,r){let o={path:""},a=X(this,s,o);md(this,a,o.path,r)}get(s,r){return X(r||this,s)}set(s,r,o){o?Ka(o,s,r):(!this[N.READ_ONLY]||!this[N.READ_ONLY][s])&&this._setPendingPropertyOrPath(s,r,!0)&&this._invalidateProperties()}push(s,...r){let o={path:""},a=X(this,s,o),l=a.length,c=a.push(...r);return r.length&&hi(this,a,o.path,l,r.length,[]),c}pop(s){let r={path:""},o=X(this,s,r),a=!!o.length,l=o.pop();return a&&hi(this,o,r.path,o.length,0,[l]),l}splice(s,r,o,...a){let l={path:""},c=X(this,s,l);r<0?r=c.length-Math.floor(-r):r&&(r=Math.floor(r));let d;return arguments.length===2?d=c.splice(r):d=c.splice(r,o,...a),(a.length||d.length)&&hi(this,c,l.path,r,a.length,d),d}shift(s){let r={path:""},o=X(this,s,r),a=!!o.length,l=o.shift();return a&&hi(this,o,r.path,0,0,[l]),l}unshift(s,...r){let o={path:""},a=X(this,s,o),l=a.unshift(...r);return r.length&&hi(this,a,o.path,0,r.length,[]),l}notifyPath(s,r){let o;if(arguments.length==1){let a={path:""};r=X(this,s,a),o=a.path}else Array.isArray(s)?o=yi(s):o=s;this._setPendingPropertyOrPath(o,r,!0,!0)&&this._invalidateProperties()}_createReadOnlyProperty(s,r){this._addPropertyEffect(s,N.READ_ONLY),r&&(this["_set"+Yf(s)]=function(o){this._setProperty(s,o)})}_createPropertyObserver(s,r,o){let a={property:s,method:r,dynamicFn:!!o};this._addPropertyEffect(s,N.OBSERVE,{fn:Za,info:a,trigger:{name:s}}),o&&this._addPropertyEffect(r,N.OBSERVE,{fn:Za,info:a,trigger:{name:r}})}_createMethodObserver(s,r){let o=Us(s);if(!o)throw new Error("Malformed observer expression '"+s+"'");tl(this,o,N.OBSERVE,Ar,null,r)}_createNotifyingProperty(s){this._addPropertyEffect(s,N.NOTIFY,{fn:bf,info:{eventName:ms(s)+"-changed",property:s}})}_createReflectedProperty(s){let r=this.constructor.attributeNameForProperty(s);r[0]==="-"?console.warn("Property "+s+" cannot be reflected to attribute "+r+' because "-" is not a valid starting attribute name. Use a lowercase first letter for the property instead.'):this._addPropertyEffect(s,N.REFLECT,{fn:Sf,info:{attrName:r}})}_createComputedProperty(s,r,o){let a=Us(r);if(!a)throw new Error("Malformed computed expression '"+r+"'");const l=tl(this,a,N.COMPUTE,pd,s,o);Fs(this,dd)[s]=l}_marshalArgs(s,r,o){const a=this.__data,l=[];for(let c=0,d=s.length;c<d;c++){let{name:p,structured:f,wildcard:_,value:E,literal:ne}=s[c];if(!ne)if(_){const ue=Di(p,r),Y=rl(a,o,ue?r:p);E={path:ue?r:p,value:Y,base:ue?X(a,p):Y}}else E=f?rl(a,o,p):a[p];if(Cr&&!this._overrideLegacyUndefined&&E===void 0&&s.length>1)return Hi;l[c]=E}return l}static addPropertyEffect(s,r,o){this.prototype._addPropertyEffect(s,r,o)}static createPropertyObserver(s,r,o){this.prototype._createPropertyObserver(s,r,o)}static createMethodObserver(s,r){this.prototype._createMethodObserver(s,r)}static createNotifyingProperty(s){this.prototype._createNotifyingProperty(s)}static createReadOnlyProperty(s,r){this.prototype._createReadOnlyProperty(s,r)}static createReflectedProperty(s){this.prototype._createReflectedProperty(s)}static createComputedProperty(s,r,o){this.prototype._createComputedProperty(s,r,o)}static bindTemplate(s){return this.prototype._bindTemplate(s)}_bindTemplate(s,r){let o=this.constructor._parseTemplate(s),a=this.__preBoundTemplateInfo==o;if(!a)for(let l in o.propertyEffects)this._createPropertyAccessor(l);if(r)if(o=Object.create(o),o.wasPreBound=a,!this.__templateInfo)this.__templateInfo=o;else{const l=s._parentTemplateInfo||this.__templateInfo,c=l.lastChild;o.parent=l,l.lastChild=o,o.previousSibling=c,c?c.nextSibling=o:l.firstChild=o}else this.__preBoundTemplateInfo=o;return o}static _addTemplatePropertyEffect(s,r,o){let a=s.hostProps=s.hostProps||{};a[r]=!0;let l=s.propertyEffects=s.propertyEffects||{};(l[r]=l[r]||[]).push(o)}_stampTemplate(s,r){r=r||this._bindTemplate(s,!0),pi.push(this);let o=super._stampTemplate(s,r);if(pi.pop(),r.nodeList=o.nodeList,!r.wasPreBound){let a=r.childNodes=[];for(let l=o.firstChild;l;l=l.nextSibling)a.push(l)}return o.templateInfo=r,Mf(this,r),this.__dataClientsReady&&(this._runEffectsForTemplate(r,this.__data,null,!1),this._flushClients()),o}_removeBoundDom(s){const r=s.templateInfo,{previousSibling:o,nextSibling:a,parent:l}=r;o?o.nextSibling=a:l&&(l.firstChild=a),a?a.previousSibling=o:l&&(l.lastChild=o),r.nextSibling=r.previousSibling=null;let c=r.childNodes;for(let d=0;d<c.length;d++){let p=c[d];g(g(p).parentNode).removeChild(p)}}static _parseTemplateNode(s,r,o){let a=t._parseTemplateNode.call(this,s,r,o);if(s.nodeType===Node.TEXT_NODE){let l=this._parseBindings(s.textContent,r);l&&(s.textContent=sl(l)||" ",Bs(this,r,o,"text","textContent",l),a=!0)}return a}static _parseTemplateNodeAttribute(s,r,o,a,l){let c=this._parseBindings(l,r);if(c){let d=a,p="property";gf.test(a)?p="attribute":a[a.length-1]=="$"&&(a=a.slice(0,-1),p="attribute");let f=sl(c);return f&&p=="attribute"&&(a=="class"&&s.hasAttribute("class")&&(f+=" "+s.getAttribute(a)),s.setAttribute(a,f)),p=="attribute"&&d=="disable-upgrade$"&&s.setAttribute(a,""),s.localName==="input"&&d==="value"&&s.setAttribute(d,""),s.removeAttribute(d),p==="property"&&(a=nd(a)),Bs(this,r,o,p,a,c,f),!0}else return t._parseTemplateNodeAttribute.call(this,s,r,o,a,l)}static _parseTemplateNestedTemplate(s,r,o){let a=t._parseTemplateNestedTemplate.call(this,s,r,o);const l=s.parentNode,c=o.templateInfo,d=l.localName==="dom-if",p=l.localName==="dom-repeat";Va&&(d||p)&&(l.removeChild(s),o=o.parentInfo,o.templateInfo=c,o.noted=!0,a=!1);let f=c.hostProps;if(Kc&&d)f&&(r.hostProps=Object.assign(r.hostProps||{},f),Va||(o.parentInfo.noted=!0));else{let _="{";for(let E in f){let ne=[{mode:_,source:E,dependencies:[E],hostProp:!0}];Bs(this,r,o,"property","_host_"+E,ne)}}return a}static _parseBindings(s,r){let o=[],a=0,l;for(;(l=nl.exec(s))!==null;){l.index>a&&o.push({literal:s.slice(a,l.index)});let c=l[1][0],d=!!l[2],p=l[3].trim(),f=!1,_="",E=-1;c=="{"&&(E=p.indexOf("::"))>0&&(_=p.substring(E+2),p=p.substring(0,E),f=!0);let ne=Us(p),ue=[];if(ne){let{args:Y,methodName:oe}=ne;for(let vs=0;vs<Y.length;vs++){let sa=Y[vs];sa.literal||ue.push(sa)}let bt=r.dynamicFns;(bt&&bt[oe]||ne.static)&&(ue.push(oe),ne.dynamicFn=!0)}else ue.push(p);o.push({source:p,mode:c,negate:d,customEvent:f,signature:ne,dependencies:ue,event:_}),a=nl.lastIndex}if(a&&a<s.length){let c=s.substring(a);c&&o.push({literal:c})}return o.length?o:null}static _evaluateBinding(s,r,o,a,l,c){let d;return r.signature?d=Ar(s,o,a,l,r.signature):o!=r.source?d=X(s,r.source):c&&Nr(o)?d=X(s,o):d=s.__data[o],r.negate&&(d=!d),d}}return i}),pi=[];/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*//**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/function Kf(e){const t={};for(let i in e){const n=e[i];t[i]=typeof n=="function"?{type:n}:n}return t}const Xf=me(e=>{const t=od(e);function i(r){const o=Object.getPrototypeOf(r);return o.prototype instanceof s?o:null}function n(r){if(!r.hasOwnProperty(JSCompiler_renameProperty("__ownProperties",r))){let o=null;if(r.hasOwnProperty(JSCompiler_renameProperty("properties",r))){const a=r.properties;a&&(o=Kf(a))}r.__ownProperties=o}return r.__ownProperties}class s extends t{static get observedAttributes(){if(!this.hasOwnProperty(JSCompiler_renameProperty("__observedAttributes",this))){this.prototype;const o=this._properties;this.__observedAttributes=o?Object.keys(o).map(a=>this.prototype._addPropertyToAttributeMap(a)):[]}return this.__observedAttributes}static finalize(){if(!this.hasOwnProperty(JSCompiler_renameProperty("__finalized",this))){const o=i(this);o&&o.finalize(),this.__finalized=!0,this._finalizeClass()}}static _finalizeClass(){const o=n(this);o&&this.createProperties(o)}static get _properties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("__properties",this))){const o=i(this);this.__properties=Object.assign({},o&&o._properties,n(this))}return this.__properties}static typeForProperty(o){const a=this._properties[o];return a&&a.type}_initializeProperties(){this.constructor.finalize(),super._initializeProperties()}connectedCallback(){super.connectedCallback&&super.connectedCallback(),this._enableProperties()}disconnectedCallback(){super.disconnectedCallback&&super.disconnectedCallback()}}return s});/**
 * @fileoverview
 * @suppress {checkPrototypalTypes}
 * @license Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt The complete set of authors may be found
 * at http://polymer.github.io/AUTHORS.txt The complete set of contributors may
 * be found at http://polymer.github.io/CONTRIBUTORS.txt Code distributed by
 * Google as part of the polymer project is also subject to an additional IP
 * rights grant found at http://polymer.github.io/PATENTS.txt
 */const Qf="3.5.2",Ir=window.ShadyCSS&&window.ShadyCSS.cssBuild,Mo=me(e=>{const t=Xf(Oo(e));function i(l){if(!l.hasOwnProperty(JSCompiler_renameProperty("__propertyDefaults",l))){l.__propertyDefaults=null;let c=l._properties;for(let d in c){let p=c[d];"value"in p&&(l.__propertyDefaults=l.__propertyDefaults||{},l.__propertyDefaults[d]=p)}}return l.__propertyDefaults}function n(l){return l.hasOwnProperty(JSCompiler_renameProperty("__ownObservers",l))||(l.__ownObservers=l.hasOwnProperty(JSCompiler_renameProperty("observers",l))?l.observers:null),l.__ownObservers}function s(l,c,d,p){d.computed&&(d.readOnly=!0),d.computed&&(l._hasReadOnlyEffect(c)?console.warn(`Cannot redefine computed property '${c}'.`):l._createComputedProperty(c,d.computed,p)),d.readOnly&&!l._hasReadOnlyEffect(c)?l._createReadOnlyProperty(c,!d.computed):d.readOnly===!1&&l._hasReadOnlyEffect(c)&&console.warn(`Cannot make readOnly property '${c}' non-readOnly.`),d.reflectToAttribute&&!l._hasReflectEffect(c)?l._createReflectedProperty(c):d.reflectToAttribute===!1&&l._hasReflectEffect(c)&&console.warn(`Cannot make reflected property '${c}' non-reflected.`),d.notify&&!l._hasNotifyEffect(c)?l._createNotifyingProperty(c):d.notify===!1&&l._hasNotifyEffect(c)&&console.warn(`Cannot make notify property '${c}' non-notify.`),d.observer&&l._createPropertyObserver(c,d.observer,p[d.observer]),l._addPropertyToAttributeMap(c)}function r(l,c,d,p){if(!Ir){const f=c.content.querySelectorAll("style"),_=Zc(c),E=Yu(d),ne=c.content.firstElementChild;for(let Y=0;Y<E.length;Y++){let oe=E[Y];oe.textContent=l._processStyleText(oe.textContent,p),c.content.insertBefore(oe,ne)}let ue=0;for(let Y=0;Y<_.length;Y++){let oe=_[Y],bt=f[ue];bt!==oe?(oe=oe.cloneNode(!0),bt.parentNode.insertBefore(oe,bt)):ue++,oe.textContent=l._processStyleText(oe.textContent,p)}}if(window.ShadyCSS&&window.ShadyCSS.prepareTemplate(c,d),Hu&&Ir&&Au){const f=c.content.querySelectorAll("style");if(f){let _="";Array.from(f).forEach(E=>{_+=E.textContent,E.parentNode.removeChild(E)}),l._styleSheet=new CSSStyleSheet,l._styleSheet.replaceSync(_)}}}function o(l){let c=null;if(l&&(!Mi||Mu)&&(c=Ri.import(l,"template"),Mi&&!c))throw new Error(`strictTemplatePolicy: expecting dom-module or null template for ${l}`);return c}class a extends t{static get polymerElementVersion(){return Qf}static _finalizeClass(){t._finalizeClass.call(this);const c=n(this);c&&this.createObservers(c,this._properties),this._prepareTemplate()}static _prepareTemplate(){let c=this.template;c&&(typeof c=="string"?(console.error("template getter must return HTMLTemplateElement"),c=null):Qt||(c=c.cloneNode(!0))),this.prototype._template=c}static createProperties(c){for(let d in c)s(this.prototype,d,c[d],c)}static createObservers(c,d){const p=this.prototype;for(let f=0;f<c.length;f++)p._createMethodObserver(c[f],d)}static get template(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_template",this))){let c=this.prototype.hasOwnProperty(JSCompiler_renameProperty("_template",this.prototype))?this.prototype._template:void 0;typeof c=="function"&&(c=c()),this._template=c!==void 0?c:this.hasOwnProperty(JSCompiler_renameProperty("is",this))&&o(this.is)||Object.getPrototypeOf(this.prototype).constructor.template}return this._template}static set template(c){this._template=c}static get importPath(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_importPath",this))){const c=this.importMeta;if(c)this._importPath=No(c.url);else{const d=Ri.import(this.is);this._importPath=d&&d.assetpath||Object.getPrototypeOf(this.prototype).constructor.importPath}}return this._importPath}constructor(){super(),this._template,this._importPath,this.rootPath,this.importPath,this.root,this.$}_initializeProperties(){this.constructor.finalize(),this.constructor._finalizeTemplate(this.localName),super._initializeProperties(),this.rootPath=Iu,this.importPath=this.constructor.importPath;let c=i(this.constructor);if(c)for(let d in c){let p=c[d];if(this._canApplyPropertyDefault(d)){let f=typeof p.value=="function"?p.value.call(this):p.value;this._hasAccessor(d)?this._setPendingProperty(d,f,!0):this[d]=f}}}_canApplyPropertyDefault(c){return!this.hasOwnProperty(c)}static _processStyleText(c,d){return Po(c,d)}static _finalizeTemplate(c){const d=this.prototype._template;if(d&&!d.__polymerFinalized){d.__polymerFinalized=!0;const p=this.importPath,f=p?Ci(p):"";r(this,d,c,f),this.prototype._bindTemplate(d)}}connectedCallback(){window.ShadyCSS&&this._template&&window.ShadyCSS.styleElement(this),super.connectedCallback()}ready(){this._template&&(this.root=this._stampTemplate(this._template),this.$=this.root.$),super.ready()}_readyClients(){this._template&&(this.root=this._attachDom(this.root)),super._readyClients()}_attachDom(c){const d=g(this);if(d.attachShadow)return c?(d.shadowRoot||(d.attachShadow({mode:"open",shadyUpgradeFragment:c}),d.shadowRoot.appendChild(c),this.constructor._styleSheet&&(d.shadowRoot.adoptedStyleSheets=[this.constructor._styleSheet])),Lu&&window.ShadyDOM&&window.ShadyDOM.flushInitial(d.shadowRoot),d.shadowRoot):null;throw new Error("ShadowDOM not available. PolymerElement can create dom as children instead of in ShadowDOM by setting `this.root = this;` before `ready`.")}updateStyles(c){window.ShadyCSS&&window.ShadyCSS.styleSubtree(this,c)}resolveUrl(c,d){return!d&&this.importPath&&(d=Ci(this.importPath)),Ci(c,d)}static _parseTemplateContent(c,d,p){return d.dynamicFns=d.dynamicFns||this._properties,t._parseTemplateContent.call(this,c,d,p)}static _addTemplatePropertyEffect(c,d,p){return ko&&!(d in this._properties)&&!(p.info.part.signature&&p.info.part.signature.static)&&!p.info.part.hostProp&&!c.nestedTemplate&&console.warn(`Property '${d}' used in template but not declared in 'properties'; attribute will not be observed.`),t._addTemplatePropertyEffect.call(this,c,d,p)}}return a});/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/class mt{constructor(){this._asyncModule=null,this._callback=null,this._timer=null}setConfig(t,i){this._asyncModule=t,this._callback=i,this._timer=this._asyncModule.run(()=>{this._timer=null,zi.delete(this),this._callback()})}cancel(){this.isActive()&&(this._cancelAsync(),zi.delete(this))}_cancelAsync(){this.isActive()&&(this._asyncModule.cancel(this._timer),this._timer=null)}flush(){this.isActive()&&(this.cancel(),this._callback())}isActive(){return this._timer!=null}static debounce(t,i,n){return t instanceof mt?t._cancelAsync():t=new mt,t.setConfig(i,n),t}}let zi=new Set;const gd=function(e){zi.add(e)},Zf=function(){const e=!!zi.size;return zi.forEach(t=>{try{t.flush()}catch(i){setTimeout(()=>{throw i})}}),e};/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/let Ro=typeof document.head.style.touchAction=="string",Gn="__polymerGestures",Pn="__polymerGesturesHandled",Or="__polymerGesturesTouchAction",ol=25,al=5,em=2,tm=2500,_d=["mousedown","mousemove","mouseup","click"],im=[0,1,4,2],nm=function(){try{return new MouseEvent("test",{buttons:1}).buttons===1}catch{return!1}}();function Do(e){return _d.indexOf(e)>-1}let Lo=!1;(function(){try{let e=Object.defineProperty({},"passive",{get(){Lo=!0}});window.addEventListener("test",null,e),window.removeEventListener("test",null,e)}catch{}})();function yd(e){if(!(Do(e)||e==="touchend")&&Ro&&Lo&&Yc)return{passive:!0}}let vd=navigator.userAgent.match(/iP(?:[oa]d|hone)|Android/);const Mr=[],sm={button:!0,input:!0,keygen:!0,meter:!0,output:!0,textarea:!0,progress:!0,select:!0},rm={button:!0,command:!0,fieldset:!0,input:!0,keygen:!0,optgroup:!0,option:!0,select:!0,textarea:!0};function om(e){return sm[e.localName]||!1}function am(e){let t=Array.prototype.slice.call(e.labels||[]);if(!t.length){t=[];try{let i=e.getRootNode();if(e.id){let n=i.querySelectorAll(`label[for = '${e.id}']`);for(let s=0;s<n.length;s++)t.push(n[s])}}catch{}}return t}let ll=function(e){let t=e.sourceCapabilities;if(!(t&&!t.firesTouchEvents)&&(e[Pn]={skip:!0},e.type==="click")){let i=!1,n=gs(e);for(let s=0;s<n.length;s++){if(n[s].nodeType===Node.ELEMENT_NODE){if(n[s].localName==="label")Mr.push(n[s]);else if(om(n[s])){let r=am(n[s]);for(let o=0;o<r.length;o++)i=i||Mr.indexOf(r[o])>-1}}if(n[s]===K.mouse.target)return}if(i)return;e.preventDefault(),e.stopPropagation()}};function cl(e){let t=vd?["click"]:_d;for(let i=0,n;i<t.length;i++)n=t[i],e?(Mr.length=0,document.addEventListener(n,ll,!0)):document.removeEventListener(n,ll,!0)}function lm(e){K.mouse.mouseIgnoreJob||cl(!0);let t=function(){cl(),K.mouse.target=null,K.mouse.mouseIgnoreJob=null};K.mouse.target=gs(e)[0],K.mouse.mouseIgnoreJob=mt.debounce(K.mouse.mouseIgnoreJob,Ti.after(tm),t)}function ut(e){let t=e.type;if(!Do(t))return!1;if(t==="mousemove"){let i=e.buttons===void 0?1:e.buttons;return e instanceof window.MouseEvent&&!nm&&(i=im[e.which]||0),!!(i&1)}else return(e.button===void 0?0:e.button)===0}function cm(e){if(e.type==="click"){if(e.detail===0)return!0;let t=Ye(e);if(!t.nodeType||t.nodeType!==Node.ELEMENT_NODE)return!0;let i=t.getBoundingClientRect(),n=e.pageX,s=e.pageY;return!(n>=i.left&&n<=i.right&&s>=i.top&&s<=i.bottom)}return!1}let K={mouse:{target:null,mouseIgnoreJob:null},touch:{x:0,y:0,id:-1,scrollDecided:!1}};function dm(e){let t="auto",i=gs(e);for(let n=0,s;n<i.length;n++)if(s=i[n],s[Or]){t=s[Or];break}return t}function bd(e,t,i){e.movefn=t,e.upfn=i,document.addEventListener("mousemove",t),document.addEventListener("mouseup",i)}function Rt(e){document.removeEventListener("mousemove",e.movefn),document.removeEventListener("mouseup",e.upfn),e.movefn=null,e.upfn=null}document.addEventListener("touchend",lm,Lo?{passive:!0}:!1);const gs=window.ShadyDOM&&window.ShadyDOM.noPatch?window.ShadyDOM.composedPath:e=>e.composedPath&&e.composedPath()||[],rn={},rt=[];function hm(e,t){let i=document.elementFromPoint(e,t),n=i;for(;n&&n.shadowRoot&&!window.ShadyDOM;){let s=n;if(n=n.shadowRoot.elementFromPoint(e,t),s===n)break;n&&(i=n)}return i}function Ye(e){const t=gs(e);return t.length>0?t[0]:e.target}function wd(e){let t,i=e.type,s=e.currentTarget[Gn];if(!s)return;let r=s[i];if(r){if(!e[Pn]&&(e[Pn]={},i.slice(0,5)==="touch")){e=e;let o=e.changedTouches[0];if(i==="touchstart"&&e.touches.length===1&&(K.touch.id=o.identifier),K.touch.id!==o.identifier)return;Ro||(i==="touchstart"||i==="touchmove")&&pm(e)}if(t=e[Pn],!t.skip){for(let o=0,a;o<rt.length;o++)a=rt[o],r[a.name]&&!t[a.name]&&a.flow&&a.flow.start.indexOf(e.type)>-1&&a.reset&&a.reset();for(let o=0,a;o<rt.length;o++)a=rt[o],r[a.name]&&!t[a.name]&&(t[a.name]=!0,a[i](e))}}}function pm(e){let t=e.changedTouches[0],i=e.type;if(i==="touchstart")K.touch.x=t.clientX,K.touch.y=t.clientY,K.touch.scrollDecided=!1;else if(i==="touchmove"){if(K.touch.scrollDecided)return;K.touch.scrollDecided=!0;let n=dm(e),s=!1,r=Math.abs(K.touch.x-t.clientX),o=Math.abs(K.touch.y-t.clientY);e.cancelable&&(n==="none"?s=!0:n==="pan-x"?s=o>r:n==="pan-y"&&(s=r>o)),s?e.preventDefault():Wn("track")}}function um(e,t,i){return rn[t]?(mm(e,t,i),!0):!1}function fm(e,t,i){return rn[t]?(gm(e,t,i),!0):!1}function mm(e,t,i){let n=rn[t],s=n.deps,r=n.name,o=e[Gn];o||(e[Gn]=o={});for(let a=0,l,c;a<s.length;a++)l=s[a],!(vd&&Do(l)&&l!=="click")&&(c=o[l],c||(o[l]=c={_count:0}),c._count===0&&e.addEventListener(l,wd,yd(l)),c[r]=(c[r]||0)+1,c._count=(c._count||0)+1);e.addEventListener(t,i),n.touchAction&&Sd(e,n.touchAction)}function gm(e,t,i){let n=rn[t],s=n.deps,r=n.name,o=e[Gn];if(o)for(let a=0,l,c;a<s.length;a++)l=s[a],c=o[l],c&&c[r]&&(c[r]=(c[r]||1)-1,c._count=(c._count||1)-1,c._count===0&&e.removeEventListener(l,wd,yd(l)));e.removeEventListener(t,i)}function $o(e){rt.push(e);for(let t=0;t<e.emits.length;t++)rn[e.emits[t]]=e}function _m(e){for(let t=0,i;t<rt.length;t++){i=rt[t];for(let n=0,s;n<i.emits.length;n++)if(s=i.emits[n],s===e)return i}return null}function Sd(e,t){Ro&&e instanceof HTMLElement&&Je.run(()=>{e.style.touchAction=t}),e[Or]=t}function Ho(e,t,i){let n=new Event(t,{bubbles:!0,cancelable:!0,composed:!0});if(n.detail=i,g(e).dispatchEvent(n),n.defaultPrevented){let s=i.preventer||i.sourceEvent;s&&s.preventDefault&&s.preventDefault()}}function Wn(e){let t=_m(e);t.info&&(t.info.prevent=!0)}$o({name:"downup",deps:["mousedown","touchstart","touchend"],flow:{start:["mousedown","touchstart"],end:["mouseup","touchend"]},emits:["down","up"],info:{movefn:null,upfn:null},reset:function(){Rt(this.info)},mousedown:function(e){if(!ut(e))return;let t=Ye(e),i=this,n=function(o){ut(o)||(ui("up",t,o),Rt(i.info))},s=function(o){ut(o)&&ui("up",t,o),Rt(i.info)};bd(this.info,n,s),ui("down",t,e)},touchstart:function(e){ui("down",Ye(e),e.changedTouches[0],e)},touchend:function(e){ui("up",Ye(e),e.changedTouches[0],e)}});function ui(e,t,i,n){t&&Ho(t,e,{x:i.clientX,y:i.clientY,sourceEvent:i,preventer:n,prevent:function(s){return Wn(s)}})}$o({name:"track",touchAction:"none",deps:["mousedown","touchstart","touchmove","touchend"],flow:{start:["mousedown","touchstart"],end:["mouseup","touchend"]},emits:["track"],info:{x:0,y:0,state:"start",started:!1,moves:[],addMove:function(e){this.moves.length>em&&this.moves.shift(),this.moves.push(e)},movefn:null,upfn:null,prevent:!1},reset:function(){this.info.state="start",this.info.started=!1,this.info.moves=[],this.info.x=0,this.info.y=0,this.info.prevent=!1,Rt(this.info)},mousedown:function(e){if(!ut(e))return;let t=Ye(e),i=this,n=function(o){let a=o.clientX,l=o.clientY;dl(i.info,a,l)&&(i.info.state=i.info.started?o.type==="mouseup"?"end":"track":"start",i.info.state==="start"&&Wn("tap"),i.info.addMove({x:a,y:l}),ut(o)||(i.info.state="end",Rt(i.info)),t&&js(i.info,t,o),i.info.started=!0)},s=function(o){i.info.started&&n(o),Rt(i.info)};bd(this.info,n,s),this.info.x=e.clientX,this.info.y=e.clientY},touchstart:function(e){let t=e.changedTouches[0];this.info.x=t.clientX,this.info.y=t.clientY},touchmove:function(e){let t=Ye(e),i=e.changedTouches[0],n=i.clientX,s=i.clientY;dl(this.info,n,s)&&(this.info.state==="start"&&Wn("tap"),this.info.addMove({x:n,y:s}),js(this.info,t,i),this.info.state="track",this.info.started=!0)},touchend:function(e){let t=Ye(e),i=e.changedTouches[0];this.info.started&&(this.info.state="end",this.info.addMove({x:i.clientX,y:i.clientY}),js(this.info,t,i))}});function dl(e,t,i){if(e.prevent)return!1;if(e.started)return!0;let n=Math.abs(e.x-t),s=Math.abs(e.y-i);return n>=al||s>=al}function js(e,t,i){if(!t)return;let n=e.moves[e.moves.length-2],s=e.moves[e.moves.length-1],r=s.x-e.x,o=s.y-e.y,a,l=0;n&&(a=s.x-n.x,l=s.y-n.y),Ho(t,"track",{state:e.state,x:i.clientX,y:i.clientY,dx:r,dy:o,ddx:a,ddy:l,sourceEvent:i,hover:function(){return hm(i.clientX,i.clientY)}})}$o({name:"tap",deps:["mousedown","click","touchstart","touchend"],flow:{start:["mousedown","touchstart"],end:["click","touchend"]},emits:["tap"],info:{x:NaN,y:NaN,prevent:!1},reset:function(){this.info.x=NaN,this.info.y=NaN,this.info.prevent=!1},mousedown:function(e){ut(e)&&(this.info.x=e.clientX,this.info.y=e.clientY)},click:function(e){ut(e)&&hl(this.info,e)},touchstart:function(e){const t=e.changedTouches[0];this.info.x=t.clientX,this.info.y=t.clientY},touchend:function(e){hl(this.info,e.changedTouches[0],e)}});function hl(e,t,i){let n=Math.abs(t.clientX-e.x),s=Math.abs(t.clientY-e.y),r=Ye(i||t);!r||rm[r.localName]&&r.hasAttribute("disabled")||(isNaN(n)||isNaN(s)||n<=ol&&s<=ol||cm(t))&&(e.prevent||Ho(r,"tap",{x:t.clientX,y:t.clientY,sourceEvent:t,preventer:i}))}/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const ym=me(e=>{class t extends e{_addEventListenerToNode(n,s,r){um(n,s,r)||super._addEventListenerToNode(n,s,r)}_removeEventListenerFromNode(n,s,r){fm(n,s,r)||super._removeEventListenerFromNode(n,s,r)}}return t});/**
 * @fileoverview
 * @suppress {checkPrototypalTypes}
 * @license Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt The complete set of authors may be found
 * at http://polymer.github.io/AUTHORS.txt The complete set of contributors may
 * be found at http://polymer.github.io/CONTRIBUTORS.txt Code distributed by
 * Google as part of the polymer project is also subject to an additional IP
 * rights grant found at http://polymer.github.io/PATENTS.txt
 */const vm=/:host\(:dir\((ltr|rtl)\)\)/g,bm=':host([dir="$1"])',wm=/([\s\w-#\.\[\]\*]*):dir\((ltr|rtl)\)/g,Sm=':host([dir="$2"]) $1',xm=/:dir\((?:ltr|rtl)\)/,pl=!!(window.ShadyDOM&&window.ShadyDOM.inUse),Pi=[];let Ni=null,zo="";function xd(){zo=document.documentElement.getAttribute("dir")}function Ed(e){e.__autoDirOptOut||e.setAttribute("dir",zo)}function Cd(){xd(),zo=document.documentElement.getAttribute("dir");for(let e=0;e<Pi.length;e++)Ed(Pi[e])}function Em(){Ni&&Ni.takeRecords().length&&Cd()}const Cm=me(e=>{pl||Ni||(xd(),Ni=new MutationObserver(Cd),Ni.observe(document.documentElement,{attributes:!0,attributeFilter:["dir"]}));const t=ld(e);class i extends t{static _processStyleText(s,r){return s=t._processStyleText.call(this,s,r),!pl&&xm.test(s)&&(s=this._replaceDirInCssText(s),this.__activateDir=!0),s}static _replaceDirInCssText(s){let r=s;return r=r.replace(vm,bm),r=r.replace(wm,Sm),r}constructor(){super(),this.__autoDirOptOut=!1}ready(){super.ready(),this.__autoDirOptOut=this.hasAttribute("dir")}connectedCallback(){t.prototype.connectedCallback&&super.connectedCallback(),this.constructor.__activateDir&&(Em(),Pi.push(this),Ed(this))}disconnectedCallback(){if(t.prototype.disconnectedCallback&&super.disconnectedCallback(),this.constructor.__activateDir){const s=Pi.indexOf(this);s>-1&&Pi.splice(s,1)}}}return i.__activateDir=!1,i});/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/function ul(){document.body.removeAttribute("unresolved")}document.readyState==="interactive"||document.readyState==="complete"?ul():window.addEventListener("DOMContentLoaded",ul);/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/function fi(e,t,i){return{index:e,removed:t,addedCount:i}}const Td=0,Pd=1,Rr=2,Dr=3;function Tm(e,t,i,n,s,r){let o=r-s+1,a=i-t+1,l=new Array(o);for(let c=0;c<o;c++)l[c]=new Array(a),l[c][0]=c;for(let c=0;c<a;c++)l[0][c]=c;for(let c=1;c<o;c++)for(let d=1;d<a;d++)if(Fo(e[t+d-1],n[s+c-1]))l[c][d]=l[c-1][d-1];else{let p=l[c-1][d]+1,f=l[c][d-1]+1;l[c][d]=p<f?p:f}return l}function Pm(e){let t=e.length-1,i=e[0].length-1,n=e[t][i],s=[];for(;t>0||i>0;){if(t==0){s.push(Rr),i--;continue}if(i==0){s.push(Dr),t--;continue}let r=e[t-1][i-1],o=e[t-1][i],a=e[t][i-1],l;o<a?l=o<r?o:r:l=a<r?a:r,l==r?(r==n?s.push(Td):(s.push(Pd),n=r),t--,i--):l==o?(s.push(Dr),t--,n=o):(s.push(Rr),i--,n=a)}return s.reverse(),s}function Nm(e,t,i,n,s,r){let o=0,a=0,l,c=Math.min(i-t,r-s);if(t==0&&s==0&&(o=km(e,n,c)),i==e.length&&r==n.length&&(a=Am(e,n,c-o)),t+=o,s+=o,i-=a,r-=a,i-t==0&&r-s==0)return[];if(t==i){for(l=fi(t,[],0);s<r;)l.removed.push(n[s++]);return[l]}else if(s==r)return[fi(t,[],i-t)];let d=Pm(Tm(e,t,i,n,s,r));l=void 0;let p=[],f=t,_=s;for(let E=0;E<d.length;E++)switch(d[E]){case Td:l&&(p.push(l),l=void 0),f++,_++;break;case Pd:l||(l=fi(f,[],0)),l.addedCount++,f++,l.removed.push(n[_]),_++;break;case Rr:l||(l=fi(f,[],0)),l.addedCount++,f++;break;case Dr:l||(l=fi(f,[],0)),l.removed.push(n[_]),_++;break}return l&&p.push(l),p}function km(e,t,i){for(let n=0;n<i;n++)if(!Fo(e[n],t[n]))return n;return i}function Am(e,t,i){let n=e.length,s=t.length,r=0;for(;r<i&&Fo(e[--n],t[--s]);)r++;return r}function Im(e,t){return Nm(e,0,e.length,t,0,t.length)}function Fo(e,t){return e===t}/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/function St(e){return e.localName==="slot"}let fl=class{static getFlattenedNodes(e){const t=g(e);if(St(e))return e=e,t.assignedNodes({flatten:!0});{const i=[];for(let n=0;n<t.childNodes.length;n++){const s=t.childNodes[n];if(St(s)){const r=s;i.push(...g(r).assignedNodes({flatten:!0}))}else i.push(s)}return i}}constructor(e,t){this._shadyChildrenObserver=null,this._nativeChildrenObserver=null,this._connected=!1,this._target=e,this.callback=t,this._effectiveNodes=[],this._observer=null,this._scheduled=!1,this._boundSchedule=()=>{this._schedule()},this.connect(),this._schedule()}connect(){St(this._target)?this._listenSlots([this._target]):g(this._target).children&&(this._listenSlots(g(this._target).children),window.ShadyDOM?this._shadyChildrenObserver=window.ShadyDOM.observeChildren(this._target,e=>{this._processMutations(e)}):(this._nativeChildrenObserver=new MutationObserver(e=>{this._processMutations(e)}),this._nativeChildrenObserver.observe(this._target,{childList:!0}))),this._connected=!0}disconnect(){St(this._target)?this._unlistenSlots([this._target]):g(this._target).children&&(this._unlistenSlots(g(this._target).children),window.ShadyDOM&&this._shadyChildrenObserver?(window.ShadyDOM.unobserveChildren(this._shadyChildrenObserver),this._shadyChildrenObserver=null):this._nativeChildrenObserver&&(this._nativeChildrenObserver.disconnect(),this._nativeChildrenObserver=null)),this._connected=!1}_schedule(){this._scheduled||(this._scheduled=!0,Je.run(()=>this.flush()))}_processMutations(e){this._processSlotMutations(e),this.flush()}_processSlotMutations(e){if(e)for(let t=0;t<e.length;t++){let i=e[t];i.addedNodes&&this._listenSlots(i.addedNodes),i.removedNodes&&this._unlistenSlots(i.removedNodes)}}flush(){if(!this._connected)return!1;window.ShadyDOM&&ShadyDOM.flush(),this._nativeChildrenObserver?this._processSlotMutations(this._nativeChildrenObserver.takeRecords()):this._shadyChildrenObserver&&this._processSlotMutations(this._shadyChildrenObserver.takeRecords()),this._scheduled=!1;let e={target:this._target,addedNodes:[],removedNodes:[]},t=this.constructor.getFlattenedNodes(this._target),i=Im(t,this._effectiveNodes);for(let s=0,r;s<i.length&&(r=i[s]);s++)for(let o=0,a;o<r.removed.length&&(a=r.removed[o]);o++)e.removedNodes.push(a);for(let s=0,r;s<i.length&&(r=i[s]);s++)for(let o=r.index;o<r.index+r.addedCount;o++)e.addedNodes.push(t[o]);this._effectiveNodes=t;let n=!1;return(e.addedNodes.length||e.removedNodes.length)&&(n=!0,this.callback.call(this._target,e)),n}_listenSlots(e){for(let t=0;t<e.length;t++){let i=e[t];St(i)&&i.addEventListener("slotchange",this._boundSchedule)}}_unlistenSlots(e){for(let t=0;t<e.length;t++){let i=e[t];St(i)&&i.removeEventListener("slotchange",this._boundSchedule)}}};/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Nd=function(){let e,t;do e=window.ShadyDOM&&ShadyDOM.flush(),window.ShadyCSS&&window.ShadyCSS.ScopingShim&&window.ShadyCSS.ScopingShim.flush(),t=Zf();while(e||t)};/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const xt=Element.prototype,Om=xt.matches||xt.matchesSelector||xt.mozMatchesSelector||xt.msMatchesSelector||xt.oMatchesSelector||xt.webkitMatchesSelector,kd=function(e,t){return Om.call(e,t)};class A{constructor(t){window.ShadyDOM&&window.ShadyDOM.inUse&&window.ShadyDOM.patch(t),this.node=t}observeNodes(t){return new fl(this.node,t)}unobserveNodes(t){t.disconnect()}notifyObserver(){}deepContains(t){if(g(this.node).contains(t))return!0;let i=t,n=t.ownerDocument;for(;i&&i!==n&&i!==this.node;)i=g(i).parentNode||g(i).host;return i===this.node}getOwnerRoot(){return g(this.node).getRootNode()}getDistributedNodes(){return this.node.localName==="slot"?g(this.node).assignedNodes({flatten:!0}):[]}getDestinationInsertionPoints(){let t=[],i=g(this.node).assignedSlot;for(;i;)t.push(i),i=g(i).assignedSlot;return t}importNode(t,i){let n=this.node instanceof Document?this.node:this.node.ownerDocument;return g(n).importNode(t,i)}getEffectiveChildNodes(){return fl.getFlattenedNodes(this.node)}queryDistributedElements(t){let i=this.getEffectiveChildNodes(),n=[];for(let s=0,r=i.length,o;s<r&&(o=i[s]);s++)o.nodeType===Node.ELEMENT_NODE&&kd(o,t)&&n.push(o);return n}get activeElement(){let t=this.node;return t._activeElement!==void 0?t._activeElement:t.activeElement}}function Mm(e,t){for(let i=0;i<t.length;i++){let n=t[i];e[n]=function(){return this.node[n].apply(this.node,arguments)}}}function ml(e,t){for(let i=0;i<t.length;i++){let n=t[i];Object.defineProperty(e,n,{get:function(){return this.node[n]},configurable:!0})}}function Rm(e,t){for(let i=0;i<t.length;i++){let n=t[i];Object.defineProperty(e,n,{get:function(){return this.node[n]},set:function(s){this.node[n]=s},configurable:!0})}}class Lr{constructor(t){this.event=t}get rootTarget(){return this.path[0]}get localTarget(){return this.event.target}get path(){return this.event.composedPath()}}A.prototype.cloneNode;A.prototype.appendChild;A.prototype.insertBefore;A.prototype.removeChild;A.prototype.replaceChild;A.prototype.setAttribute;A.prototype.removeAttribute;A.prototype.querySelector;A.prototype.querySelectorAll;A.prototype.parentNode;A.prototype.firstChild;A.prototype.lastChild;A.prototype.nextSibling;A.prototype.previousSibling;A.prototype.firstElementChild;A.prototype.lastElementChild;A.prototype.nextElementSibling;A.prototype.previousElementSibling;A.prototype.childNodes;A.prototype.children;A.prototype.classList;A.prototype.textContent;A.prototype.innerHTML;let $r=A;if(window.ShadyDOM&&window.ShadyDOM.inUse&&window.ShadyDOM.noPatch&&window.ShadyDOM.Wrapper){class e extends window.ShadyDOM.Wrapper{}Object.getOwnPropertyNames(A.prototype).forEach(t=>{t!="activeElement"&&(e.prototype[t]=A.prototype[t])}),ml(e.prototype,["classList"]),$r=e,Object.defineProperties(Lr.prototype,{localTarget:{get(){const t=this.event.currentTarget,i=t&&Nt(t).getOwnerRoot(),n=this.path;for(let s=0;s<n.length;s++){const r=n[s];if(Nt(r).getOwnerRoot()===i)return r}},configurable:!0},path:{get(){return window.ShadyDOM.composedPath(this.event)},configurable:!0}})}else Mm(A.prototype,["cloneNode","appendChild","insertBefore","removeChild","replaceChild","setAttribute","removeAttribute","querySelector","querySelectorAll","attachShadow"]),ml(A.prototype,["parentNode","firstChild","lastChild","nextSibling","previousSibling","firstElementChild","lastElementChild","nextElementSibling","previousElementSibling","childNodes","children","classList","shadowRoot"]),Rm(A.prototype,["textContent","innerHTML","className"]);const Nt=function(e){if(e=e||document,e instanceof $r||e instanceof Lr)return e;let t=e.__domApi;return t||(e instanceof Event?t=new Lr(e):t=new $r(e),e.__domApi=t),t};/**
@license
Copyright (c) 2019 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Vs=window.ShadyDOM,gl=window.ShadyCSS;function _l(e,t){return g(e).getRootNode()===t}function Dm(e,t=!1){if(!Vs||!gl||!Vs.handlesDynamicScoping)return null;const i=gl.ScopingShim;if(!i)return null;const n=i.scopeForNode(e),s=g(e).getRootNode(),r=o=>{if(!_l(o,s))return;const a=Array.from(Vs.nativeMethods.querySelectorAll.call(o,"*"));a.push(o);for(let l=0;l<a.length;l++){const c=a[l];if(!_l(c,s))continue;const d=i.currentScopeForNode(c);d!==n&&(d!==""&&i.unscopeNode(c,d),i.scopeNode(c,n))}};if(r(e),t){const o=new MutationObserver(a=>{for(let l=0;l<a.length;l++){const c=a[l];for(let d=0;d<c.addedNodes.length;d++){const p=c.addedNodes[d];p.nodeType===Node.ELEMENT_NODE&&r(p)}}});return o.observe(e,{childList:!0,subtree:!0}),o}else return null}/**
 * @fileoverview
 * @suppress {checkPrototypalTypes}
 * @license Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
 * This code may only be used under the BSD style license found at
 * http://polymer.github.io/LICENSE.txt The complete set of authors may be found
 * at http://polymer.github.io/AUTHORS.txt The complete set of contributors may
 * be found at http://polymer.github.io/CONTRIBUTORS.txt Code distributed by
 * Google as part of the polymer project is also subject to an additional IP
 * rights grant found at http://polymer.github.io/PATENTS.txt
 */const Gs="disable-upgrade",Ad=e=>{for(;e;){const t=Object.getOwnPropertyDescriptor(e,"observedAttributes");if(t)return t.get;e=Object.getPrototypeOf(e.prototype).constructor}return()=>[]};me(e=>{const t=Mo(e);let i=Ad(t);class n extends t{constructor(){super(),this.__isUpgradeDisabled}static get observedAttributes(){return i.call(this).concat(Gs)}_initializeProperties(){this.hasAttribute(Gs)?this.__isUpgradeDisabled=!0:super._initializeProperties()}_enableProperties(){this.__isUpgradeDisabled||super._enableProperties()}_canApplyPropertyDefault(r){return super._canApplyPropertyDefault(r)&&!(this.__isUpgradeDisabled&&this._isPropertyPending(r))}attributeChangedCallback(r,o,a,l){r==Gs?this.__isUpgradeDisabled&&a==null&&(super._initializeProperties(),this.__isUpgradeDisabled=!1,g(this).isConnected&&super.connectedCallback()):super.attributeChangedCallback(r,o,a,l)}connectedCallback(){this.__isUpgradeDisabled||super.connectedCallback()}disconnectedCallback(){this.__isUpgradeDisabled||super.disconnectedCallback()}}return n});/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const bn="disable-upgrade";let Lm=window.ShadyCSS;const $m=me(e=>{const t=ym(Mo(e)),i=Ir?t:Cm(t),n=Ad(i),s={x:"pan-x",y:"pan-y",none:"none",all:"auto"};class r extends i{constructor(){super(),this.isAttached,this.__boundListeners,this._debouncers,this.__isUpgradeDisabled,this.__needsAttributesAtConnected,this._legacyForceObservedAttributes}static get importMeta(){return this.prototype.importMeta}created(){}__attributeReaction(a,l,c){(this.__dataAttributes&&this.__dataAttributes[a]||a===bn)&&this.attributeChangedCallback(a,l,c,null)}setAttribute(a,l){if(yn&&!this._legacyForceObservedAttributes){const c=this.getAttribute(a);super.setAttribute(a,l),this.__attributeReaction(a,c,String(l))}else super.setAttribute(a,l)}removeAttribute(a){if(yn&&!this._legacyForceObservedAttributes){const l=this.getAttribute(a);super.removeAttribute(a),this.__attributeReaction(a,l,null)}else super.removeAttribute(a)}static get observedAttributes(){return yn&&!this.prototype._legacyForceObservedAttributes?(this.hasOwnProperty(JSCompiler_renameProperty("__observedAttributes",this))||(this.__observedAttributes=[],this.prototype,void 0),this.__observedAttributes):n.call(this).concat(bn)}_enableProperties(){this.__isUpgradeDisabled||super._enableProperties()}_canApplyPropertyDefault(a){return super._canApplyPropertyDefault(a)&&!(this.__isUpgradeDisabled&&this._isPropertyPending(a))}connectedCallback(){this.__needsAttributesAtConnected&&this._takeAttributes(),this.__isUpgradeDisabled||(super.connectedCallback(),this.isAttached=!0,this.attached())}attached(){}disconnectedCallback(){this.__isUpgradeDisabled||(super.disconnectedCallback(),this.isAttached=!1,this.detached())}detached(){}attributeChangedCallback(a,l,c,d){l!==c&&(a==bn?this.__isUpgradeDisabled&&c==null&&(this._initializeProperties(),this.__isUpgradeDisabled=!1,g(this).isConnected&&this.connectedCallback()):(super.attributeChangedCallback(a,l,c,d),this.attributeChanged(a,l,c)))}attributeChanged(a,l,c){}_initializeProperties(){if(Qt&&this.hasAttribute(bn))this.__isUpgradeDisabled=!0;else{let a=Object.getPrototypeOf(this);a.hasOwnProperty(JSCompiler_renameProperty("__hasRegisterFinished",a))||(this._registered(),a.__hasRegisterFinished=!0),super._initializeProperties(),this.root=this,this.created(),yn&&!this._legacyForceObservedAttributes&&(this.hasAttributes()?this._takeAttributes():this.parentNode||(this.__needsAttributesAtConnected=!0)),this._applyListeners()}}_takeAttributes(){const a=this.attributes;for(let l=0,c=a.length;l<c;l++){const d=a[l];this.__attributeReaction(d.name,null,d.value)}}_registered(){}ready(){this._ensureAttributes(),super.ready()}_ensureAttributes(){}_applyListeners(){}serialize(a){return this._serializeValue(a)}deserialize(a,l){return this._deserializeValue(a,l)}reflectPropertyToAttribute(a,l,c){this._propertyToAttribute(a,l,c)}serializeValueToAttribute(a,l,c){this._valueToNodeAttribute(c||this,a,l)}extend(a,l){if(!(a&&l))return a||l;let c=Object.getOwnPropertyNames(l);for(let d=0,p;d<c.length&&(p=c[d]);d++){let f=Object.getOwnPropertyDescriptor(l,p);f&&Object.defineProperty(a,p,f)}return a}mixin(a,l){for(let c in l)a[c]=l[c];return a}chainObject(a,l){return a&&l&&a!==l&&(a.__proto__=l),a}instanceTemplate(a){let l=this.constructor._contentForTemplate(a);return document.importNode(l,!0)}fire(a,l,c){c=c||{},l=l??{};let d=new Event(a,{bubbles:c.bubbles===void 0?!0:c.bubbles,cancelable:!!c.cancelable,composed:c.composed===void 0?!0:c.composed});d.detail=l;let p=c.node||this;return g(p).dispatchEvent(d),d}listen(a,l,c){a=a||this;let d=this.__boundListeners||(this.__boundListeners=new WeakMap),p=d.get(a);p||(p={},d.set(a,p));let f=l+c;p[f]||(p[f]=this._addMethodEventListenerToNode(a,l,c,this))}unlisten(a,l,c){a=a||this;let d=this.__boundListeners&&this.__boundListeners.get(a),p=l+c,f=d&&d[p];f&&(this._removeEventListenerFromNode(a,l,f),d[p]=null)}setScrollDirection(a,l){Sd(l||this,s[a]||"auto")}$$(a){return this.root.querySelector(a)}get domHost(){let a=g(this).getRootNode();return a instanceof DocumentFragment?a.host:a}distributeContent(){const l=Nt(this);window.ShadyDOM&&l.shadowRoot&&ShadyDOM.flush()}getEffectiveChildNodes(){return Nt(this).getEffectiveChildNodes()}queryDistributedElements(a){return Nt(this).queryDistributedElements(a)}getEffectiveChildren(){return this.getEffectiveChildNodes().filter(function(l){return l.nodeType===Node.ELEMENT_NODE})}getEffectiveTextContent(){let a=this.getEffectiveChildNodes(),l=[];for(let c=0,d;d=a[c];c++)d.nodeType!==Node.COMMENT_NODE&&l.push(d.textContent);return l.join("")}queryEffectiveChildren(a){let l=this.queryDistributedElements(a);return l&&l[0]}queryAllEffectiveChildren(a){return this.queryDistributedElements(a)}getContentChildNodes(a){let l=this.root.querySelector(a||"slot");return l?Nt(l).getDistributedNodes():[]}getContentChildren(a){return this.getContentChildNodes(a).filter(function(c){return c.nodeType===Node.ELEMENT_NODE})}isLightDescendant(a){const l=this;return l!==a&&g(l).contains(a)&&g(l).getRootNode()===g(a).getRootNode()}isLocalDescendant(a){return this.root===g(a).getRootNode()}scopeSubtree(a,l=!1){return Dm(a,l)}getComputedStyleValue(a){return Lm.getComputedStyleValue(this,a)}debounce(a,l,c){return this._debouncers=this._debouncers||{},this._debouncers[a]=mt.debounce(this._debouncers[a],c>0?Ti.after(c):Je,l.bind(this))}isDebouncerActive(a){this._debouncers=this._debouncers||{};let l=this._debouncers[a];return!!(l&&l.isActive())}flushDebouncer(a){this._debouncers=this._debouncers||{};let l=this._debouncers[a];l&&l.flush()}cancelDebouncer(a){this._debouncers=this._debouncers||{};let l=this._debouncers[a];l&&l.cancel()}async(a,l){return l>0?Ti.run(a.bind(this),l):~Je.run(a.bind(this))}cancelAsync(a){a<0?Je.cancel(~a):Ti.cancel(a)}create(a,l){let c=document.createElement(a);if(l)if(c.setProperties)c.setProperties(l);else for(let d in l)c[d]=l[d];return c}elementMatches(a,l){return kd(l||this,a)}toggleAttribute(a,l){let c=this;return arguments.length===3&&(c=arguments[2]),arguments.length==1&&(l=!c.hasAttribute(a)),l?(g(c).setAttribute(a,""),!0):(g(c).removeAttribute(a),!1)}toggleClass(a,l,c){c=c||this,arguments.length==1&&(l=!c.classList.contains(a)),l?c.classList.add(a):c.classList.remove(a)}transform(a,l){l=l||this,l.style.webkitTransform=a,l.style.transform=a}translate3d(a,l,c,d){d=d||this,this.transform("translate3d("+a+","+l+","+c+")",d)}arrayDelete(a,l){let c;if(Array.isArray(a)){if(c=a.indexOf(l),c>=0)return a.splice(c,1)}else if(c=X(this,a).indexOf(l),c>=0)return this.splice(a,c,1);return null}_logger(a,l){switch(Array.isArray(l)&&l.length===1&&Array.isArray(l[0])&&(l=l[0]),a){case"log":case"warn":case"error":console[a](...l)}}_log(...a){this._logger("log",a)}_warn(...a){this._logger("warn",a)}_error(...a){this._logger("error",a)}_logf(a,...l){return["[%s::%s]",this.is,a,...l]}}return r.prototype.is="",r});/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const Hm={attached:!0,detached:!0,ready:!0,created:!0,beforeRegister:!0,registered:!0,attributeChanged:!0,listeners:!0,hostAttributes:!0},Id={attached:!0,detached:!0,ready:!0,created:!0,beforeRegister:!0,registered:!0,attributeChanged:!0,behaviors:!0,_noAccessors:!0},zm=Object.assign({listeners:!0,hostAttributes:!0,properties:!0,observers:!0},Id);function Fm(e,t,i){const n=e._noAccessors,s=Object.getOwnPropertyNames(e);for(let r=0;r<s.length;r++){let o=s[r];if(!(o in i))if(n)t[o]=e[o];else{let a=Object.getOwnPropertyDescriptor(e,o);a&&(a.configurable=!0,Object.defineProperty(t,o,a))}}}function Bm(e,t,i){for(let n=0;n<t.length;n++)Od(e,t[n],i,zm)}function Od(e,t,i,n){Fm(t,e,n);for(let s in Hm)t[s]&&(i[s]=i[s]||[],i[s].push(t[s]))}function Md(e,t,i){t=t||[];for(let n=e.length-1;n>=0;n--){let s=e[n];s?Array.isArray(s)?Md(s,t):t.indexOf(s)<0&&(!i||i.indexOf(s)<0)&&t.unshift(s):console.warn("behavior is null, check for missing or 404 import")}return t}function yl(e,t){for(const i in t){const n=e[i],s=t[i];!("value"in s)&&n&&"value"in n?e[i]=Object.assign({value:n.value},s):e[i]=s}}const vl=$m(HTMLElement);function Um(e,t,i){let n;const s={};class r extends t{static _finalizeClass(){if(!this.hasOwnProperty(JSCompiler_renameProperty("generatedFrom",this)))t._finalizeClass.call(this);else{if(n)for(let l=0,c;l<n.length;l++)c=n[l],c.properties&&this.createProperties(c.properties),c.observers&&this.createObservers(c.observers,c.properties);e.properties&&this.createProperties(e.properties),e.observers&&this.createObservers(e.observers,e.properties),this._prepareTemplate()}}static get properties(){const l={};if(n)for(let c=0;c<n.length;c++)yl(l,n[c].properties);return yl(l,e.properties),l}static get observers(){let l=[];if(n)for(let c=0,d;c<n.length;c++)d=n[c],d.observers&&(l=l.concat(d.observers));return e.observers&&(l=l.concat(e.observers)),l}created(){super.created();const l=s.created;if(l)for(let c=0;c<l.length;c++)l[c].call(this)}_registered(){const l=r.prototype;if(!l.hasOwnProperty(JSCompiler_renameProperty("__hasRegisterFinished",l))){l.__hasRegisterFinished=!0,super._registered(),Qt&&o(l);const c=Object.getPrototypeOf(this);let d=s.beforeRegister;if(d)for(let p=0;p<d.length;p++)d[p].call(c);if(d=s.registered,d)for(let p=0;p<d.length;p++)d[p].call(c)}}_applyListeners(){super._applyListeners();const l=s.listeners;if(l)for(let c=0;c<l.length;c++){const d=l[c];if(d)for(let p in d)this._addMethodEventListenerToNode(this,p,d[p])}}_ensureAttributes(){const l=s.hostAttributes;if(l)for(let c=l.length-1;c>=0;c--){const d=l[c];for(let p in d)this._ensureAttribute(p,d[p])}super._ensureAttributes()}ready(){super.ready();let l=s.ready;if(l)for(let c=0;c<l.length;c++)l[c].call(this)}attached(){super.attached();let l=s.attached;if(l)for(let c=0;c<l.length;c++)l[c].call(this)}detached(){super.detached();let l=s.detached;if(l)for(let c=0;c<l.length;c++)l[c].call(this)}attributeChanged(l,c,d){super.attributeChanged();let p=s.attributeChanged;if(p)for(let f=0;f<p.length;f++)p[f].call(this,l,c,d)}}if(i){Array.isArray(i)||(i=[i]);let a=t.prototype.behaviors;n=Md(i,null,a),r.prototype.behaviors=a?a.concat(i):n}const o=a=>{n&&Bm(a,n,s),Od(a,e,s,Id)};return Qt||o(r.prototype),r.generatedFrom=e,r}const jm=function(e,t){e||console.warn("Polymer.Class requires `info` argument");let i=t?t(vl):vl;return i=Um(e,i,e.behaviors),i.is=i.prototype.is=e.is,i};/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const y=function(e){let t;return typeof e=="function"?t=e:t=y.Class(e),e._legacyForceObservedAttributes&&(t.prototype._legacyForceObservedAttributes=e._legacyForceObservedAttributes),customElements.define(t.is,t),t};y.Class=jm;/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const bl=window.trustedTypes&&trustedTypes.createPolicy("polymer-html-literal",{createHTML:e=>e});class Rd{constructor(t,i){Ld(t,i);const n=i.reduce((s,r,o)=>s+Dd(r)+t[o+1],t[0]);this.value=n.toString()}toString(){return this.value}}function Dd(e){if(e instanceof Rd)return e.value;throw new Error(`non-literal value passed to Polymer's htmlLiteral function: ${e}`)}function Vm(e){if(e instanceof HTMLTemplateElement)return e.innerHTML;if(e instanceof Rd)return Dd(e);throw new Error(`non-template value passed to Polymer's html function: ${e}`)}const v=function(t,...i){Ld(t,i);const n=document.createElement("template");let s=i.reduce((r,o,a)=>r+Vm(o)+t[a+1],t[0]);return bl&&(s=bl.createHTML(s)),n.innerHTML=s,n},Ld=(e,t)=>{if(!Array.isArray(e)||!Array.isArray(e.raw)||t.length!==e.length-1)throw new TypeError("Invalid call to the html template tag")};/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const $d=Mo(HTMLElement);/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/function Bo(e,t,i,n,s){let r;s&&(r=typeof i=="object"&&i!==null,r&&(n=e.__dataTemp[t]));let o=n!==i&&(n===n||i===i);return r&&o&&(e.__dataTemp[t]=i),o}const Uo=me(e=>{class t extends e{_shouldPropertyChange(n,s,r){return Bo(this,n,s,r,!0)}}return t}),Gm=me(e=>{class t extends e{static get properties(){return{mutableData:Boolean}}_shouldPropertyChange(n,s,r){return Bo(this,n,s,r,this.mutableData)}}return t});Uo._mutablePropertyChange=Bo;/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/let Hr=null;function zr(){return Hr}zr.prototype=Object.create(HTMLTemplateElement.prototype,{constructor:{value:zr,writable:!0}});const Hd=Oo(zr),Wm=Uo(Hd);function qm(e,t){Hr=e,Object.setPrototypeOf(e,t.prototype),new t,Hr=null}const Jm=Oo(class{});function zd(e,t){for(let i=0;i<t.length;i++){let n=t[i];if(!!e!=!!n.__hideTemplateChildren__)if(n.nodeType===Node.TEXT_NODE)e?(n.__polymerTextContent__=n.textContent,n.textContent=""):n.textContent=n.__polymerTextContent__;else if(n.localName==="slot")if(e)n.__polymerReplaced__=document.createComment("hidden-slot"),g(g(n).parentNode).replaceChild(n.__polymerReplaced__,n);else{const s=n.__polymerReplaced__;s&&g(g(s).parentNode).replaceChild(n,s)}else n.style&&(e?(n.__polymerDisplay__=n.style.display,n.style.display="none"):n.style.display=n.__polymerDisplay__);n.__hideTemplateChildren__=e,n._showHideChildren&&n._showHideChildren(e)}}class Xe extends Jm{constructor(t){super(),this._configureProperties(t),this.root=this._stampTemplate(this.__dataHost);let i=[];this.children=i;for(let s=this.root.firstChild;s;s=s.nextSibling)i.push(s),s.__templatizeInstance=this;this.__templatizeOwner&&this.__templatizeOwner.__hideTemplateChildren__&&this._showHideChildren(!0);let n=this.__templatizeOptions;(t&&n.instanceProps||!n.instanceProps)&&this._enableProperties()}_configureProperties(t){if(this.__templatizeOptions.forwardHostProp)for(let n in this.__hostProps)this._setPendingProperty(n,this.__dataHost["_host_"+n]);for(let n in t)this._setPendingProperty(n,t[n])}forwardHostProp(t,i){this._setPendingPropertyOrPath(t,i,!1,!0)&&this.__dataHost._enqueueClient(this)}_addEventListenerToNode(t,i,n){if(this._methodHost&&this.__templatizeOptions.parentModel)this._methodHost._addEventListenerToNode(t,i,s=>{s.model=this,n(s)});else{let s=this.__dataHost.__dataHost;s&&s._addEventListenerToNode(t,i,n)}}_showHideChildren(t){zd(t,this.children)}_setUnmanagedPropertyToNode(t,i,n){t.__hideTemplateChildren__&&t.nodeType==Node.TEXT_NODE&&i=="textContent"?t.__polymerTextContent__=n:super._setUnmanagedPropertyToNode(t,i,n)}get parentModel(){let t=this.__parentModel;if(!t){let i;t=this;do t=t.__dataHost.__dataHost;while((i=t.__templatizeOptions)&&!i.parentModel);this.__parentModel=t}return t}dispatchEvent(t){return!0}}Xe.prototype.__dataHost;Xe.prototype.__templatizeOptions;Xe.prototype._methodHost;Xe.prototype.__templatizeOwner;Xe.prototype.__hostProps;const Ym=Uo(Xe);function wl(e){let t=e.__dataHost;return t&&t._methodHost||t}function Km(e,t,i){let n=i.mutableData?Ym:Xe;qn.mixin&&(n=qn.mixin(n));let s=class extends n{};return s.prototype.__templatizeOptions=i,s.prototype._bindTemplate(e),Zm(s,e,t,i),s}function Xm(e,t,i,n){let s=i.forwardHostProp;if(s&&t.hasHostProps){const r=e.localName=="template";let o=t.templatizeTemplateClass;if(!o){if(r){let l=i.mutableData?Wm:Hd;class c extends l{}o=t.templatizeTemplateClass=c}else{const l=e.constructor;class c extends l{}o=t.templatizeTemplateClass=c}let a=t.hostProps;for(let l in a)o.prototype._addPropertyEffect("_host_"+l,o.prototype.PROPERTY_EFFECT_TYPES.PROPAGATE,{fn:Qm(l,s)}),o.prototype._createNotifyingProperty("_host_"+l);ko&&n&&ig(t,i,n)}if(e.__dataProto&&Object.assign(e.__data,e.__dataProto),r)qm(e,o),e.__dataTemp={},e.__dataPending=null,e.__dataOld=null,e._enableProperties();else{Object.setPrototypeOf(e,o.prototype);const a=t.hostProps;for(let l in a)if(l="_host_"+l,l in e){const c=e[l];delete e[l],e.__data[l]=c}}}}function Qm(e,t){return function(n,s,r){t.call(n.__templatizeOwner,s.substring(6),r[s])}}function Zm(e,t,i,n){let s=i.hostProps||{};for(let r in n.instanceProps){delete s[r];let o=n.notifyInstanceProp;o&&e.prototype._addPropertyEffect(r,e.prototype.PROPERTY_EFFECT_TYPES.NOTIFY,{fn:eg(r,o)})}if(n.forwardHostProp&&t.__dataHost)for(let r in s)i.hasHostProps||(i.hasHostProps=!0),e.prototype._addPropertyEffect(r,e.prototype.PROPERTY_EFFECT_TYPES.NOTIFY,{fn:tg()})}function eg(e,t){return function(n,s,r){t.call(n.__templatizeOwner,n,s,r[s])}}function tg(){return function(t,i,n){t.__dataHost._setPendingPropertyOrPath("_host_"+i,n[i],!0,!0)}}function qn(e,t,i){if(Mi&&!wl(e))throw new Error("strictTemplatePolicy: template owner not trusted");if(i=i||{},e.__templatizeOwner)throw new Error("A <template> can only be templatized once");e.__templatizeOwner=t;let s=(t?t.constructor:Xe)._parseTemplate(e),r=s.templatizeInstanceClass;r||(r=Km(e,s,i),s.templatizeInstanceClass=r);const o=wl(e);Xm(e,s,i,o);let a=class extends r{};return a.prototype._methodHost=o,a.prototype.__dataHost=e,a.prototype.__templatizeOwner=t,a.prototype.__hostProps=s.hostProps,a=a,a}function ig(e,t,i){const n=i.constructor._properties,{propertyEffects:s}=e,{instanceProps:r}=t;for(let o in s)if(!n[o]&&!(r&&r[o])){const a=s[o];for(let l=0;l<a.length;l++){const{part:c}=a[l].info;if(!(c.signature&&c.signature.static)){console.warn(`Property '${o}' used in template but not declared in 'properties'; attribute will not be observed.`);break}}}}function ng(e,t){let i;for(;t;)if(i=t.__dataHost?t:t.__templatizeInstance)if(i.__dataHost!=e)t=i.__dataHost;else return i;else t=g(t).parentNode;return null}/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/let Sl=!1;function Fd(){if(Qt&&!Jc){if(!Sl){Sl=!0;const e=document.createElement("style");e.textContent="dom-bind,dom-if,dom-repeat{display:none;}",document.head.appendChild(e)}return!0}return!1}/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/const sg=Gm($d);class xl extends sg{static get is(){return"dom-repeat"}static get template(){return null}static get properties(){return{items:{type:Array},as:{type:String,value:"item"},indexAs:{type:String,value:"index"},itemsIndexAs:{type:String,value:"itemsIndex"},sort:{type:Function,observer:"__sortChanged"},filter:{type:Function,observer:"__filterChanged"},observe:{type:String,observer:"__observeChanged"},delay:Number,renderedItemCount:{type:Number,notify:!Tr,readOnly:!0},initialCount:{type:Number},targetFramerate:{type:Number,value:20},_targetFrameTime:{type:Number,computed:"__computeFrameTime(targetFramerate)"},notifyDomChange:{type:Boolean},reuseChunkedInstances:{type:Boolean}}}static get observers(){return["__itemsChanged(items.*)"]}constructor(){super(),this.__instances=[],this.__renderDebouncer=null,this.__itemsIdxToInstIdx={},this.__chunkCount=null,this.__renderStartTime=null,this.__itemsArrayChanged=!1,this.__shouldMeasureChunk=!1,this.__shouldContinueChunking=!1,this.__chunkingId=0,this.__sortFn=null,this.__filterFn=null,this.__observePaths=null,this.__ctor=null,this.__isDetached=!0,this.template=null,this._templateInfo}disconnectedCallback(){super.disconnectedCallback(),this.__isDetached=!0;for(let t=0;t<this.__instances.length;t++)this.__detachInstance(t);this.__chunkingId&&cancelAnimationFrame(this.__chunkingId)}connectedCallback(){if(super.connectedCallback(),Fd()||(this.style.display="none"),this.__isDetached){this.__isDetached=!1;let t=g(g(this).parentNode);for(let i=0;i<this.__instances.length;i++)this.__attachInstance(i,t);this.__chunkingId&&this.__render()}}__ensureTemplatized(){if(!this.__ctor){const t=this;let i=this.template=t._templateInfo?t:this.querySelector("template");if(!i){let s=new MutationObserver(()=>{if(this.querySelector("template"))s.disconnect(),this.__render();else throw new Error("dom-repeat requires a <template> child")});return s.observe(this,{childList:!0}),!1}let n={};n[this.as]=!0,n[this.indexAs]=!0,n[this.itemsIndexAs]=!0,this.__ctor=qn(i,this,{mutableData:this.mutableData,parentModel:!0,instanceProps:n,forwardHostProp:function(s,r){let o=this.__instances;for(let a=0,l;a<o.length&&(l=o[a]);a++)l.forwardHostProp(s,r)},notifyInstanceProp:function(s,r,o){if(Ku(this.as,r)){let a=s[this.itemsIndexAs];r==this.as&&(this.items[a]=o);let l=Li(this.as,`${JSCompiler_renameProperty("items",this)}.${a}`,r);this.notifyPath(l,o)}}})}return!0}__getMethodHost(){return this.__dataHost._methodHost||this.__dataHost}__functionFromPropertyValue(t){if(typeof t=="string"){let i=t,n=this.__getMethodHost();return function(){return n[i].apply(n,arguments)}}return t}__sortChanged(t){this.__sortFn=this.__functionFromPropertyValue(t),this.items&&this.__debounceRender(this.__render)}__filterChanged(t){this.__filterFn=this.__functionFromPropertyValue(t),this.items&&this.__debounceRender(this.__render)}__computeFrameTime(t){return Math.ceil(1e3/t)}__observeChanged(){this.__observePaths=this.observe&&this.observe.replace(".*",".").split(" ")}__handleObservedPaths(t){if(this.__sortFn||this.__filterFn){if(!t)this.__debounceRender(this.__render,this.delay);else if(this.__observePaths){let i=this.__observePaths;for(let n=0;n<i.length;n++)t.indexOf(i[n])===0&&this.__debounceRender(this.__render,this.delay)}}}__itemsChanged(t){this.items&&!Array.isArray(this.items)&&console.warn("dom-repeat expected array for `items`, found",this.items),this.__handleItemPath(t.path,t.value)||(t.path==="items"&&(this.__itemsArrayChanged=!0),this.__debounceRender(this.__render))}__debounceRender(t,i=0){this.__renderDebouncer=mt.debounce(this.__renderDebouncer,i>0?Ti.after(i):Je,t.bind(this)),gd(this.__renderDebouncer)}render(){this.__debounceRender(this.__render),Nd()}__render(){if(!this.__ensureTemplatized())return;let t=this.items||[];const i=this.__sortAndFilterItems(t),n=this.__calculateLimit(i.length);this.__updateInstances(t,n,i),this.initialCount&&(this.__shouldMeasureChunk||this.__shouldContinueChunking)&&(cancelAnimationFrame(this.__chunkingId),this.__chunkingId=requestAnimationFrame(()=>{this.__chunkingId=null,this.__continueChunking()})),this._setRenderedItemCount(this.__instances.length),(!Tr||this.notifyDomChange)&&this.dispatchEvent(new CustomEvent("dom-change",{bubbles:!0,composed:!0}))}__sortAndFilterItems(t){let i=new Array(t.length);for(let n=0;n<t.length;n++)i[n]=n;return this.__filterFn&&(i=i.filter((n,s,r)=>this.__filterFn(t[n],s,r))),this.__sortFn&&i.sort((n,s)=>this.__sortFn(t[n],t[s])),i}__calculateLimit(t){let i=t;const n=this.__instances.length;if(this.initialCount){let s;!this.__chunkCount||this.__itemsArrayChanged&&!this.reuseChunkedInstances?(i=Math.min(t,this.initialCount),s=Math.max(i-n,0),this.__chunkCount=s||1):(s=Math.min(Math.max(t-n,0),this.__chunkCount),i=Math.min(n+s,t)),this.__shouldMeasureChunk=s===this.__chunkCount,this.__shouldContinueChunking=i<t,this.__renderStartTime=performance.now()}return this.__itemsArrayChanged=!1,i}__continueChunking(){if(this.__shouldMeasureChunk){const t=performance.now()-this.__renderStartTime,i=this._targetFrameTime/t;this.__chunkCount=Math.round(this.__chunkCount*i)||1}this.__shouldContinueChunking&&this.__debounceRender(this.__render)}__updateInstances(t,i,n){const s=this.__itemsIdxToInstIdx={};let r;for(r=0;r<i;r++){let o=this.__instances[r],a=n[r],l=t[a];s[a]=r,o?(o._setPendingProperty(this.as,l),o._setPendingProperty(this.indexAs,r),o._setPendingProperty(this.itemsIndexAs,a),o._flushProperties()):this.__insertInstance(l,r,a)}for(let o=this.__instances.length-1;o>=r;o--)this.__detachAndRemoveInstance(o)}__detachInstance(t){let i=this.__instances[t];const n=g(i.root);for(let s=0;s<i.children.length;s++){let r=i.children[s];n.appendChild(r)}return i}__attachInstance(t,i){let n=this.__instances[t];i.insertBefore(n.root,this)}__detachAndRemoveInstance(t){this.__detachInstance(t),this.__instances.splice(t,1)}__stampInstance(t,i,n){let s={};return s[this.as]=t,s[this.indexAs]=i,s[this.itemsIndexAs]=n,new this.__ctor(s)}__insertInstance(t,i,n){const s=this.__stampInstance(t,i,n);let r=this.__instances[i+1],o=r?r.children[0]:this;return g(g(this).parentNode).insertBefore(s.root,o),this.__instances[i]=s,s}_showHideChildren(t){for(let i=0;i<this.__instances.length;i++)this.__instances[i]._showHideChildren(t)}__handleItemPath(t,i){let n=t.slice(6),s=n.indexOf("."),r=s<0?n:n.substring(0,s);if(r==parseInt(r,10)){let o=s<0?"":n.substring(s+1);this.__handleObservedPaths(o);let a=this.__itemsIdxToInstIdx[r],l=this.__instances[a];if(l){let c=this.as+(o?"."+o:"");l._setPendingPropertyOrPath(c,i,!1,!0),l._flushProperties()}return!0}}itemForElement(t){let i=this.modelForElement(t);return i&&i[this.as]}indexForElement(t){let i=this.modelForElement(t);return i&&i[this.indexAs]}modelForElement(t){return ng(this.template,t)}}customElements.define(xl.is,xl);/**
@license
Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
This code may only be used under the BSD style license found at http://polymer.github.io/LICENSE.txt
The complete set of authors may be found at http://polymer.github.io/AUTHORS.txt
The complete set of contributors may be found at http://polymer.github.io/CONTRIBUTORS.txt
Code distributed by Google as part of the polymer project is also
subject to an additional IP rights grant found at http://polymer.github.io/PATENTS.txt
*/class Bd extends $d{static get is(){return"dom-if"}static get template(){return null}static get properties(){return{if:{type:Boolean,observer:"__debounceRender"},restamp:{type:Boolean,observer:"__debounceRender"},notifyDomChange:{type:Boolean}}}constructor(){super(),this.__renderDebouncer=null,this._lastIf=!1,this.__hideTemplateChildren__=!1,this.__template,this._templateInfo}__debounceRender(){this.__renderDebouncer=mt.debounce(this.__renderDebouncer,Je,()=>this.__render()),gd(this.__renderDebouncer)}disconnectedCallback(){super.disconnectedCallback();const t=g(this).parentNode;(!t||t.nodeType==Node.DOCUMENT_FRAGMENT_NODE&&!g(t).host)&&this.__teardownInstance()}connectedCallback(){super.connectedCallback(),Fd()||(this.style.display="none"),this.if&&this.__debounceRender()}__ensureTemplate(){if(!this.__template){const t=this;let i=t._templateInfo?t:g(t).querySelector("template");if(!i){let n=new MutationObserver(()=>{if(g(this).querySelector("template"))n.disconnect(),this.__render();else throw new Error("dom-if requires a <template> child")});return n.observe(this,{childList:!0}),!1}this.__template=i}return!0}__ensureInstance(){let t=g(this).parentNode;if(this.__hasInstance()){let i=this.__getInstanceNodes();if(i&&i.length&&g(this).previousSibling!==i[i.length-1])for(let s=0,r;s<i.length&&(r=i[s]);s++)g(t).insertBefore(r,this)}else{if(!t||!this.__ensureTemplate())return!1;this.__createAndInsertInstance(t)}return!0}render(){Nd()}__render(){if(this.if){if(!this.__ensureInstance())return}else this.restamp&&this.__teardownInstance();this._showHideChildren(),(!Tr||this.notifyDomChange)&&this.if!=this._lastIf&&(this.dispatchEvent(new CustomEvent("dom-change",{bubbles:!0,composed:!0})),this._lastIf=this.if)}__hasInstance(){}__getInstanceNodes(){}__createAndInsertInstance(t){}__teardownInstance(){}_showHideChildren(){}}class rg extends Bd{constructor(){super(),this.__instance=null,this.__syncInfo=null}__hasInstance(){return!!this.__instance}__getInstanceNodes(){return this.__instance.templateInfo.childNodes}__createAndInsertInstance(t){const i=this.__dataHost||this;if(Mi&&!this.__dataHost)throw new Error("strictTemplatePolicy: template owner not trusted");const n=i._bindTemplate(this.__template,!0);n.runEffects=(s,r,o)=>{let a=this.__syncInfo;if(this.if)a&&(this.__syncInfo=null,this._showHideChildren(),r=Object.assign(a.changedProps,r)),s(r,o);else if(this.__instance)if(a||(a=this.__syncInfo={runEffects:s,changedProps:{}}),o)for(const l in r){const c=He(l);a.changedProps[c]=this.__dataHost[c]}else Object.assign(a.changedProps,r)},this.__instance=i._stampTemplate(this.__template,n),g(t).insertBefore(this.__instance,this)}__syncHostProperties(){const t=this.__syncInfo;t&&(this.__syncInfo=null,t.runEffects(t.changedProps,!1))}__teardownInstance(){const t=this.__dataHost||this;this.__instance&&(t._removeBoundDom(this.__instance),this.__instance=null,this.__syncInfo=null)}_showHideChildren(){const t=this.__hideTemplateChildren__||!this.if;this.__instance&&!!this.__instance.__hidden!==t&&(this.__instance.__hidden=t,zd(t,this.__instance.templateInfo.childNodes)),t||this.__syncHostProperties()}}class og extends Bd{constructor(){super(),this.__ctor=null,this.__instance=null,this.__invalidProps=null}__hasInstance(){return!!this.__instance}__getInstanceNodes(){return this.__instance.children}__createAndInsertInstance(t){this.__ctor||(this.__ctor=qn(this.__template,this,{mutableData:!0,forwardHostProp:function(i,n){this.__instance&&(this.if?this.__instance.forwardHostProp(i,n):(this.__invalidProps=this.__invalidProps||Object.create(null),this.__invalidProps[He(i)]=!0))}})),this.__instance=new this.__ctor,g(t).insertBefore(this.__instance.root,this)}__teardownInstance(){if(this.__instance){let t=this.__instance.children;if(t&&t.length){let i=g(t[0]).parentNode;if(i){i=g(i);for(let n=0,s;n<t.length&&(s=t[n]);n++)i.removeChild(s)}}this.__invalidProps=null,this.__instance=null}}__syncHostProperties(){let t=this.__invalidProps;if(t){this.__invalidProps=null;for(let i in t)this.__instance._setPendingProperty(i,this.__dataHost[i]);this.__instance._flushProperties()}}_showHideChildren(){const t=this.__hideTemplateChildren__||!this.if;this.__instance&&!!this.__instance.__hidden!==t&&(this.__instance.__hidden=t,this.__instance._showHideChildren(t)),t||this.__syncHostProperties()}}const El=Kc?rg:og;customElements.define(El.is,El);const ag=`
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
.rounded { border-radius: var(--vp-radius, 6px); }
.rounded-lg { border-radius: 12px; }
.hidden-a11y { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.surface { background: var(--vp-surface); }
.card { background: var(--vp-surface-raised); border: 1px solid var(--vp-border); border-radius: 10px; }
.raised { background: var(--vp-surface-raised); box-shadow: 0 4px 32px rgba(0, 0, 0, 0.1); }
.hover-surface:hover { background: var(--vp-hover); }
.focus-ring:focus-visible { outline: 2px solid var(--vp-focus); outline-offset: 2px; }
.badge-row { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; }
.chip-like { display: inline-flex; align-items: center; height: 28px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--vp-border); background: var(--vp-surface-raised); font-size: 1.3rem; font-weight: 600; white-space: nowrap; }
.chip-like.selected { background: var(--vp-accent-soft); border-color: var(--vp-accent); color: var(--vp-accent); }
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
`,lg=`
.button { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 34px; padding: 0 14px; border-radius: var(--vp-radius); font-size: 1.4rem; font-weight: 600; line-height: 34px; white-space: nowrap; }
.button.tonal { background: var(--vp-surface-raised); border: 1px solid var(--vp-border); }
.button.tonal:hover { border-color: var(--vp-divider-strong); background: var(--vp-hover); }
.button.filled { background: var(--vp-accent); color: var(--vp-accent-contrast); }
.button.filled:hover { filter: brightness(1.08); }
.button.text { background: transparent; color: var(--vp-link); }
.button.text:hover { background: var(--vp-link-hover); }
.button.small { height: 28px; line-height: 28px; padding: 0 10px; font-size: 1.3rem; }
.button.icon-only { width: 36px; padding: 0; }
.button.icon-only.small { width: 28px; }
.button .icon { width: 20px; height: 20px; flex: none; margin-left: -4px; }
.button.icon-only .icon { margin: 0; }
.button.small .icon { width: 18px; height: 18px; }
.button[disabled] { opacity: 0.4; pointer-events: none; }
.segmented { display: inline-flex; gap: 6px; }
.segmented > .button { background: var(--vp-surface-raised); border: 1px solid var(--vp-border); }
.segmented > .button:hover { background: var(--vp-hover); }
.segmented > .divider { display: none; }
`,cg=`
.lockup { position: relative; display: flex; gap: 14px; }
.lockup .thumb-wrap { position: relative; flex: none; }
.lockup .details { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; }
.lockup .title { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; font-size: var(--vp-lockup-title-size, 1.5rem); line-height: var(--vp-lockup-title-line, 2.1rem); font-weight: 650; letter-spacing: -0.1px; color: var(--vp-text-primary); max-height: calc(2 * var(--vp-lockup-title-line, 2.1rem)); }
.lockup .title:hover { color: var(--vp-link); }
.lockup .metadata { font-size: 1.25rem; line-height: 1.8rem; color: var(--vp-text-secondary); display: flex; flex-wrap: wrap; font-variant-numeric: tabular-nums; }
.lockup .metadata > span + span::before { content: "/"; margin: 0 6px; color: var(--vp-text-disabled); }
.lockup .owner-row { display: flex; align-items: center; gap: 8px; margin: 6px 0; font-size: 1.25rem; color: var(--vp-text-secondary); }
.lockup .menu { position: absolute; top: 0; right: -4px; opacity: 0.6; }
.lockup:hover .menu, .lockup:focus-within .menu, .lockup .menu.open { opacity: 1; }
.lockup.vertical { flex-direction: column; gap: 10px; }
.lockup.vertical .thumb-wrap { width: 100%; }
`;function jo(e,t){const i=document.createElement("template");i.innerHTML=`<dom-module id="${e}"><template><style>${t}</style></template></dom-module>`,document.head.appendChild(i.content)}jo("vp-shared-styles",ag);jo("vp-button-styles",lg);jo("vp-lockup-styles",cg);Ru(!0);Du(!1);Ou(!0);const dg=["lazy_list_initial_chunk=6","lazy_list_chunk_size=4","lazy_list_max_chunks_per_slice=3","continuation_trigger_margin_px=800","continuation_retry_limit=2","search_suggest_max=10","search_suggest_highlight=true","search_snippet_highlight=true","search_snippet_max_runs=24","search_inline_chapters=true","search_shorts_shelf=true","thumbnail_hover_overlays=true","thumbnail_resume_progress=true","thumbnail_target_width_ratio=1.5","image_lazy_load_margin_px=600","image_fade_in=true","rich_grid_min_item_width=246","rich_grid_max_items_per_row=4","rich_grid_gutter_px=16","horizontal_list_arrow_buttons=true","comments_line_clamp=4","comments_show_creator_heart=true","comments_reply_page_size=10","comments_sort_menu=true","description_collapsed_lines=3","description_linkify=true","description_hashtags=true","watch_related_chips=true","watch_related_lockup_layout=compact","watch_player_chrome=true","watch_player_chapters_bar=true","watch_like_count_animation=false","watch_reuse_page=true","channel_header_banner=true","channel_header_links_count=2","channel_tabs_overflow_menu=true","channel_home_shelves=true","logging_impressions=true","logging_impression_threshold=0.5","logging_batch_size=40","logging_flush_priority=low","logging_checksum=true","logging_interaction_events=true","logging_graft_events=true","navigation_response_cache_size=12","navigation_cache_back_forward=true","navigation_marks=true","network_client_name=WEB_PORTAL","network_client_version=2.20261216.01.00","network_request_compression=false","network_attach_screen_info=true","entity_store_batch_notifications=true","tooltips_enabled=true","menus_lazy_popup=true","accessibility_labels=true","i18n_compact_numbers=true","i18n_relative_dates=true","masthead_voice_button=true","masthead_notifications_count=9","guide_mini_below_px=1312","guide_subscriptions_count=7","experiment_kiosk=false","experiment_new_comment_composer=true","experiment_rounded_thumbnails=true","experiment_compact_metadata=false"].join("&");var Dt,Lt,$t,Nn;class hg{constructor(t){b(this,$t);b(this,Dt,new Map);b(this,Lt,new Map);for(const i of t.split("&")){const n=i.indexOf("=");if(n<=0)throw new Error(`Malformed flag entry "${i}"`);u(this,Dt).set(i.slice(0,n),pg(decodeURIComponent(i.slice(n+1))))}}isEnabled(t){return P(this,$t,Nn).call(this,t)===!0}getNumber(t,i){const n=P(this,$t,Nn).call(this,t);return typeof n=="number"?n:i}getString(t,i){const n=P(this,$t,Nn).call(this,t);return n===void 0?i:String(n)}override(t,i){u(this,Dt).set(t,i)}get readCounts(){return u(this,Lt)}}Dt=new WeakMap,Lt=new WeakMap,$t=new WeakSet,Nn=function(t){return u(this,Lt).set(t,(u(this,Lt).get(t)??0)+1),u(this,Dt).get(t)};function pg(e){return e==="true"?!0:e==="false"?!1:/^-?\d+(\.\d+)?$/.test(e)?Number(e):e}const S=new hg(dg);var Pe,at,Ht,zt,Gi,Wi,Fr,qi,Br;class ug{constructor(){b(this,Wi);b(this,qi);b(this,Pe,new Map);b(this,at,new Map);b(this,Ht,new Set);b(this,zt,!1);b(this,Gi,0)}get(t){var i;return((i=u(this,Pe).get(t))==null?void 0:i.payload)??null}getType(t){var i;return((i=u(this,Pe).get(t))==null?void 0:i.type)??null}get version(){return u(this,Gi)}applyMutations(t){for(const i of t){if(!i.key)throw new Error("Entity mutation without a key");const n=u(this,Pe).get(i.key);if(i.delete){n&&(u(this,Pe).delete(i.key),P(this,Wi,Fr).call(this,i.key));continue}n&&fg(n.payload,i.payload)||(u(this,Pe).set(i.key,{type:i.type,payload:Object.freeze({...i.payload})}),P(this,Wi,Fr).call(this,i.key))}}update(t,i){const n=u(this,Pe).get(t);if(!n)throw new Error(`No entity ${t}`);const s=i(n.payload);this.applyMutations([{key:t,type:n.type,payload:s}])}subscribe(t,i){let n=u(this,at).get(t);return n||(n=new Set,u(this,at).set(t,n)),n.add(i),()=>{n.delete(i),n.size||u(this,at).delete(t)}}}Pe=new WeakMap,at=new WeakMap,Ht=new WeakMap,zt=new WeakMap,Gi=new WeakMap,Wi=new WeakSet,Fr=function(t){if(M(this,Gi)._++,u(this,Ht).add(t),!S.isEnabled("entity_store_batch_notifications")){P(this,qi,Br).call(this);return}u(this,zt)||(D(this,zt,!0),queueMicrotask(()=>P(this,qi,Br).call(this)))},qi=new WeakSet,Br=function(){D(this,zt,!1);const t=[...u(this,Ht)];u(this,Ht).clear();for(const i of t){const n=u(this,at).get(i);if(!n)continue;const s=this.get(i);for(const r of[...n])r(s,i)}};function fg(e,t){const i=Object.keys(e);if(i.length!==Object.keys(t).length)return!1;for(const n of i)if(e[n]!==t[n])return!1;return!0}const xe=new ug,Ws=0,mg=1,Cl=2,gg=5;var Q,k,Ne,Qe;class _g{constructor(){b(this,Ne);b(this,Q,new Uint8Array(256));b(this,k,0)}get length(){return u(this,k)}byte(t){P(this,Ne,Qe).call(this,1),u(this,Q)[M(this,k)._++]=t}varint(t){let i=t>>>0,n=Math.floor(t/4294967296);for(P(this,Ne,Qe).call(this,10);n>0||i>127;)u(this,Q)[M(this,k)._++]=i&127|128,i=i>>>7|(n&127)<<25,n>>>=7;u(this,Q)[M(this,k)._++]=i}zigzag(t){this.varint(t>=0?t*2:-t*2-1)}fixed32(t){P(this,Ne,Qe).call(this,4);const i=u(this,Q);i[M(this,k)._++]=t&255,i[M(this,k)._++]=t>>>8&255,i[M(this,k)._++]=t>>>16&255,i[M(this,k)._++]=t>>>24&255}double(t){P(this,Ne,Qe).call(this,8),new DataView(u(this,Q).buffer).setFloat64(u(this,k),t,!0),D(this,k,u(this,k)+8)}tag(t,i){this.varint(t<<3|i)}string(t){const i=u(this,k);P(this,Ne,Qe).call(this,t.length*3+5);let n=0;for(let r=0;r<t.length;r++){const o=t.charCodeAt(r);o<128?n+=1:o<2048?n+=2:o>=55296&&o<=56319?(n+=4,r++):n+=3}this.varint(n);const s=u(this,Q);for(let r=0;r<t.length;r++){let o=t.charCodeAt(r);o<128?s[M(this,k)._++]=o:o<2048?(s[M(this,k)._++]=192|o>>6,s[M(this,k)._++]=128|o&63):o>=55296&&o<=56319?(o=65536+(o-55296<<10)+(t.charCodeAt(++r)-56320),s[M(this,k)._++]=240|o>>18,s[M(this,k)._++]=128|o>>12&63,s[M(this,k)._++]=128|o>>6&63,s[M(this,k)._++]=128|o&63):(s[M(this,k)._++]=224|o>>12,s[M(this,k)._++]=128|o>>6&63,s[M(this,k)._++]=128|o&63)}return u(this,k)-i}bytes(t){this.varint(t.length),P(this,Ne,Qe).call(this,t.length),u(this,Q).set(t,u(this,k)),D(this,k,u(this,k)+t.length)}finish(){return u(this,Q).slice(0,u(this,k))}}Q=new WeakMap,k=new WeakMap,Ne=new WeakSet,Qe=function(t){if(u(this,k)+t<=u(this,Q).length)return;let i=u(this,Q).length*2;for(;i<u(this,k)+t;)i*=2;const n=new Uint8Array(i);n.set(u(this,Q).subarray(0,u(this,k))),D(this,Q,n)};function Ud(e,t,i=new _g){for(const n in e){const s=t[n];if(s==null)continue;const[r,o]=e[n];if(Array.isArray(o))for(const a of s)Tl(i,r,o[0],a);else Tl(i,r,o,s)}return i}function Tl(e,t,i,n){switch(i){case"uint":e.tag(t,Ws),e.varint(n);break;case"sint":e.tag(t,Ws),e.zigzag(n);break;case"bool":e.tag(t,Ws),e.byte(n?1:0);break;case"string":e.tag(t,Cl),e.string(String(n));break;case"double":e.tag(t,mg),e.double(n);break;case"fixed32":e.tag(t,gg),e.fixed32(n);break;default:{if(typeof i!="object")throw new Error(`Unknown field type ${i}`);e.tag(t,Cl),e.bytes(Ud(i,n).finish())}}}const Ce="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function yg(e){let t="",i=0;for(;i+2<e.length;i+=3){const s=e[i]<<16|e[i+1]<<8|e[i+2];t+=Ce[s>>18]+Ce[s>>12&63]+Ce[s>>6&63]+Ce[s&63]}const n=e.length-i;if(n===1){const s=e[i]<<16;t+=Ce[s>>18]+Ce[s>>12&63]}else if(n===2){const s=e[i]<<16|e[i+1]<<8;t+=Ce[s>>18]+Ce[s>>12&63]+Ce[s>>6&63]}return t}const we=Object.freeze({IMMEDIATE:0,HIGH:1,NORMAL:2,LOW:3,IDLE:4}),vg=["immediate","high","normal","low","idle"];class bg{constructor(t,i,n,s){this.id=t,this.callback=i,this.priority=n,this.label=s,this.cancelled=!1}}var Ft,lt,ss,ct,Bt,Ut,jt,_e,Ji,Ur,Yi,jr,rs,jd,os,Vd;class wg{constructor({sliceBudget:t=8}={}){b(this,Ji);b(this,Yi);b(this,rs);b(this,os);b(this,Ft,vg.map(()=>[]));b(this,lt,new Map);b(this,ss,1);b(this,ct,null);b(this,Bt,!1);b(this,Ut,[]);b(this,jt,!1);b(this,_e,{slices:0,jobs:0,cancelled:0,longestSlice:0,byLabel:new Map});this.sliceBudget=t}addJob(t,i=we.NORMAL,n="anonymous"){if(typeof t!="function")throw new TypeError("Scheduler jobs must be functions");const s=new bg(M(this,ss)._++,t,i,n);return u(this,Ft)[i].push(s),u(this,lt).set(s.id,s),P(this,Ji,Ur).call(this),s.id}cancelJob(t){const i=u(this,lt).get(t);return i?(i.cancelled=!0,u(this,lt).delete(t),u(this,_e).cancelled++,!0):!1}hasPendingJobs(t=we.IDLE){for(let i=0;i<=t;i++)for(const n of u(this,Ft)[i])if(!n.cancelled)return!0;return!1}whenIdle(){return!u(this,jt)&&!this.hasPendingJobs()?Promise.resolve():new Promise(t=>u(this,Ut).push(t))}get stats(){return u(this,_e)}}Ft=new WeakMap,lt=new WeakMap,ss=new WeakMap,ct=new WeakMap,Bt=new WeakMap,Ut=new WeakMap,jt=new WeakMap,_e=new WeakMap,Ji=new WeakSet,Ur=function(){u(this,Bt)||(D(this,Bt,!0),u(this,ct)||(D(this,ct,new MessageChannel),u(this,ct).port1.onmessage=()=>P(this,rs,jd).call(this)),u(this,ct).port2.postMessage(null))},Yi=new WeakSet,jr=function(){for(const t of u(this,Ft))for(;t.length;){const i=t.shift();if(!i.cancelled)return i}return null},rs=new WeakSet,jd=function(){D(this,Bt,!1),D(this,jt,!0);const t=performance.now(),i=t+this.sliceBudget;u(this,_e).slices++;for(let n=P(this,Yi,jr).call(this);n;n=P(this,Yi,jr).call(this)){u(this,lt).delete(n.id),u(this,_e).jobs++,u(this,_e).byLabel.set(n.label,(u(this,_e).byLabel.get(n.label)??0)+1);try{n.callback()}catch(s){Sg(n,s)}if(n.priority>we.IMMEDIATE&&performance.now()>=i)break}D(this,jt,!1),u(this,_e).longestSlice=Math.max(u(this,_e).longestSlice,performance.now()-t),this.hasPendingJobs()?P(this,Ji,Ur).call(this):P(this,os,Vd).call(this)},os=new WeakSet,Vd=function(){const t=u(this,Ut);D(this,Ut,[]);for(const i of t)i()};function Sg(e,t){queueMicrotask(()=>{throw t.message=`[scheduler:${e.label}] ${t.message}`,t})}const he=new wg;let xg=1;class Eg{constructor(t,i,n){this.id=xg++,this.tracking=t,this.type=i,this.parentId=n?n.id:0,this.impressed=!1,this.grafted=!1}}const Cg=(()=>{const e=new Uint32Array(256);for(let t=0;t<256;t++){let i=t;for(let n=0;n<8;n++)i=i&1?3988292384^i>>>1:i>>>1;e[t]=i>>>0}return e})();function Tg(e){let t=4294967295;for(let i=0;i<e.length;i++)t=Cg[(t^e[i])&255]^t>>>8;return(t^4294967295)>>>0}const Pg={veId:[1,"uint"],parentId:[2,"uint"],type:[3,"string"],tracking:[4,"string"]},Ng={sequence:[1,"uint"],clientTime:[2,"uint"],screenCreated:[3,{pageType:[1,"string"],veId:[2,"uint"],tracking:[3,"string"]}],graft:[4,{screenVeId:[1,"uint"],children:[2,[Pg]]}],impressions:[5,[{veId:[1,"uint"],tracking:[2,"string"],ratio:[3,"uint"]}]],interaction:[6,{veId:[1,"uint"],type:[2,"string"],tracking:[3,"string"],kind:[4,"string"],command:[5,"string"]}],timing:[7,{name:[1,"string"],length:[2,"uint"],count:[3,"uint"],bytes:[4,"uint"]}]},kg={clientName:[1,"string"],clientVersion:[2,"string"],screenWidth:[3,"uint"],screenHeight:[4,"uint"],pixelRatio:[5,"double"],experiments:[6,["uint"]]},Ag={client:[1,kg],events:[2,[Ng]],screen:[3,"uint"],batchSequence:[4,"uint"]},Ig=[24004644,24077241,24166867,39325798,51009781,51037344];var ke,Ue,Ae,je,Vt,as,Ve,Ki,Xi,ls,Gd,Ge,Tt;class Og{constructor(){b(this,ls);b(this,Ge);b(this,ke,[]);b(this,Ue,0);b(this,Ae,null);b(this,je,new WeakMap);b(this,Vt,null);b(this,as,0);b(this,Ve,null);b(this,Ki,0);b(this,Xi,0)}setSender(t){D(this,Vt,t)}createVisualElement(t,i,n){return new Eg(t,i,n)}startScreen(t,i){D(this,Ve,i),P(this,Ge,Tt).call(this,{screenCreated:{pageType:t,veId:i.id,tracking:i.tracking}})}graft(t){if(!S.isEnabled("logging_graft_events"))return;const i=[];for(const n of t)!n||n.grafted||(n.grafted=!0,i.push({veId:n.id,parentId:n.parentId,type:n.type,tracking:n.tracking}));i.length&&P(this,Ge,Tt).call(this,{graft:{screenVeId:u(this,Ve)?u(this,Ve).id:0,children:i}})}observeImpressions(t,i){if(!(!i||!S.isEnabled("logging_impressions"))){if(!u(this,Ae)){const n=S.getNumber("logging_impression_threshold",.5);D(this,Ae,new IntersectionObserver(s=>P(this,ls,Gd).call(this,s),{threshold:[0,n]}))}u(this,je).set(t,i),u(this,Ae).observe(t)}}unobserveImpressions(t){u(this,Ae)&&u(this,je).has(t)&&(u(this,Ae).unobserve(t),u(this,je).delete(t))}logInteraction(t,i,n={}){!S.isEnabled("logging_interaction_events")||!t||P(this,Ge,Tt).call(this,{interaction:{veId:t.id,type:t.type,tracking:t.tracking,kind:i,...n}})}logTiming(t,i){P(this,Ge,Tt).call(this,{timing:{name:t,...i}})}get stats(){return{batches:u(this,Ki),bytes:u(this,Xi),queued:u(this,ke).length}}flush(){if(u(this,Ue)&&(he.cancelJob(u(this,Ue)),D(this,Ue,0)),!u(this,ke).length)return;const t=u(this,ke);D(this,ke,[]);const i={client:{clientName:S.getString("network_client_name","WEB"),clientVersion:S.getString("network_client_version","1.0"),screenWidth:window.innerWidth,screenHeight:window.innerHeight,pixelRatio:window.devicePixelRatio||1,experiments:Ig},events:t,screen:u(this,Ve)?u(this,Ve).id:0,batchSequence:++M(this,Ki)._},n=Ud(Ag,i).finish(),s={payload:yg(n),eventCount:t.length};S.isEnabled("logging_checksum")&&(s.checksum=Tg(n)),D(this,Xi,u(this,Xi)+n.length),u(this,Vt)&&u(this,Vt).call(this,s)}}ke=new WeakMap,Ue=new WeakMap,Ae=new WeakMap,je=new WeakMap,Vt=new WeakMap,as=new WeakMap,Ve=new WeakMap,Ki=new WeakMap,Xi=new WeakMap,ls=new WeakSet,Gd=function(t){const i=S.getNumber("logging_impression_threshold",.5),n=[];for(const s of t){const r=u(this,je).get(s.target);!r||r.impressed||s.intersectionRatio<i||(r.impressed=!0,n.push({veId:r.id,tracking:r.tracking,ratio:Math.round(s.intersectionRatio*100)}),u(this,Ae).unobserve(s.target),u(this,je).delete(s.target))}n.length&&P(this,Ge,Tt).call(this,{impressions:n})},Ge=new WeakSet,Tt=function(t){t.sequence=++M(this,as)._,t.clientTime=Math.round(performance.now()),u(this,ke).push(t),u(this,ke).length>=S.getNumber("logging_batch_size",40)?this.flush():u(this,Ue)||D(this,Ue,he.addJob(()=>this.flush(),we.LOW,"logging-flush"))};const L=new Og,Jn=new Map;function Yn(e,t){if(typeof t.appendItems!="function"||typeof t.reloadItems!="function")throw new TypeError(`Target ${e} must implement appendItems() and reloadItems()`);Jn.set(e,t)}function Kn(e,t){Jn.get(e)===t&&Jn.delete(e)}function Mg(e){const t=[];for(const i of e??[]){const[n]=Object.keys(i),{target:s,items:r}=i[n],o=Jn.get(s);if(!o)throw new Error(`No target ${s} for ${n}`);switch(n){case"appendItems":o.appendItems(r);break;case"reloadItems":o.reloadItems(r);break;default:throw new Error(`Unknown action ${n}`)}t.push(s)}return t}function yt(e){let t=e>>>0;const i=()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return{next:i,int(n,s){return n+Math.floor(i()*(s-n+1))},pick(n){return n[Math.floor(i()*n.length)]},chance(n){return i()<n},skewed(n,s,r=3){return Math.round(n+Math.pow(i(),r)*(s-n))},shuffle(n){const s=n.slice();for(let r=s.length-1;r>0;r--){const o=Math.floor(i()*(r+1)),a=s[r];s[r]=s[o],s[o]=a}return s}}}function R(e,t=2166136261){let i=t>>>0;for(let n=0;n<e.length;n++)i^=e.charCodeAt(n),i=Math.imul(i,16777619)>>>0;return i}const Rg="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";function Fi(e,t=11){const i=yt(e);let n="";for(let s=0;s<t;s++)n+=Rg[i.int(0,63)];return n}const Vo=[["#1b2a49","#465881","#c9d1d3","#f7a072","#eddea4"],["#2d3047","#93b7be","#e0ca3c","#a799b7","#048a81"],["#0b3954","#087e8b","#bfd7ea","#ff5a5f","#c81d25"],["#3d315b","#444b6e","#708b75","#9ab87a","#f8f991"],["#22223b","#4a4e69","#9a8c98","#c9ada7","#f2e9e4"],["#264653","#2a9d8f","#e9c46a","#f4a261","#e76f51"],["#003049","#d62828","#f77f00","#fcbf49","#eae2b7"],["#5f0f40","#9a031e","#fb8b24","#e36414","#0f4c5c"],["#1a535c","#4ecdc4","#f7fff7","#ff6b6b","#ffe66d"],["#2b2d42","#8d99ae","#edf2f4","#ef233c","#d90429"],["#283618","#606c38","#fefae0","#dda15e","#bc6c25"],["#10002b","#3c096c","#7b2cbf","#c77dff","#e0aaff"]];function Go(e){return URL.createObjectURL(new Blob([e],{type:"image/svg+xml"}))}function Dg(e,t,i,n){const s=e.pick(t),r=(.35+e.next()*.6).toFixed(2),o=Math.round(e.next()*i),a=Math.round(e.next()*n);switch(e.int(0,3)){case 0:return`<circle cx="${o}" cy="${a}" r="${e.int(12,n/2)}" fill="${s}" fill-opacity="${r}"/>`;case 1:return`<rect x="${o-40}" y="${a-30}" width="${e.int(30,140)}" height="${e.int(20,90)}" rx="${e.int(0,16)}" fill="${s}" fill-opacity="${r}" transform="rotate(${e.int(-35,35)} ${o} ${a})"/>`;case 2:{const l=[];for(let c=0;c<3;c++)l.push(`${Math.round(o+(e.next()-.5)*160)},${Math.round(a+(e.next()-.5)*120)}`);return`<polygon points="${l.join(" ")}" fill="${s}" fill-opacity="${r}"/>`}default:return`<path d="M0 ${a} Q ${i/2} ${a-e.int(-60,60)} ${i} ${a+e.int(-30,30)} L ${i} ${n} L 0 ${n} Z" fill="${s}" fill-opacity="${r}"/>`}}function Lg(e){const t=yt(e),i=t.pick(Vo),n=320,s=180,r=[],o=t.int(4,8);for(let l=0;l<o;l++)r.push(Dg(t,i,n,s));const a=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${s}" width="${n}" height="${s}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${i[0]}"/><stop offset="1" stop-color="${i[1]}"/></linearGradient></defs><rect width="${n}" height="${s}" fill="url(#g)"/>${r.join("")}</svg>`;return Go(a)}function Wd(e,t){const i=yt(e),n=i.pick(Vo),s=n[i.int(0,2)],r=n[4],o=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 88" width="88" height="88"><rect width="88" height="88" fill="${s}"/><circle cx="${i.int(10,78)}" cy="${i.int(10,78)}" r="${i.int(18,40)}" fill="${n[3]}" fill-opacity="0.45"/><text x="44" y="56" font-family="sans-serif" font-size="34" font-weight="600" text-anchor="middle" fill="${r}">${t}</text></svg>`;return Go(o)}function $g(e){const t=yt(e),i=t.pick(Vo),n=1060,s=175,r=[];for(let a=0;a<4;a++){const l=40+a*35;r.push(`<path d="M0 ${l} C ${n*.25} ${l-t.int(20,60)}, ${n*.5} ${l+t.int(20,60)}, ${n} ${l-t.int(0,30)} L ${n} ${s} L 0 ${s} Z" fill="${i[a+1]}" fill-opacity="${(.5+a*.1).toFixed(1)}"/>`)}const o=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${s}" width="${n}" height="${s}"><rect width="${n}" height="${s}" fill="${i[0]}"/>${r.join("")}</svg>`;return Go(o)}const Zt=[{id:"coffee",label:"Coffee",things:["espresso machine","grinder","pour over","milk frother","home espresso setup","tamper","moka pot","latte art","cold brew","flat white","burr set","portafilter"],verbs:["dial in","upgrade","clean","calibrate","compare","rebuild"],adjectives:["budget","single dose","manual","dual boiler","compact","flow profiling"],channelWords:["Crema","Roast","Bean","Burr","Shot","Bloom"]},{id:"woodwork",label:"Woodworking",things:["workbench","dovetail joint","hand plane","router table","cutting board","chisel set","shop vacuum","walnut table","bookshelf","tool chest"],verbs:["build","restore","sharpen","finish","design","flatten"],adjectives:["hand tool","small shop","Japanese","reclaimed","weekend","beginner"],channelWords:["Grain","Joinery","Sawdust","Bench","Timber","Shavings"]},{id:"homelab",label:"Home lab",things:["home server","network rack","mini PC","NAS build","mesh network","router firmware","media server","backup strategy","smart plug","solar battery"],verbs:["set up","automate","benchmark","migrate","secure","monitor"],adjectives:["low power","silent","fanless","rack mounted","budget","overkill"],channelWords:["Packet","Rack","Kernel","Uptime","Subnet","Daemon"]},{id:"cycling",label:"Cycling",things:["gravel bike","bike fit","tubeless tyres","chain wax","bikepacking bags","power meter","wheelset","rain jacket","commuter bike","touring route"],verbs:["ride","service","pack","test","fix","train with"],adjectives:["lightweight","all season","steel","carbon","long distance","urban"],channelWords:["Cadence","Spoke","Gravel","Climb","Pedal","Draft"]},{id:"cooking",label:"Cooking",things:["sourdough starter","cast iron pan","weeknight curry","ramen broth","knife skills","meal prep","fermented hot sauce","pizza dough","dumplings","stock pot"],verbs:["cook","season","prep","bake","ferment","plate"],adjectives:["one pot","30 minute","restaurant style","vegetarian","slow cooked","crispy"],channelWords:["Pantry","Skillet","Simmer","Crumb","Saucepan","Brine"]},{id:"photo",label:"Photography",things:["prime lens","film camera","street photography","light meter","camera bag","night sky","portrait lighting","photo editing","tripod","darkroom"],verbs:["shoot","edit","scan","develop","frame","review"],adjectives:["manual focus","vintage","full frame","pocketable","medium format","available light"],channelWords:["Aperture","Shutter","Exposure","Grain","Lens","Frame"]},{id:"garden",label:"Gardening",things:["raised bed","compost bin","tomato plants","drip irrigation","seed starting","herb garden","fruit tree","greenhouse","pollinator patch","potting soil"],verbs:["grow","plant","prune","water","harvest","propagate"],adjectives:["no dig","small space","balcony","organic","low maintenance","native"],channelWords:["Sprout","Loam","Trellis","Mulch","Seedling","Orchard"]},{id:"space",label:"Space",things:["telescope","lunar landing","planet transit","star tracker","rocket engine","space station","meteor shower","comet","orbital mechanics","eclipse"],verbs:["observe","explain","track","photograph","simulate","launch"],adjectives:["backyard","deep sky","reusable","low orbit","amateur","interplanetary"],channelWords:["Orbit","Apogee","Nebula","Parsec","Zenith","Payload"]},{id:"music",label:"Music",things:["chord progression","synth patch","drum groove","bass line","home studio","guitar pedal","mixing desk","vocal take","ear training","piano voicing"],verbs:["play","record","mix","practice","arrange","jam"],adjectives:["lo-fi","analog","modular","acoustic","jazz","minimal"],channelWords:["Chord","Tempo","Groove","Octave","Fader","Riff"]},{id:"retro",label:"Retro computing",things:["8-bit computer","floppy drive","CRT monitor","sound card","keyboard restoration","game cartridge","BASIC program","capacitor replacement","disk image","arcade cabinet"],verbs:["restore","repair","program","recap","boot","archive"],adjectives:["forgotten","rare","beige","home built","untested","mint condition"],channelWords:["Pixel","Sprite","Byte","Phosphor","Cassette","Bitplane"]},{id:"running",label:"Running",things:["marathon plan","trail shoes","tempo run","running form","race day","recovery week","hill repeats","GPS watch","hydration vest","ultra race"],verbs:["train for","run","pace","recover from","review","finish"],adjectives:["sub three hour","first","beginner","winter","mountain","easy"],channelWords:["Stride","Pace","Trail","Split","Tempo","Mile"]},{id:"chess",label:"Chess",things:["opening repertoire","endgame study","blitz game","tournament","puzzle rush","rook endgame","gambit","middlegame plan","simul","classical game"],verbs:["analyse","play","study","explain","annotate","prepare"],adjectives:["aggressive","positional","beginner friendly","tricky","sharp","classic"],channelWords:["Gambit","Rook","Tempo","Castle","Endgame","Fianchetto"]}],Hg=["I tried every {adjective} {thing} so you don't have to","{Thing} vs {thing2}: which one should you buy?","How to {verb} a {thing} in 10 minutes","The {adjective} {thing} guide nobody asked for","{count} mistakes everyone makes with their {thing}","Why my {thing} costs less than yours","A week with a {adjective} {thing}","Can you {verb} a {thing} on a budget?","{Thing} explained in plain words","Building the perfect {adjective} {thing} (part {part})","Don't {verb} your {thing} before watching this","Testing {count} {thing}s side by side","My {adjective} {thing} after one year","Everything I learned trying to {verb} a {thing}","{Thing} tier list ({year} edition)","The quiet upgrade: a {adjective} {thing}","Beginner to confident: {verb} a {thing}","Is the {adjective} {thing} worth it?"],zg=["Lab","Works","Corner","Notes","Club","Studio","Weekly","Journal","Workshop","Collective","Diaries","School"],Fg=["Ada","Bao","Carmen","Dmitri","Efua","Farid","Greta","Hiro","Ines","Jonah","Kalani","Leila","Mateo","Nadia","Oskar","Priya","Quinn","Rafael","Sana","Tomas","Uma","Viktor","Wen","Ximena","Yusuf","Zofia","Amara","Bruno","Chloe","Deniz","Elif","Felix","Gwen","Hamid","Ilse","Jun"],Bg=["river","stone","field","brook","maple","north","harbor","ember","willow","summit","cedar","meadow","pine","falcon","coral","atlas"],qd=["In this video we take a long look at the {thing} and whether it holds up after daily use.","I bought it with my own money and nobody paid for this review.","We start with the basics and work up to the details most people skip.","If you are new to {topic}, the first few minutes cover everything you need.","Thanks to everyone in the comments who suggested this one.","The measurements are in the pinned comment if you want to repeat the test.","Part {part} of the series is linked at the end.","Let me know what I should {verb} next.","This took three weekends, two trips to the store and one small disaster.","Timestamps are below so you can jump to the part you care about.","Everything shown here is my own setup, so your results may differ.","No affiliate links, just things I actually use."],Ug=["This is exactly the video I needed before buying a {thing}.","The part at {time} made it finally click for me.","I have been doing this wrong for years, thank you.","Can you do a follow up on the {adjective} version?","Mine arrived yesterday and I already tried the tip about the {thing}.","The editing on this channel keeps getting better.","Honest reviews like this are rare, subscribed.","Watching this at 2am instead of sleeping, no regrets.","I disagree about the {thing}, but the rest is spot on.","Could you share the settings you used at {time}?","Five years of {topic} and I still learned something.","The comparison table would make a great pinned comment.","My partner thinks I have a {thing} problem. They are right.","This deserves way more views.","Tried it this morning and it works, thanks!","Anyone else here after the last video?","The sound of that {thing} is so satisfying.","Please never stop making these.","Saving this for the weekend.","Clear, calm and to the point. Perfect."],jg=["Same here!","Totally agree with this.","It is at {time} if anyone is looking.","I think the {adjective} one is better value.","Ha, my {thing} too.","Good question, I would like to know as well.","This comment deserves more likes.","Thanks for pointing that out.","You can find it in the description.","Mine did the same thing at first."],Vg=["howto","review","diy","beginner","tutorial","explained","budget","upgrade","weekend","setup","comparison","tips"],qs=["Intro","Unboxing","First impressions","Setup","The test","Results","What I would change","Price and value","Verdict","Bonus round","Q and A","Outro"],Gg=[{title:null,entries:[["home","Discover"],["shorts","Clips"],["subscriptions","Following"]]},{title:"Library",entries:[["history","Recent"],["playlists","Collections"],["watch-later","Saved"],["liked","Appreciated"]]},{title:"Browse",entries:[["trending","Rising"],["music","Music"],["gaming","Games"],["news","News"],["sports","Sports"],["learning","Learn"]]},{title:"More",entries:[["settings","Preferences"],["report","Reports"],["help","Help center"],["feedback","Share feedback"]]}],Wg=178e7,qg=44,Jg=4,Yg=10,Kg=96,Xg=360,Vr=140;function Wo(e){return e.charAt(0).toUpperCase()+e.slice(1)}function Bi(e,t,i,n={}){return e.replace(/\{(\w+)\}/g,(s,r)=>{switch(r){case"thing":return t.pick(i.things);case"Thing":return Wo(t.pick(i.things));case"thing2":return t.pick(i.things);case"verb":return t.pick(i.verbs);case"adjective":return t.pick(i.adjectives);case"topic":return i.label.toLowerCase();case"count":return String(t.int(3,12));case"part":return String(t.int(2,6));case"year":return String(2020+t.int(0,6));case"time":return`${t.int(1,14)}:${String(t.int(0,59)).padStart(2,"0")}`;default:return n[r]??s}})}function Xn(e){return e.toLowerCase().split(/[^a-z0-9]+/).filter(t=>t.length>1)}function Qg(){const e=[];for(let t=0;t<Kg;t++)e.push(Lg(R(`thumb-${t}`)));return e}function Jd(e){const t=e.split(/\s+/).filter(Boolean);return(t[0][0]+(t[1]?t[1][0]:"")).toUpperCase()}function Zg(e){const t=[];for(const i of Zt){const n=e.shuffle(i.channelWords);for(let s=0;s<Jg;s++){const r=`${n[s]} ${e.pick(zg)}`,o=R(`channel-${i.id}-${s}`),a=yt(o);t.push({id:`UC${Fi(o,22)}`,name:r,handle:`@${r.toLowerCase().replace(/[^a-z0-9]/g,"")}`,topicId:i.id,subscribers:e.skewed(1200,48e5,2.4),verified:e.chance(.45),avatar:Wd(o,Jd(r)),banner:$g(o^1540483477),joinedSecondsAgo:e.int(2,14)*31536e3,description:[0,1,2].map(()=>Bi(e.pick(qd),a,i)).join(" "),links:[{title:"Shop",host:`${r.toLowerCase().replace(/[^a-z]/g,"")}.example`},{title:"Newsletter",host:"letters.example"},{title:"Community",host:"forum.example"}].slice(0,e.int(1,3)),videoIds:[],shortIds:[]})}}return t}function e_(e,t){const i=[],n=e.int(2,5);for(let s=0;s<n;s++){const r=[],o=e.int(1,3);for(let a=0;a<o;a++)r.push(Bi(e.pick(qd),e,t));i.push(r.join(" "))}return i}function t_(e,t){if(t<240||!e.chance(.6))return[];const i=Math.min(qs.length,e.int(4,9)),n=[{title:qs[0],start:0}],s=Math.floor(t/i);for(let r=1;r<i;r++)n.push({title:qs[r],start:r*s+e.int(-s/4,s/4)});return n}function i_(e,t,i){const n=[],s=[];for(const r of Zt){const o=t.filter(a=>a.topicId===r.id);for(let a=0;a<qg;a++){const l=R(`video-${r.id}-${a}`),c=o[a%o.length],d=e.chance(.15)?e.int(3600,9e3):e.int(95,2400),p=e.skewed(80,98e5,3),f={id:Fi(l),topicId:r.id,channelId:c.id,title:Bi(e.pick(Hg),e,r),duration:d,views:p,likes:Math.round(p*(.01+e.next()*.05)),commentCount:Math.round(p*(5e-4+e.next()*.003))+24,ageSeconds:e.skewed(3600,6*31536e3,2.2),description:e_(e,r),chapters:t_(e,d),hashtags:e.shuffle(Vg).slice(0,e.int(0,3)),thumbnail:i[l%i.length],quality:e.pick(["4K","HD","HD","HD",null]),captions:e.chance(.4),isNew:!1,tags:e.shuffle(r.things).slice(0,4)};f.isNew=f.ageSeconds<7*86400,f.tokens=new Set(Xn(`${f.title} ${f.tags.join(" ")} ${r.label} ${c.name}`)),c.videoIds.push(f.id),n.push(f)}for(let a=0;a<Yg;a++){const l=R(`short-${r.id}-${a}`),c=o[a%o.length],d={id:Fi(l),topicId:r.id,channelId:c.id,title:`${Wo(e.pick(r.adjectives))} ${e.pick(r.things)} in ${e.int(15,59)} seconds`,views:e.skewed(500,22e6,2.5),thumbnail:i[(l>>>3)%i.length]};d.tokens=new Set(Xn(`${d.title} ${r.label}`)),c.shortIds.push(d.id),s.push(d)}}return{videos:n,shorts:s}}function n_(e){const t=[];for(let i=0;i<Vr;i++){const n=e.pick(Fg),s=e.pick(Bg),r=`${n} ${Wo(s)}`,o=R(`user-${i}`);t.push({id:`user-${i}`,name:r,handle:`@${n.toLowerCase()}${s}${e.int(1,999)}`,avatar:Wd(o,Jd(r))})}return t}function s_(e){const t=[];for(let i=0;i<Xg;i++){const n=Zt[i%Zt.length],s=e.chance(.25)?e.int(3,7):e.int(1,2),r=[];for(let a=0;a<s;a++)r.push(Bi(e.pick(Ug),e,n));const o=e.chance(.45)?e.skewed(1,40,2):0;t.push({text:r.join(" "),likes:e.skewed(0,24e3,4),replyCount:o,ageSeconds:e.skewed(600,2*31536e3,2),edited:e.chance(.08),hearted:e.chance(.1),userIndex:e.int(0,Vr-1),replies:Array.from({length:Math.min(o,12)},()=>({text:Bi(e.pick(jg),e,n),likes:e.skewed(0,900,4),ageSeconds:e.skewed(300,31536e3,2),userIndex:e.int(0,Vr-1)}))})}return t}function r_(e){const t=new Map,i=(n,s)=>t.set(n,(t.get(n)??0)+s);for(const n of Zt)for(const s of n.things){i(s,30);for(const r of n.adjectives)i(`${r} ${s}`.toLowerCase(),4);for(const r of n.verbs)i(`how to ${r} a ${s}`,3);i(`${s} review`,8),i(`${s} for beginners`,6),i(`best ${s}`,10);for(const r of["on a budget","tour","upgrade","mistakes","small kitchen","cleaning routine","under 500","vs cafe"])i(`${s} ${r}`,2+r.length%5)}for(const n of e)i(n.title.toLowerCase().replace(/[^a-z0-9 ]/g,""),1+Math.log10(n.views));return[...t.entries()].map(([n,s])=>({text:n,weight:s})).sort(o_)}function o_(e,t){return e.text<t.text?-1:e.text>t.text?1:0}function a_(){const e=yt(24301),t=Qg(),i=Zg(e),{videos:n,shorts:s}=i_(e,i,t),r=n_(e),o=s_(e);return{topics:Zt,channels:i,channelsById:new Map(i.map(a=>[a.id,a])),videos:n,videosById:new Map(n.map(a=>[a.id,a])),shorts:s,users:r,comments:o,suggestionTerms:r_(n)}}const Pl=new Map;function vt(e,t){let i=Pl.get(e);return i===void 0&&(i=JSON.stringify(t()),Pl.set(e,i)),i}function I(e){return`CA${Fi(R(e),22)}`}let ei=new Set;function Yd(){const e=ei;return ei=new Set,e}function l_(e){const t=R(e);return{key:`video:${e}`,type:"videoState",payload:{watchLater:!1,queued:!1,progress:t%7===0?10+t%80:0}}}const _s=new Intl.NumberFormat("en-US");function Ui(e){return{simpleText:e}}function Kd(e){return Ui(`${_s.format(e)} views`)}function qo(e){const t=[["year",31536e3],["month",2592e3],["week",604800],["day",86400],["hour",3600],["minute",60]];for(const[i,n]of t)if(e>=n){const s=Math.floor(e/n);return Ui(`${s} ${i}${s===1?"":"s"} ago`)}return Ui("just now")}function Jo(e){const t=Math.floor(e/3600),i=Math.floor(e%3600/60),n=String(e%60).padStart(2,"0");return Ui(t?`${t}:${String(i).padStart(2,"0")}:${n}`:`${i}:${n}`)}function $e(e,t){return t==="portrait"?[{url:e,width:135,height:240},{url:e,width:270,height:480},{url:e,width:405,height:720}]:t==="square"?[{url:e,width:48,height:48},{url:e,width:88,height:88},{url:e,width:176,height:176}]:[{url:e,width:168,height:94},{url:e,width:196,height:110},{url:e,width:246,height:138},{url:e,width:336,height:188},{url:e,width:720,height:404}]}function Yo(e,t){return{tracking:e,visibility:{types:"12"},clientVeSpec:{uiType:t,veCounter:R(e)%1e5},enableDisplayloggerExperiment:!0}}function si(e,t,i,n){return{url:e,pageType:t,rootVe:i,clickTracking:I(`click-${n}`),sendPost:!1}}function Ko(e,t={}){return{navigate:{route:"watch",params:{v:e,...t},meta:{...si(`/watch?v=${e}`,"WATCH",3832,e),playerParams:Fi(R(`pp-${e}`),16),startTimeSeconds:0}}}}function ri(e,t="home"){return{navigate:{route:"channel",params:{id:e,tab:t},meta:{...si(`/channel/${e}/${t}`,"CHANNEL",3611,`${e}-${t}`),canonicalBaseUrl:`/channel/${e}`}}}}function c_(e,t,i){return{signal:{name:e,videoId:t,meta:{...si(null,null,0,`${e}-${t}`),sendPost:!0,apiUrl:i}}}}function Xo(e,t){const i=e.channelsById.get(t);return{channelId:i.id,name:i.name,handle:i.handle,verified:i.verified,badges:i.verified?[{style:"VERIFIED",icon:"verified",tooltip:"Verified",accessibility:{label:"Verified"}}]:[],avatar:{sources:$e(i.avatar,"square")},accessibility:{label:`Go to channel ${i.name}`},onTap:ri(i.id)}}function Xd(e){const t=(i,n,s,r)=>({icon:i,label:n,command:c_(s,e,r),tracking:I(`menu-${s}-${e}`),accessibility:{label:n}});return{items:[t("queue","Play next","addToQueue","/v1/queue/add"),t("clock","Save for later","watchLater","/v1/browse/edit_playlist"),t("bookmark","Add to a collection","saveToPlaylist","/v1/playlist/get_add_to_playlist"),t("download","Keep offline","download","/v1/offline/get_download_action"),t("share","Send to someone","share","/v1/share/get_share_panel"),t("block","Show fewer like this","dismiss","/v1/feedback"),t("flag","Flag","report","/v1/flag/get_form")],accessibility:{label:"Action menu"},tracking:I(`menu-${e}`)}}function d_(e){const t=[];return e.isNew&&t.push({style:"simple",label:"New",tracking:I(`b-new-${e.id}`)}),e.quality==="4K"&&t.push({style:"simple",label:"4K",tracking:I(`b-4k-${e.id}`)}),e.captions&&t.push({style:"simple",label:"CC",tracking:I(`b-cc-${e.id}`),accessibility:{label:"Closed captions"}}),t}function h_(e){const t=[{timeStatus:{seconds:e.duration,text:Jo(e.duration),style:e.duration>3600?"long":"default"}}];return t.push({resumeProgress:{entityKey:`video:${e.id}`}}),t.push({hoverAction:{icon:"clock",label:"Save for later",toggledIcon:"check",toggledLabel:"Saved",entityKey:`video:${e.id}`,field:"watchLater",tracking:I(`ov-wl-${e.id}`)}}),t.push({hoverAction:{icon:"queue",label:"Play next",toggledIcon:"check",toggledLabel:"Up next",entityKey:`video:${e.id}`,field:"queued",tracking:I(`ov-q-${e.id}`)}}),t.push({nowPlaying:{text:"Preview"}}),t}function p_(e,t){const i=e.channelsById.get(t.channelId);return`${t.title} by ${i.name} ${_s.format(t.views)} views ${qo(t.ageSeconds).simpleText} ${Jo(t.duration).simpleText}`}function Qd(e){return{frames:$e(e.thumbnail).slice(0,3),enableHoverPreview:!0,durationMs:3e3}}function Qo(e,t,i){ei.add(t.id);const n=I(`${i}-${t.id}`);return{videoId:t.id,title:{text:t.title,accessibility:{label:p_(e,t)}},views:t.views,viewCountText:Kd(t.views),ageSeconds:t.ageSeconds,publishedTimeText:qo(t.ageSeconds),duration:t.duration,lengthText:Jo(t.duration),badges:d_(t),overlays:h_(t),menu:Xd(t.id),onTap:Ko(t.id),tracking:n,logging:Yo(n,0)}}function Gr(e,t){const i=vt(`videoResult:${t.id}`,()=>({videoResult:{...Qo(e,t,"vr"),thumbnail:{sources:$e(t.thumbnail)},richThumbnail:Qd(t),owner:Xo(e,t.channelId),snippet:{text:t.description[0]},chapters:t.chapters.slice(0,4).map(n=>({title:n.title,start:n.start,thumbnail:{sources:$e(t.thumbnail).slice(0,2)},onTap:Ko(t.id,{t:String(n.start)})})),searchVideoResultEntityKey:`video:${t.id}`}}));return ei.add(t.id),i}function Zd(e,t){const i=vt(`compactVideo:${t.id}`,()=>({compactVideo:{...Qo(e,t,"cv"),thumbnail:{sources:$e(t.thumbnail).slice(0,3)},owner:Xo(e,t.channelId)}}));return ei.add(t.id),i}function ti(e,t,i){const n=vt(`gridVideo:${t.id}:${i}`,()=>({gridVideo:{...Qo(e,t,"gv"),thumbnail:{sources:$e(t.thumbnail)},richThumbnail:Qd(t),owner:i?Xo(e,t.channelId):null}}));return ei.add(t.id),n}function Qn(e,t){return vt(`shortLockup:${t.id}`,()=>({shortLockup:{videoId:t.id,thumbnail:{sources:$e(t.thumbnail,"portrait")},title:{text:t.title,accessibility:{label:`${t.title}, ${_s.format(t.views)} views - play Short`}},views:t.views,viewCountText:Kd(t.views),menu:Xd(t.id),onTap:{navigate:{route:"shorts",params:{id:t.id},meta:si(`/shorts/${t.id}`,"SHORTS",37414,t.id)}},tracking:I(`sl-${t.id}`),logging:Yo(I(`sl-${t.id}`),1)}}))}function Zo(e,t){return vt(`channelResult:${t.id}`,()=>({channelResult:{channelId:t.id,name:t.name,handle:t.handle,verified:t.verified,avatar:{sources:$e(t.avatar,"square")},subscribers:t.subscribers,subscriberCountText:Ui(`${_s.format(t.subscribers)} followers`),videoCount:t.videoIds.length,description:{text:t.description},onTap:ri(t.id),subscribeCommand:{signal:{name:"toggleSubscription",key:`subscription:${t.id}`,meta:si(null,null,0,`sub-${t.id}`)}},tracking:I(`cr-${t.id}`),logging:Yo(I(`cr-${t.id}`),2)}}))}function oi(e,t,i="scroll"){return`{"continuation":{"token":${JSON.stringify(e)},"target":"${t}","trigger":"${i}","tracking":"${I(`cont-${e.slice(-12)}`)}"}}`}function ge(e){return btoa(JSON.stringify(e))}function u_(e){return JSON.parse(atob(e))}function eh(e,t){const i=e.users[t];return{name:i.name,handle:i.handle,avatar:{sources:$e(i.avatar,"square").slice(0,2)},accessibility:{label:i.name},onTap:{navigate:{route:"channel",params:{handle:i.handle,tab:"home"},meta:si(`/${i.handle}`,"CHANNEL",3611,i.id)}}}}function th(e){return qo(e)}const Nl=16,kl=20,Js=20,Ys=30,f_=10,m_=30,g_=20,Ks=12,__=[["all","Everything"],["videos","Videos"],["shorts","Clips"],["recent","Newest"],["long","20+ min"],["popular","Most played"],["live","Streams"]];let Xs=null;function $(){return Xs||(Xs=a_()),Xs}function y_(e,t){return{serverNow:Wg,endpoint:e,visitorData:I(`visitor-${t}`),maxAgeSeconds:0,experimentIds:[24004644,24077241,24166867,39325798,51009781,51037344]}}const Al=new Map;function v_(){const e=[];for(const t of Yd()){let i=Al.get(t);i||(i=JSON.stringify(l_(t)),Al.set(t,i)),e.push(i)}return e}function pe(e,t,i){const n=[`"context":${JSON.stringify(y_(e,t))}`,`"tracking":"${I(`${e}-${t}`)}"`],s=v_();i.entities&&s.push(i.entities.slice(1,-1));for(const[r,o]of Object.entries(i))o!==void 0&&r!=="entities"&&n.push(`"${r}":${o}`);return s.length&&n.push(`"entities":[${s.filter(Boolean).join(",")}]`),`{${n.join(",")}}`}function q(e){return`[${e.join(",")}]`}function b_(e){const t=$().suggestionTerms,i=e.query.toLowerCase().trim(),n=[];if(i.length){let r=0,o=t.length;for(;r<o;){const a=r+o>>>1;t[a].text<i?r=a+1:o=a}for(let a=r;a<t.length&&t[a].text.startsWith(i);a++)n.push(t[a]);if(n.length<Ks){const a=` ${i}`;for(const l of t){if(n.length>=Ks*3)break;l.text.includes(a)&&n.push(l)}}}n.sort((r,o)=>o.weight-r.weight);const s=n.slice(0,Ks).map(r=>({text:r.text,tracking:I(`sg-${r.text}`)}));return pe("suggest",R(i),{query:JSON.stringify(e.query),suggestions:JSON.stringify(s)})}const Il=new Map;function Wr(e,t){const i=`${e}\0${t}`;let n=Il.get(i);return n||(n=S_(e,t),Il.set(i,n)),n}let wn=null;function ih(){if(wn)return wn;const e=new Map;for(const t of $().videos)for(const i of t.tokens){let n=e.get(i);n||(n=[],e.set(i,n)),n.push(t)}return wn={postings:e,tokens:[...e.keys()].sort()},wn}function w_(e,t){let i=0,n=e.tokens.length;for(;i<n;){const r=i+n>>>1;e.tokens[r]<t?i=r+1:n=r}const s=[];for(let r=i;r<e.tokens.length&&e.tokens[r].startsWith(t);r++)s.push(e.tokens[r]);return s}function S_(e,t){const{videos:i}=$(),n=ih(),s=new Map;for(const o of Xn(e)){for(const a of n.postings.get(o)??[])s.set(a,(s.get(a)??0)+10);for(const a of w_(n,o))if(a!==o)for(const l of n.postings.get(a))s.set(l,(s.get(l)??0)+3)}const r=i.map(o=>({video:o,score:(s.get(o)??R(o.id+e)%100/100)+Math.log10(o.views+10)}));switch(t){case"recent":r.sort((o,a)=>o.video.ageSeconds-a.video.ageSeconds||a.score-o.score);break;case"long":return r.filter(o=>o.video.duration>1200).sort((o,a)=>a.score-o.score);case"popular":r.sort((o,a)=>a.video.views-o.video.views);break;default:r.sort((o,a)=>a.score-o.score)}return r}function Ol(e){const{shorts:t}=$(),i=Xn(e);return t.map(n=>({short:n,score:i.reduce((s,r)=>s+(n.tokens.has(r)?1:0),0)+Math.log10(n.views)/10})).sort((n,s)=>s.score-n.score).map(n=>n.short)}function nh(e,t,i){const n=$(),s=Wr(e,t),r=i+(i===0?Nl:kl),o=s.slice(i,r),a=[];if(i===0&&(t==="all"||t==="popular")){const l=n.channelsById.get(s[0].video.channelId);a.push(Zo(n,l))}if(o.forEach((l,c)=>{if(a.push(Gr(n,l.video)),t==="all"&&c===4){const d=i===0?0:6+(i-Nl)/kl*6,p=Ol(e).slice(d,d+6);a.push(`{"shortsShelf":{"title":"Clips","items":${q(p.map(f=>Qn(n,f)))},"tracking":"${I(`ss-${e}-${i}`)}"}}`)}if(t!=="shorts"&&c===9&&i===0){const d=s.slice(60,64).map(p=>Gr(n,p.video));a.push(`{"verticalShelf":{"title":"More like this","collapsedCount":2,"items":${q(d)},"tracking":"${I(`vs-${e}`)}"}}`)}}),t==="shorts"){const l=Ol(e).slice(i/2,i/2+12);a.splice(0,a.length,`{"shortsShelf":{"title":"Clips","layout":"grid","items":${q(l.map(c=>Qn(n,c)))},"tracking":"${I(`ssg-${e}-${i}`)}"}}`)}return r<s.length&&a.push(oi(ge({kind:"search",query:e,filter:t,offset:r}),"search-results")),a}function sh(e,t){return __.map(([i,n])=>({id:i,label:n,selected:i===t,command:{reload:{target:"search-results",token:ge({kind:"search",query:e,filter:i,offset:0,reload:!0})}}}))}function x_(e){const t=e.filter??"all",i=Wr(e.query,t);return pe("search",R(e.query+t),{query:JSON.stringify(e.query),estimatedResults:String(i.length*3917),header:JSON.stringify({chips:sh(e.query,t)}),contents:`{"sections":[{"itemSection":{"target":"search-results","items":${q(nh(e.query,t,0))}}}]}`,refinements:JSON.stringify(Wr(e.query,"popular").slice(0,6).map(n=>n.video.tags[0]))})}const Ml=new Map;function E_(e,t){const i=`${e.id}\0${t}`;let n=Ml.get(i);return n||(n=C_(e,t),Ml.set(i,n)),n}function C_(e,t){const i=$(),n=R(e.id+t),r=i.videos.filter(o=>o.id!==e.id&&(o.topicId===e.topicId||(R(o.id)^n)%5===0)).map(o=>{let a=(R(o.id)^n)%1e3;return o.topicId===e.topicId&&(a+=4e3),o.channelId===e.channelId&&(a+=t==="channel"?1e5:1500),t==="recent"&&(a=1e6-o.ageSeconds/100),{other:o,score:a}});return r.sort((o,a)=>a.score-o.score),r.map(o=>o.other)}function rh(e,t,i){const n=$(),s=E_(e,t).slice(i,i+Js).map(r=>Zd(n,r));return i+Js<80&&s.push(oi(ge({kind:"related",videoId:e.id,filter:t,offset:i+Js}),"related-items","button")),s}function T_(e){const t=$().channelsById.get(e.channelId);return[["all","Up next"],["channel",`More from ${t.name}`],["topic","Same topic"],["recent","Newest"],["watched","Seen"]].map(([i,n])=>({id:i,label:n,selected:i==="all",command:{reload:{target:"related-items",token:ge({kind:"related",videoId:e.id,filter:i,offset:0,reload:!0})}}}))}function P_(e){const t=$(),i=t.videosById.get(e.videoId),n=t.channelsById.get(i.channelId),s={videoId:i.id,title:{text:i.title},views:i.views,ageSeconds:i.ageSeconds,hashtags:i.hashtags,badges:i.quality?[{style:"simple",label:i.quality}]:[],owner:{channelId:n.id,name:n.name,handle:n.handle,verified:n.verified,subscribers:n.subscribers,avatar:{sources:[{url:n.avatar,width:48,height:48},{url:n.avatar,width:88,height:88}]},onTap:ri(n.id)},actions:[{id:"like",kind:"like",entityKey:`like:${i.id}`},{id:"save",kind:"button",icon:"bookmark",label:"Keep",command:{signal:{name:"saveToPlaylist",videoId:i.id}}},{id:"share",kind:"button",icon:"share",label:"Send",command:{signal:{name:"share",videoId:i.id}}},{id:"clip",kind:"button",icon:"scissors",label:"Cut a clip",command:{signal:{name:"clip",videoId:i.id}}},{id:"download",kind:"button",icon:"download",label:"Offline",command:{signal:{name:"download",videoId:i.id}}}],description:{paragraphs:i.description,chapters:i.chapters,tags:i.tags,links:n.links},tracking:I(`wp-${i.id}`)},r={videoId:i.id,duration:i.duration,poster:{sources:[{url:i.thumbnail,width:720,height:404}]},chapters:i.chapters,captions:i.captions,qualities:["144p","240p","360p","480p","720p","1080p"].concat(i.quality==="4K"?["1440p","2160p"]:[])},o=[{key:`like:${i.id}`,type:"likeState",payload:{likes:i.likes,status:"none"}},{key:`subscription:${n.id}`,type:"subscriptionState",payload:{subscribed:!1,notifications:"personalized"}}];return pe("watch",R(i.id),{videoId:JSON.stringify(i.id),player:JSON.stringify(r),primary:JSON.stringify(s),secondary:`{"chips":${JSON.stringify(T_(i))},"target":"related-items","items":${q(rh(i,"all",0))}}`,comments:JSON.stringify({videoId:i.id,count:i.commentCount,token:ge({kind:"comments",videoId:i.id,offset:0,sort:"top"})}),entities:JSON.stringify(o)})}function N_(e,t,i){const n=$(),s=n.comments[t],r=`${e}.${i}`;return vt(`thread:${r}`,()=>({commentThread:{comment:{commentId:r,author:eh(n,s.userIndex),content:{text:s.text},ageSeconds:s.ageSeconds,publishedTimeText:th(s.ageSeconds),edited:s.edited,pinned:i===0,hearted:s.hearted,entityKey:`comment:${r}`,tracking:I(`cm-${r}`)},replies:s.replyCount?{count:s.replyCount,token:ge({kind:"replies",commentId:r,poolIndex:t,offset:0})}:null,tracking:I(`ct-${r}`)}}))}function k_(e){const t=$(),i=t.videosById.get(e.videoId),{offset:n}=e,s=[],r=[];for(let a=0;a<Ys;a++){const l=n+a,c=(R(i.id)+l*7)%t.comments.length;s.push(N_(i.id,c,l)),r.push({key:`comment:${i.id}.${l}`,type:"commentState",payload:{likes:t.comments[c].likes,liked:!1,disliked:!1}})}n+Ys<200&&s.push(oi(ge({kind:"comments",videoId:i.id,offset:n+Ys,sort:e.sort}),"comments"));const o=n===0?JSON.stringify({count:i.commentCount,sortOptions:[{id:"top",label:"Most helpful",selected:e.sort==="top"},{id:"newest",label:"Latest",selected:e.sort==="newest"}],composer:{placeholder:"Join the discussion…",avatar:{sources:[{url:t.users[0].avatar,width:48,height:48}]}}}):void 0;return pe("comments",R(i.id)+n,{videoId:JSON.stringify(i.id),header:o,actions:`[{"appendItems":{"target":"comments","items":${q(s)}}}]`,entities:JSON.stringify(r)})}function A_(e){const t=$(),i=t.comments[e.poolIndex],n=[],s=[],r=Math.min(i.replyCount,e.offset+f_);for(let o=e.offset;o<r;o++){const a=i.replies[o%i.replies.length],l=`${e.commentId}.r${o}`;n.push(vt(`reply:${l}`,()=>({comment:{commentId:l,author:eh(t,(a.userIndex+o)%t.users.length),content:{text:a.text},ageSeconds:a.ageSeconds,publishedTimeText:th(a.ageSeconds),isReply:!0,entityKey:`comment:${l}`,tracking:I(`rp-${l}`)}}))),s.push({key:`comment:${l}`,type:"commentState",payload:{likes:a.likes,liked:!1,disliked:!1}})}return r<i.replyCount&&n.push(oi(ge({...e,offset:r}),`replies:${e.commentId}`,"button")),pe("replies",R(e.commentId)+e.offset,{videoId:JSON.stringify(e.commentId.split(".")[0]),actions:`[{"appendItems":{"target":"replies:${e.commentId}","items":${q(n)}}}]`,entities:JSON.stringify(s)})}function I_(e){const t=$().videosById.get(e.videoId),i=e.reload?"reloadItems":"appendItems";return pe("related",R(t.id+e.filter)+e.offset,{actions:`[{"${i}":{"target":"related-items","items":${q(rh(t,e.filter,e.offset))}}}]`})}function O_(e){const t=e.reload?"reloadItems":"appendItems",i=e.reload?JSON.stringify({chips:sh(e.query,e.filter)}):void 0;return pe("search",R(e.query+e.filter)+e.offset,{header:i,actions:`[{"${t}":{"target":"search-results","items":${q(nh(e.query,e.filter,e.offset))}}}]`})}const M_=[["home","Overview"],["videos","Uploads"],["shorts","Clips"],["live","Streams"],["playlists","Collections"],["posts","Community"]],R_=150,Rl=new Map;function Zn(e,t){const i=`${e.id}\0${t}`;let n=Rl.get(i);return n||(n=L_(e,t),Rl.set(i,n)),n}function D_(e){return e==="popular"?(t,i)=>i.views-t.views:e==="oldest"?(t,i)=>i.ageSeconds-t.ageSeconds:(t,i)=>t.ageSeconds-i.ageSeconds}function L_(e,t){const i=$(),n=e.videoIds.map(a=>i.videosById.get(a)),s=i.videos.filter(a=>a.topicId===e.topicId&&a.channelId!==e.id),r=i.videos.filter(a=>a.topicId!==e.topicId&&R(a.id+e.id)%4===0),o=D_(t);return n.sort(o).concat(s.sort(o),r.sort(o)).slice(0,R_)}function oh(e,t,i){const n=$(),s=Zn(e,t),r=i+(i===0?m_:g_),o=s.slice(i,r).map(a=>ti(n,a,!1));return r<s.length&&o.push(oi(ge({kind:"grid",channelId:e.id,sort:t,offset:r}),"channel-grid")),o}function $_(e){const t=$(),i=Zn(e,"latest"),n=i[0],s=Zn(e,"popular"),r=t.shorts.filter(l=>l.topicId===e.topicId),o=[`{"featuredVideo":${JSON.stringify({videoId:n.id,thumbnail:{sources:[{url:n.thumbnail,width:360,height:202},{url:n.thumbnail,width:720,height:404}]},title:{text:n.title},views:n.views,ageSeconds:n.ageSeconds,duration:n.duration,description:{text:n.description.join(`

`)},onTap:Ko(n.id),tracking:I(`fv-${n.id}`)})}}`,`{"horizontalShelf":{"title":"Latest uploads","command":${JSON.stringify(ri(e.id,"videos"))},"items":${q(i.slice(1,11).map(l=>ti(t,l,!1)))},"tracking":"${I(`hs1-${e.id}`)}"}}`,`{"shortsShelf":{"title":"Clips","items":${q(r.map(l=>Qn(t,l)))},"tracking":"${I(`hs2-${e.id}`)}"}}`,`{"horizontalShelf":{"title":"Most played","items":${q(s.slice(0,10).map(l=>ti(t,l,!1)))},"tracking":"${I(`hs3-${e.id}`)}"}}`],a=t.channels.filter(l=>l.topicId===e.topicId&&l.id!==e.id);return o.push(`{"channelShelf":{"title":"Featured creators","items":${q(a.map(l=>Zo(t,l)))},"tracking":"${I(`hs4-${e.id}`)}"}}`),`{"sections":${q(o)}}`}function H_(e){const i=$().channelsById.get(e.channelId),n=e.tab??"home",s={channelId:i.id,name:i.name,handle:i.handle,verified:i.verified,subscribers:i.subscribers,videoCount:Zn(i,"latest").length,avatar:{sources:[{url:i.avatar,width:88,height:88},{url:i.avatar,width:176,height:176}]},banner:{sources:[{url:i.banner,width:1060,height:175},{url:i.banner,width:2120,height:350}]},description:{text:i.description},links:i.links,joinedSecondsAgo:i.joinedSecondsAgo,entityKey:`subscription:${i.id}`},r=M_.map(([a,l])=>({id:a,title:l,selected:a===n,command:ri(i.id,a)}));let o;if(n==="videos"){const a=[["latest","Newest"],["popular","Most played"],["oldest","From the start"]].map(([l,c])=>({id:l,label:c,selected:l==="latest",command:{reload:{target:"channel-grid",token:ge({kind:"grid",channelId:i.id,sort:l,offset:0,reload:!0})}}}));o=`{"richGrid":{"target":"channel-grid","chips":${JSON.stringify(a)},"items":${q(oh(i,"latest",0))}}}`}else o=$_(i);return pe("browse",R(i.id+n),{header:JSON.stringify(s),tabs:JSON.stringify(r),tab:JSON.stringify(n),contents:o,entities:JSON.stringify([{key:`subscription:${i.id}`,type:"subscriptionState",payload:{subscribed:!1,notifications:"personalized"}}])})}function z_(e){const t=$().channelsById.get(e.channelId),i=e.reload?"reloadItems":"appendItems";return pe("browse",R(t.id+e.sort)+e.offset,{actions:`[{"${i}":{"target":"channel-grid","items":${q(oh(t,e.sort,e.offset))}}}]`})}const Sn=24;function ah(e,t){const i=$(),s=(e==="all"?i.videos:i.videos.filter(o=>o.topicId===e)).map(o=>({video:o,score:R(o.id+e)%1e3+Math.log10(o.views)*300})).sort((o,a)=>a.score-o.score).map(o=>o.video),r=s.slice(t,t+Sn).map(o=>ti(i,o,!0));return t+Sn<Math.min(s.length,Sn*4)&&r.push(oi(ge({kind:"home",topicId:e,offset:t+Sn}),"home-grid")),r}function F_(e){const t=$(),i=e.id&&e.id!=="home"?e.id:"all",n=[{id:"all",label:"For you"}].concat(t.topics.map(s=>({id:s.id,label:s.label}))).map(s=>({...s,selected:s.id===i,command:{reload:{target:"home-grid",token:ge({kind:"home",topicId:s.id,offset:0,reload:!0})}}}));return pe("home",R(i),{contents:`{"richGrid":{"target":"home-grid","chips":${JSON.stringify(n)},"items":${q(ah(i,0))}}}`})}function B_(e){const t=e.reload?"reloadItems":"appendItems";return pe("home",R(e.topicId)+e.offset,{actions:`[{"${t}":{"target":"home-grid","items":${q(ah(e.topicId,e.offset))}}}]`})}function U_(){const e=$(),t=yt(1045),i=[];for(let n=0;n<80;n++){const s=t.pick(e.topics),r=t.pick(s.things);switch(t.int(0,3)){case 0:i.push(`${r} review`);break;case 1:i.push(`${t.pick(s.adjectives)} ${r}`.toLowerCase());break;case 2:i.push(`how to ${t.pick(s.verbs)} a ${r}`);break;default:i.push(r)}}return[...new Set(i)]}function j_(){const e=Gg.map(i=>({title:i.title,entries:i.entries.map(([n,s])=>({id:n,label:s,icon:n,command:{navigate:{route:n==="home"?"home":"feed",params:{id:n}}}}))})),t=$();return e.splice(2,0,{title:"Subscriptions",entries:t.channels.slice(0,9).map(i=>({id:i.id,label:i.name,avatar:i.avatar,presence:R(i.id)%3===0?"new":null,command:ri(i.id)}))}),pe("guide",1,{sections:JSON.stringify(e),searchHistory:JSON.stringify(U_())})}function V_(e){const t=u_(e.token);switch(t.kind){case"search":return O_(t);case"comments":return k_(t);case"replies":return A_(t);case"related":return I_(t);case"grid":return z_(t);case"home":return B_(t);default:throw new Error(`Unknown continuation kind ${t.kind}`)}}const G_={home:F_,suggest:b_,search:x_,watch:P_,browse:H_,guide:j_,continuation:V_,log:e=>pe("log",e.eventCount,{accepted:String(e.eventCount),bytes:String(Math.floor(e.payload.length*3/4))})};let kn=null;const qr=new Map;let W_=1;function q_(){kn||(kn=new MessageChannel,kn.port2.onmessage=e=>{const t=qr.get(e.data);qr.delete(e.data),t.resolve(t.body)})}function J_(e,t){q_();const i=G_[e];if(!i)return Promise.reject(new Error(`No endpoint ${e}`));const n=JSON.parse(t),s=W_++;return new Promise(r=>{qr.set(s,{resolve:r,body:i(n)}),kn.port1.postMessage(s)})}function Y_(){const e=$();ih();for(const t of e.videos)Gr(e,t),Zd(e,t),ti(e,t,!1),ti(e,t,!0);for(const t of e.shorts)Qn(e,t);for(const t of e.channels)Zo(e,t);Yd()}let Qs=null,K_=0;function X_(){if(!Qs){const e=document.documentElement;Qs={screenWidthPoints:e.clientWidth,screenHeightPoints:e.clientHeight,screenPixelDensity:Math.round(window.devicePixelRatio||1),colorScheme:"LIGHT"}}return Qs}function Q_(){const e={client:{clientName:S.getString("network_client_name","WEB"),clientVersion:S.getString("network_client_version","1.0"),hl:"en",gl:"US",timeZone:"UTC",utcOffsetMinutes:0,platform:"DESKTOP",userInterfaceTheme:"USER_INTERFACE_THEME_LIGHT"},request:{useSsl:!0,internalExperimentFlags:[],consistencyTokenJars:[]},user:{lockedSafetyMode:!1}};return S.isEnabled("network_attach_screen_info")&&Object.assign(e.client,X_()),e}class Z_ extends Error{constructor(t,i){super(`Request to ${t} failed: ${i.message}`),this.endpoint=t,this.cause=i}}const xn=new Map;function ji(e,t={},{dedupeKey:i=null,signal:n=null}={}){if(i&&xn.has(i))return xn.get(i);const s=++K_,r=JSON.stringify({context:Q_(),...t}),o=`request-${e}-${s}`;S.isEnabled("navigation_marks")&&performance.mark(o);const a=J_(e,r).then(l=>{if(n!=null&&n.aborted)throw new DOMException("Aborted","AbortError");const c=JSON.parse(l);return S.isEnabled("navigation_marks")&&(performance.measure(`${o}-done`,o),performance.clearMarks(o),performance.clearMeasures(`${o}-done`)),c.requestId=s,c.responseBytes=l.length,c}).catch(l=>{throw l.name==="AbortError"?l:new Z_(e,l)}).finally(()=>{i&&xn.delete(i)});return i&&xn.set(i,a),a}var Ie,We,cs,dt,ht,ds,lh,Qi,Jr;class ey{constructor(){b(this,ds);b(this,Qi);b(this,Ie,new Map);b(this,We,new Map);b(this,cs,1);b(this,dt,0);b(this,ht,[])}subscribe(t,i,n=null){const s=M(this,cs)._++;let r=u(this,Ie).get(t);return r||(r=[],u(this,Ie).set(t,r)),r.push(s),u(this,We).set(s,{topic:t,callback:i,context:n}),s}subscribeOnce(t,i,n=null){const s=this.subscribe(t,(...r)=>{this.unsubscribe(s),i.apply(n,r)},null);return s}unsubscribe(t){const i=u(this,We).get(t);return i?u(this,dt)>0?(u(this,ht).push(t),i.callback=null,!0):(P(this,Qi,Jr).call(this,t,i.topic),!0):!1}unsubscribeAll(t){for(const i of t)this.unsubscribe(i)}publish(t,...i){const n=u(this,Ie).get(t);if(!n||!n.length)return!1;M(this,dt)._++;try{for(let s=0;s<n.length;s++){const r=u(this,We).get(n[s]);r&&r.callback&&r.callback.apply(r.context,i)}}finally{M(this,dt)._--,u(this,dt)===0&&u(this,ht).length&&P(this,ds,lh).call(this)}return!0}count(t){var i;return((i=u(this,Ie).get(t))==null?void 0:i.length)??0}}Ie=new WeakMap,We=new WeakMap,cs=new WeakMap,dt=new WeakMap,ht=new WeakMap,ds=new WeakSet,lh=function(){const t=u(this,ht);D(this,ht,[]);for(const i of t){const n=u(this,We).get(i);n&&P(this,Qi,Jr).call(this,i,n.topic)}},Qi=new WeakSet,Jr=function(t,i){u(this,We).delete(t);const n=u(this,Ie).get(i),s=n.indexOf(t);s!==-1&&n.splice(s,1),n.length||u(this,Ie).delete(i)};const O=new ey,F=Object.freeze({NAVIGATE_START:"navigate-start",NAVIGATE_RESPONSE:"navigate-response",NAVIGATE_FINISH:"navigate-finish",PAGE_SHOWN:"page-shown",CONTINUATION_APPLIED:"continuation-applied",SEARCH_QUERY_CHANGED:"search-query-changed",GUIDE_TOGGLED:"guide-toggled",LAYOUT_CHANGED:"layout-changed",TOAST:"toast"}),ty={SEARCH_PLACEHOLDER:"Search videos, clips and creators",SEARCH_BUTTON:"Search",SEARCH_CLEAR:"Clear search query",SEARCH_WITH_VOICE:"Search with your voice",SUGGESTION_A11Y:"{text}, search suggestion {index} of {total}",REMOVE_SUGGESTION:"Remove",GUIDE_MENU:"Guide",NOTIFICATIONS:"{count, plural, =0 {Notifications} one {# new notification} other {# new notifications}}",CREATE:"Create",ACCOUNT:"Account menu",VIEWS:"{count, plural, =0 {No views} one {# view} other {# views}}",VIEWS_SHORT:"{short} views",WATCHING:"{count, plural, one {# watching} other {# watching}}",SUBSCRIBERS:"{short} followers",VIDEO_COUNT:"{count, plural, one {# video} other {# videos}}",TIME_AGO:"{count, plural, one {# {unit} ago} other {# {unit}s ago}}",STREAMED_AGO:"Streamed {ago}",DURATION_A11Y:"{hours, plural, =0 {} one {# hour, } other {# hours, }}{minutes, plural, =0 {} one {# minute, } other {# minutes, }}{seconds, plural, one {# second} other {# seconds}}",VIDEO_A11Y:"{title} by {owner} {views} {ago} {duration}",LIKE:"Appreciate",LIKE_A11Y:"like this video along with {count, plural, one {# other person} other {# other people}}",UNLIKE_A11Y:"Remove like",DISLIKE:"Not for me",SHARE:"Share",SAVE:"Save",MORE_ACTIONS:"More actions",ACTION_MENU:"Action menu",SUBSCRIBE:"Follow",SUBSCRIBED:"Following",SUBSCRIBE_A11Y:"Follow {channel}.",UNSUBSCRIBE_A11Y:"Stop following {channel}.",SHOW_MORE:"Show full description",SHOW_LESS:"Collapse",READ_MORE:"Expand",COMMENTS_COUNT:"Discussion · {count, plural, one {# post} other {# posts}}",SORT_BY:"Ordering",REPLY:"Respond",REPLIES:"{count, plural, one {View # response} other {View # responses}}",HIDE_REPLIES:"Collapse thread",SHOW_MORE_REPLIES:"Load more responses",COMMENT_LIKE_A11Y:"Like this comment along with {count, plural, one {# other person} other {# other people}}",COMMENT_DISLIKE_A11Y:"Dislike this comment",PINNED_BY:"Pinned · {owner}",HEARTED_BY:"{owner} liked this",EDITED:"(edited)",ADD_COMMENT:"Join the discussion…",SHOW_MORE_RESULTS:"Load more",SHOW_FEWER:"Show less",CHAPTERS:"Chapters",CHAPTER_A11Y:"Chapter {index}: {title}, {time}",VIEW_ALL:"See everything",PLAY_ALL:"Play all",PREVIOUS:"Previous",NEXT:"Next",PLAY:"Play (k)",PAUSE:"Pause (k)",MUTE:"Mute (m)",SETTINGS:"Settings",SUBTITLES:"Subtitles/closed captions (c)",FULLSCREEN:"Full screen (f)",THEATER:"Theater mode (t)",MINIPLAYER:"Miniplayer (i)",TIME_DISPLAY:"{current} / {total}",JOINED:"Joined {date}",MORE_ABOUT:"More about this channel",AND_MORE_LINKS:"and {count, plural, one {# more link} other {# more links}}",VERIFIED:"Verified",SHORTS_VIEWS:"{short} plays",LOADING:"Loading…",RESULTS_FOR:"{count, plural, one {About # result} other {About # results}}",FILTERS:"Search filters",WATCH_LATER:"Save for later",ADD_TO_QUEUE:"Play next",ADDED:"Added"},Dl=new Map;function iy(e){let t=0;function i(o){const a=[];let l="";for(;t<e.length;){const c=e[t];if(c==="{")l&&(a.push(l),l=""),t++,a.push(r());else{if(c==="}"&&o)break;c==="#"&&o?(l&&(a.push(l),l=""),a.push({type:"pound"}),t++):(l+=c,t++)}}return l&&a.push(l),a}function n(){const o=t;for(;t<e.length&&/[\w=]/.test(e[t]);)t++;return e.slice(o,t)}function s(){for(;e[t]===" ";)t++}function r(){s();const o=n();if(s(),e[t]==="}")return t++,{type:"argument",name:o};if(e[t]!==",")throw new SyntaxError(`Unexpected "${e[t]}" in message "${e}"`);t++,s();const a=n();if(s(),a==="number")return t++,{type:"number",name:o};if(e[t]!==",")throw new SyntaxError(`Expected options in message "${e}"`);t++;const l=new Map;for(;;){if(s(),e[t]==="}"){t++;break}const c=n();if(s(),e[t]!=="{")throw new SyntaxError(`Expected "{" after ${c} in "${e}"`);t++,l.set(c,i(!0)),t++}return{type:a,name:o,options:l}}return i(!1)}const ny=new Intl.PluralRules("en-US"),Ll=new Intl.NumberFormat("en-US");function Yr(e,t,i){let n="";for(const s of e){if(typeof s=="string"){n+=s;continue}switch(s.type){case"argument":n+=t[s.name]??"";break;case"number":n+=Ll.format(t[s.name]);break;case"pound":n+=Ll.format(i);break;case"plural":{const r=Number(t[s.name]),a=s.options.get(`=${r}`)??s.options.get(ny.select(r))??s.options.get("other");n+=Yr(a,t,r);break}case"select":{const r=s.options.get(String(t[s.name]))??s.options.get("other");n+=Yr(r,t,i);break}default:throw new Error(`Unknown message part ${s.type}`)}}return n}function x(e,t={}){let i=Dl.get(e);if(!i){const n=ty[e];if(n===void 0)throw new Error(`Missing message ${e}`);i=iy(n),Dl.set(e,i)}return Yr(i,t,0)}const sy=new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:1}),En=new Map;function on(e){if(!S.isEnabled("i18n_compact_numbers"))return String(e);let t=En.get(e);return t===void 0&&(t=sy.format(e),En.size>4e3&&En.clear(),En.set(e,t)),t}function ch(e){return e<1e3?x("VIEWS",{count:e}):x("VIEWS_SHORT",{short:on(e)})}function ry(e){return x("SUBSCRIBERS",{short:on(e)})}function Zs(e){return e<10?`0${e}`:String(e)}function Ke(e){const t=Math.max(0,Math.floor(e)),i=Math.floor(t/3600),n=Math.floor(t%3600/60),s=t%60;return i?`${i}:${Zs(n)}:${Zs(s)}`:`${n}:${Zs(s)}`}function dh(e){const t=Math.floor(e/3600),i=Math.floor(e%3600/60);return x("DURATION_A11Y",{hours:t,minutes:i,seconds:e%60})}const oy=[["year",31536e3],["month",2592e3],["week",604800],["day",86400],["hour",3600],["minute",60],["second",1]];function ay(e){for(const[t,i]of oy)if(e>=i){const n=Math.floor(e/i);return{unit:t,count:n}}return{unit:"second",count:0}}function ly(e){if(!S.isEnabled("i18n_relative_dates"))return`${e}s`;const{unit:t,count:i}=ay(e);return x("TIME_AGO",{count:i,unit:t})}const cy=new Intl.DateTimeFormat("en-US",{year:"numeric",month:"short",day:"numeric",timeZone:"UTC"});function hh(e,t){return cy.format(new Date((e-t)*1e3))}function dy(e){const t=e.split(":").map(Number);let i=0;for(const n of t)i=i*60+n;return i}const er=/(\b\d{1,2}:\d{2}(?::\d{2})?\b)|(#[a-z][\w-]*)|(\b[a-z0-9-]+\.(?:example|test)(?:\/[\w/-]*)?)|(@[a-z][\w.]*)/gi;function hy(e){return[{text:e}]}function py(e){let t="";for(const i of e)t+=i.text;return t}function ph(e,{videoId:t}={}){const i=[];let n=0;er.lastIndex=0;for(let s=er.exec(e);s;s=er.exec(e)){s.index>n&&i.push({text:e.slice(n,s.index)});const[r,o,a,l,c]=s;o&&t?i.push({text:r,command:{navigate:{route:"watch",params:{v:t,t:String(dy(o))}}}}):a?i.push({text:r,command:{navigate:{route:"hashtag",params:{tag:a.slice(1).toLowerCase()}}}}):l?i.push({text:r,command:{openUrl:{url:`https://${l}`}}}):c?i.push({text:r,command:{navigate:{route:"channel",params:{handle:c}}}}):i.push({text:r}),n=s.index+r.length}return n<e.length&&i.push({text:e.slice(n)}),i}function uy(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const $l=new Map;function fy(e){let t=$l.get(e);if(!t){const i=e.toLowerCase().split(/\s+/).filter(n=>n.length>1).map(uy);t=i.length?new RegExp(`\\b(${i.join("|")})\\w*`,"gi"):null,$l.set(e,t)}return t}function my(e,t){const i=S.isEnabled("search_snippet_highlight")?fy(t):null;if(!i)return[{text:e}];const n=[];let s=0;i.lastIndex=0;const r=S.getNumber("search_snippet_max_runs",24);for(let o=i.exec(e);o&&n.length<r;o=i.exec(e))o.index>s&&n.push({text:e.slice(s,o.index)}),n.push({text:o[0],bold:!0}),s=o.index+o[0].length;return s<e.length&&n.push({text:e.slice(s)}),n}function gy(e,t){const i=t.toLowerCase();if(e.startsWith(i))return[{text:e.slice(0,i.length)},{text:e.slice(i.length),bold:!0}];const n=e.indexOf(i);return n===-1?[{text:e,bold:!0}]:[{text:e.slice(0,n),bold:!0},{text:e.slice(n,n+i.length)},{text:e.slice(n+i.length),bold:!0}].filter(s=>s.text.length)}const uh=Symbol("optional");function Ee(e){return{...e,[uh]:!0}}class Te extends Error{constructor(t,i,n){super(`${t}: expected ${i}, got ${n===null?"null":typeof n}`),this.path=t}}function _y(e,t,i){const n=e.endsWith("?"),s=n?e.slice(0,-1):e;if(t==null){if(n)return t;throw new Te(i,s,t)}switch(s){case"string":case"number":case"boolean":if(typeof t!==s)throw new Te(i,s,t);return t;case"array":if(!Array.isArray(t))throw new Te(i,s,t);return t.slice();case"object":if(typeof t!="object")throw new Te(i,s,t);return{...t};case"command":{if(typeof t!="object")throw new Te(i,s,t);const r=Object.keys(t);if(r.length!==1)throw new Te(i,"a command with one key",t);return{[r[0]]:{...t[r[0]]}}}case"any":return t;default:throw new Error(`Unknown schema type ${e}`)}}function es(e,t,i="item"){if(typeof e=="string")return _y(e,t,i);if(Array.isArray(e)){if(!Array.isArray(t))throw new Te(i,"array",t);const s=new Array(t.length);for(let r=0;r<t.length;r++)s[r]=es(e[0],t[r],`${i}[${r}]`);return s}if(t==null){if(e[uh])return t??null;throw new Te(i,"object",t)}if(typeof t!="object")throw new Te(i,"object",t);const n={};for(const s in t)n[s]=t[s];for(const s in e){const r=es(e[s],t[s],`${i}.${s}`);r!==void 0&&(n[s]=r)}return n}const et={text:"string",accessibility:Ee({label:"string"})},ki=Ee({simpleText:"string"}),Kr={url:"string",width:"number",height:"number"},ot={sources:[Kr]},fh=Ee({tracking:"string",visibility:"object?",clientVeSpec:Ee({uiType:"number",veCounter:"number"})}),yy={style:"string",label:"string",tracking:"string?",accessibility:Ee({label:"string"})},vy={icon:"string",label:"string",command:"command",tracking:"string?"},mh=Ee({items:[vy],tracking:"string?"}),by=Ee({channelId:"string",name:"string",handle:"string",verified:"boolean",avatar:ot,onTap:"command",badges:"array?"}),tr={videoId:"string",thumbnail:ot,title:et,views:"number",viewCountText:ki,ageSeconds:"number",publishedTimeText:ki,duration:"number",lengthText:ki,badges:[yy],overlays:["object"],menu:mh,onTap:"command",tracking:"string",logging:fh,owner:by},wy={commentId:"string",author:{name:"string",handle:"string",avatar:ot,onTap:"command"},content:et,ageSeconds:"number",publishedTimeText:ki,entityKey:"string",tracking:"string",edited:"boolean?",pinned:"boolean?",hearted:"boolean?",isReply:"boolean?"},gh={videoResult:{...tr,snippet:et,chapters:[{title:"string",start:"number",thumbnail:ot,onTap:"command"}],richThumbnail:Ee({frames:[Kr]})},compactVideo:tr,gridVideo:{...tr,richThumbnail:Ee({frames:[Kr]})},shortLockup:{videoId:"string",thumbnail:ot,title:et,views:"number",viewCountText:ki,menu:mh,onTap:"command",tracking:"string",logging:fh},channelResult:{channelId:"string",name:"string",handle:"string",verified:"boolean",avatar:ot,subscribers:"number",description:et,onTap:"command",subscribeCommand:"command",tracking:"string"},featuredVideo:{videoId:"string",thumbnail:ot,title:et,views:"number",ageSeconds:"number",duration:"number",description:et,onTap:"command",tracking:"string"},commentThread:{comment:"object",replies:Ee({count:"number",token:"string"}),tracking:"string"},comment:wy,continuation:{token:"string",target:"string",trigger:"string"},shortsShelf:{title:"string",items:["object"],tracking:"string"},verticalShelf:{title:"string",items:["object"],tracking:"string",collapsedCount:"number?"},horizontalShelf:{title:"string",items:["object"],tracking:"string",command:"command?"},channelShelf:{title:"string",items:["object"],tracking:"string"},itemSection:{target:"string",items:["object"]}},Xr=new Map,Sy=new Set(["navigate","continuation","reload","signal","openUrl"]);function ze(e,t){if(Xr.has(e))throw new Error(`Item processor for ${e} already registered`);Xr.set(e,t)}function ea(e,t){if(!e||!e.sources||!e.sources.length)return null;const i=t*(window.devicePixelRatio||1);let n=e.sources[e.sources.length-1];for(const s of e.sources)if(s.width>=i){n=s;break}return n}function Vi(e,t){if(!e)return;const i=S.getNumber("thumbnail_target_width_ratio",1.5);e.best=ea(e,t*i)}function an(e,t,i={}){!e||e.runs||(i.highlight&&t.query?e.runs=my(e.text,t.query):i.linkify?e.runs=ph(e.text,t):e.runs=hy(e.text))}function gt(e,t,i){const n=Object.keys(e);if(n.length!==1||!Sy.has(n[0]))throw new Error(`Invalid command at ${t}: ${n.join(",")}`);const s=e[n[0]],r=s.meta;if(r){if(r.url!==null&&r.url!==void 0&&r.url[0]!=="/")throw new Error(`Command at ${t} has a relative URL ${r.url}`);r.clickTracking&&i&&(s.ve=L.createVisualElement(r.clickTracking,`${n[0]}-click`,i.parentVe))}return n[0]}function xy(e,t){if(e)for(const i of e){const[n]=Object.keys(i),s=i[n];s.tracking&&(s.ve=L.createVisualElement(s.tracking,n,t.parentVe))}}function _h(e,t){if(e)for(const i of e)i.a11y=i.accessibility?i.accessibility.label:i.label,i.tracking&&(i.ve=L.createVisualElement(i.tracking,"badge",t.parentVe))}function Ey(e,t){e&&(Vi(e.avatar,36),e.ve=L.createVisualElement(`owner-${e.channelId}`,"channel-link",t.parentVe),gt(e.onTap,"owner",t),_h(e.badges,t))}function Cy(e,t){if(e){e.ve=L.createVisualElement(e.tracking??`menu-${t.itemId}`,"menu",t.parentVe);for(const i of e.items)gt(i.command,"menu",t),i.tracking&&(i.ve=L.createVisualElement(i.tracking,"menu-item",e.ve))}}function ln(e,t,i){if(t.itemId=e.videoId,Vi(e.thumbnail,i),an(e.title,t),Ey(e.owner,t),Cy(e.menu,t),xy(e.overlays,t),_h(e.badges,t),e.onTap&&gt(e.onTap,"lockup",t),e.chapters)for(const n of e.chapters)Vi(n.thumbnail,120),gt(n.onTap,"chapter",t)}ze("videoResult",(e,t)=>{ln(e,t,360),an(e.snippet,t,{highlight:!0})});ze("compactVideo",(e,t)=>ln(e,t,168));ze("gridVideo",(e,t)=>ln(e,t,246));ze("shortLockup",(e,t)=>ln(e,t,160));ze("featuredVideo",(e,t)=>{ln(e,t,420),an(e.description,t,{linkify:!0})});ze("channelResult",(e,t)=>{Vi(e.avatar,136),an(e.description,t),gt(e.onTap,"channelResult",t),gt(e.subscribeCommand,"channelResult",t)});function yh(e,t){e.edited=!!e.edited,e.pinned=!!e.pinned,e.hearted=!!e.hearted,e.isReply=!!e.isReply,Vi(e.author.avatar,e.isReply?24:40),an(e.content,t,{linkify:!0}),gt(e.author.onTap,"comment",t),e.ve=L.createVisualElement(e.tracking,"comment",t.parentVe)}ze("commentThread",(e,t)=>{e.comment=es(gh.comment,e.comment,"commentThread.comment"),yh(e.comment,t),e.replies&&(e.replies.target=`replies:${e.comment.commentId}`)});ze("comment",yh);ze("continuation",e=>{if(!e.token||!e.target)throw new Error("Continuation item without token or target")});function An(e,t,i){if(Array.isArray(e)){for(let s=0;s<e.length;s++){const r=e[s];r&&typeof r=="object"&&An(r,t,i)}return}const n=Object.keys(e);if(n.length===1){const s=Xr.get(n[0]),r=gh[n[0]];if(s||r){const o=r?es(r,e[n[0]],`${i}.${n[0]}`):e[n[0]];e[n[0]]=o;const a=t.parentVe;o.tracking&&(o.ve=L.createVisualElement(o.tracking,n[0],a)),t.parentVe=o.ve??a,s&&s(o,t),An(o,t,`${i}.${n[0]}`),t.parentVe=a;return}}for(const s of n){const r=e[s];r&&typeof r=="object"&&s!=="context"&&s!=="ve"&&s!=="best"&&An(r,t,`${i}.${s}`)}}function ta(e,t={}){var n,s;e.entities&&xe.applyMutations(e.entities);const i={nowSeconds:((n=e.context)==null?void 0:n.serverNow)??0,query:e.query??t.query??null,videoId:e.videoId??t.videoId??null,parentVe:L.createVisualElement(e.tracking??"root",((s=e.context)==null?void 0:s.endpoint)??"response",t.parentVe??null),itemId:null};return An(e,i,"response"),e.rootVe=i.parentVe,e}const Ty="https://video-portal.example",vh={home:{path:()=>"/",page:"home"},feed:{path:e=>`/feed/${e.id}`,page:"home"},search:{path:()=>"/results",query:["search_query","sp"],page:"search"},watch:{path:()=>"/watch",query:["v","t","list"],page:"watch"},channel:{path:e=>e.handle?`/${e.handle}`:`/channel/${e.id}/${e.tab??"home"}`,page:"channel"},hashtag:{path:e=>`/hashtag/${e.tag}`,page:"search"},shorts:{path:e=>`/shorts/${e.id}`,page:"shorts"}};function cn(e,t={}){const i=vh[e];if(!i)throw new Error(`Unknown route ${e}`);const n=new URL(i.path(t),Ty);for(const s of i.query??[]){const r=t[s==="search_query"?"query":s]??t[s];r!=null&&r!==""&&n.searchParams.set(s,r)}return n.pathname+n.search}function Py(e){const t=vh[e];if(!t)throw new Error(`Unknown route ${e}`);return t.page}var fe,de,Gt,Zi,Qr;class Ny{constructor(){b(this,Zi);b(this,fe,[]);b(this,de,-1);b(this,Gt,new Set)}get current(){return u(this,fe)[u(this,de)]??null}get length(){return u(this,fe).length}get canGoBack(){return u(this,de)>0}push(t,i={}){u(this,fe).length=u(this,de)+1,u(this,fe).push({url:t,state:Hl(i),key:u(this,fe).length}),D(this,de,u(this,fe).length-1)}replace(t,i={}){if(u(this,de)<0){this.push(t,i);return}u(this,fe)[u(this,de)]={url:t,state:Hl(i),key:u(this,fe)[u(this,de)].key}}updateState(t){const i=this.current;i&&(i.state={...i.state,...t})}back(){return this.canGoBack?(M(this,de)._--,P(this,Zi,Qr).call(this,"back"),!0):!1}forward(){return u(this,de)>=u(this,fe).length-1?!1:(M(this,de)._++,P(this,Zi,Qr).call(this,"forward"),!0)}listen(t){return u(this,Gt).add(t),()=>u(this,Gt).delete(t)}}fe=new WeakMap,de=new WeakMap,Gt=new WeakMap,Zi=new WeakSet,Qr=function(t){for(const i of u(this,Gt))i(this.current,t)};function Hl(e){return JSON.parse(JSON.stringify(e))}const bi=new Ny,ky={home:"home",feed:"home",search:"search",hashtag:"search",watch:"watch",channel:"browse"};var ye;class Ay{constructor(){b(this,ye,new Map)}get(t){const i=u(this,ye).get(t);return i?(u(this,ye).delete(t),u(this,ye).set(t,i),i):null}set(t,i){u(this,ye).delete(t),u(this,ye).set(t,i);const n=S.getNumber("navigation_response_cache_size",12);for(;u(this,ye).size>n;)u(this,ye).delete(u(this,ye).keys().next().value)}}ye=new WeakMap;function Iy(e,t){switch(e){case"search":return{query:t.query,filter:t.filter??"all"};case"hashtag":return{query:t.tag,filter:"all"};case"watch":return{videoId:t.v};case"channel":return{channelId:t.id,tab:t.tab??"home"};default:return t}}function bh(e,t){window.dispatchEvent(new CustomEvent(e,{detail:t}))}var en,Wt,pt,hs,wh,tn,Zr;class Oy{constructor(){b(this,hs);b(this,tn);b(this,en,new Ay);b(this,Wt,0);b(this,pt,null);bi.listen((t,i)=>P(this,hs,wh).call(this,t,i))}async navigate(t,i={},{replace:n=!1}={}){const s=cn(t,{...i,sp:i.filter});return n?bi.replace(s,{route:t,params:i}):bi.push(s,{route:t,params:i}),P(this,tn,Zr).call(this,t,i,s,!1)}back(){return bi.back()}}en=new WeakMap,Wt=new WeakMap,pt=new WeakMap,hs=new WeakSet,wh=async function(t,i){const{route:n,params:s}=t.state;await P(this,tn,Zr).call(this,n,s,t.url,i==="back"&&S.isEnabled("navigation_cache_back_forward"))},tn=new WeakSet,Zr=async function(t,i,n,s){const r=++M(this,Wt)._;u(this,pt)&&u(this,pt).abort();const o=new AbortController;D(this,pt,o);const a=Py(t),l=ky[t];if(!l)throw new Error(`Route ${t} has no endpoint`);O.publish(F.NAVIGATE_START,{route:t,params:i,url:n,navigationId:r});let c=s?u(this,en).get(n):null;const d=!!c;if(c||(c=await ji(l,Iy(t,i),{signal:o.signal}),u(this,en).set(n,c)),r!==u(this,Wt))return;const p=ta(d?eo(c):c,{query:i.query,videoId:i.v});L.startScreen(a,p.rootVe),O.publish(F.NAVIGATE_RESPONSE,{route:t,params:i,url:n,pageType:a,response:p,navigationId:r,fromCache:d}),await he.whenIdle(),r===u(this,Wt)&&(D(this,pt,null),O.publish(F.NAVIGATE_FINISH,{route:t,params:i,url:n,pageType:a,navigationId:r}),bh("vp-navigate-finish",{route:t,pageType:a,url:n}))};function eo(e){if(Array.isArray(e))return e.map(eo);if(e&&typeof e=="object"){const t={};for(const i of Object.keys(e))i==="ve"||i==="rootVe"||i==="best"||i==="runs"||(t[i]=eo(e[i]));return t}return e}const ia=new Oy,ir=new Set;async function to(e,t,{reload:i=!1}={}){const n=`${t}:${i}`;if(ir.has(n))return!1;ir.add(n);try{O.publish(F.CONTINUATION_APPLIED,{target:t,state:"loading",reload:i});const s=ta(await ji("continuation",{token:e},{dedupeKey:e}));return Mg(s.actions),s.header&&O.publish(`header:${t}`,s.header),await he.whenIdle(),O.publish(F.CONTINUATION_APPLIED,{target:t,state:"done",reload:i}),bh(i?"vp-reload-applied":"vp-continuation-applied",{target:t}),!0}finally{ir.delete(n)}}const Sh=new Map;function ai(e,t){Sh.set(e,t)}function xh(e,t){const i=`video:${e}`;return xe.get(i)||xe.applyMutations([{key:i,type:"videoState",payload:{watchLater:!1,queued:!1,progress:0}}]),xe.update(i,n=>({...n,[t]:!n[t]})),xe.get(i)[t]}ai("addToQueue",({videoId:e})=>{const t=xh(e,"queued");O.publish(F.TOAST,{text:t?"Added to queue":"Removed from queue"})});ai("watchLater",({videoId:e})=>{const t=xh(e,"watchLater");O.publish(F.TOAST,{text:t?"Saved to Watch later":"Removed from Watch later"})});ai("toggleLike",({key:e,value:t})=>{xe.update(e,i=>{const n=i.status===t?"none":t;let s=i.likes;return i.status==="like"&&s--,n==="like"&&s++,{...i,status:n,likes:s}})});ai("toggleCommentLike",({key:e,value:t})=>{xe.update(e,i=>{const n=t==="like"?!i.liked:!1,s=t==="dislike"?!i.disliked:!1;return{...i,liked:n,disliked:s,likes:i.likes+(n?1:0)-(i.liked?1:0)}})});ai("toggleSubscription",({key:e})=>{xe.update(e,t=>({...t,subscribed:!t.subscribed}))});for(const e of["saveToPlaylist","share","dismiss","report","download","clip"])ai(e,t=>O.publish(F.TOAST,{text:`${e}: ${t.videoId??""}`}));function J(e,{ve:t=null,source:i=null}={}){if(!e)throw new Error("No command to execute");const[n]=Object.keys(e),s=e[n];switch(L.logInteraction(t,"click",{command:n}),n){case"navigate":return ia.navigate(s.route,s.params);case"continuation":return to(s.token,s.target);case"reload":return to(s.token,s.target,{reload:!0});case"signal":{const r=Sh.get(s.name);if(!r)throw new Error(`No handler for signal ${s.name}`);return r(s,i)}case"openUrl":return O.publish(F.TOAST,{text:`Opening ${s.url}`}),null;default:throw new Error(`Unknown command ${n}`)}}const My={menu:"M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z",search:"M10 3a7 7 0 0 1 5.6 11.2l5.1 5.1-1.4 1.4-5.1-5.1A7 7 0 1 1 10 3zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z",mic:"M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zm-6 9h2a4 4 0 0 0 8 0h2a6 6 0 0 1-5 5.9V21h-2v-3.1A6 6 0 0 1 6 12z",close:"M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4z",bell:"M12 3a6 6 0 0 1 6 6v4l2 3v1H4v-1l2-3V9a6 6 0 0 1 6-6zm-2 16h4a2 2 0 0 1-4 0z",create:"M4 6h12v12H4zm14 3 4-2v10l-4-2zM9 9v2H7v2h2v2h2v-2h2v-2h-2V9z",home:"M12 3 2 11h3v9h5v-6h4v6h5v-9h3z",shorts:"M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zm7 3-5 7h3.5L11 18l5-7h-3.5z",subscriptions:"M4 8h16v12H4zm2-3h12v2H6zm3 6v6l5-3z",history:"M13 3a9 9 0 1 1-8.5 12h2.1A7 7 0 1 0 6 9.5L8.5 12H2V5.5l2.6 2.6A9 9 0 0 1 13 3zm-1 4h2v5l4 2.4-1 1.7-5-3z",playlists:"M3 6h12v2H3zm0 4h12v2H3zm0 4h8v2H3zm14-1v-3l5 4-5 4z","watch-later":"M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm-1 3h2v5.4l3.5 2.1-1 1.7L11 13.6z",liked:"M2 10h4v11H2zm6 11V10l5-7 1.2.9c.5.4.7 1 .6 1.6L14 9h6a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 18.6 21z",trending:"M13 2c1 3.5 5 5.5 5 10a6 6 0 0 1-12 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3.5C10 7 11 4.5 13 2z",music:"M9 4h11v11.5a3.5 3.5 0 1 1-2-3.2V8h-7v9.5A3.5 3.5 0 1 1 9 14.3z",gaming:"M7 7h10a5 5 0 0 1 0 10c-1.6 0-2.5-1-3-2h-4c-.5 1-1.4 2-3 2A5 5 0 0 1 7 7zm0 3v1.5H5.5v2H7V15h2v-1.5h1.5v-2H9V10zm9 .5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm2 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",news:"M4 4h13v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2zm15 4h2v10a1 1 0 0 1-2 0zM7 7v4h7V7zm0 6v2h7v-2z",sports:"M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 4-3 2.2 1.1 3.6h3.8L15 8.2zm-6.5 4.5L4.3 13a8 8 0 0 0 3.3 5l1.2-2.4L7.6 12zm13 0-2.1 1.5-1.2 3.6 1.2 2.4a8 8 0 0 0 3.3-5z",learning:"M12 3 1 9l11 6 9-4.9V17h2V9zM5 13.2V17l7 4 7-4v-3.8l-7 3.8z",settings:"M10 2h4l.6 2.6 1.8.8 2.3-1.4 2.8 2.8-1.4 2.3.8 1.8L22 10v4l-2.6.6-.8 1.8 1.4 2.3-2.8 2.8-2.3-1.4-1.8.8L14 22h-4l-.6-2.6-1.8-.8-2.3 1.4-2.8-2.8 1.4-2.3-.8-1.8L2 14v-4l2.6-.6.8-1.8-1.4-2.3 2.8-2.8 2.3 1.4 1.8-.8zm2 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",report:"M5 3h2v18H5zm3 1h11l-2 4 2 4H8z",help:"M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm-1 14v2h2v-2zm1-10a4 4 0 0 0-4 4h2a2 2 0 1 1 3 1.7c-1.2.7-2 1.5-2 3.3h2c0-1 .4-1.4 1.2-1.9A4 4 0 0 0 12 6z",feedback:"M3 3h18v14H7l-4 4zm8 3v6h2V6zm0 8v2h2v-2z",more:"M12 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm0 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm0 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4z",queue:"M3 5h12v2H3zm0 4h12v2H3zm0 4h8v2H3zm14 0v-3h2v3h3v2h-3v3h-2v-3h-3v-2z",clock:"M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm-1 3h2v5.4l3.5 2.1-1 1.7L11 13.6z",check:"M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z",bookmark:"M6 3h12v18l-6-4-6 4z",share:"M14 4v4C7 9 4 14 3 19c2.5-3.5 6-5.1 11-5.1V18l7-7z",block:"M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zM5.7 7.1A8 8 0 0 0 16.9 18.3zm1.4-1.4 11.2 11.2A8 8 0 0 0 7.1 5.7z",flag:"M5 3h2v18H5zm3 1h11l-2 4 2 4H8z",voteUp:"M12 4 4 13h5v7h6v-7h5z",voteDown:"M12 20l8-9h-5V4H9v7H4z",notForMe:"M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM7 11h10v2H7z",like:"M2 10h4v11H2zm6 11V10l5-7 1.2.9c.5.4.7 1 .6 1.6L14 9h6a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 18.6 21z",dislike:"M22 14h-4V3h4zm-6-11v11l-5 7-1.2-.9c-.5-.4-.7-1-.6-1.6L10 15H4a2 2 0 0 1-2-2.3l1.4-8A2 2 0 0 1 5.4 3z",download:"M11 3h2v9.2l3.6-3.6L18 10l-6 6-6-6 1.4-1.4 3.6 3.6zM4 18h16v2H4z",scissors:"M6 3a3 3 0 0 1 2.8 4.1L12 10.3 18.6 3.7H21L13.4 11.7 21 19.3h-2.4L12 12.7l-3.2 3.2A3 3 0 1 1 7.4 14.5l2.5-2.5-2.5-2.5A3 3 0 1 1 6 3zm0 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm0 12a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",verified:"M12 2 14.6 4.3 18 4l.7 3.3L21.6 9l-1.4 3 1.4 3-2.9 1.7L18 20l-3.4-.3L12 22l-2.6-2.3L6 20l-.7-3.3L2.4 15l1.4-3-1.4-3 2.9-1.7L6 4l3.4.3zm4.3 6.3L10.5 14l-2.8-2.8-1.4 1.4 4.2 4.2 7.2-7.1z",chevronDown:"M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6z",chevronUp:"M7.4 15.4 12 10.8l4.6 4.6L18 14l-6-6-6 6z",chevronLeft:"M15.4 7.4 10.8 12l4.6 4.6L14 18l-6-6 6-6z",chevronRight:"M8.6 16.6 13.2 12 8.6 7.4 10 6l6 6-6 6z",sort:"M3 6h18v2H3zm3 5h12v2H6zm4 5h4v2h-4z",heart:"M12 21 10.6 19.7C5.4 15 2 12 2 8.3A5.3 5.3 0 0 1 7.5 3 6 6 0 0 1 12 5.1 6 6 0 0 1 16.5 3 5.3 5.3 0 0 1 22 8.3c0 3.7-3.4 6.7-8.6 11.4z",pin:"M14 3 21 10l-1.4 1.4-1.4-.4-3.7 3.7.3 3.6-1.4 1.4-3.5-3.5L5.4 21H3v-2.4l5.3-5.3-3.5-3.5L6.2 8.4l3.6.3L13.5 5l-.4-1.4z",play:"M8 5v14l11-7z",pause:"M6 5h4v14H6zm8 0h4v14h-4z",next:"M6 6v12l8.5-6zm10 0h2v12h-2z",volume:"M3 9v6h4l5 5V4L7 9zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z",captions:"M3 5h18v14H3zm2 2v10h14V7zm2 3h4v1.5H8.5v1H11V14H7zm6 0h4v1.5h-2.5v1H17V14h-4z",fullscreen:"M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z",theater:"M2 6h20v12H2zm2 2v8h16V8z",miniplayer:"M3 5h18v14H3zm2 2v10h14V7zm7 4h6v5h-6z",reply:"M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z",playlistAdd:"M3 5h12v2H3zm0 4h12v2H3zm0 4h8v2H3zm14 0v-3h2v3h3v2h-3v3h-2v-3h-3v-2z",link:"M10.6 13.4a1 1 0 0 1 0-1.4l3.5-3.5a3 3 0 0 1 4.2 4.2l-2.1 2.1-1.4-1.4 2.1-2.1a1 1 0 0 0-1.4-1.4L12 13.4a1 1 0 0 1-1.4 0zm2.8-2.8a1 1 0 0 1 0 1.4l-3.5 3.5a3 3 0 0 1-4.2-4.2l2.1-2.1 1.4 1.4-2.1 2.1a1 1 0 0 0 1.4 1.4L12 10.6a1 1 0 0 1 1.4 0z",avatar:"M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 4a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm0 9c-2.7 0-5 1.2-6 3a8 8 0 0 0 12 0c-1-1.8-3.3-3-6-3z",live:"M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM6.3 6.3l1.4 1.4a6 6 0 0 0 0 8.6l-1.4 1.4a8 8 0 0 1 0-11.4zm11.4 0a8 8 0 0 1 0 11.4l-1.4-1.4a6 6 0 0 0 0-8.6z"};function Ry(e){const t=My[e];if(t===void 0)throw new Error(`Unknown icon ${e}`);return t}let kt=null;const Ai=new WeakMap;function Dy(e,t){if(!kt){const i=S.getNumber("image_lazy_load_margin_px",600);kt=new IntersectionObserver(n=>{for(const s of n){if(!s.isIntersecting)continue;const r=Ai.get(s.target);Ai.delete(s.target),kt.unobserve(s.target),r&&r()}},{rootMargin:`${i}px 0px`})}Ai.set(e,t),kt.observe(e)}function Ly(e){kt&&Ai.has(e)&&(Ai.delete(e),kt.unobserve(e))}var re,qt,Jt,nn,sn;class $y{constructor(){b(this,re,null);b(this,qt,new Set);b(this,Jt,0);b(this,nn,0);b(this,sn,()=>this.check())}attach(t){u(this,re)&&u(this,re).removeEventListener("scroll",u(this,sn)),D(this,re,t),t.addEventListener("scroll",u(this,sn),{passive:!0})}get scroller(){return u(this,re)}get scrollTop(){return u(this,re)?u(this,re).scrollTop:0}scrollTo(t){u(this,re)&&u(this,re).scrollTo({top:t,behavior:"instant"})}addTrigger(t,i){const n={element:t,callback:i,fired:!1};return u(this,qt).add(n),()=>u(this,qt).delete(n)}check(){if(!u(this,re))return;const t=u(this,re).scrollTop,i=u(this,re).getBoundingClientRect().bottom,n=S.getNumber("continuation_trigger_margin_px",800);t>u(this,Jt)&&D(this,Jt,t);const s=t>=u(this,nn)?"down":"up";D(this,nn,t);for(const r of[...u(this,qt)]){if(r.fired||!r.element.isConnected)continue;const o=r.element.getBoundingClientRect();o.height===0&&o.width===0||o.top-n<=i&&(r.fired=!0,r.callback())}O.publish(F.LAYOUT_CHANGED,{scrollTop:t,direction:s,maxDepth:u(this,Jt)})}}re=new WeakMap,qt=new WeakMap,Jt=new WeakMap,nn=new WeakMap,sn=new WeakMap;const ts=new $y;y({is:"vp-icon",_template:v`
        <style>
            :host {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: var(--vp-icon-size, 24px);
                height: var(--vp-icon-size, 24px);
                flex: none;
                fill: currentColor;
                color: inherit;
            }
            svg {
                width: 100%;
                height: 100%;
                display: block;
                pointer-events: none;
            }
        </style>
        <svg viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet" focusable="false" aria-hidden="true"><path d$="[[_path(icon)]]"></path></svg>
    `,properties:{icon:String},_path(e){return e?Ry(e):""}});y({is:"vp-image",_template:v`
        <style>
            :host {
                display: block;
                overflow: hidden;
                background: var(--vp-image-placeholder, rgba(0, 0, 0, 0.06));
            }
            img {
                display: block;
                width: 100%;
                height: 100%;
                object-fit: cover;
                opacity: 0;
                transition: opacity 0.2s;
            }
            img.loaded {
                opacity: 1;
            }
            :host([no-fade]) img {
                opacity: 1;
                transition: none;
            }
        </style>
        <img id="img" alt$="[[alt]]" draggable="false" on-load="_onLoad" />
    `,properties:{image:{type:Object,observer:"_imageChanged"},alt:{type:String,value:""},eager:{type:Boolean,value:!1}},attached(){this._requestLoad()},detached(){Ly(this)},_imageChanged(){this.$.img.classList.remove("loaded"),this.isConnected&&this._requestLoad()},_requestLoad(){const e=this.image&&this.image.best?this.image.best.url:"";if(!e){this.$.img.removeAttribute("src");return}if(this.eager||this.__loadedOnce){this._assign(e);return}Dy(this,()=>this._assign(e))},_assign(e){this.__loadedOnce=!0,this.$.img.getAttribute("src")!==e&&(this.$.img.src=e)},_onLoad(){S.isEnabled("image_fade_in")&&this.$.img.classList.add("loaded")}});y({is:"vp-formatted-string",properties:{text:{type:Object,observer:"_textChanged"},simple:{type:String,observer:"_simpleChanged"},linkClass:{type:String,value:"vp-link"}},listeners:{click:"_onClick"},created(){this.__commands=[]},_simpleChanged(e){e!=null&&this._render([{text:e}])},_textChanged(e){if(!e){this._render([]);return}this._render(e.runs??[{text:e.text??""}])},_render(e){const t=g(this);if(this.__commands=[],e.length===1&&!e[0].command&&!e[0].bold&&!e[0].italic){t.textContent=e[0].text,this.toggleAttribute("is-empty",!e[0].text);return}t.textContent="";const i=document.createDocumentFragment();e.forEach((n,s)=>{let r;if(n.command)r=document.createElement("a"),r.className=this.linkClass,r.dataset.run=String(s),n.command.navigate?r.href=cn(n.command.navigate.route,n.command.navigate.params):n.command.openUrl&&(r.href=n.command.openUrl.url,r.rel="nofollow"),this.__commands[s]=n.command;else if(n.bold||n.italic)r=document.createElement("span");else{i.appendChild(document.createTextNode(n.text));return}n.bold&&r.classList.add("bold"),n.italic&&r.classList.add("italic"),r.textContent=n.text,i.appendChild(r)}),t.appendChild(i),this.toggleAttribute("is-empty",e.length===0)},_onClick(e){const t=e.target.closest?e.target.closest("a[data-run]"):null;if(!t)return;const i=this.__commands[Number(t.dataset.run)];i&&(e.preventDefault(),e.stopPropagation(),J(i,{source:this}))}});y({is:"vp-badge",_template:v`
        <style include="vp-shared-styles">
            :host {
                display: inline-flex;
            }
            .badge {
                display: inline-flex;
                align-items: center;
                height: 18px;
                padding: 0 6px;
                border: 1px solid var(--vp-divider-strong);
                border-radius: 4px;
                background: transparent;
                color: var(--vp-text-secondary);
                font-size: 1.1rem;
                font-weight: 700;
                line-height: 16px;
                letter-spacing: 0.4px;
                text-transform: uppercase;
            }
            :host([kind="live"]) .badge {
                border-color: var(--vp-highlight);
                color: var(--vp-highlight);
            }
            :host([kind="verified"]) .badge {
                border: 0;
                padding: 0;
            }
        </style>
        <div class="badge" aria-label$="[[label]]">
            <vp-icon icon="[[icon]]" style="--vp-icon-size: 14px" hidden$="[[!icon]]"></vp-icon>
            <span>[[label]]</span>
        </div>
    `,properties:{label:String,icon:{type:String,value:""},kind:{type:String,reflectToAttribute:!0}}});y({is:"vp-spinner",_template:v`
        <style>
            :host {
                display: inline-block;
                width: 32px;
                height: 32px;
            }
            .ring {
                width: 100%;
                height: 100%;
                border-radius: 50%;
                border: 3px solid rgba(0, 0, 0, 0.1);
                border-top-color: var(--vp-text-secondary);
            }
            :host([active]) .ring {
                animation: spin 1s linear infinite;
            }
            @keyframes spin {
                to {
                    transform: rotate(360deg);
                }
            }
        </style>
        <div class="ring" role="progressbar" aria-label="Loading"></div>
    `,properties:{active:{type:Boolean,reflectToAttribute:!0,value:!1}}});y({is:"vp-tooltip",_template:v`
        <style>
            :host {
                position: absolute;
                z-index: 10;
                pointer-events: none;
            }
            .bubble {
                padding: 8px;
                border-radius: 4px;
                background: rgba(97, 97, 97, 0.92);
                color: #fff;
                font-size: 1.2rem;
                white-space: nowrap;
                opacity: 0;
                transition: opacity 0.1s;
            }
            :host([visible]) .bubble {
                opacity: 1;
            }
        </style>
        <div class="bubble" role="tooltip">[[text]]</div>
    `,properties:{text:String,visible:{type:Boolean,reflectToAttribute:!0,value:!1}}});const Eh={properties:{tooltip:String},listeners:{mouseenter:"_showTooltip",mouseleave:"_hideTooltip"},_showTooltip(){!this.tooltip||!S.isEnabled("tooltips_enabled")||(this.__tooltip||(this.__tooltip=document.createElement("vp-tooltip"),g(this.root??this).appendChild(this.__tooltip)),this.__tooltip.text=this.tooltip,this.__tooltip.visible=!0)},_hideTooltip(){this.__tooltip&&(this.__tooltip.visible=!1)}};y({is:"vp-button",behaviors:[Eh],_template:v`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: inline-flex;
                position: relative;
            }
            :host([stretch]) .button {
                width: 100%;
            }
            .label:empty {
                display: none;
            }
        </style>
        <button id="button" class$="[[_classes(variant, size, iconOnly)]]" aria-label$="[[_ariaLabel(ariaText, label)]]" aria-pressed$="[[_pressed(toggled, toggleable)]]" disabled$="[[disabled]]" on-click="_onClick">
            <vp-icon class="icon" icon="[[_icon(icon, toggledIcon, toggled)]]" hidden$="[[!icon]]"></vp-icon>
            <span class="label">[[_label(label, toggledLabel, toggled)]]</span>
        </button>
    `,properties:{icon:{type:String,value:""},toggledIcon:String,label:String,toggledLabel:String,ariaText:String,variant:{type:String,value:"tonal"},size:{type:String,value:""},disabled:{type:Boolean,value:!1},toggleable:{type:Boolean,value:!1},toggled:{type:Boolean,value:!1,notify:!0,reflectToAttribute:!0},command:Object,ve:Object,iconOnly:{type:Boolean,computed:"_isIconOnly(icon, label)"}},_isIconOnly(e,t){return!!e&&!t},_classes(e,t,i){return["button",e,t,i?"icon-only":""].filter(Boolean).join(" ")},_ariaLabel(e,t){return e||t||""},_pressed(e,t){return t?String(!!e):null},_icon(e,t,i){return i&&t?t:e},_label(e,t,i){return i&&t?t:e??""},_onClick(e){e.stopPropagation(),this.toggleable&&(this.toggled=!this.toggled),this.command&&J(this.command,{ve:this.ve,source:this}),this.dispatchEvent(new CustomEvent("vp-button-tap",{bubbles:!0,composed:!0,detail:{toggled:this.toggled}}))}});const dn={stampArray(e,t,i,n){const s=g(e);let r=e.__stampedElements;r||(r=[],e.__stampedElements=r);const o=t??[];for(let a=0;a<o.length;a++){let l=r[a];l?n(l,o[a],a):(l=document.createElement(i),n(l,o[a],a),s.appendChild(l),r.push(l))}for(;r.length>o.length;)s.removeChild(r.pop());return r}},B={properties:{data:{type:Object,observer:"_rendererDataChanged"},hidden:{type:Boolean,reflectToAttribute:!0,value:!1}},attached(){this.data&&this.data.ve&&L.observeImpressions(this,this.data.ve)},detached(){L.unobserveImpressions(this)},_rendererDataChanged(e,t){t&&t.ve&&this.isConnected&&L.unobserveImpressions(this),e&&e.ve&&this.isConnected&&L.observeImpressions(this,e.ve),this.dataChanged&&this.dataChanged(e,t)},executeItemCommand(e,t){var i;return J(e,{ve:t??((i=this.data)==null?void 0:i.ve),source:this})},onLinkClick(e,t,i){e.ctrlKey||e.metaKey||e.shiftKey||e.button===1||(e.preventDefault(),e.stopPropagation(),this.executeItemCommand(t,i))},hrefFor(e){if(!e||!e.navigate)return"#";const{route:t,params:i,meta:n}=e.navigate;return n&&n.url?n.url:cn(t,{...i,sp:i.filter})},textOf(e){return e?e.runs?py(e.runs):e.text??"":""},viewsText(e){return e===void 0?"":ch(e)},compactNumber(e){return e==null?"":on(e)},ageText(e){return e===void 0?"":ly(e)},durationText(e){return e===void 0?"":Ke(e)},subscribersText(e){return e===void 0?"":ry(e)},sourceUrl(e){return e&&e.best?e.best.url:""},lockupLabel(e){return!e||!S.isEnabled("accessibility_labels")?"":e.title&&e.title.accessibility?e.title.accessibility.label:x("VIDEO_A11Y",{title:this.textOf(e.title),owner:e.owner?e.owner.name:"",views:this.viewsText(e.views),ago:this.ageText(e.ageSeconds),duration:e.duration?dh(e.duration):""})},isEmpty(e){return!e||!e.length},msg(e,t){return x(e,t)}},hn={properties:{entityKey:{type:String,observer:"_entityKeyChanged"},entity:{type:Object,value:null}},attached(){this._subscribeEntity()},detached(){this._unsubscribeEntity()},_entityKeyChanged(){this.isConnected&&this._subscribeEntity()},_subscribeEntity(){this._unsubscribeEntity(),this.entityKey&&(this.__entityUnsubscribe=xe.subscribe(this.entityKey,e=>this._setEntity(e)),this._setEntity(xe.get(this.entityKey)))},_unsubscribeEntity(){this.__entityUnsubscribe&&(this.__entityUnsubscribe(),this.__entityUnsubscribe=null)},_setEntity(e){this.entity=e,this.entityChanged&&this.entityChanged(e)}};function na(e){return!e||!e.navigate?"#":cn(e.navigate.route,{...e.navigate.params,sp:e.navigate.params.filter})}y({is:"vp-thumbnail-hover-button",behaviors:[hn],_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
            }
            button {
                display: flex;
                align-items: center;
                height: 30px;
                border-radius: 15px;
                background: rgba(255, 253, 249, 0.94);
                color: var(--vp-text-primary);
                box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
                overflow: hidden;
            }
            :host([toggled]) button {
                background: var(--vp-accent);
                color: var(--vp-accent-contrast);
            }
            vp-icon {
                --vp-icon-size: 18px;
                margin: 6px;
            }
            .label {
                max-width: 0;
                overflow: hidden;
                white-space: nowrap;
                font-size: 1.2rem;
                font-weight: 600;
                transition: max-width 0.15s, padding 0.15s;
            }
            button:hover .label {
                max-width: 160px;
                padding-right: 10px;
            }
        </style>
        <button aria-label$="[[_label(action, toggled)]]" aria-pressed$="[[_bool(toggled)]]" on-click="_onClick">
            <vp-icon icon="[[_icon(action, toggled)]]"></vp-icon>
            <span class="label">[[_label(action, toggled)]]</span>
        </button>
    `,properties:{action:{type:Object,observer:"_actionChanged"},videoId:String,toggled:{type:Boolean,value:!1,reflectToAttribute:!0}},_actionChanged(e){this.entityKey=e?e.entityKey:null},entityChanged(e){this.toggled=!!e&&!!e[this.action.field]},_bool(e){return String(!!e)},_icon(e,t){return t?e.toggledIcon:e.icon},_label(e,t){return t?e.toggledLabel:e.label},_onClick(e){e.preventDefault(),e.stopPropagation(),J({signal:{name:this.action.field==="watchLater"?"watchLater":"addToQueue",videoId:this.videoId}},{source:this})}});y({is:"vp-thumbnail-progress",behaviors:[hn],_template:v`
        <style>
            :host {
                display: block;
                position: absolute;
                left: 0;
                right: 0;
                bottom: 0;
                height: 4px;
                background: rgba(255, 255, 255, 0.45);
            }
            :host([hidden]) {
                display: none;
            }
            div {
                height: 100%;
                background: var(--vp-highlight);
            }
        </style>
        <div style$="width: [[percent]]%"></div>
    `,properties:{percent:{type:Number,value:0}},entityChanged(e){this.percent=e?e.progress:0,this.hidden=!this.percent||!S.isEnabled("thumbnail_resume_progress")}});y({is:"vp-thumbnail-overlay",_template:v`
        <style include="vp-shared-styles">
            :host {
                display: contents;
            }
            .time-status {
                position: absolute;
                right: 6px;
                bottom: 6px;
                display: flex;
                align-items: center;
                height: 20px;
                padding: 0 6px;
                border-radius: 4px;
                background: var(--vp-overlay);
                color: #fff;
                font-size: 1.15rem;
                font-weight: 600;
                letter-spacing: 0.3px;
                font-variant-numeric: tabular-nums;
            }
            .time-status.long::before {
                content: "";
                width: 6px;
                height: 6px;
                margin-right: 5px;
                border-radius: 50%;
                background: var(--vp-highlight);
            }
            .hover-text {
                position: absolute;
                left: 0;
                right: 0;
                bottom: 0;
                display: flex;
                align-items: center;
                gap: 6px;
                padding: 6px 8px;
                color: #fff;
                background: linear-gradient(transparent, rgba(43, 89, 195, 0.85));
                font-size: 1.15rem;
                font-weight: 600;
                opacity: var(--vp-thumbnail-hover-opacity, 0);
            }
            .hover-text vp-icon {
                --vp-icon-size: 16px;
            }
        </style>
        <div class$="time-status [[payload.style]]" hidden$="[[!_is(kind, 'timeStatus')]]" aria-label$="[[_durationLabel(kind, payload)]]">[[_duration(kind, payload)]]</div>
        <vp-thumbnail-progress entity-key="[[_progressKey(kind, payload)]]" hidden$="[[!_is(kind, 'resumeProgress')]]"></vp-thumbnail-progress>
        <div class="hover-text" hidden$="[[!_is(kind, 'nowPlaying')]]"><vp-icon icon="play"></vp-icon><span>[[payload.text]]</span></div>
    `,properties:{kind:String,payload:Object},_is(e,t){return e===t},_duration(e,t){return e==="timeStatus"?Ke(t.seconds):""},_durationLabel(e,t){return e==="timeStatus"?dh(t.seconds):""},_progressKey(e,t){return e==="resumeProgress"?t.entityKey:null}});y({is:"vp-thumbnail",_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
                position: relative;
                width: 100%;
            }
            a {
                display: block;
                position: relative;
                width: 100%;
                padding-top: var(--vp-thumbnail-ratio, 56.25%);
                border-radius: var(--vp-thumbnail-radius, 6px);
                overflow: hidden;
                outline: 1px solid rgba(29, 28, 36, 0.06);
                outline-offset: -1px;
            }
            :host([portrait]) a {
                padding-top: 177.78%;
            }
            vp-image {
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
            }
            .hover-actions {
                position: absolute;
                top: 6px;
                right: 6px;
                display: flex;
                flex-direction: column;
                gap: 6px;
                opacity: 0;
            }
            :host(:hover) .hover-actions {
                opacity: 1;
            }
            :host(:hover) {
                --vp-thumbnail-hover-opacity: 1;
            }
        </style>
        <a id="link" href$="[[_href(command)]]" tabindex="-1" aria-hidden="true" on-click="_onTap">
            <vp-image id="image" image="[[image]]" eager="[[eager]]"></vp-image>
            <div id="statusOverlays"></div>
        </a>
        <div id="hoverActions" class="hover-actions" hidden$="[[!_hoverEnabled()]]"></div>
    `,behaviors:[dn],properties:{image:Object,overlays:{type:Array,value:()=>[]},command:Object,videoId:String,ve:Object,portrait:{type:Boolean,reflectToAttribute:!0,value:!1},eager:{type:Boolean,value:!1},showHoverText:{type:Boolean,value:!1}},observers:["_stampOverlays(overlays, videoId, showHoverText)"],_stampOverlays(e,t,i){const n=[],s=[];for(const r of e??[]){const[o]=Object.keys(r);o==="hoverAction"?s.push(r[o]):(o!=="nowPlaying"||i)&&n.push({kind:o,payload:r[o]})}this.stampArray(this.$.statusOverlays,n,"vp-thumbnail-overlay",(r,o)=>{r.kind=o.kind,r.payload=o.payload}),this.stampArray(this.$.hoverActions,s,"vp-thumbnail-hover-button",(r,o)=>{r.videoId=t,r.action=o})},_href(e){return na(e)},_hoverEnabled(){return S.isEnabled("thumbnail_hover_overlays")},_onTap(e){e.ctrlKey||e.metaKey||(e.preventDefault(),e.stopPropagation(),J(this.command,{ve:this.ve,source:this}))}});y({is:"vp-avatar",_template:v`
        <style>
            :host {
                display: block;
                width: var(--vp-avatar-size, 36px);
                height: var(--vp-avatar-size, 36px);
                flex: none;
            }
            a,
            vp-image {
                display: block;
                width: 100%;
                height: 100%;
                border-radius: var(--vp-avatar-radius, 30%);
                overflow: hidden;
            }
        </style>
        <a href$="[[_href(command)]]" on-click="_onTap" aria-label$="[[label]]"><vp-image image="[[image]]" alt="[[label]]"></vp-image></a>
    `,properties:{image:Object,label:String,command:Object,ve:Object},_href(e){return na(e)},_onTap(e){this.command&&(e.preventDefault(),e.stopPropagation(),J(this.command,{ve:this.ve,source:this}))}});y({is:"vp-channel-name",behaviors:[Eh],_template:v`
        <style include="vp-shared-styles">
            :host {
                display: inline-flex;
                align-items: center;
                min-width: 0;
                max-width: 100%;
                color: var(--vp-text-secondary);
            }
            a {
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }
            a:hover {
                color: var(--vp-text-primary);
            }
            vp-icon {
                --vp-icon-size: 14px;
                margin-left: 4px;
            }
        </style>
        <a id="name" href$="[[_href(owner)]]" on-click="_onTap">[[owner.name]]</a>
        <vp-icon icon="verified" aria-label$="[[_verified()]]" hidden$="[[!owner.verified]]"></vp-icon>
    `,properties:{owner:{type:Object,observer:"_ownerChanged"}},_ownerChanged(e){this.tooltip=e?e.name:""},_verified(){return x("VERIFIED")},_href(e){return e?na(e.onTap):"#"},_onTap(e){e.preventDefault(),e.stopPropagation(),J(this.owner.onTap,{ve:this.owner.ve,source:this})}});let Et=null;y({is:"vp-menu-popup",_template:v`
        <style include="vp-shared-styles">
            :host {
                position: fixed;
                z-index: 100;
                min-width: 220px;
                padding: 6px;
                border: 1px solid var(--vp-border);
                border-radius: 10px;
                background: var(--vp-surface-raised);
                box-shadow: 0 12px 32px rgba(29, 28, 36, 0.14);
            }
            button {
                display: flex;
                align-items: center;
                gap: 12px;
                width: 100%;
                height: 34px;
                padding: 0 10px;
                border-radius: 6px;
                font-size: 1.4rem;
                text-align: left;
            }
            button:hover {
                background: var(--vp-accent-soft);
            }
            vp-icon {
                --vp-icon-size: 18px;
                color: var(--vp-text-secondary);
            }
        </style>
        <div role="menu">
            <template is="dom-repeat" items="[[items]]">
                <button role="menuitem" on-click="_onItem"><vp-icon icon="[[item.icon]]"></vp-icon><span>[[item.label]]</span></button>
            </template>
        </div>
    `,properties:{items:Array,ve:Object},_onItem(e){const t=e.model.item;this.close(),J(t.command,{ve:this.ve,source:this})},open(e){const t=e.getBoundingClientRect();this.style.top=`${Math.round(t.bottom)}px`,this.style.left=`${Math.max(8,Math.round(t.right-220))}px`,Et&&Et!==this&&Et.close(),Et=this},close(){Et===this&&(Et=null);const e=g(this).parentNode;e&&g(e).removeChild(this)}});y({is:"vp-menu-button",_template:v`
        <style>
            :host {
                display: inline-block;
            }
        </style>
        <vp-button icon="more" variant="text" size="small" aria-text="[[_label()]]" on-vp-button-tap="_open"></vp-button>
    `,properties:{menu:Object},_label(){return x("ACTION_MENU")},_open(e){if(e.stopPropagation(),!this.menu)return;const t=document.createElement("vp-menu-popup");t.items=this.menu.items,t.ve=this.menu.ve,g(document.body).appendChild(t),t.open(this),L.logInteraction(this.menu.ve,"open-menu")}});y({is:"vp-continuation",behaviors:[B],_template:v`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: flex;
                justify-content: center;
                padding: 16px 0;
                min-height: 64px;
            }
            .button.text {
                border: 1px dashed var(--vp-divider-strong);
            }
        </style>
        <button class="button text" hidden$="[[!_isButton(data.trigger)]]" on-click="_load">[[_buttonLabel(data.target)]]</button>
        <vp-spinner active="[[loading]]" hidden$="[[_isButton(data.trigger)]]"></vp-spinner>
    `,properties:{loading:{type:Boolean,value:!1}},attached(){this.data&&this.data.trigger==="scroll"&&(this.__removeTrigger=ts.addTrigger(this,()=>this._load()))},detached(){this.__removeTrigger&&(this.__removeTrigger(),this.__removeTrigger=null)},_isButton(e){return e==="button"},_buttonLabel(e){return e&&e.startsWith("replies:")?x("SHOW_MORE_REPLIES"):x("SHOW_MORE_RESULTS")},_load(){this.loading||(this.loading=!0,J({continuation:{token:this.data.token,target:this.data.target}},{source:this}))}});y({is:"vp-chip-cloud",_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
                position: relative;
            }
            #scroller {
                display: flex;
                gap: 8px;
                overflow-x: auto;
                scrollbar-width: none;
                padding: 12px 0;
            }
            #scroller::-webkit-scrollbar {
                display: none;
            }
            .chip {
                display: inline-flex;
                align-items: center;
                height: 30px;
                padding: 0 14px;
                border-radius: 999px;
                border: 1px solid var(--vp-border);
                background: var(--vp-surface-raised);
                font-size: 1.3rem;
                font-weight: 600;
                white-space: nowrap;
                color: var(--vp-text-secondary);
            }
            .chip:hover {
                border-color: var(--vp-divider-strong);
                color: var(--vp-text-primary);
            }
            .chip[aria-selected="true"] {
                border-color: var(--vp-accent);
                background: var(--vp-accent-soft);
                color: var(--vp-accent);
            }
            .chip[aria-selected="true"]::before {
                content: "✓";
                margin-right: 6px;
                font-size: 1.1rem;
            }
            .arrow {
                position: absolute;
                top: 13px;
                z-index: 1;
                background: linear-gradient(90deg, transparent, var(--vp-background) 40%);
            }
            .arrow.left {
                left: 0;
                background: linear-gradient(270deg, transparent, var(--vp-background) 40%);
            }
            .arrow.right {
                right: 0;
            }
        </style>
        <div id="scroller" role="tablist" aria-label$="[[label]]" on-scroll="_updateArrows">
            <template is="dom-repeat" items="[[chips]]" as="chip">
                <button class="chip" role="tab" aria-selected$="[[_selected(chip, selectedId)]]" data-chip-id$="[[chip.id]]" on-click="_onChip">[[chip.label]]</button>
            </template>
        </div>
        <vp-button class="arrow left" icon="chevronLeft" variant="text" size="small" hidden$="[[!showLeft]]" on-vp-button-tap="_scrollLeft"></vp-button>
        <vp-button class="arrow right" icon="chevronRight" variant="text" size="small" hidden$="[[!showRight]]" on-vp-button-tap="_scrollRight"></vp-button>
    `,properties:{chips:{type:Array,observer:"_chipsChanged"},label:String,selectedId:String,showLeft:{type:Boolean,value:!1},showRight:{type:Boolean,value:!1}},_chipsChanged(e){const t=e?e.find(i=>i.selected):null;this.selectedId=t?t.id:"",S.isEnabled("horizontal_list_arrow_buttons")&&he.addJob(()=>this._updateArrows(),we.LOW,"chip-arrows")},_selected(e,t){return String(e.id===t)},_updateArrows(){const e=this.$.scroller;this.showLeft=e.scrollLeft>0,this.showRight=e.scrollLeft+e.clientWidth<e.scrollWidth-1},_scrollLeft(){this.$.scroller.scrollBy({left:-this.$.scroller.clientWidth/2,behavior:"instant"})},_scrollRight(){this.$.scroller.scrollBy({left:this.$.scroller.clientWidth/2,behavior:"instant"})},_onChip(e){const t=e.model.chip;t.id!==this.selectedId&&(this.selectedId=t.id,this.dispatchEvent(new CustomEvent("vp-chip-selected",{bubbles:!0,composed:!0,detail:{chip:t}})),t.command&&J(t.command,{source:this}))}});const is=new Set;let io=0;function Hy(){io=0;const e=[...is];is.clear();const t=e.map(i=>i.isConnected&&!i.expanded&&i.isOverflowing());e.forEach((i,n)=>{i.collapsible=t[n]})}y({is:"vp-expander",_template:v`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: block;
                position: relative;
            }
            #content {
                overflow: hidden;
            }
            :host(:not([expanded])) #content {
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: var(--vp-expander-lines, 4);
            }
            .toggle {
                margin-top: 4px;
                font-size: 1.3rem;
                font-weight: 650;
                color: var(--vp-link);
            }
            .toggle:hover {
                text-decoration: underline;
            }
        </style>
        <div id="content"><slot></slot></div>
        <button class="toggle" hidden$="[[!collapsible]]" on-click="_toggle">[[_toggleLabel(expanded)]]</button>
    `,properties:{expanded:{type:Boolean,reflectToAttribute:!0,value:!1,notify:!0},collapsible:{type:Boolean,value:!1},lines:{type:Number,observer:"_linesChanged"}},attached(){this.scheduleMeasure()},detached(){is.delete(this)},_linesChanged(e){this.style.setProperty("--vp-expander-lines",String(e))},scheduleMeasure(){is.add(this),io||(io=he.addJob(Hy,we.LOW,"expander-measure"))},isOverflowing(){const e=this.$.content;return e.scrollHeight>e.clientHeight+1},_toggleLabel(e){return x(e?"SHOW_LESS":"READ_MORE")},_toggle(e){e.stopPropagation(),this.expanded=!this.expanded,this.dispatchEvent(new CustomEvent("vp-expander-toggled",{bubbles:!0,composed:!0,detail:{expanded:this.expanded}}))}});y({is:"vp-subscribe-button",behaviors:[hn],_template:v`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: inline-flex;
            }
        </style>
        <button class$="[[_classes(entity.subscribed)]]" aria-label$="[[_ariaLabel(entity.subscribed, channelName)]]" on-click="_toggle">
            <vp-icon class="icon" icon="bell" hidden$="[[!entity.subscribed]]"></vp-icon>
            <span>[[_label(entity.subscribed)]]</span>
            <vp-icon class="icon" icon="chevronDown" style="margin: 0 -6px 0 0" hidden$="[[!entity.subscribed]]"></vp-icon>
        </button>
    `,properties:{channelName:String},_classes(e){return e?"button tonal":"button filled"},_label(e){return x(e?"SUBSCRIBED":"SUBSCRIBE")},_ariaLabel(e,t){return e?x("UNSUBSCRIBE_A11Y",{channel:t}):x("SUBSCRIBE_A11Y",{channel:t})},_toggle(e){e.stopPropagation(),J({signal:{name:"toggleSubscription",key:this.entityKey}},{source:this})}});y({is:"vp-like-buttons",behaviors:[hn],_template:v`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: inline-flex;
            }
            .button[aria-pressed="true"] {
                border-color: var(--vp-accent);
                background: var(--vp-accent-soft);
                color: var(--vp-accent);
            }
        </style>
        <div class="segmented">
            <button class="button" aria-pressed$="[[_is(entity.status, 'like')]]" aria-label$="[[_likeLabel(entity.likes, entity.status)]]" on-click="_like"><vp-icon class="icon" icon="heart"></vp-icon><span>[[_count(entity.likes)]]</span></button>
            <div class="divider"></div>
            <button class="button" aria-pressed$="[[_is(entity.status, 'dislike')]]" aria-label$="[[_dislikeLabel()]]" on-click="_dislike"><vp-icon class="icon" icon="notForMe"></vp-icon><span>[[_dislikeLabel()]]</span></button>
        </div>
    `,_is(e,t){return String(e===t)},_count(e){return e===void 0?"":on(e)},_likeLabel(e,t){return t==="like"?x("UNLIKE_A11Y"):x("LIKE_A11Y",{count:e??0})},_dislikeLabel(){return x("DISLIKE")},_like(e){e.stopPropagation(),J({signal:{name:"toggleLike",key:this.entityKey,value:"like"}},{source:this})},_dislike(e){e.stopPropagation(),J({signal:{name:"toggleLike",key:this.entityKey,value:"dislike"}},{source:this})}});y({is:"vp-sort-menu",_template:v`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: inline-block;
                position: relative;
            }
            .options {
                position: absolute;
                top: 38px;
                left: 0;
                z-index: 20;
                min-width: 180px;
                padding: 6px;
                border: 1px solid var(--vp-border);
                border-radius: 10px;
                background: var(--vp-surface-raised);
                box-shadow: 0 12px 32px rgba(29, 28, 36, 0.14);
            }
            .option {
                display: block;
                width: 100%;
                padding: 8px 10px;
                border-radius: 6px;
                font-size: 1.4rem;
                text-align: left;
            }
            .option:hover,
            .option[aria-selected="true"] {
                background: var(--vp-accent-soft);
            }
        </style>
        <button class="button text" style="color: var(--vp-text-primary)" aria-haspopup="listbox" aria-expanded$="[[_bool(open)]]" on-click="_toggle"><vp-icon class="icon" icon="sort"></vp-icon><span>[[label]]</span></button>
        <template is="dom-if" if="[[open]]" restamp>
            <div class="options" role="listbox">
                <template is="dom-repeat" items="[[options]]" as="option">
                    <button class="option" role="option" aria-selected$="[[_bool(option.selected)]]" on-click="_select">[[option.label]]</button>
                </template>
            </div>
        </template>
    `,properties:{options:Array,label:String,open:{type:Boolean,value:!1}},_bool(e){return String(!!e)},_toggle(e){e.stopPropagation(),this.open=!this.open},_select(e){const t=e.model.option;this.open=!1,this.dispatchEvent(new CustomEvent("vp-sort-selected",{bubbles:!0,composed:!0,detail:{option:t}})),O.publish(F.TOAST,{text:t.label})}});const Ch=new Map;function ie(e,t){Ch.set(e,t)}function ns(e){for(const t in e)return t;throw new Error("Empty item")}function zl(e){const t=Ch.get(e);if(!t)throw new Error(`No component registered for ${e}`);return t}function Fl(e,t){const i=document.createElement(e);return i.data=t,i}const Se={properties:{targetId:{type:String,observer:"_targetIdChanged"},itemCount:{type:Number,value:0,notify:!0},rendering:{type:Boolean,value:!1,reflectToAttribute:!0}},created(){this.__records=[],this.__pendingItems=[],this.__renderJob=0,this.__listGeneration=0},attached(){this.targetId&&Yn(this.targetId,this)},detached(){this.targetId&&Kn(this.targetId,this)},_targetIdChanged(e,t){t&&Kn(t,this),e&&this.isConnected&&Yn(e,this)},get listContainer(){return this.$.items},setItems(e){this.__listGeneration++,this._cancelPendingRender();const t=this.__records,i=g(this.listContainer),n=S.getNumber("lazy_list_initial_chunk",6),s=Math.min(e.length,Math.max(n,this.minSyncItems??0)),r=[];let o=0;for(;o<s;o++){const a=e[o],l=ns(a),c=zl(l),d=a[l],p=t[o];if(p&&p.tag===c)p.element.data!==d&&(p.element.data=d);else{const f=Fl(c,d);p?(i.replaceChild(f,p.element),t[o]={tag:c,key:l,element:f}):(i.appendChild(f),t.push({tag:c,key:l,element:f}))}r.push(d.ve)}for(let a=t.length-1;a>=o;a--)i.removeChild(t[a].element);t.length=o,L.graft(r),this.itemCount=t.length,o<e.length?this._queueItems(e.slice(o)):this._itemsRendered()},clearItems(){this.setItems([])},appendItems(e){this._removeContinuationRecords(),this._queueItems(e)},reloadItems(e){this.setItems(e)},get renderedItems(){return this.__records.map(e=>e.element)},_removeContinuationRecords(){const e=this.__records,t=g(this.listContainer);for(let i=e.length-1;i>=0;i--)e[i].key==="continuation"&&(t.removeChild(e[i].element),e.splice(i,1))},_queueItems(e){this.__pendingItems.push(...e),this.rendering=!0,this.__renderJob||(this.__renderJob=he.addJob(()=>this._renderChunk(this.__listGeneration),we.NORMAL,`list:${this.localName}`))},_cancelPendingRender(){this.__renderJob&&(he.cancelJob(this.__renderJob),this.__renderJob=0),this.__pendingItems=[]},_renderChunk(e){if(this.__renderJob=0,e!==this.__listGeneration)return;const t=S.getNumber("lazy_list_chunk_size",4),i=this.__pendingItems.splice(0,t),n=g(this.listContainer),s=document.createDocumentFragment(),r=[];for(const o of i){const a=ns(o),l=zl(a),c=Fl(l,o[a]);s.appendChild(c),this.__records.push({tag:l,key:a,element:c}),r.push(o[a].ve)}n.appendChild(s),L.graft(r),this.itemCount=this.__records.length,this.__pendingItems.length?this.__renderJob=he.addJob(()=>this._renderChunk(e),we.NORMAL,`list:${this.localName}`):this._itemsRendered()},_itemsRendered(){this.rendering=!1,this.itemsRendered&&this.itemsRendered()}};y({is:"vp-inline-chapter",_template:v`
        <style include="vp-shared-styles">
            :host {
                display: flex;
                gap: 8px;
                width: 180px;
                flex: none;
            }
            vp-image {
                width: 64px;
                height: 36px;
                border-radius: 4px;
                flex: none;
            }
            .name {
                font-size: 1.2rem;
                line-height: 1.6rem;
                font-weight: 600;
                color: var(--vp-text-primary);
            }
            .time {
                font-size: 1.15rem;
                font-weight: 700;
                color: var(--vp-link);
                font-variant-numeric: tabular-nums;
            }
        </style>
        <vp-image image="[[chapter.thumbnail]]"></vp-image>
        <div class="column" aria-label$="[[_label(chapter, index)]]"><span class="name clamp-2">[[chapter.title]]</span><span class="time">[[_time(chapter.start)]]</span></div>
    `,properties:{chapter:Object,index:Number},_time(e){return Ke(e)},_label(e,t){return x("CHAPTER_A11Y",{index:t+1,title:e.title,time:Ke(e.start)})}});y({is:"vp-inline-chapters",_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
                margin-top: 10px;
            }
            .header {
                display: flex;
                align-items: center;
                gap: 4px;
                font-size: 1.15rem;
                font-weight: 700;
                letter-spacing: 0.06em;
                text-transform: uppercase;
                color: var(--vp-text-secondary);
            }
            .list {
                display: flex;
                gap: 8px;
                margin-top: 6px;
                overflow: hidden;
            }
        </style>
        <div class="header"><span>[[_count(chapters)]]</span><vp-icon icon="chevronDown" style="--vp-icon-size: 16px"></vp-icon></div>
        <div class="list" id="list"></div>
    `,behaviors:[dn],properties:{chapters:{type:Array,observer:"_chaptersChanged"}},_chaptersChanged(e){this.stampArray(this.$.list,e,"vp-inline-chapter",(t,i,n)=>{t.chapter=i,t.index=n})},_count(e){return e?`${e.length} chapters`:""}});y({is:"vp-video-result",behaviors:[B,dn],_template:v`
        <style include="vp-shared-styles vp-lockup-styles">
            :host {
                display: block;
                margin-top: 12px;
            }
            .lockup {
                padding: 10px;
                border: 1px solid var(--vp-border);
                border-radius: 10px;
                background: var(--vp-surface-raised);
            }
            .lockup:hover {
                border-color: var(--vp-divider-strong);
            }
            .thumb-wrap {
                width: min(360px, 48%);
            }
            .title-row {
                display: flex;
                align-items: flex-start;
                padding-right: 28px;
            }
            h3 {
                flex: 1 1 0;
                min-width: 0;
                margin: 0 0 4px;
            }
            .title {
                --vp-lockup-title-size: 1.7rem;
                --vp-lockup-title-line: 2.3rem;
            }
            .owner-row {
                margin: 10px 0;
                color: var(--vp-text-primary);
                font-weight: 600;
            }
            .snippet {
                margin-bottom: 8px;
                padding-left: 8px;
                border-left: 2px solid var(--vp-divider);
                font-size: 1.25rem;
                line-height: 1.8rem;
                color: var(--vp-text-secondary);
            }
            .snippet .bold {
                color: var(--vp-text-primary);
                background: rgba(236, 178, 46, 0.24);
            }
            vp-avatar {
                --vp-avatar-size: 24px;
            }
            .menu {
                top: 8px;
                right: 6px;
            }
        </style>
        <div class="lockup" id="lockup">
            <div class="thumb-wrap">
                <vp-thumbnail image="[[data.thumbnail]]" overlays="[[data.overlays]]" command="[[data.onTap]]" video-id="[[data.videoId]]" ve="[[data.ve]]" show-hover-text></vp-thumbnail>
            </div>
            <div class="details">
                <div class="title-row">
                    <h3>
                        <a id="title" class="title" href$="[[hrefFor(data.onTap)]]" title$="[[textOf(data.title)]]" aria-label$="[[lockupLabel(data)]]" on-click="_onTitle">
                            <vp-formatted-string text="[[data.title]]"></vp-formatted-string>
                        </a>
                    </h3>
                </div>
                <div class="metadata"><span>[[viewsText(data.views)]]</span><span>[[ageText(data.ageSeconds)]]</span></div>
                <div class="owner-row">
                    <vp-avatar image="[[data.owner.avatar]]" label="[[data.owner.name]]" command="[[data.owner.onTap]]" ve="[[data.owner.ve]]"></vp-avatar>
                    <vp-channel-name owner="[[data.owner]]"></vp-channel-name>
                </div>
                <div class="snippet clamp-2"><vp-formatted-string text="[[data.snippet]]"></vp-formatted-string></div>
                <div id="badges" class="badge-row" hidden$="[[isEmpty(data.badges)]]"></div>
                <vp-inline-chapters chapters="[[_chaptersOf(data.chapters)]]" hidden$="[[!_showChapters(data.chapters)]]"></vp-inline-chapters>
            </div>
            <vp-menu-button class="menu" menu="[[data.menu]]"></vp-menu-button>
        </div>
    `,observers:["_stampBadges(data.badges)"],_stampBadges(e){this.stampArray(this.$.badges,e,"vp-badge",(t,i)=>{t.label=i.label,t.kind=i.style})},_showChapters(e){return S.isEnabled("search_inline_chapters")&&!!e&&e.length>0},_chaptersOf(e){return this._showChapters(e)?e:[]},_onTitle(e){this.onLinkClick(e,this.data.onTap)}});y({is:"vp-channel-result",behaviors:[B],_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
                margin-top: 12px;
            }
            .card {
                display: flex;
                align-items: center;
                gap: 16px;
                padding: 12px 16px 12px 0;
                border-radius: 10px;
                border: 1px solid var(--vp-border);
                background: linear-gradient(120deg, var(--vp-accent-soft), var(--vp-surface-raised) 55%);
            }
            .avatar-wrap {
                width: min(360px, 48%);
                display: flex;
                justify-content: center;
                flex: none;
            }
            vp-avatar {
                --vp-avatar-size: 120px;
            }
            .name {
                display: flex;
                align-items: center;
                gap: 4px;
                font-size: 1.9rem;
                line-height: 2.6rem;
                font-weight: 750;
            }
            .name vp-icon {
                --vp-icon-size: 16px;
                color: var(--vp-accent);
            }
            .meta {
                font-size: 1.25rem;
                line-height: 1.8rem;
                color: var(--vp-text-secondary);
            }
            .description {
                margin-top: 4px;
                font-size: 1.25rem;
                line-height: 1.8rem;
                color: var(--vp-text-secondary);
            }
        </style>
        <div class="card">
            <div class="avatar-wrap"><vp-avatar image="[[data.avatar]]" label="[[data.name]]" command="[[data.onTap]]" ve="[[data.ve]]"></vp-avatar></div>
            <div class="flex-1">
                <a class="name" href$="[[hrefFor(data.onTap)]]" on-click="_onName">
                    <span>[[data.name]]</span>
                    <vp-icon icon="verified" hidden$="[[!data.verified]]"></vp-icon>
                </a>
                <div class="meta"><span>[[data.handle]]</span><span class="dot">[[subscribersText(data.subscribers)]]</span></div>
                <div class="description clamp-2"><vp-formatted-string text="[[data.description]]"></vp-formatted-string></div>
            </div>
            <vp-subscribe-button entity-key="[[_entityKey(data.channelId)]]" channel-name="[[data.name]]"></vp-subscribe-button>
        </div>
    `,_entityKey(e){return`subscription:${e}`},_onName(e){this.onLinkClick(e,this.data.onTap)}});y({is:"vp-short-lockup",behaviors:[B],_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
                width: var(--vp-short-width, 160px);
                flex: none;
            }
            vp-thumbnail {
                --vp-thumbnail-radius: 10px;
            }
            .title {
                margin-top: 8px;
                font-size: 1.35rem;
                line-height: 1.9rem;
                font-weight: 650;
            }
            .views {
                font-size: 1.15rem;
                font-weight: 600;
                color: var(--vp-accent);
            }
            .row {
                position: relative;
                align-items: flex-start;
            }
            vp-menu-button {
                position: absolute;
                top: 4px;
                right: -12px;
            }
        </style>
        <vp-thumbnail portrait image="[[data.thumbnail]]" command="[[data.onTap]]" video-id="[[data.videoId]]" ve="[[data.ve]]"></vp-thumbnail>
        <div class="row">
            <div class="flex-1">
                <a class="title clamp-2" href$="[[hrefFor(data.onTap)]]" on-click="_onTitle"><vp-formatted-string text="[[data.title]]"></vp-formatted-string></a>
                <div class="views">[[_views(data.views)]]</div>
            </div>
            <vp-menu-button menu="[[data.menu]]"></vp-menu-button>
        </div>
    `,_views(e){return x("SHORTS_VIEWS",{short:this.compactNumber(e)})},_onTitle(e){this.onLinkClick(e,this.data.onTap)}});y({is:"vp-shorts-shelf",behaviors:[B,Se],_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
                margin-top: 12px;
                padding: 14px;
                border-radius: 10px;
                background: #1a2233;
                color: #f4f1ea;
                --vp-text-primary: #f4f1ea;
                --vp-text-secondary: #b4bccc;
                --vp-accent: #8fb0ff;
            }
            .header {
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: 1.6rem;
                font-weight: 800;
                letter-spacing: 0.02em;
            }
            .header vp-icon {
                color: var(--vp-highlight);
            }
            #items {
                display: flex;
                gap: 10px;
                margin-top: 12px;
                overflow: hidden;
            }
            :host([layout="grid"]) #items {
                flex-wrap: wrap;
            }
        </style>
        <div class="header"><vp-icon icon="shorts"></vp-icon><span>[[data.title]]</span></div>
        <div id="items"></div>
    `,properties:{layout:{type:String,reflectToAttribute:!0}},dataChanged(e){this.layout=e.layout??"row",this.setItems(e.items)}});y({is:"vp-vertical-shelf",behaviors:[B,Se],_template:v`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: block;
                margin-top: 16px;
                padding: 4px 0 8px;
            }
            .header {
                display: flex;
                align-items: center;
                gap: 10px;
                font-size: 1.3rem;
                font-weight: 800;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                color: var(--vp-text-secondary);
            }
            .header::after {
                content: "";
                flex: 1 1 0;
                height: 1px;
                background: var(--vp-divider-strong);
            }
            #items > :nth-child(n + 3) {
                display: none;
            }
            :host([expanded]) #items > :nth-child(n + 3) {
                display: block;
            }
            .toggle {
                width: 100%;
                margin-top: 10px;
            }
        </style>
        <div class="header">[[data.title]]</div>
        <div id="items"></div>
        <button class="button tonal toggle" on-click="_toggle">[[_toggleLabel(expanded)]]<vp-icon class="icon" icon="[[_toggleIcon(expanded)]]"></vp-icon></button>
    `,properties:{expanded:{type:Boolean,value:!1,reflectToAttribute:!0}},dataChanged(e){this.minSyncItems=e.items.length,this.setItems(e.items)},_toggleLabel(e){return x(e?"SHOW_FEWER":"SHOW_MORE_RESULTS")},_toggleIcon(e){return e?"chevronUp":"chevronDown"},_toggle(){this.expanded=!this.expanded}});y({is:"vp-item-section",behaviors:[B,Se],_template:v`
        <style>
            :host {
                display: block;
            }
        </style>
        <div id="items"></div>
    `,dataChanged(e){this.targetId=e.target,this.setItems(e.items)}});ie("videoResult","vp-video-result");ie("channelResult","vp-channel-result");ie("shortLockup","vp-short-lockup");ie("shortsShelf","vp-shorts-shelf");ie("verticalShelf","vp-vertical-shelf");ie("itemSection","vp-item-section");ie("continuation","vp-continuation");const zy={properties:{response:{type:Object,observer:"_pageResponseChanged"},active:{type:Boolean,value:!1,reflectToAttribute:!0,observer:"_activeChanged"},savedScrollTop:{type:Number,value:0}},_pageResponseChanged(e,t){e&&(this.responseChanged&&this.responseChanged(e,t),e.rootVe&&L.graft([e.rootVe]))},_activeChanged(e){this.hidden=!e,this.activeChanged&&this.activeChanged(e)}},ys=[B,zy];y({is:"vp-search-page",behaviors:[ys,Se],_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
                max-width: 980px;
                margin: 0 auto;
                padding: 0 20px 24px;
            }
            .header {
                position: sticky;
                top: 0;
                z-index: 2;
                background: var(--vp-background);
            }
            .summary {
                font-size: 1.2rem;
                font-weight: 600;
                letter-spacing: 0.04em;
                text-transform: uppercase;
                color: var(--vp-text-disabled);
                padding-bottom: 4px;
            }
            .refinements {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
                margin: 12px 0;
            }
        </style>
        <div class="header">
            <vp-chip-cloud chips="[[chips]]" label="[[_filtersLabel()]]"></vp-chip-cloud>
            <div class="summary">[[_summary(response.estimatedResults)]]</div>
        </div>
        <div id="items"></div>
        <div class="refinements" hidden$="[[isEmpty(refinements)]]">
            <template is="dom-repeat" items="[[refinements]]" as="refinement">
                <a class="chip-like" href$="[[_refinementHref(refinement)]]" on-click="_onRefinement">[[refinement]]</a>
            </template>
        </div>
    `,properties:{chips:Array,refinements:Array},created(){this.minSyncItems=1},attached(){this.__headerSubscription=O.subscribe("header:search-results",e=>{this.chips=e.chips})},detached(){O.unsubscribe(this.__headerSubscription)},responseChanged(e){this.chips=e.header.chips,this.refinements=e.refinements,this.setItems(e.contents.sections),O.publish(F.SEARCH_QUERY_CHANGED,e.query)},_filtersLabel(){return x("FILTERS")},_summary(e){return e?x("RESULTS_FOR",{count:Number(e)}):""},_refinementHref(e){return`/results?search_query=${encodeURIComponent(e)}`},_onRefinement(e){e.preventDefault(),this.executeItemCommand({navigate:{route:"search",params:{query:e.model.refinement}}})}});y({is:"vp-player-shell",_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
                position: relative;
                width: 100%;
                aspect-ratio: 16 / 9;
                max-height: calc(100vh - 169px);
                border-radius: 10px;
                overflow: hidden;
                background: #0b0b10;
                color: #f4f1ea;
            }
            vp-image {
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
                --vp-image-placeholder: #0b0b10;
            }
            .big-play {
                position: absolute;
                left: 50%;
                top: 50%;
                width: 64px;
                height: 64px;
                margin: -32px 0 0 -32px;
                border-radius: 50%;
                background: rgba(255, 253, 249, 0.92);
                color: var(--vp-accent);
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35);
            }
            .big-play vp-icon {
                --vp-icon-size: 30px;
                margin-left: 4px;
            }
            .gradient {
                position: absolute;
                left: 0;
                right: 0;
                bottom: 0;
                height: 96px;
                background: linear-gradient(transparent, rgba(11, 11, 16, 0.75));
            }
            .chrome {
                position: absolute;
                left: 10px;
                right: 10px;
                bottom: 8px;
                padding: 6px 10px 2px;
                border-radius: 10px;
                background: rgba(23, 22, 30, 0.55);
                backdrop-filter: blur(6px);
                -webkit-backdrop-filter: blur(6px);
            }
            .progress {
                position: relative;
                display: flex;
                gap: 3px;
                height: 8px;
                margin-bottom: 2px;
            }
            .segment {
                position: relative;
                height: 4px;
                margin-top: 2px;
                border-radius: 2px;
                background: rgba(244, 241, 234, 0.22);
                overflow: hidden;
            }
            .segment .loaded {
                position: absolute;
                left: 0;
                top: 0;
                bottom: 0;
                background: rgba(244, 241, 234, 0.38);
            }
            .segment .played {
                position: absolute;
                left: 0;
                top: 0;
                bottom: 0;
                background: var(--vp-highlight);
            }
            .scrubber {
                position: absolute;
                top: -2px;
                width: 4px;
                height: 12px;
                margin-left: -2px;
                border-radius: 2px;
                background: #f4f1ea;
            }
            .controls {
                display: flex;
                align-items: center;
                height: 38px;
                gap: 2px;
            }
            .controls button {
                width: 34px;
                height: 34px;
                border-radius: 6px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #f4f1ea;
                opacity: 0.85;
            }
            .controls button:hover {
                opacity: 1;
                background: rgba(244, 241, 234, 0.12);
            }
            .controls vp-icon {
                --vp-icon-size: 20px;
            }
            .time {
                font-size: 1.25rem;
                padding: 0 8px;
                white-space: nowrap;
                font-variant-numeric: tabular-nums;
            }
            .chapter-title {
                font-size: 1.25rem;
                font-weight: 600;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
                color: var(--vp-highlight);
            }
            .spacer {
                flex: 1 1 0;
            }
            .quality {
                position: absolute;
                top: 2px;
                right: 0;
                padding: 0 3px;
                border-radius: 3px;
                background: var(--vp-highlight);
                color: #17161e;
                font-size: 0.8rem;
                font-weight: 800;
                line-height: 1.2rem;
            }
        </style>
        <vp-image image="[[poster]]" eager no-fade></vp-image>
        <button class="big-play" aria-label$="[[msg('PLAY')]]"><vp-icon icon="play"></vp-icon></button>
        <div class="gradient"></div>
        <div class="chrome">
            <div class="progress" role="slider" aria-valuemin="0" aria-valuemax$="[[data.duration]]" aria-valuenow$="[[position]]" aria-valuetext$="[[_timeDisplay(position, data.duration)]]">
                <template is="dom-repeat" items="[[segments]]" as="segment">
                    <div class="segment" style$="flex: [[segment.weight]] 1 0">
                        <div class="loaded" style$="width: [[segment.loaded]]%"></div>
                        <div class="played" style$="width: [[segment.played]]%"></div>
                    </div>
                </template>
                <div class="scrubber" style$="left: [[_percent(position, data.duration)]]%"></div>
            </div>
            <div class="controls">
                <button aria-label$="[[msg('PLAY')]]"><vp-icon icon="play"></vp-icon></button>
                <button aria-label$="[[msg('NEXT')]]"><vp-icon icon="next"></vp-icon></button>
                <button aria-label$="[[msg('MUTE')]]"><vp-icon icon="volume"></vp-icon></button>
                <span class="time">[[_timeDisplay(position, data.duration)]]</span>
                <span class="chapter-title" hidden$="[[!currentChapter]]">[[currentChapter]]</span>
                <span class="spacer"></span>
                <button aria-label$="[[msg('SUBTITLES')]]" hidden$="[[!data.captions]]"><vp-icon icon="captions"></vp-icon></button>
                <button aria-label$="[[msg('SETTINGS')]]" class="relative"><vp-icon icon="settings"></vp-icon><span class="quality" hidden$="[[!_hd(data.qualities)]]">HD</span></button>
                <button aria-label$="[[msg('MINIPLAYER')]]"><vp-icon icon="miniplayer"></vp-icon></button>
                <button aria-label$="[[msg('THEATER')]]"><vp-icon icon="theater"></vp-icon></button>
                <button aria-label$="[[msg('FULLSCREEN')]]"><vp-icon icon="fullscreen"></vp-icon></button>
            </div>
        </div>
    `,behaviors:[B],properties:{poster:Object,position:{type:Number,value:0},segments:Array,currentChapter:String},dataChanged(e){this.poster={best:e.poster.sources[0]},this.position=e.startAt??0;const t=S.isEnabled("watch_player_chapters_bar")&&e.chapters.length?e.chapters:[{title:"",start:0}],i=[];for(let s=0;s<t.length;s++){const r=t[s].start,o=s+1<t.length?t[s+1].start:e.duration,a=Math.min(e.duration,this.position+120);i.push({weight:Math.max(1,o-r),played:this._fraction(this.position,r,o),loaded:this._fraction(a,r,o)})}this.segments=i;const n=t.filter(s=>s.start<=this.position).pop();this.currentChapter=n?n.title:""},_fraction(e,t,i){return e<=t?0:e>=i?100:Math.round((e-t)/(i-t)*100)},_percent(e,t){return t?e/t*100:0},_timeDisplay(e,t){return x("TIME_DISPLAY",{current:Ke(e),total:Ke(t??0)})},_hd(e){return!!e&&e.includes("1080p")}});y({is:"vp-description",_template:v`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: block;
                margin-top: 12px;
                padding: 12px 14px;
                border-radius: 10px;
                border: 1px solid var(--vp-border);
                background: var(--vp-surface-raised);
                font-size: 1.4rem;
                line-height: 2.1rem;
                cursor: pointer;
            }
            :host([expanded]) {
                cursor: default;
            }
            .info {
                font-size: 1.2rem;
                font-weight: 700;
                letter-spacing: 0.04em;
                text-transform: uppercase;
                color: var(--vp-text-secondary);
                margin-bottom: 4px;
            }
            .info span + span::before {
                content: "·";
                margin: 0 6px;
            }
            .hashtag {
                color: var(--vp-link);
                margin-left: 6px;
                text-transform: none;
            }
            p {
                margin: 0 0 12px;
            }
            :host(:not([expanded])) .body {
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: var(--vp-description-lines, 3);
                overflow: hidden;
            }
            :host(:not([expanded])) .extra {
                display: none;
            }
            .chapters {
                display: flex;
                gap: 8px;
                overflow-x: auto;
                padding: 8px 0;
            }
            .chapter {
                display: flex;
                flex-direction: column;
                width: 168px;
                flex: none;
                gap: 4px;
            }
            .chapter .thumb {
                height: 94px;
                border-radius: 6px;
                background: var(--vp-chip);
            }
            .chapter .name {
                font-weight: 650;
            }
            .chapter .time {
                color: var(--vp-link);
                font-size: 1.2rem;
                font-weight: 700;
                font-variant-numeric: tabular-nums;
            }
            .links a {
                display: block;
                color: var(--vp-link);
            }
            .more {
                margin-top: 4px;
                font-size: 1.3rem;
                font-weight: 700;
                color: var(--vp-link);
            }
        </style>
        <div class="info">
            <span>[[_views(data.views)]]</span>
            <span>[[_date(data.ageSeconds, nowSeconds)]]</span>
            <template is="dom-repeat" items="[[data.hashtags]]" as="tag"><a class="hashtag" href$="[[_tagHref(tag)]]">#[[tag]]</a></template>
        </div>
        <div class="body">
            <template is="dom-repeat" items="[[paragraphs]]" as="paragraph"
                ><p><vp-formatted-string text="[[paragraph]]"></vp-formatted-string></p
            ></template>
        </div>
        <div class="extra">
            <template is="dom-if" if="[[!isEmpty(data.description.chapters)]]">
                <h4>[[msg('CHAPTERS')]]</h4>
                <div class="chapters">
                    <template is="dom-repeat" items="[[data.description.chapters]]" as="chapter">
                        <div class="chapter" aria-label$="[[_chapterLabel(chapter, index)]]">
                            <div class="thumb"></div>
                            <span class="name">[[chapter.title]]</span><span class="time">[[_time(chapter.start)]]</span>
                        </div>
                    </template>
                </div>
            </template>
            <div class="links">
                <template is="dom-repeat" items="[[data.description.links]]" as="link"><a href$="https://[[link.host]]" rel="nofollow">[[link.title]]: [[link.host]]</a></template>
            </div>
        </div>
        <button class="more" on-click="_toggle">[[_toggleLabel(expanded)]]</button>
    `,behaviors:[B],properties:{expanded:{type:Boolean,value:!1,reflectToAttribute:!0},nowSeconds:Number,paragraphs:Array},listeners:{click:"_expand"},dataChanged(e){this.expanded=!1,this.style.setProperty("--vp-description-lines",String(S.getNumber("description_collapsed_lines",3)));const t=S.isEnabled("description_linkify");this.paragraphs=e.description.paragraphs.map(i=>({runs:t?ph(i,{videoId:e.videoId}):[{text:i}]}))},_views(e){return ch(e)},_date(e,t){return e===void 0?"":t?hh(t,e):this.ageText(e)},_tagHref(e){return`/hashtag/${e}`},_time(e){return Ke(e)},_chapterLabel(e,t){return x("CHAPTER_A11Y",{index:t+1,title:e.title,time:Ke(e.start)})},_toggleLabel(e){return x(e?"SHOW_LESS":"SHOW_MORE")},_expand(){this.expanded||(this.expanded=!0)},_toggle(e){e.stopPropagation(),this.expanded=!this.expanded}});y({is:"vp-watch-metadata",_template:v`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: block;
                margin-top: 14px;
            }
            h1 {
                font-size: 2.1rem;
                line-height: 2.8rem;
                font-weight: 800;
                letter-spacing: -0.3px;
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: 2;
                overflow: hidden;
            }
            .top-row {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
                margin-top: 12px;
            }
            .owner {
                display: flex;
                align-items: center;
                gap: 12px;
                min-width: 0;
            }
            .owner vp-avatar {
                --vp-avatar-size: 42px;
            }
            .owner .name {
                font-size: 1.6rem;
                font-weight: 750;
                color: var(--vp-text-primary);
            }
            .owner .subs {
                font-size: 1.25rem;
                color: var(--vp-text-secondary);
            }
            .actions {
                display: flex;
                align-items: center;
                gap: 6px;
                flex-wrap: nowrap;
                overflow: hidden;
            }
            .badges {
                display: flex;
                gap: 4px;
                margin-bottom: 6px;
            }
        </style>
        <div class="badges" hidden$="[[isEmpty(data.badges)]]">
            <template is="dom-repeat" items="[[data.badges]]" as="badge"><vp-badge label="[[badge.label]]"></vp-badge></template>
        </div>
        <h1 title$="[[textOf(data.title)]]"><vp-formatted-string text="[[data.title]]"></vp-formatted-string></h1>
        <div class="top-row">
            <div class="owner">
                <vp-avatar image="[[data.owner.avatar]]" label="[[data.owner.name]]" command="[[data.owner.onTap]]"></vp-avatar>
                <div class="column">
                    <vp-channel-name class="name" owner="[[data.owner]]"></vp-channel-name>
                    <span class="subs">[[subscribersText(data.owner.subscribers)]]</span>
                </div>
                <vp-subscribe-button entity-key="[[_subscriptionKey(data.owner.channelId)]]" channel-name="[[data.owner.name]]"></vp-subscribe-button>
            </div>
            <div class="actions">
                <template is="dom-repeat" items="[[data.actions]]" as="action">
                    <template is="dom-if" if="[[_isLike(action)]]"><vp-like-buttons entity-key="[[action.entityKey]]"></vp-like-buttons></template>
                    <template is="dom-if" if="[[!_isLike(action)]]"><vp-button icon="[[action.icon]]" label="[[action.label]]" command="[[action.command]]"></vp-button></template>
                </template>
                <vp-button icon="more" aria-text="[[msg('MORE_ACTIONS')]]"></vp-button>
            </div>
        </div>
        <vp-description data="[[data]]" now-seconds="[[nowSeconds]]"></vp-description>
    `,behaviors:[B],properties:{nowSeconds:Number},_subscriptionKey(e){return`subscription:${e}`},_isLike(e){return e.kind==="like"}});y({is:"vp-compact-video",behaviors:[B,dn],_template:v`
        <style include="vp-shared-styles vp-lockup-styles">
            :host {
                display: block;
                margin-bottom: 10px;
            }
            .lockup {
                gap: 10px;
            }
            .thumb-wrap {
                width: 152px;
            }
            vp-thumbnail {
                --vp-thumbnail-radius: 5px;
            }
            .title {
                --vp-lockup-title-size: 1.35rem;
                --vp-lockup-title-line: 1.9rem;
                margin-bottom: 2px;
                padding-right: 24px;
            }
            vp-channel-name {
                font-size: 1.2rem;
                font-weight: 600;
                color: var(--vp-text-primary);
            }
            .badge-row {
                margin-top: 4px;
            }
        </style>
        <div class="lockup">
            <div class="thumb-wrap"><vp-thumbnail image="[[data.thumbnail]]" overlays="[[data.overlays]]" command="[[data.onTap]]" video-id="[[data.videoId]]" ve="[[data.ve]]"></vp-thumbnail></div>
            <div class="details">
                <a class="title" href$="[[hrefFor(data.onTap)]]" title$="[[textOf(data.title)]]" aria-label$="[[lockupLabel(data)]]" on-click="_onTitle"><vp-formatted-string text="[[data.title]]"></vp-formatted-string></a>
                <vp-channel-name owner="[[data.owner]]"></vp-channel-name>
                <div class="metadata"><span>[[viewsText(data.views)]]</span><span>[[ageText(data.ageSeconds)]]</span></div>
                <div id="badges" class="badge-row" hidden$="[[isEmpty(data.badges)]]"></div>
            </div>
            <vp-menu-button class="menu" menu="[[data.menu]]"></vp-menu-button>
        </div>
    `,observers:["_stampBadges(data.badges)"],_stampBadges(e){this.stampArray(this.$.badges,e,"vp-badge",(t,i)=>{t.label=i.label,t.kind=i.style})},_onTitle(e){this.onLinkClick(e,this.data.onTap)}});y({is:"vp-related",behaviors:[B,Se],_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
                padding: 12px;
                border-radius: 10px;
                border: 1px solid var(--vp-border);
                background: var(--vp-surface-raised);
            }
            vp-chip-cloud {
                margin: -8px 0 2px;
            }
        </style>
        <vp-chip-cloud chips="[[data.chips]]" hidden$="[[!_chipsEnabled()]]"></vp-chip-cloud>
        <div id="items"></div>
    `,dataChanged(e){this.targetId=e.target,this.setItems(e.items)},_chipsEnabled(){return S.isEnabled("watch_related_chips")}});ie("compactVideo","vp-compact-video");y({is:"vp-comment-actions",behaviors:[hn],_template:v`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: flex;
                align-items: center;
                gap: 2px;
                margin-top: 4px;
                margin-left: -6px;
            }
            .count {
                font-size: 1.25rem;
                font-weight: 700;
                color: var(--vp-text-primary);
                min-width: 14px;
                text-align: center;
                font-variant-numeric: tabular-nums;
            }
            .button.icon-only {
                color: var(--vp-text-secondary);
            }
            .button[aria-pressed="true"] {
                color: var(--vp-accent);
            }
            .heart {
                position: relative;
                display: inline-flex;
                align-items: center;
                gap: 4px;
                height: 22px;
                margin: 0 6px;
                padding: 0 8px 0 2px;
                border-radius: 11px;
                background: var(--vp-accent-soft);
                color: var(--vp-accent);
                font-size: 1.1rem;
                font-weight: 700;
            }
            .heart img {
                width: 18px;
                height: 18px;
                border-radius: 30%;
            }
            .heart vp-icon {
                --vp-icon-size: 12px;
                color: var(--vp-accent);
            }
            .button.text {
                color: var(--vp-text-secondary);
            }
        </style>
        <button class="button icon-only small" aria-pressed$="[[_bool(entity.liked)]]" aria-label$="[[_likeLabel(entity.likes)]]" on-click="_like"><vp-icon class="icon" icon="voteUp"></vp-icon></button>
        <span class="count">[[_count(entity.likes)]]</span>
        <button class="button icon-only small" aria-pressed$="[[_bool(entity.disliked)]]" aria-label$="[[msg('COMMENT_DISLIKE_A11Y')]]" on-click="_dislike"><vp-icon class="icon" icon="voteDown"></vp-icon></button>
        <span class="heart" title$="[[_heartLabel(ownerName)]]" hidden$="[[!_showHeart(hearted)]]"><img src$="[[_heartAvatar(hearted, ownerAvatar)]]" alt="" /><vp-icon icon="heart"></vp-icon></span>
        <button class="button text small" style="color: var(--vp-text-primary)">[[msg('REPLY')]]</button>
    `,properties:{hearted:Boolean,ownerName:String,ownerAvatar:String},msg(e,t){return x(e,t)},_bool(e){return String(!!e)},_count(e){return e?on(e):""},_likeLabel(e){return x("COMMENT_LIKE_A11Y",{count:e??0})},_showHeart(e){return e&&S.isEnabled("comments_show_creator_heart")},_heartAvatar(e,t){return e?t:""},_heartLabel(e){return x("HEARTED_BY",{owner:e})},_like(e){e.stopPropagation(),J({signal:{name:"toggleCommentLike",key:this.entityKey,value:"like"}},{source:this})},_dislike(e){e.stopPropagation(),J({signal:{name:"toggleCommentLike",key:this.entityKey,value:"dislike"}},{source:this})}});y({is:"vp-comment",behaviors:[B],_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
                margin-bottom: 14px;
            }
            .comment {
                display: flex;
                gap: 12px;
            }
            vp-avatar {
                --vp-avatar-size: 36px;
            }
            :host([is-reply]) vp-avatar {
                --vp-avatar-size: 24px;
            }
            .pinned {
                display: inline-flex;
                align-items: center;
                gap: 4px;
                margin-bottom: 4px;
                padding: 1px 8px 1px 4px;
                border-radius: 4px;
                background: rgba(236, 178, 46, 0.2);
                font-size: 1.15rem;
                font-weight: 700;
                color: #8a5a12;
            }
            .pinned vp-icon {
                --vp-icon-size: 13px;
            }
            .header {
                display: flex;
                align-items: baseline;
                gap: 8px;
                margin-bottom: 2px;
            }
            .author {
                font-size: 1.3rem;
                font-weight: 750;
            }
            .author.creator {
                padding: 0 6px;
                border-radius: 4px;
                background: var(--vp-accent);
                color: #fff;
            }
            .time {
                font-size: 1.15rem;
                color: var(--vp-text-disabled);
            }
            .time:hover {
                color: var(--vp-text-primary);
            }
            .content {
                font-size: 1.4rem;
                line-height: 2.1rem;
                word-break: break-word;
            }
            .content vp-formatted-string {
                white-space: pre-wrap;
            }
        </style>
        <div class="comment">
            <vp-avatar image="[[data.author.avatar]]" label="[[data.author.name]]" command="[[data.author.onTap]]"></vp-avatar>
            <div class="flex-1">
                <div class="pinned" hidden$="[[!data.pinned]]"><vp-icon icon="pin"></vp-icon><span>[[_pinnedLabel(ownerName)]]</span></div>
                <div class="header">
                    <a class="author" href$="[[hrefFor(data.author.onTap)]]" on-click="_onAuthor">[[data.author.handle]]</a>
                    <a class="time" href$="[[_permalink(data.commentId)]]">[[ageText(data.ageSeconds)]] [[_edited(data.edited)]]</a>
                </div>
                <vp-expander id="expander" lines="[[_lines()]]" class="content">
                    <vp-formatted-string text="[[data.content]]"></vp-formatted-string>
                </vp-expander>
                <vp-comment-actions entity-key="[[data.entityKey]]" hearted="[[data.hearted]]" owner-name="[[ownerName]]" owner-avatar="[[ownerAvatar]]"></vp-comment-actions>
            </div>
        </div>
    `,properties:{isReply:{type:Boolean,reflectToAttribute:!0,value:!1},ownerName:String,ownerAvatar:String},dataChanged(e){this.isReply=!!e.isReply,this.$.expander.isConnected&&this.$.expander.scheduleMeasure()},_lines(){return S.getNumber("comments_line_clamp",4)},_pinnedLabel(e){return x("PINNED_BY",{owner:e??""})},_edited(e){return e?x("EDITED"):""},_permalink(e){return`#comment-${e}`},_onAuthor(e){this.onLinkClick(e,this.data.author.onTap)}});y({is:"vp-comment-replies",behaviors:[Se],_template:v`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: block;
                margin-left: 17px;
                padding-left: 30px;
                border-left: 2px solid var(--vp-divider);
            }
            .toggle {
                color: var(--vp-link);
                margin-left: -10px;
            }
            .toggle vp-icon {
                color: var(--vp-link);
            }
            #items {
                margin-top: 8px;
            }
        </style>
        <button class="button text toggle" aria-expanded$="[[_bool(expanded)]]" on-click="_toggle"><vp-icon class="icon" icon="[[_icon(expanded)]]"></vp-icon><span>[[_label(replies.count, expanded)]]</span></button>
        <div id="items" hidden$="[[!expanded]]"></div>
    `,properties:{replies:{type:Object,observer:"_repliesChanged"},expanded:{type:Boolean,value:!1},loaded:{type:Boolean,value:!1}},_repliesChanged(e){this.expanded=!1,this.loaded=!1,this.clearItems(),this.targetId=e?e.target:null},_bool(e){return String(!!e)},_icon(e){return e?"chevronUp":"reply"},_label(e,t){return t?x("HIDE_REPLIES"):x("REPLIES",{count:e})},async _toggle(e){e.stopPropagation(),this.replies&&(this.expanded=!this.expanded,this.expanded&&!this.loaded&&(this.loaded=!0,await to(this.replies.token,this.replies.target),window.dispatchEvent(new CustomEvent("vp-replies-loaded",{detail:{target:this.replies.target}}))))}});y({is:"vp-comment-thread",behaviors:[B],_template:v`
        <style>
            :host {
                display: block;
                margin-bottom: 8px;
            }
        </style>
        <vp-comment data="[[data.comment]]" owner-name="[[ownerName]]" owner-avatar="[[ownerAvatar]]"></vp-comment>
        <vp-comment-replies replies="[[data.replies]]" hidden$="[[!data.replies]]"></vp-comment-replies>
    `,properties:{ownerName:String,ownerAvatar:String},attached(){const e=this.closest?this.closest("vp-watch-page"):null;e&&e.owner&&(this.ownerName=e.owner.name,this.ownerAvatar=e.owner.avatar.sources[0].url)}});const Fy=6,Pt=new Map;function By(e,t,i){for(Pt.delete(e),Pt.set(e,{header:t,items:i});Pt.size>Fy;)Pt.delete(Pt.keys().next().value)}y({is:"vp-comments",behaviors:[Se],_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
                margin-top: 24px;
                padding: 16px;
                border-radius: 10px;
                border: 1px solid var(--vp-border);
                background: var(--vp-surface-raised);
            }
            .header {
                display: flex;
                align-items: center;
                gap: 24px;
                margin-bottom: 20px;
            }
            h2 {
                font-size: 1.8rem;
                font-weight: 800;
                letter-spacing: -0.2px;
            }
            .composer {
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 24px;
                padding: 10px 12px;
                border-radius: 10px;
                background: var(--vp-background);
            }
            .composer vp-avatar {
                --vp-avatar-size: 36px;
            }
            .composer .input {
                flex: 1 1 0;
                font-size: 1.4rem;
                color: var(--vp-text-disabled);
            }
            .placeholder {
                display: flex;
                justify-content: center;
                padding: 24px;
            }
        </style>
        <template is="dom-if" if="[[header]]">
            <div class="header">
                <h2>[[_count(header.count)]]</h2>
                <vp-sort-menu options="[[header.sortOptions]]" label="[[_sortLabel()]]" hidden$="[[!_sortEnabled()]]"></vp-sort-menu>
            </div>
            <div class="composer">
                <vp-avatar image="[[_composerAvatar(header)]]"></vp-avatar>
                <div class="input" role="textbox" tabindex="0">[[header.composer.placeholder]]</div>
            </div>
        </template>
        <div id="items"></div>
        <div class="placeholder" id="placeholder" hidden$="[[started]]"><vp-spinner></vp-spinner></div>
    `,properties:{continuation:{type:Object,observer:"_continuationChanged"},header:{type:Object,value:null},started:{type:Boolean,value:!1}},created(){this.targetId="comments"},_continuationChanged(e){this.header=null,this.started=!1,this.__firstPagePending=!!e;const t=e?Pt.get(e.videoId):null;if(t){this.__firstPagePending=!1,this.header=t.header,this.started=!0,this.setItems(t.items);return}this.clearItems(),e&&this.setItems([{continuation:{token:e.token,target:"comments",trigger:"scroll"}}])},attached(){this.__headerSubscription=O.subscribe("header:comments",e=>{this.header=e})},detached(){O.unsubscribe(this.__headerSubscription)},appendItems(e){this.started=!0,this.__firstPagePending&&(this.__firstPagePending=!1,By(this.continuation.videoId,this.header,e)),Se.appendItems.call(this,e)},_count(e){return x("COMMENTS_COUNT",{count:e})},_sortLabel(){return x("SORT_BY")},_sortEnabled(){return S.isEnabled("comments_sort_menu")},_composerAvatar(e){return{best:e.composer.avatar.sources[0]}}});ie("commentThread","vp-comment-thread");ie("comment","vp-comment");const Uy=1e3;y({is:"vp-watch-page",behaviors:[ys],_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
                padding: 20px;
            }
            .columns {
                display: flex;
                gap: 20px;
                max-width: 1600px;
                margin: 0 auto;
            }
            #primary {
                flex: 1 1 0;
                min-width: 0;
            }
            #secondary {
                width: 380px;
                flex: none;
            }
            :host(:not([two-columns])) #secondary {
                display: none;
            }
            #below {
                margin-top: 20px;
            }
        </style>
        <div class="columns">
            <div id="primary">
                <vp-player-shell id="player" data="[[player]]"></vp-player-shell>
                <vp-watch-metadata id="metadata" data="[[primary]]" now-seconds="[[nowSeconds]]"></vp-watch-metadata>
                <div id="below"></div>
                <vp-comments id="comments" continuation="[[comments]]"></vp-comments>
            </div>
            <div id="secondary">
                <vp-related id="related" data="[[secondary]]"></vp-related>
            </div>
        </div>
    `,properties:{player:Object,primary:Object,secondary:Object,comments:Object,owner:Object,nowSeconds:Number,twoColumns:{type:Boolean,value:!1,reflectToAttribute:!0}},activeChanged(e){e&&this.response&&this._updateLayout()},responseChanged(e){!S.isEnabled("watch_reuse_page")&&this.primary&&(this.comments=null),this._updateLayout(),e.primary.owner.avatar.best=ea(e.primary.owner.avatar,40),this.owner=e.primary.owner,this.nowSeconds=e.context.serverNow,this.player=e.player,this.primary=e.primary,this.secondary=e.secondary,this.comments=e.comments,L.graft([e.primary.ve])},_updateLayout(){const e=this.offsetWidth>=Uy;if(e===this.twoColumns&&this.__layoutApplied)return;this.__layoutApplied=!0,this.twoColumns=e;const t=this.$.related,i=e?this.$.secondary:this.$.below;g(t).parentNode!==i&&g(i).appendChild(t)}});y({is:"vp-grid-video",behaviors:[B,dn],_template:v`
        <style include="vp-shared-styles vp-lockup-styles">
            :host {
                display: block;
                min-width: 0;
            }
            .lockup {
                flex-direction: column;
                gap: 8px;
                padding: 8px;
                border-radius: 10px;
            }
            .lockup:hover {
                background: var(--vp-surface-raised);
                box-shadow: 0 0 0 1px var(--vp-border);
            }
            .thumb-wrap {
                width: 100%;
            }
            .lockup .details {
                flex-direction: row;
                gap: 10px;
                padding-right: 22px;
            }
            vp-avatar {
                --vp-avatar-size: 30px;
            }
            .title {
                --vp-lockup-title-size: 1.5rem;
                --vp-lockup-title-line: 2rem;
                margin-bottom: 2px;
            }
            :host([compact]) .title {
                --vp-lockup-title-size: 1.35rem;
                --vp-lockup-title-line: 1.9rem;
            }
            vp-channel-name {
                font-size: 1.25rem;
                font-weight: 600;
                color: var(--vp-text-primary);
            }
            .menu {
                top: auto;
                bottom: auto;
                right: 4px;
            }
        </style>
        <div class="lockup">
            <div class="thumb-wrap"><vp-thumbnail image="[[data.thumbnail]]" overlays="[[data.overlays]]" command="[[data.onTap]]" video-id="[[data.videoId]]" ve="[[data.ve]]"></vp-thumbnail></div>
            <div class="details">
                <vp-avatar image="[[data.owner.avatar]]" label="[[data.owner.name]]" command="[[data.owner.onTap]]" hidden$="[[!data.owner]]"></vp-avatar>
                <div class="flex-1">
                    <a class="title" href$="[[hrefFor(data.onTap)]]" title$="[[textOf(data.title)]]" aria-label$="[[lockupLabel(data)]]" on-click="_onTitle"><vp-formatted-string text="[[data.title]]"></vp-formatted-string></a>
                    <vp-channel-name owner="[[data.owner]]" hidden$="[[!data.owner]]"></vp-channel-name>
                    <div class="metadata"><span>[[viewsText(data.views)]]</span><span>[[ageText(data.ageSeconds)]]</span></div>
                    <div id="badges" class="badge-row" hidden$="[[isEmpty(data.badges)]]"></div>
                </div>
                <vp-menu-button class="menu" menu="[[data.menu]]"></vp-menu-button>
            </div>
        </div>
    `,properties:{compact:{type:Boolean,reflectToAttribute:!0,value:!1}},observers:["_stampBadges(data.badges)"],_stampBadges(e){this.stampArray(this.$.badges,e,"vp-badge",(t,i)=>{t.label=i.label,t.kind=i.style})},_onTitle(e){this.onLinkClick(e,this.data.onTap)}});y({is:"vp-rich-row",_template:v`
        <style>
            :host {
                display: grid;
                grid-template-columns: repeat(var(--vp-items-per-row, 3), minmax(0, 1fr));
                column-gap: var(--vp-grid-gutter, 12px);
                margin-bottom: 20px;
            }
        </style>
        <div id="cells" style="display: contents"></div>
    `,properties:{itemsPerRow:{type:Number,observer:"_itemsPerRowChanged"}},_itemsPerRowChanged(e){this.style.setProperty("--vp-items-per-row",String(e))},appendCell(e){g(this.$.cells).appendChild(e)},get cellCount(){return g(this.$.cells).childNodes.length}});y({is:"vp-rich-grid",_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
            }
            #header {
                position: sticky;
                top: 0;
                z-index: 2;
                background: var(--vp-background);
            }
            #rows {
                padding-top: 12px;
            }
            #footer:empty {
                display: none;
            }
        </style>
        <div id="header"><vp-chip-cloud chips="[[chips]]" hidden$="[[isEmpty(chips)]]"></vp-chip-cloud></div>
        <div id="rows"></div>
        <div id="footer"></div>
    `,properties:{chips:Array,targetId:{type:String,observer:"_targetIdChanged"},itemsPerRow:{type:Number,value:3},showOwner:{type:Boolean,value:!0}},created(){this.__rows=[],this.__pending=[],this.__job=0,this.__continuation=null,this.__generation=0},attached(){this.targetId&&Yn(this.targetId,this)},detached(){this.targetId&&Kn(this.targetId,this)},isEmpty(e){return!e||!e.length},_targetIdChanged(e,t){t&&Kn(t,this),e&&this.isConnected&&Yn(e,this)},_computeItemsPerRow(){const e=this.clientWidth,t=S.getNumber("rich_grid_min_item_width",246),i=S.getNumber("rich_grid_gutter_px",16),n=S.getNumber("rich_grid_max_items_per_row",4);return Math.max(1,Math.min(n,Math.floor((e+i)/(t+i))))},reloadItems(e){this.__generation++,this.__job&&(he.cancelJob(this.__job),this.__job=0),this.__pending=[];const t=g(this.$.rows);for(const i of this.__rows)t.removeChild(i);this.__rows=[],this._removeContinuation(),this.itemsPerRow=this._computeItemsPerRow(),this.appendItems(e)},setItems(e){this.reloadItems(e)},appendItems(e){this._removeContinuation();for(const t of e)ns(t)==="continuation"?this.__continuation=t.continuation:this.__pending.push(t);this.__job||(this.__job=he.addJob(()=>this._renderRow(this.__generation),we.NORMAL,"rich-grid-row"))},_removeContinuation(){const e=g(this.$.footer);e.firstChild&&e.removeChild(e.firstChild),this.__continuation=null},_lastRow(){const e=this.__rows[this.__rows.length-1];return e&&e.cellCount<this.itemsPerRow?e:null},_renderRow(e){if(this.__job=0,e!==this.__generation)return;const t=[];let i=this._lastRow();for(i||(i=document.createElement("vp-rich-row"),i.itemsPerRow=this.itemsPerRow,g(this.$.rows).appendChild(i),this.__rows.push(i));this.__pending.length&&i.cellCount<this.itemsPerRow;){const n=this.__pending.shift(),s=ns(n),r=document.createElement(s==="shortLockup"?"vp-short-lockup":"vp-grid-video");r.data=n[s],i.appendCell(r),t.push(n[s].ve)}if(L.graft(t),this.__pending.length){this.__job=he.addJob(()=>this._renderRow(e),we.NORMAL,"rich-grid-row");return}if(this.__continuation){const n=document.createElement("vp-continuation");n.data=this.__continuation,g(this.$.footer).appendChild(n)}}});y({is:"vp-channel-tile",behaviors:[B],_template:v`
        <style include="vp-shared-styles">
            :host {
                display: flex;
                flex-direction: column;
                align-items: center;
                width: 160px;
                flex: none;
                padding: 14px 10px;
                border-radius: 10px;
                border: 1px solid var(--vp-border);
                background: var(--vp-surface-raised);
                text-align: center;
                gap: 6px;
            }
            vp-avatar {
                --vp-avatar-size: 72px;
            }
            .name {
                max-width: 100%;
                font-size: 1.4rem;
                font-weight: 750;
            }
            .meta {
                font-size: 1.2rem;
                color: var(--vp-text-secondary);
            }
        </style>
        <vp-avatar image="[[data.avatar]]" label="[[data.name]]" command="[[data.onTap]]" ve="[[data.ve]]"></vp-avatar>
        <a class="name ellipsis" href$="[[hrefFor(data.onTap)]]">[[data.name]]</a>
        <span class="meta">[[subscribersText(data.subscribers)]]</span>
        <vp-subscribe-button entity-key="[[_key(data.channelId)]]" channel-name="[[data.name]]"></vp-subscribe-button>
    `,_key(e){return`subscription:${e}`}});y({is:"vp-horizontal-shelf",behaviors:[B,Se],_template:v`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: block;
                padding: 20px 0;
                border-bottom: 1px dashed var(--vp-divider-strong);
            }
            .header {
                display: flex;
                align-items: center;
                gap: 8px;
                margin-bottom: 12px;
            }
            h2 {
                font-size: 1.3rem;
                font-weight: 800;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                color: var(--vp-text-secondary);
                flex: 1 1 0;
            }
            #viewport {
                position: relative;
                overflow: hidden;
            }
            #items {
                display: flex;
                gap: 4px;
                transition: transform 0.2s;
            }
            #items > vp-grid-video {
                width: 210px;
                flex: none;
            }
            .arrow {
                position: absolute;
                top: 40px;
                z-index: 1;
            }
            .arrow.left {
                left: 0;
            }
            .arrow.right {
                right: 0;
            }
        </style>
        <div class="header">
            <h2>[[data.title]]</h2>
            <template is="dom-if" if="[[data.command]]"><button class="button text small" on-click="_playAll">[[msg('VIEW_ALL')]]</button></template>
        </div>
        <div id="viewport">
            <div id="items" style$="transform: translateX(-[[offset]]px)"></div>
            <vp-button class="arrow left" icon="chevronLeft" hidden$="[[!canScrollLeft]]" on-vp-button-tap="_previous"></vp-button>
            <vp-button class="arrow right" icon="chevronRight" hidden$="[[!canScrollRight]]" on-vp-button-tap="_next"></vp-button>
        </div>
    `,properties:{offset:{type:Number,value:0},canScrollLeft:{type:Boolean,value:!1},canScrollRight:{type:Boolean,value:!1}},dataChanged(e){this.offset=0,this.setItems(e.items)},itemsRendered(){for(const e of this.renderedItems)e.localName==="vp-grid-video"&&(e.compact=!0);S.isEnabled("horizontal_list_arrow_buttons")&&he.addJob(()=>this._updateArrows(),we.LOW,"shelf-arrows")},_updateArrows(){const e=this.$.viewport.clientWidth,t=this.$.items.scrollWidth;this.canScrollLeft=this.offset>0,this.canScrollRight=this.offset+e<t},_previous(){this.offset=Math.max(0,this.offset-this.$.viewport.clientWidth),this._updateArrows()},_next(){this.offset=Math.min(this.$.items.scrollWidth-this.$.viewport.clientWidth,this.offset+this.$.viewport.clientWidth),this._updateArrows()},_playAll(){this.executeItemCommand(this.data.command)}});y({is:"vp-channel-shelf",behaviors:[B,Se],_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
                padding: 18px 0;
            }
            h2 {
                font-size: 1.3rem;
                font-weight: 800;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                color: var(--vp-text-secondary);
                margin-bottom: 10px;
            }
            #items {
                display: flex;
                gap: 10px;
                overflow: hidden;
            }
        </style>
        <h2>[[data.title]]</h2>
        <div id="items"></div>
    `,dataChanged(e){this.setItems(e.items.map(t=>({channelTile:t.channelResult})))}});y({is:"vp-featured-video",behaviors:[B],_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
                padding: 20px 0;
                border-bottom: 1px dashed var(--vp-divider-strong);
            }
            .layout {
                display: flex;
                gap: 20px;
            }
            .thumb {
                width: 45%;
                flex: none;
            }
            .title {
                font-size: 1.8rem;
                line-height: 2.4rem;
                font-weight: 800;
            }
            .meta {
                font-size: 1.25rem;
                color: var(--vp-text-secondary);
                margin: 6px 0;
            }
            vp-expander {
                --vp-expander-lines: 6;
                font-size: 1.3rem;
                line-height: 1.9rem;
                color: var(--vp-text-secondary);
            }
            vp-expander vp-formatted-string {
                white-space: pre-wrap;
            }
        </style>
        <div class="layout">
            <div class="thumb"><vp-thumbnail image="[[data.thumbnail]]" overlays="[[_overlays(data.duration)]]" command="[[data.onTap]]" video-id="[[data.videoId]]" ve="[[data.ve]]" show-hover-text></vp-thumbnail></div>
            <div class="flex-1">
                <a class="title clamp-2" href$="[[hrefFor(data.onTap)]]" on-click="_onTitle"><vp-formatted-string text="[[data.title]]"></vp-formatted-string></a>
                <div class="meta"><span>[[viewsText(data.views)]]</span><span class="dot">[[ageText(data.ageSeconds)]]</span></div>
                <vp-expander lines="6"><vp-formatted-string text="[[data.description]]"></vp-formatted-string></vp-expander>
            </div>
        </div>
    `,_overlays(e){return[{timeStatus:{seconds:e,style:"default"}}]},_onTitle(e){this.onLinkClick(e,this.data.onTap)}});y({is:"vp-section-list",behaviors:[Se],_template:v`
        <style>
            :host {
                display: block;
            }
        </style>
        <div id="items"></div>
    `,created(){this.minSyncItems=2}});y({is:"vp-channel-header",behaviors:[B],_template:v`
        <style include="vp-shared-styles vp-button-styles">
            :host {
                display: block;
            }
            .banner {
                width: 100%;
                aspect-ratio: 6.2 / 1;
                border-radius: 12px;
                overflow: hidden;
                outline: 1px solid var(--vp-border);
                outline-offset: -1px;
            }
            .banner vp-image {
                width: 100%;
                height: 100%;
                filter: saturate(0.85);
            }
            .info {
                display: flex;
                gap: 18px;
                margin-top: 16px;
                align-items: center;
            }
            vp-avatar {
                --vp-avatar-size: 112px;
                --vp-avatar-radius: 32%;
            }
            h1 {
                display: flex;
                align-items: center;
                gap: 6px;
                font-size: 2.8rem;
                line-height: 3.6rem;
                font-weight: 800;
                letter-spacing: -0.4px;
            }
            h1 vp-icon {
                --vp-icon-size: 18px;
                color: var(--vp-accent);
            }
            .meta {
                display: flex;
                flex-wrap: wrap;
                gap: 6px;
                font-size: 1.3rem;
                line-height: 2rem;
                color: var(--vp-text-secondary);
            }
            .meta .handle {
                color: var(--vp-accent);
                font-weight: 700;
            }
            .meta .stat {
                padding: 0 8px;
                border-radius: 4px;
                background: var(--vp-chip);
                font-weight: 600;
            }
            .description {
                margin: 6px 0 4px;
                font-size: 1.35rem;
                color: var(--vp-text-secondary);
            }
            .links {
                font-size: 1.3rem;
            }
            .links a {
                color: var(--vp-link);
                font-weight: 650;
            }
            .actions {
                display: flex;
                gap: 6px;
                margin-top: 12px;
            }
        </style>
        <div class="banner" hidden$="[[!_bannerEnabled()]]"><vp-image image="[[_banner(data.banner)]]" eager></vp-image></div>
        <div class="info">
            <vp-avatar image="[[data.avatar]]" label="[[data.name]]"></vp-avatar>
            <div class="flex-1">
                <h1><span>[[data.name]]</span><vp-icon icon="verified" aria-label$="[[msg('VERIFIED')]]" hidden$="[[!data.verified]]"></vp-icon></h1>
                <div class="meta"><span class="handle">[[data.handle]]</span><span class="stat">[[subscribersText(data.subscribers)]]</span><span class="stat">[[_videos(data.videoCount)]]</span></div>
                <div class="description clamp-1"><vp-formatted-string text="[[data.description]]"></vp-formatted-string></div>
                <div class="links" hidden$="[[isEmpty(data.links)]]">
                    <a href$="https://[[_firstLink(data.links)]]" rel="nofollow">[[_firstLink(data.links)]]</a>
                    <span class="muted">[[_moreLinks(data.links)]]</span>
                </div>
                <div class="meta" title$="[[_joined(data.joinedSecondsAgo, nowSeconds)]]"></div>
                <div class="actions">
                    <vp-subscribe-button entity-key="[[data.entityKey]]" channel-name="[[data.name]]"></vp-subscribe-button>
                    <vp-button label="Support" variant="tonal"></vp-button>
                </div>
            </div>
        </div>
    `,properties:{nowSeconds:Number},_bannerEnabled(){return S.isEnabled("channel_header_banner")},_banner(e){return e?{best:e.sources[0]}:null},_videos(e){return x("VIDEO_COUNT",{count:e})},_firstLink(e){return e&&e.length?e[0].host:""},_moreLinks(e){const t=e?e.length-1:0;return t>0?x("AND_MORE_LINKS",{count:t}):""},_joined(e,t){return!t||e===void 0?"":x("JOINED",{date:hh(t,e)})}});y({is:"vp-channel-tabs",_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
                margin-top: 14px;
            }
            .tabs {
                display: inline-flex;
                gap: 2px;
                max-width: 100%;
                padding: 3px;
                border-radius: 10px;
                background: var(--vp-chip);
                overflow-x: auto;
                scrollbar-width: none;
            }
            a {
                display: inline-flex;
                align-items: center;
                height: 32px;
                padding: 0 14px;
                border-radius: 8px;
                font-size: 1.35rem;
                font-weight: 650;
                color: var(--vp-text-secondary);
                white-space: nowrap;
            }
            a:hover {
                color: var(--vp-text-primary);
            }
            a[aria-selected="true"] {
                background: var(--vp-surface-raised);
                color: var(--vp-text-primary);
                box-shadow: 0 1px 3px rgba(29, 28, 36, 0.15);
            }
        </style>
        <div class="tabs" role="tablist">
            <template is="dom-repeat" items="[[tabs]]" as="tab">
                <a role="tab" class="tab" data-tab$="[[tab.id]]" tab-title$="[[tab.title]]" aria-selected$="[[_bool(tab.selected)]]" href$="[[_href(tab)]]" on-click="_onTab">[[tab.title]]</a>
            </template>
        </div>
    `,properties:{tabs:Array},_bool(e){return String(!!e)},_href(e){const{params:t}=e.command.navigate;return`/channel/${t.id}/${t.tab}`},_onTab(e){e.preventDefault();const t=e.model.tab;t.selected||this.dispatchEvent(new CustomEvent("vp-tab-selected",{bubbles:!0,composed:!0,detail:{tab:t}}))}});y({is:"vp-channel-page",behaviors:[ys],_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
                max-width: 1200px;
                margin: 0 auto;
                padding: 0 20px 24px;
            }
            #content {
                min-height: 400px;
            }
        </style>
        <vp-channel-header data="[[header]]" now-seconds="[[nowSeconds]]"></vp-channel-header>
        <vp-channel-tabs tabs="[[tabs]]" on-vp-tab-selected="_onTab"></vp-channel-tabs>
        <div id="content">
            <vp-section-list id="sections" hidden$="[[!_isHome(tab)]]"></vp-section-list>
            <vp-rich-grid id="grid" hidden$="[[_isHome(tab)]]" show-owner="[[false]]"></vp-rich-grid>
        </div>
    `,properties:{header:Object,tabs:Array,tab:String,nowSeconds:Number},responseChanged(e){if(this.nowSeconds=e.context.serverNow,e.header.avatar.best=ea(e.header.avatar,120),this.header=e.header,this.tabs=e.tabs,this.tab=e.tab,e.contents.richGrid){const t=e.contents.richGrid;this.$.sections.clearItems(),this.$.grid.chips=t.chips,this.$.grid.targetId=t.target,this.$.grid.setItems(t.items)}else this.$.grid.setItems([]),this.$.sections.setItems(e.contents.sections);O.publish(F.PAGE_SHOWN,{pageType:"channel",tab:this.tab})},_isHome(e){return e==="home"},_onTab(e){const{tab:t}=e.detail;this.executeItemCommand(t.command)}});y({is:"vp-home-page",behaviors:[ys],_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
                padding: 0 16px 24px;
            }
        </style>
        <vp-rich-grid id="grid"></vp-rich-grid>
    `,responseChanged(e){const t=e.contents.richGrid;this.$.grid.chips=t.chips,this.$.grid.targetId=t.target,this.$.grid.setItems(t.items)}});ie("gridVideo","vp-grid-video");ie("channelTile","vp-channel-tile");ie("horizontalShelf","vp-horizontal-shelf");ie("channelShelf","vp-channel-shelf");ie("featuredVideo","vp-featured-video");const jy=3;let ii=[];function Vy(e){ii=e.map((t,i)=>({text:t,tokens:t.toLowerCase().split(/\s+/).filter(Boolean),recency:i}))}function Th(e){ii=ii.filter(t=>t.text!==e)}function Gy(e){Th(e),ii.unshift({text:e,tokens:e.toLowerCase().split(/\s+/).filter(Boolean),recency:-1}),ii.forEach((t,i)=>{t.recency=i})}function Wy(e,t,i){const n=e.text.toLowerCase();if(n.startsWith(t))return 3;let s=0;for(const r of i)e.tokens.some(o=>o.startsWith(r))&&s++;return s===i.length?2:n.includes(t)?1:0}function qy(e){const t=e.toLowerCase().trim();if(!t)return[];const i=t.split(/\s+/).filter(Boolean),n=[];for(const s of ii){const r=Wy(s,t,i);r>0&&n.push({entry:s,value:r})}return n.sort((s,r)=>r.value-s.value||s.entry.recency-r.entry.recency),n.slice(0,jy).map(({entry:s})=>({text:s.text,history:!0}))}function Jy(e,t,i){const n=new Set(e.map(r=>r.text)),s=e.slice();for(const r of t){if(s.length>=i)break;n.has(r.text)||(n.add(r.text),s.push(r))}return s}y({is:"vp-suggestion",_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
            }
            .row {
                display: flex;
                align-items: center;
                gap: 10px;
                height: 34px;
                padding: 0 14px;
                font-size: 1.5rem;
                line-height: 2.2rem;
                cursor: default;
            }
            :host([selected]) .row,
            .row:hover {
                background: var(--vp-accent-soft);
            }
            vp-icon {
                --vp-icon-size: 18px;
                color: var(--vp-text-disabled);
            }
            .text {
                flex: 1 1 0;
                min-width: 0;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .text .bold {
                font-weight: 650;
            }
            .remove {
                font-size: 1.2rem;
                color: var(--vp-text-secondary);
                text-decoration: underline;
                visibility: hidden;
            }
            .row:hover .remove {
                visibility: visible;
            }
            :host([history]) vp-icon {
                color: var(--vp-highlight);
            }
        </style>
        <div class="row" role="option" aria-selected$="[[_bool(selected)]]" aria-label$="[[label]]" on-mousedown="_choose">
            <vp-icon icon="[[_icon(suggestion.history)]]"></vp-icon>
            <vp-formatted-string class="text" text="[[_text(suggestion, query)]]"></vp-formatted-string>
            <button class="remove" tabindex="-1" hidden$="[[!suggestion.history]]" on-mousedown="_onRemove">[[_remove()]]</button>
        </div>
    `,properties:{suggestion:Object,query:String,index:Number,total:Number,selected:{type:Boolean,value:!1,reflectToAttribute:!0},label:{type:String,computed:"_label(suggestion, index, total)"}},observers:["_historyChanged(suggestion.history)"],_historyChanged(e){this.toggleAttribute("history",!!e)},_icon(e){return e?"history":"search"},_onRemove(e){e.preventDefault(),e.stopPropagation(),Th(this.suggestion.text),this.dispatchEvent(new CustomEvent("vp-suggestion-removed",{bubbles:!0,composed:!0,detail:{text:this.suggestion.text}}))},_bool(e){return String(!!e)},_text(e,t){return S.isEnabled("search_suggest_highlight")?{runs:gy(e.text,t)}:{text:e.text}},_label(e,t,i){return x("SUGGESTION_A11Y",{text:e.text,index:t+1,total:i})},_remove(){return x("REMOVE_SUGGESTION")},_choose(e){e.preventDefault(),this.dispatchEvent(new CustomEvent("vp-suggestion-chosen",{bubbles:!0,composed:!0,detail:{text:this.suggestion.text}}))}});y({is:"vp-searchbox",_template:v`
        <style include="vp-shared-styles">
            :host {
                display: flex;
                flex: 1 1 0;
                max-width: 640px;
                min-width: 0;
                position: relative;
                align-items: center;
            }
            form {
                display: flex;
                flex: 1 1 0;
                min-width: 0;
                height: 38px;
            }
            .box {
                position: relative;
                display: flex;
                align-items: center;
                gap: 8px;
                flex: 1 1 0;
                min-width: 0;
                padding: 0 4px 0 12px;
                border: 1px solid var(--vp-border);
                border-right: 0;
                border-radius: 10px 0 0 10px;
                background: var(--vp-background);
            }
            :host([focused]) .box {
                border-color: var(--vp-accent);
                background: var(--vp-surface-raised);
            }
            .lens {
                --vp-icon-size: 16px;
                color: var(--vp-text-disabled);
            }
            input {
                flex: 1 1 0;
                min-width: 0;
                border: 0;
                outline: 0;
                font: inherit;
                font-size: 1.5rem;
                background: transparent;
                color: var(--vp-text-primary);
            }
            input::placeholder {
                color: var(--vp-text-disabled);
            }
            .clear {
                visibility: hidden;
            }
            :host([has-query]) .clear {
                visibility: visible;
            }
            .submit {
                width: 56px;
                flex: none;
                border-radius: 0 10px 10px 0;
                background: var(--vp-accent);
                color: var(--vp-accent-contrast);
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .submit vp-icon {
                --vp-icon-size: 20px;
            }
            .voice {
                margin-left: 10px;
            }
            .suggestions {
                position: absolute;
                top: 44px;
                left: 0;
                right: 56px;
                z-index: 50;
                padding: 6px 0;
                border: 1px solid var(--vp-border);
                border-radius: 10px;
                background: var(--vp-surface-raised);
                box-shadow: 0 12px 32px rgba(29, 28, 36, 0.14);
            }
        </style>
        <form id="form" role="search" on-submit="_onSubmit">
            <div class="box">
                <vp-icon class="lens" icon="search"></vp-icon>
                <input
                    id="input"
                    name="search_query"
                    type="text"
                    autocomplete="off"
                    autocorrect="off"
                    spellcheck="false"
                    placeholder$="[[_placeholder()]]"
                    aria-label$="[[_placeholder()]]"
                    role="combobox"
                    aria-expanded$="[[_bool(showSuggestions)]]"
                    aria-autocomplete="list"
                    on-input="_onInput"
                    on-keydown="_onKeyDown"
                    on-focus="_onFocus"
                    on-blur="_onBlur"
                />
                <vp-button class="clear" icon="close" variant="text" size="small" aria-text="[[_clearLabel()]]" on-vp-button-tap="_clear"></vp-button>
            </div>
            <button class="submit" id="submit" type="submit" aria-label$="[[_submitLabel()]]"><vp-icon icon="search"></vp-icon></button>
        </form>
        <vp-button class="voice" icon="mic" aria-text="[[_voiceLabel()]]" hidden$="[[!_voiceEnabled()]]"></vp-button>
        <div class="suggestions" role="listbox" hidden$="[[!showSuggestions]]" on-vp-suggestion-chosen="_onChosen" on-vp-suggestion-removed="_onRemoved">
            <template is="dom-repeat" items="[[suggestions]]" as="suggestion">
                <vp-suggestion suggestion="[[suggestion]]" query="[[suggestionsQuery]]" index="[[index]]" total="[[suggestions.length]]" selected="[[_isSelected(index, selectedIndex)]]"></vp-suggestion>
            </template>
        </div>
    `,properties:{query:{type:String,value:"",observer:"_queryChanged"},suggestions:{type:Array,value:()=>[]},suggestionsQuery:String,selectedIndex:{type:Number,value:-1},focused:{type:Boolean,value:!1,reflectToAttribute:!0},hasQuery:{type:Boolean,value:!1,reflectToAttribute:!0},showSuggestions:{type:Boolean,computed:"_shouldShow(focused, suggestions.length)"}},created(){this.__suggestRequest=0},attached(){this.__querySubscription=O.subscribe(F.SEARCH_QUERY_CHANGED,e=>{this.$.input.value=e,this.query=e})},detached(){O.unsubscribe(this.__querySubscription)},_bool(e){return String(!!e)},_placeholder(){return x("SEARCH_PLACEHOLDER")},_clearLabel(){return x("SEARCH_CLEAR")},_submitLabel(){return x("SEARCH_BUTTON")},_voiceLabel(){return x("SEARCH_WITH_VOICE")},_voiceEnabled(){return S.isEnabled("masthead_voice_button")},_shouldShow(e,t){return e&&t>0},_isSelected(e,t){return e===t},_queryChanged(e){this.hasQuery=e.length>0},_onFocus(){this.focused=!0},_onBlur(){this.focused=!1},_onInput(){this.query=this.$.input.value,this.selectedIndex=-1,this._requestSuggestions(this.query)},async _requestSuggestions(e){const t=++this.__suggestRequest;if(!e.trim()){this.suggestions=[];return}const i=ta(await ji("suggest",{query:e}));if(t!==this.__suggestRequest)return;const n=S.getNumber("search_suggest_max",10);this.suggestionsQuery=e,this.suggestions=Jy(qy(e),i.suggestions,n),L.logTiming("suggest",{length:e.length,count:this.suggestions.length,bytes:i.responseBytes}),window.dispatchEvent(new CustomEvent("vp-suggestions-updated",{detail:{query:e,count:this.suggestions.length}}))},_onKeyDown(e){switch(e.key){case"ArrowDown":e.preventDefault(),this.selectedIndex=Math.min(this.suggestions.length-1,this.selectedIndex+1);break;case"ArrowUp":e.preventDefault(),this.selectedIndex=Math.max(-1,this.selectedIndex-1);break;case"Escape":this.suggestions=[];break;case"Enter":e.preventDefault(),this._submit(this.selectedIndex>=0?this.suggestions[this.selectedIndex].text:this.$.input.value);break}},_onRemoved(e){this.suggestions=this.suggestions.filter(t=>t.text!==e.detail.text)},_onChosen(e){this._submit(e.detail.text)},_onSubmit(e){e.preventDefault(),this._submit(this.$.input.value)},_submit(e){const t=e.trim();t&&(this.__suggestRequest++,Gy(t),this.$.input.value=t,this.query=t,this.suggestions=[],this.$.input.blur(),J({navigate:{route:"search",params:{query:t,filter:"all"}}},{source:this}))},_clear(){this.$.input.value="",this.query="",this.suggestions=[],this.$.input.focus()}});y({is:"vp-masthead",_template:v`
        <style include="vp-shared-styles">
            :host {
                display: flex;
                align-items: center;
                height: var(--vp-masthead-height);
                padding: 0 16px;
                gap: 16px;
                background: var(--vp-surface);
                border-bottom: 1px solid var(--vp-border);
                position: relative;
                z-index: 10;
            }
            .start {
                display: flex;
                align-items: center;
                gap: 12px;
                flex: none;
            }
            .logo {
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: 1.9rem;
                letter-spacing: -0.4px;
                color: var(--vp-text-primary);
            }
            .logo .word {
                font-weight: 400;
            }
            .logo .word b {
                font-weight: 800;
                color: var(--vp-accent);
            }
            .logo .mark {
                position: relative;
                width: 26px;
                height: 26px;
                border-radius: 50%;
                background: var(--vp-accent);
                overflow: hidden;
            }
            .logo .mark .tab {
                position: absolute;
                right: -6px;
                bottom: -6px;
                width: 18px;
                height: 18px;
                border-radius: 50%;
                background: var(--vp-highlight);
                box-shadow: 0 0 0 3px var(--vp-surface);
            }
            .center {
                flex: 1 1 0;
                display: flex;
                justify-content: center;
                min-width: 0;
            }
            .end {
                display: flex;
                align-items: center;
                gap: 4px;
                flex: none;
            }
            .notifications {
                position: relative;
            }
            .count {
                position: absolute;
                top: 0;
                right: 0;
                min-width: 16px;
                height: 16px;
                padding: 0 4px;
                border-radius: 4px;
                background: var(--vp-highlight);
                color: var(--vp-text-primary);
                font-size: 1rem;
                font-weight: 700;
                line-height: 16px;
                text-align: center;
            }
        </style>
        <div class="start">
            <vp-button icon="menu" variant="text" aria-text="[[_label('GUIDE_MENU')]]" on-vp-button-tap="_toggleGuide"></vp-button>
            <a class="logo" href="/" aria-label="VideoPortal home" on-click="_goHome"
                ><span class="mark"><span class="tab"></span></span><span class="word">video<b>portal</b></span></a
            >
        </div>
        <div class="center"><vp-searchbox id="searchbox"></vp-searchbox></div>
        <div class="end">
            <vp-button icon="create" label="Upload" size="small" aria-text="[[_label('CREATE')]]"></vp-button>
            <div class="notifications">
                <vp-button icon="bell" variant="text" aria-text="[[_notifications(notificationCount)]]"></vp-button>
                <span class="count" hidden$="[[!notificationCount]]">[[notificationCount]]</span>
            </div>
            <vp-button class="account" icon="avatar" variant="text" aria-text="[[_label('ACCOUNT')]]"></vp-button>
        </div>
    `,properties:{notificationCount:{type:Number,value:()=>S.getNumber("masthead_notifications_count",0)}},_label(e){return x(e)},_notifications(e){return x("NOTIFICATIONS",{count:e})},_toggleGuide(){O.publish(F.GUIDE_TOGGLED)},_goHome(e){e.preventDefault(),J({navigate:{route:"home",params:{}}},{source:this})}});y({is:"vp-guide-entry",_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
            }
            a {
                display: flex;
                align-items: center;
                gap: 14px;
                height: 36px;
                padding: 0 12px;
                border-radius: var(--vp-radius);
                font-size: 1.4rem;
                color: var(--vp-text-primary);
            }
            a:hover {
                background: var(--vp-hover);
            }
            :host([active]) a {
                background: var(--vp-accent-soft);
                color: var(--vp-accent);
                font-weight: 650;
            }
            vp-icon {
                --vp-icon-size: 20px;
            }
            :host([mini]) a {
                flex-direction: column;
                justify-content: center;
                gap: 4px;
                height: 66px;
                margin: 4px 6px;
                padding: 8px 0 6px;
                border-radius: 12px;
                font-size: 1.05rem;
                font-weight: 600;
                letter-spacing: 0.02em;
                color: var(--vp-text-secondary);
            }
            :host([mini]) vp-icon {
                --vp-icon-size: 20px;
            }
            :host([mini][active]) a {
                background: var(--vp-accent);
                color: var(--vp-accent-contrast);
            }
            img {
                width: 22px;
                height: 22px;
                border-radius: 6px;
            }
            .presence {
                width: 6px;
                height: 6px;
                border-radius: 50%;
                background: var(--vp-highlight);
                margin-left: auto;
            }
        </style>
        <a href$="[[_href(entry)]]" title$="[[entry.label]]" on-click="_onTap">
            <template is="dom-if" if="[[entry.avatar]]"><img src$="[[entry.avatar]]" alt="" /></template>
            <template is="dom-if" if="[[!entry.avatar]]"><vp-icon icon="[[entry.icon]]"></vp-icon></template>
            <span class="ellipsis">[[entry.label]]</span>
            <template is="dom-if" if="[[entry.presence]]"><span class="presence"></span></template>
        </a>
    `,properties:{entry:Object,mini:{type:Boolean,reflectToAttribute:!0,value:!1},active:{type:Boolean,reflectToAttribute:!0,value:!1}},_href(e){const t=e.command.navigate;return t?cn(t.route,t.params):"#"},_onTap(e){e.preventDefault(),J(this.entry.command,{source:this})}});y({is:"vp-guide",_template:v`
        <style include="vp-shared-styles">
            :host {
                display: block;
                width: var(--vp-guide-width);
                align-self: stretch;
                overflow-y: auto;
                padding: 8px;
                background: var(--vp-surface);
                border-right: 1px solid var(--vp-border);
                scrollbar-width: thin;
            }
            :host([mini]) {
                width: var(--vp-mini-guide-width);
                padding: 4px 0;
                overflow: hidden;
            }
            .section {
                padding: 8px 0;
                border-bottom: 1px dashed var(--vp-divider);
            }
            .section:last-child {
                border-bottom: 0;
            }
            .title {
                padding: 8px 12px 4px;
                font-size: 1.15rem;
                font-weight: 700;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                color: var(--vp-text-secondary);
            }
            .footer {
                padding: 16px 12px;
                font-size: 1.15rem;
                color: var(--vp-text-disabled);
                line-height: 1.8rem;
            }
        </style>
        <template is="dom-if" if="[[mini]]" restamp>
            <template is="dom-repeat" items="[[_miniEntries(sections)]]" as="entry">
                <vp-guide-entry entry="[[entry]]" mini active="[[_isActive(entry, activeId)]]"></vp-guide-entry>
            </template>
        </template>
        <template is="dom-if" if="[[!mini]]" restamp>
            <template is="dom-repeat" items="[[sections]]" as="section">
                <div class="section">
                    <template is="dom-if" if="[[section.title]]"><div class="title">[[section.title]]</div></template>
                    <template is="dom-repeat" items="[[_limit(section.entries)]]" as="entry">
                        <vp-guide-entry entry="[[entry]]" active="[[_isActive(entry, activeId)]]"></vp-guide-entry>
                    </template>
                </div>
            </template>
            <div class="footer">VideoPortal · About · For creators · Developers<br />Terms · Privacy · Accessibility</div>
        </template>
    `,properties:{sections:{type:Array,value:()=>[]},mini:{type:Boolean,reflectToAttribute:!0,value:!0},activeId:{type:String,value:"home"}},_miniEntries(e){if(!e.length)return[];const t=e[0].entries.slice(0,3),i=e[1].entries.slice(0,1);return t.concat(i)},_limit(e){return e.slice(0,S.getNumber("guide_subscriptions_count",7)+3)},_isActive(e,t){return e.id===t}});y({is:"vp-toast",_template:v`
        <style>
            :host {
                position: fixed;
                left: 24px;
                bottom: 24px;
                z-index: 200;
                padding: 14px 16px;
                border-radius: 8px;
                background: #0f0f0f;
                color: #fff;
                font-size: 1.4rem;
                opacity: 0;
                pointer-events: none;
                transform: translateY(16px);
                transition: opacity 0.2s, transform 0.2s;
            }
            :host([open]) {
                opacity: 1;
                transform: none;
            }
        </style>
        <span>[[text]]</span>
    `,properties:{text:String,open:{type:Boolean,reflectToAttribute:!0,value:!1}},show(e){this.text=e,this.open=!0},hide(){this.open=!1}});const Yy={home:"vp-home-page",search:"vp-search-page",watch:"vp-watch-page",channel:"vp-channel-page"};y({is:"vp-page-manager",_template:v`
        <style>
            :host {
                display: block;
                min-height: 100%;
            }
        </style>
        <div id="pages"></div>
    `,properties:{activePageType:{type:String,value:""}},created(){this.__pages=new Map},attached(){this.__subscription=O.subscribe(F.NAVIGATE_RESPONSE,e=>this._show(e))},detached(){O.unsubscribe(this.__subscription)},pageFor(e){let t=this.__pages.get(e);if(!t){const i=Yy[e];if(!i)throw new Error(`No page for ${e}`);t=document.createElement(i),t.hidden=!0,this.__pages.set(e,t),g(this.$.pages).appendChild(t)}return t},_show({pageType:e,response:t,fromCache:i}){const n=this.pageFor(e),s=this.activePageType?this.__pages.get(this.activePageType):null;s&&s!==n&&(s.savedScrollTop=ts.scrollTop,s.active=!1),n.active=!0,n.response=t,this.activePageType=e,ts.scrollTo(i&&s!==n?n.savedScrollTop:0),O.publish(F.PAGE_SHOWN,{pageType:e,page:n})}});y({is:"vp-app",_template:v`
        <style include="vp-shared-styles">
            :host {
                display: flex;
                flex-direction: column;
                height: 100%;
            }
            .body {
                display: flex;
                flex: 1 1 0;
                min-height: 0;
            }
            #scroller {
                flex: 1 1 0;
                min-width: 0;
                overflow-y: auto;
                overflow-x: hidden;
                position: relative;
            }
            #guide {
                flex: none;
            }
        </style>
        <vp-masthead id="masthead"></vp-masthead>
        <div class="body">
            <vp-guide id="guide" sections="[[guideSections]]" mini="[[miniGuide]]" active-id="[[activeGuideId]]"></vp-guide>
            <div id="scroller" role="main">
                <vp-page-manager id="pageManager"></vp-page-manager>
            </div>
        </div>
        <vp-toast id="toast"></vp-toast>
    `,properties:{guideSections:{type:Array,value:()=>[]},miniGuide:{type:Boolean,value:!0},guideOpen:{type:Boolean,value:!1},activeGuideId:{type:String,value:"home"},loaded:{type:Boolean,value:!1,reflectToAttribute:!0}},attached(){ts.attach(this.$.scroller),this.__subscriptions=[O.subscribe(F.GUIDE_TOGGLED,()=>this._toggleGuide()),O.subscribe(F.TOAST,({text:e})=>this.$.toast.show(e)),O.subscribe(F.NAVIGATE_START,({route:e})=>{this.activeGuideId=e==="home"?"home":"",this.$.toast.hide()})],this.__resizeObserver=new ResizeObserver(()=>this._updateGuideMode()),this.__resizeObserver.observe(this),this.__onKeyDown=e=>this._onKeyDown(e),window.addEventListener("keydown",this.__onKeyDown)},detached(){O.unsubscribeAll(this.__subscriptions),this.__resizeObserver.disconnect(),window.removeEventListener("keydown",this.__onKeyDown)},_onKeyDown(e){e.altKey&&(e.key==="ArrowLeft"?(e.preventDefault(),ia.back()):e.key==="ArrowRight"&&(e.preventDefault(),bi.forward()))},_updateGuideMode(){const e=this.clientWidth>=S.getNumber("guide_mini_below_px",1312);this.miniGuide=!(e||this.guideOpen)},_toggleGuide(){this.guideOpen=!this.guideOpen,this._updateGuideMode()}});async function Ky(){Y_(),L.setSender(i=>ji("log",i));const e=document.getElementById("app"),t=await ji("guide");e.guideSections=t.sections,Vy(t.searchHistory),O.subscribeOnce(F.NAVIGATE_FINISH,()=>{e.loaded=!0}),await ia.navigate("home",{},{replace:!0})}Ky();
//# sourceMappingURL=index.js.map
