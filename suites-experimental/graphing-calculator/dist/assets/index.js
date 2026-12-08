const BUILTINS = /* @__PURE__ */ new Set(["arcsin", "arccos", "arctan", "sinh", "cosh", "tanh", "sin", "cos", "tan", "sec", "csc", "cot", "sqrt", "abs", "exp", "ln", "log", "floor", "ceil", "round", "sign", "min", "max", "mod"]);
const GREEK = { theta: "θ", pi: "π", phi: "φ", tau: "τ", alpha: "α", beta: "β" };
const WORDS = [...BUILTINS, ...Object.keys(GREEK)].sort((a, b) => b.length - a.length);
class ParseError extends Error {
  constructor(message, pos) {
    super(message);
    this.pos = pos;
  }
}
function isDigit(c) {
  return c >= "0" && c <= "9";
}
function isLetter(c) {
  return c >= "a" && c <= "z" || c >= "A" && c <= "Z";
}
function tokenize(src) {
  const tokens = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === " ") {
      i++;
      continue;
    }
    if (src.startsWith("...", i)) {
      tokens.push({ type: "op", value: "...", pos: i });
      i += 3;
      continue;
    }
    if (isDigit(c) || c === "." && isDigit(src[i + 1] ?? "")) {
      let j = i;
      while (j < src.length && isDigit(src[j]))
        j++;
      if (src[j] === "." && src[j + 1] !== ".") {
        j++;
        while (j < src.length && isDigit(src[j]))
          j++;
      }
      tokens.push({ type: "num", value: src.slice(i, j), pos: i });
      i = j;
      continue;
    }
    if (isLetter(c)) {
      let j = i;
      while (j < src.length && isLetter(src[j]))
        j++;
      const word = src.slice(i, j);
      let k = 0;
      while (k < word.length) {
        const name = WORDS.find((w) => word.startsWith(w, k));
        if (name) {
          tokens.push({ type: BUILTINS.has(name) ? "fn" : "ident", value: GREEK[name] ?? name, pos: i + k });
          k += name.length;
        } else {
          tokens.push({ type: "ident", value: word[k], pos: i + k });
          k++;
        }
      }
      i = j;
      continue;
    }
    if ("+-*/^()[],=".includes(c)) {
      tokens.push({ type: "op", value: c, pos: i });
      i++;
      continue;
    }
    tokens.push({ type: "bad", value: c, pos: i });
    i++;
  }
  return tokens;
}
const FUNCTION_DEFINITION = /^\s*([a-wA-Z])\s*\(\s*([a-z]+)\s*\)\s*=/;
function findUserFunctions(sources) {
  const names = /* @__PURE__ */ new Set();
  for (const src of sources) {
    const match = FUNCTION_DEFINITION.exec(src);
    if (match && !BUILTINS.has(match[1]))
      names.add(match[1]);
  }
  return names;
}
function parse(src, userFunctions = /* @__PURE__ */ new Set()) {
  const tokens = tokenize(src);
  let p = 0;
  const peek = () => tokens[p];
  const isOp = (value) => tokens[p]?.type === "op" && tokens[p].value === value;
  const endPos = () => tokens[p] ? tokens[p].pos : src.length;
  function expect(value) {
    if (!isOp(value))
      throw new ParseError(`Expected "${value}"`, endPos());
    p++;
  }
  function startsOperand(t) {
    return t && (t.type === "num" || t.type === "ident" || t.type === "fn" || t.type === "op" && (t.value === "(" || t.value === "["));
  }
  function equation() {
    const left = additive();
    if (isOp("=")) {
      p++;
      return { type: "eq", left, right: additive() };
    }
    return left;
  }
  function additive() {
    let left = term();
    while (isOp("+") || isOp("-")) {
      const op = tokens[p++].value;
      left = { type: "bin", op, left, right: term() };
    }
    return left;
  }
  function term() {
    let left = unary();
    for (; ; ) {
      if (isOp("*") || isOp("/")) {
        const op = tokens[p++].value;
        left = { type: "bin", op, left, right: unary() };
      } else if (startsOperand(peek())) {
        left = { type: "bin", op: "*", implicit: true, left, right: power() };
      } else {
        return left;
      }
    }
  }
  function unary() {
    if (isOp("-")) {
      p++;
      return { type: "neg", arg: unary() };
    }
    return power();
  }
  function power() {
    const base = primary();
    if (isOp("^")) {
      p++;
      return { type: "bin", op: "^", left: base, right: unary() };
    }
    return base;
  }
  function args() {
    const list = [additive()];
    while (isOp(",")) {
      p++;
      list.push(additive());
    }
    return list;
  }
  function primary() {
    const t = tokens[p++];
    if (!t)
      throw new ParseError("Unexpected end of input", src.length);
    if (t.type === "num")
      return { type: "num", value: Number(t.value), text: t.value };
    if (t.type === "fn") {
      if (isOp("(")) {
        p++;
        const list = args();
        expect(")");
        return { type: "call", name: t.value, args: list };
      }
      return { type: "call", name: t.value, args: [power()] };
    }
    if (t.type === "ident") {
      if (userFunctions.has(t.value) && isOp("(")) {
        p++;
        const list = args();
        expect(")");
        return { type: "call", name: t.value, user: true, args: list };
      }
      return { type: "var", name: t.value };
    }
    if (t.type === "op" && t.value === "(") {
      const items = args();
      expect(")");
      return items.length === 1 ? { type: "paren", arg: items[0] } : { type: "tuple", items };
    }
    if (t.type === "op" && t.value === "[") {
      if (isOp("]")) {
        p++;
        return { type: "list", items: [] };
      }
      const first = additive();
      if (isOp("...")) {
        p++;
        const to = additive();
        expect("]");
        return { type: "range", from: first, to };
      }
      const items = [first];
      while (isOp(",")) {
        p++;
        items.push(additive());
      }
      expect("]");
      return { type: "list", items };
    }
    throw new ParseError(`Unexpected "${t.value}"`, t.pos);
  }
  if (!tokens.length)
    return null;
  const ast = equation();
  if (p < tokens.length)
    throw new ParseError(`Unexpected "${tokens[p].value}"`, tokens[p].pos);
  return ast;
}
function collectVariables(node, out = /* @__PURE__ */ new Set()) {
  if (!node)
    return out;
  switch (node.type) {
    case "var":
      out.add(node.name);
      break;
    case "bin":
    case "eq":
      collectVariables(node.left, out);
      collectVariables(node.right, out);
      break;
    case "neg":
    case "paren":
      collectVariables(node.arg, out);
      break;
    case "call":
      for (const arg of node.args)
        collectVariables(arg, out);
      break;
    case "tuple":
    case "list":
      for (const item of node.items)
        collectVariables(item, out);
      break;
    case "range":
      collectVariables(node.from, out);
      collectVariables(node.to, out);
      break;
  }
  return out;
}
function collectCalls(node, out = /* @__PURE__ */ new Set()) {
  if (!node)
    return out;
  switch (node.type) {
    case "call":
      if (node.user)
        out.add(node.name);
      for (const arg of node.args)
        collectCalls(arg, out);
      break;
    case "bin":
    case "eq":
      collectCalls(node.left, out);
      collectCalls(node.right, out);
      break;
    case "neg":
    case "paren":
      collectCalls(node.arg, out);
      break;
    case "tuple":
    case "list":
      for (const item of node.items)
        collectCalls(item, out);
      break;
    case "range":
      collectCalls(node.from, out);
      collectCalls(node.to, out);
      break;
  }
  return out;
}
function formatSliderValue(value) {
  const text = Number(value.toFixed(2)).toString();
  return text === "-0" ? "0" : text;
}
const PLOT_VARIABLES = /* @__PURE__ */ new Set(["x", "y", "r", "θ"]);
const CONSTANTS = /* @__PURE__ */ new Set(["e", "π", "τ"]);
function isNumberLiteral(node) {
  return node && (node.type === "num" || node.type === "neg" && node.arg.type === "num");
}
function numberValue(node) {
  return node.type === "num" ? node.value : -node.arg.value;
}
function definitionOf(ast) {
  if (ast?.type !== "eq")
    return null;
  const { left, right } = ast;
  if (left.type === "var" && !PLOT_VARIABLES.has(left.name) && !CONSTANTS.has(left.name)) {
    if (isNumberLiteral(right))
      return { kind: "slider", name: left.name, value: numberValue(right) };
    if (right.type === "list" || right.type === "range")
      return { kind: "list", name: left.name };
    return { kind: "value", name: left.name };
  }
  if (left.type === "call" && left.user && left.args.length === 1 && left.args[0].type === "var")
    return { kind: "function", name: left.name, param: left.args[0].name };
  return null;
}
function classifyPlot(ast, listNames, variables) {
  const uses = (name) => variables.has(name);
  const readsList = [...variables].some((name) => listNames.has(name));
  if (ast.type === "tuple")
    return ast.items.length === 2 ? readsList ? "point-list" : "point" : "error";
  if (ast.type === "eq") {
    const { left, right } = ast;
    const rightVars = collectVariables(right);
    if (left.type === "var" && left.name === "y" && !rightVars.has("y"))
      return "explicit-x";
    if (left.type === "var" && left.name === "x" && !rightVars.has("x"))
      return "explicit-y";
    if (left.type === "var" && left.name === "r" && !rightVars.has("r"))
      return "polar";
    if (uses("x") || uses("y") || uses("r") || uses("θ"))
      return "implicit";
    return "equation";
  }
  if (uses("x") && !uses("y"))
    return "explicit-x";
  if (uses("x") || uses("y"))
    return "error";
  return readsList ? "list-value" : "value";
}
function analyzeGraph(expressions) {
  const userFunctions = findUserFunctions(expressions.map((e) => e.text));
  const items = [];
  const symbols = /* @__PURE__ */ new Map();
  for (const expression of expressions) {
    const item = { id: expression.id, text: expression.text, ast: null, error: null, kind: "empty", definition: null };
    items.push(item);
    try {
      item.ast = parse(expression.text, userFunctions);
    } catch (error) {
      if (!(error instanceof ParseError))
        throw error;
      item.error = error.message;
      item.kind = "error";
      continue;
    }
    if (!item.ast)
      continue;
    item.definition = definitionOf(item.ast);
    if (item.definition) {
      if (symbols.has(item.definition.name)) {
        item.error = `"${item.definition.name}" is defined more than once`;
        item.kind = "error";
        continue;
      }
      symbols.set(item.definition.name, item);
      item.kind = item.definition.kind;
    }
  }
  const listNames = new Set([...symbols.values()].filter((s) => s.definition.kind === "list").map((s) => s.definition.name));
  const undefinedNames = /* @__PURE__ */ new Set();
  for (const item of items) {
    if (!item.ast || item.kind === "error")
      continue;
    const body = item.definition && item.definition.kind !== "slider" ? item.ast.right : item.ast;
    const variables = collectVariables(body);
    const missing = [];
    for (const name of variables) {
      if (PLOT_VARIABLES.has(name) || CONSTANTS.has(name) || symbols.has(name))
        continue;
      if (item.definition?.kind === "function" && name === item.definition.param)
        continue;
      missing.push(name);
    }
    for (const name of collectCalls(body)) {
      if (!symbols.has(name))
        missing.push(name);
    }
    if (missing.length) {
      item.error = `Undefined: ${missing.join(", ")}`;
      item.kind = "error";
      item.missing = missing;
      for (const name of missing)
        undefinedNames.add(name);
      continue;
    }
    item.variables = variables;
    if (!item.definition) {
      item.kind = classifyPlot(item.ast, listNames, variables);
      if (item.kind === "error")
        item.error = "Can't graph this";
    } else if (item.definition.kind === "value" || item.definition.kind === "list") {
      const plotted = [...variables].some((name) => PLOT_VARIABLES.has(name));
      if (plotted) {
        item.kind = "error";
        item.error = `"${item.definition.name}" can't depend on x or y`;
      }
    }
  }
  return { items, symbols, undefinedNames };
}
class DependencyModel {
  #expressions = null;
  #analysis = null;
  #reads = /* @__PURE__ */ new Map();
  #readers = /* @__PURE__ */ new Map();
  #relatedFor = null;
  #related = /* @__PURE__ */ new Map();
  #rebuild(expressions) {
    if (this.#expressions === expressions)
      return;
    this.#expressions = expressions;
    this.#relatedFor = null;
    this.#analysis = analyzeGraph(expressions);
    this.#reads = /* @__PURE__ */ new Map();
    this.#readers = /* @__PURE__ */ new Map();
    for (const item of this.#analysis.items) {
      if (!item.ast)
        continue;
      const body = item.definition && item.definition.kind !== "slider" ? item.ast.right : item.ast;
      const names = /* @__PURE__ */ new Set([...item.variables ?? [], ...collectCalls(body)]);
      this.#reads.set(item.id, names);
      for (const name of names) {
        const defining = this.#analysis.symbols.get(name);
        if (!defining)
          continue;
        let readers = this.#readers.get(defining.id);
        if (!readers)
          this.#readers.set(defining.id, readers = /* @__PURE__ */ new Set());
        readers.add(item.id);
      }
    }
  }
  analysis(expressions) {
    this.#rebuild(expressions);
    return this.#analysis;
  }
  usage(expressions, id) {
    this.#rebuild(expressions);
    const reads = this.#reads.get(id);
    if (!reads)
      return null;
    return {
      reads: [...reads].filter((name) => this.#analysis.symbols.has(name)),
      readers: this.#readers.get(id)?.size ?? 0
    };
  }
  // "input" for rows the selected row reads from (transitively), "output"
  // for rows that read from it, nothing otherwise.
  relation(expressions, selectedId, id) {
    this.#rebuild(expressions);
    if (this.#relatedFor !== selectedId) {
      this.#relatedFor = selectedId;
      this.#related = this.#walk(selectedId);
    }
    return this.#related.get(id) ?? null;
  }
  #walk(selectedId) {
    const related = /* @__PURE__ */ new Map();
    if (!selectedId)
      return related;
    const inputs = [selectedId];
    while (inputs.length) {
      const id = inputs.pop();
      for (const name of this.#reads.get(id) ?? []) {
        const defining = this.#analysis.symbols.get(name);
        if (defining && defining.id !== selectedId && !related.has(defining.id)) {
          related.set(defining.id, "input");
          inputs.push(defining.id);
        }
      }
    }
    const outputs = [selectedId];
    while (outputs.length) {
      const id = outputs.pop();
      for (const reader of this.#readers.get(id) ?? []) {
        if (reader !== selectedId && !related.has(reader)) {
          related.set(reader, "output");
          outputs.push(reader);
        }
      }
    }
    return related;
  }
}
const PALETTE = ["#b5179e", "#0f7b8a", "#5a8f29", "#e4572e", "#3d5a98", "#7a5c3e"];
const DEFAULT_SLIDER = { min: -10, max: 10, step: 0.01 };
const GRAPH_ACTIONS = /* @__PURE__ */ new Set(["set-text", "commit", "insert-row", "delete", "toggle-hidden", "set-slider", "set-viewport", "undo", "redo", "load", "animate-step"]);
class Store {
  #listeners = [];
  #nextId = 1;
  #userFunctionsKey = null;
  #userFunctions = /* @__PURE__ */ new Set();
  #dependencies = new DependencyModel();
  state = {
    expressions: [],
    selectedId: null,
    viewport: { cx: 0, cy: 0, scale: 40 },
    results: /* @__PURE__ */ new Map(),
    geometry: /* @__PURE__ */ new Map(),
    undefinedNames: [],
    rev: 0,
    renderedRev: -1,
    undo: [],
    redo: [],
    playingId: null,
    compiled: 0
  };
  subscribe(listener) {
    this.#listeners.push(listener);
  }
  makeExpression(text, extra = {}) {
    const id = String(this.#nextId++);
    const color = PALETTE[(Number(id) - 1) % PALETTE.length];
    return { id, text, hidden: false, color, slider: null, ...extra };
  }
  #indexedFor = null;
  #byId = /* @__PURE__ */ new Map();
  #positions = /* @__PURE__ */ new Map();
  #reindex() {
    if (this.#indexedFor === this.state.expressions)
      return;
    this.#indexedFor = this.state.expressions;
    this.#byId = new Map(this.state.expressions.map((e) => [e.id, e]));
    this.#positions = new Map(this.state.expressions.map((e, i) => [e.id, i]));
  }
  byId() {
    this.#reindex();
    return this.#byId;
  }
  positions() {
    this.#reindex();
    return this.#positions;
  }
  expression(id) {
    return this.state.expressions.find((e) => e.id === id);
  }
  index(id) {
    return this.state.expressions.findIndex((e) => e.id === id);
  }
  // Recomputed only when some expression's text changes.
  userFunctions() {
    const key = this.state.expressions.map((e) => e.text).join("\n");
    if (key !== this.#userFunctionsKey) {
      this.#userFunctionsKey = key;
      this.#userFunctions = findUserFunctions(this.state.expressions.map((e) => e.text));
    }
    return this.#userFunctions;
  }
  // How row `id` relates to the selected row: "input", "output" or null.
  relation(id) {
    return this.#dependencies.relation(this.state.expressions, this.state.selectedId, id);
  }
  // Defined names row `id` reads, and how many rows read what it defines.
  usage(id) {
    return this.#dependencies.usage(this.state.expressions, id);
  }
  #snapshot() {
    this.state.undo.push(this.state.expressions.map((e) => ({ ...e })));
    if (this.state.undo.length > 50)
      this.state.undo.shift();
    this.state.redo = [];
  }
  #withSliders(list) {
    return list.map((e) => {
      const match = /^\s*([a-zA-Z])\s*=\s*(-?\d*\.?\d+)\s*$/.exec(e.text);
      if (match && !"xyre".includes(match[1]))
        return e.slider ? e : { ...e, slider: { ...DEFAULT_SLIDER } };
      return e.slider ? { ...e, slider: null } : e;
    });
  }
  dispatch(action) {
    const s = this.state;
    switch (action.type) {
      case "load":
        s.expressions = this.#withSliders(action.texts.map((text) => this.makeExpression(text)));
        s.selectedId = s.expressions.at(-1)?.id ?? null;
        break;
      case "select":
        s.selectedId = action.id;
        break;
      case "set-text": {
        s.expressions = this.#withSliders(s.expressions.map((e) => e.id === action.id ? { ...e, text: action.text } : e));
        break;
      }
      case "commit": {
        this.#snapshot();
        const at = this.index(action.id);
        const missing = s.results.get(action.id)?.missing ?? [];
        const defined = new Set(s.expressions.map((e) => /^\s*([a-zA-Z])\s*=/.exec(e.text)?.[1]));
        const sliders = missing.filter((name, i) => name.length === 1 && !defined.has(name) && missing.indexOf(name) === i).map((name) => this.makeExpression(`${name}=1`));
        const blank = this.makeExpression("");
        const list = [...s.expressions];
        list.splice(at + 1, 0, ...sliders, blank);
        s.expressions = this.#withSliders(list);
        s.selectedId = blank.id;
        break;
      }
      case "insert-row": {
        const blank = this.makeExpression("");
        s.expressions = [...s.expressions, blank];
        s.selectedId = blank.id;
        break;
      }
      case "delete": {
        this.#snapshot();
        const at = this.index(action.id);
        s.expressions = s.expressions.filter((e) => e.id !== action.id);
        if (s.selectedId === action.id)
          s.selectedId = s.expressions[Math.min(at, s.expressions.length - 1)]?.id ?? null;
        break;
      }
      case "toggle-hidden":
        this.#snapshot();
        s.expressions = s.expressions.map((e) => e.id === action.id ? { ...e, hidden: !e.hidden } : e);
        break;
      case "set-slider":
      case "animate-step": {
        const e = this.expression(action.id);
        const name = /^\s*([a-zA-Z])/.exec(e.text)[1];
        const { min, max, step } = e.slider;
        const value = Math.min(max, Math.max(min, Math.round(action.value / step) * step));
        s.expressions = s.expressions.map((x) => x.id === action.id ? { ...x, text: `${name}=${formatSliderValue(value)}` } : x);
        break;
      }
      case "set-viewport":
        s.viewport = { ...s.viewport, ...action.viewport };
        break;
      case "toggle-play":
        s.playingId = s.playingId === action.id ? null : action.id;
        break;
      case "undo":
      case "redo": {
        const from = action.type === "undo" ? s.undo : s.redo;
        const to = action.type === "undo" ? s.redo : s.undo;
        if (!from.length)
          return;
        to.push(s.expressions);
        s.expressions = from.pop();
        if (!s.expressions.some((e) => e.id === s.selectedId))
          s.selectedId = s.expressions.at(-1)?.id ?? null;
        break;
      }
      case "graph-computed": {
        const results = /* @__PURE__ */ new Map();
        for (const result of action.message.results)
          results.set(result.id, result);
        s.geometry = results;
        if (action.message.rev === s.rev) {
          s.results = results;
          s.undefinedNames = action.message.undefinedNames;
        }
        s.renderedRev = action.message.rev;
        s.compiled = action.message.compiled;
        break;
      }
      default:
        throw new Error(`Unknown action ${action.type}`);
    }
    if (GRAPH_ACTIONS.has(action.type))
      s.rev++;
    for (const listener of this.#listeners)
      listener(action, GRAPH_ACTIONS.has(action.type));
  }
}
class GraphConnection {
  #worker;
  #inFlight = false;
  #dirty = false;
  constructor(worker, buildRequest, onResult) {
    this.#worker = worker;
    this.buildRequest = buildRequest;
    this.onResult = onResult;
    worker.addEventListener("message", (event) => this.#receive(event.data));
  }
  static handshake(worker) {
    return new Promise((resolve) => {
      const listener = (event) => {
        if (event.data.type === "ready") {
          worker.removeEventListener("message", listener);
          resolve();
        }
      };
      worker.addEventListener("message", listener);
      worker.postMessage({ type: "hello" });
    });
  }
  get busy() {
    return this.#inFlight;
  }
  schedule() {
    if (this.#inFlight) {
      this.#dirty = true;
      return;
    }
    this.#send();
  }
  #send() {
    this.#inFlight = true;
    this.#worker.postMessage({ type: "evaluate", ...this.buildRequest() });
  }
  #receive(message) {
    if (message.type !== "result")
      return;
    this.#inFlight = false;
    if (this.#dirty) {
      this.#dirty = false;
      this.#send();
    }
    this.onResult(message);
  }
}
const INITIAL_GRAPH = [
  "a=1",
  "b=1",
  "c=1",
  "d=1",
  "y=a*sin(bx)+c*cos(dx)",
  "sin(xy)=cos(x)+0.2a",
  "r=2+sin(5theta)*b",
  "x^2/9+y^2/4=c",
  "L=[1...200]",
  "(cos(Ld/10)L/20,sin(Ld/10)L/20)",
  "f(x)=e^(-x^2/a)",
  "y=f(x-2)*b",
  "y=f(x+3)-c",
  "q=2a+b/3",
  "L*d/100",
  ""
];
const UNSET = /* @__PURE__ */ Symbol("unset");
class View {
  node = null;
  children = [];
  bindings = [];
  constructor(props = {}) {
    this.props = props;
  }
  build() {
    throw new Error("View subclasses build their node");
  }
  mount(parent, before = null) {
    this.node = this.build();
    parent.insertBefore(this.node, before);
    this.didMount?.();
    this.update();
    return this;
  }
  unmount() {
    for (const child of this.children)
      child.willUnmount?.();
    this.willUnmount?.();
    this.node.remove();
  }
  child(view, parent, before = null) {
    this.children.push(view);
    view.mount(parent, before);
    return view;
  }
  bind(read, write) {
    this.bindings.push({ read, write, last: UNSET });
  }
  text(node, read) {
    this.bind(read, (value) => {
      node.textContent = value;
    });
  }
  html(node, read) {
    this.bind(read, (value) => {
      node.innerHTML = value;
    });
  }
  attr(node, name, read) {
    this.bind(read, (value) => {
      if (value === null || value === false)
        node.removeAttribute(name);
      else
        node.setAttribute(name, value === true ? "" : value);
    });
  }
  toggleClass(node, name, read) {
    this.bind(
      () => !!read(),
      (value) => node.classList.toggle(name, value)
    );
  }
  style(node, property, read) {
    this.bind(read, (value) => {
      if (property.startsWith("--"))
        node.style.setProperty(property, value);
      else
        node.style[property] = value;
    });
  }
  shown(node, read) {
    this.bind(
      () => !!read(),
      (value) => {
        node.hidden = !value;
      }
    );
  }
  update() {
    for (const binding of this.bindings) {
      const value = binding.read();
      if (value !== binding.last) {
        binding.last = value;
        binding.write(value);
      }
    }
    for (const child of this.children)
      child.update();
  }
}
class KeyedList extends View {
  #views = /* @__PURE__ */ new Map();
  constructor(container, items, key, create) {
    super();
    this.node = container;
    this.items = items;
    this.key = key;
    this.create = create;
  }
  // The container already exists; mounting just renders the items.
  mount() {
    this.update();
    return this;
  }
  update() {
    const items = this.items();
    const keep = new Set(items.map(this.key));
    for (const [key, view] of this.#views) {
      if (!keep.has(key)) {
        view.unmount();
        this.#views.delete(key);
      }
    }
    const ordered = [];
    let cursor = this.node.firstChild;
    for (const item of items) {
      const key = this.key(item);
      let view = this.#views.get(key);
      if (!view) {
        view = this.create(item);
        this.#views.set(key, view);
        view.mount(this.node, cursor);
      } else if (view.node !== cursor) {
        this.node.insertBefore(view.node, cursor);
      } else {
        cursor = cursor.nextSibling;
      }
      if (view.node === cursor)
        cursor = cursor.nextSibling;
      ordered.push(view);
    }
    this.children = ordered;
    super.update();
  }
  viewFor(key) {
    return this.#views.get(key);
  }
}
function el(tag, className, attributes) {
  const node = document.createElement(tag);
  if (className)
    node.className = className;
  if (attributes) {
    for (const [name, value] of Object.entries(attributes))
      node.setAttribute(name, value);
  }
  return node;
}
const OPERATOR_NAMES = /* @__PURE__ */ new Set([...BUILTINS]);
function escapeText(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function variable(name) {
  const greek = name.length === 1 && name.charCodeAt(0) > 880;
  return greek ? `<span class="mi mi-greek">${name}</span>` : `<var class="mi">${escapeText(name)}</var>`;
}
function bracket(open, close, inner, extra = "") {
  return `<span class="mbracket${extra}"><span class="mparen mparen-l">${open}</span><span class="mbracket-body">${inner}</span><span class="mparen mparen-r">${close}</span></span>`;
}
function unwrap(node) {
  return node.type === "paren" ? node.arg : node;
}
function needsParens(node, parentOp, side) {
  if (node.type !== "bin")
    return false;
  const precedence = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3 };
  const mine = node.op === "/" ? 4 : precedence[node.op];
  const parent = precedence[parentOp];
  return mine < parent || mine === parent && side === "right" && (parentOp === "-" || parentOp === "/");
}
function render(node) {
  switch (node.type) {
    case "num":
      return `<span class="mn">${node.text ?? node.value}</span>`;
    case "var":
      return variable(node.name);
    case "neg":
      return `<span class="mo mo-unary">−</span>${render(node.arg)}`;
    case "paren":
      return bracket("(", ")", render(node.arg));
    case "eq":
      return `${render(node.left)}<span class="mo mo-rel">=</span>${render(node.right)}`;
    case "tuple":
      return bracket("(", ")", node.items.map(render).join('<span class="mpunct">,</span>'));
    case "list":
      return bracket("[", "]", node.items.map(render).join('<span class="mpunct">,</span>'), " mbracket-square");
    case "range":
      return bracket("[", "]", `${render(node.from)}<span class="mpunct">,</span><span class="mo">…</span><span class="mpunct">,</span>${render(node.to)}`, " mbracket-square");
    case "call":
      if (node.name === "sqrt")
        return `<span class="msqrt"><span class="mradical">√</span><span class="mradicand">${render(unwrap(node.args[0]))}</span></span>`;
      if (node.name === "abs")
        return bracket("|", "|", render(unwrap(node.args[0])), " mbracket-abs");
      return `<span class="${node.user ? "mi mi-fn" : "mop"}">${escapeText(node.name)}</span>${bracket("(", ")", node.args.map((a) => render(unwrap(a))).join('<span class="mpunct">,</span>'))}`;
    case "bin": {
      if (node.op === "/")
        return `<span class="mfrac"><span class="mfrac-num">${render(unwrap(node.left))}</span><span class="mfrac-den">${render(unwrap(node.right))}</span></span>`;
      if (node.op === "^")
        return `<span class="mbase">${render(node.left)}</span><sup class="msup">${render(unwrap(node.right))}</sup>`;
      const left = needsParens(node.left, node.op, "left") ? bracket("(", ")", render(node.left)) : render(node.left);
      const right = needsParens(node.right, node.op, "right") ? bracket("(", ")", render(node.right)) : render(node.right);
      if (node.op === "*")
        return node.implicit ? `${left}${right}` : `${left}<span class="mo mo-bin">·</span>${right}`;
      return `${left}<span class="mo mo-bin">${node.op === "-" ? "−" : "+"}</span>${right}`;
    }
  }
  return "";
}
function renderTokens(src) {
  return tokenize(src).map((t) => {
    if (t.type === "num")
      return `<span class="mn">${t.value}</span>`;
    if (t.type === "ident")
      return variable(t.value);
    if (t.type === "fn")
      return `<span class="${OPERATOR_NAMES.has(t.value) ? "mop" : "mi"}">${t.value}</span>`;
    if (t.value === "=")
      return '<span class="mo mo-rel">=</span>';
    if (t.value === "*")
      return '<span class="mo mo-bin">·</span>';
    if (t.value === "-")
      return '<span class="mo mo-bin">−</span>';
    if ("+/^".includes(t.value))
      return `<span class="mo mo-bin">${t.value}</span>`;
    if (t.value === "...")
      return '<span class="mo">…</span>';
    if (t.value === ",")
      return '<span class="mpunct">,</span>';
    return `<span class="mparen mparen-flat">${escapeText(t.value)}</span>`;
  }).join("");
}
function typeset(ast, src) {
  if (ast)
    return render(ast);
  return renderTokens(src ?? "");
}
function sizeBrackets(root) {
  const groups = root.querySelectorAll(".mbracket, .msqrt");
  if (!groups.length)
    return;
  const heights = [];
  for (const group of groups) {
    const body = group.classList.contains("msqrt") ? group.lastElementChild : group.children[1];
    heights.push(body.getBoundingClientRect().height);
  }
  groups.forEach((group, i) => {
    const scale = Math.max(1, heights[i] / 18);
    const value = scale > 1.05 ? `scale(1, ${scale.toFixed(2)})` : "";
    if (group.classList.contains("msqrt")) {
      group.firstElementChild.style.transform = value;
    } else {
      group.firstElementChild.style.transform = value;
      group.lastElementChild.style.transform = value;
    }
  });
}
function formatNumber(value) {
  if (!Number.isFinite(value))
    return Number.isNaN(value) ? "undefined" : value > 0 ? "∞" : "−∞";
  if (value === 0)
    return "0";
  const abs = Math.abs(value);
  if (abs >= 1e6 || abs < 1e-4)
    return value.toExponential(4).replace("e+", "×10^").replace("e-", "×10^-");
  const text = Number(value.toPrecision(6)).toString();
  return text.startsWith("-") ? `−${text.slice(1)}` : text;
}
const ICONS = {
  curve: (c) => `<svg viewBox="0 0 24 24" class="icon-svg"><path d="M2 17 C 7 2, 11 2, 13 12 S 19 22, 22 7" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/></svg>`,
  implicit: (c) => `<svg viewBox="0 0 24 24" class="icon-svg"><ellipse cx="12" cy="12" rx="9" ry="6" fill="none" stroke="${c}" stroke-width="3"/></svg>`,
  points: (c) => `<svg viewBox="0 0 24 24" class="icon-svg"><circle cx="6" cy="16" r="3" fill="${c}"/><circle cx="12" cy="9" r="3" fill="${c}"/><circle cx="18" cy="14" r="3" fill="${c}"/></svg>`,
  hidden: () => '<svg viewBox="0 0 24 24" class="icon-svg"><circle cx="12" cy="12" r="8" fill="none" stroke="#b5b5b5" stroke-width="2"/></svg>',
  error: () => '<svg viewBox="0 0 24 24" class="icon-svg"><path d="M12 3 L22 20 H2 Z" fill="#e2694a"/><rect x="11" y="9" width="2" height="6" fill="#fff"/><rect x="11" y="16.5" width="2" height="2" fill="#fff"/></svg>',
  none: () => ""
};
function iconType(expression, result) {
  if (!result)
    return "none";
  if (result.error)
    return "error";
  switch (result.kind) {
    case "explicit-x":
    case "explicit-y":
    case "polar":
      return expression.hidden ? "hidden" : "curve";
    case "implicit":
      return expression.hidden ? "hidden" : "implicit";
    case "point":
    case "point-list":
      return expression.hidden ? "hidden" : "points";
  }
  return "none";
}
class IconView extends View {
  build() {
    const node = el("button", "expr-icon", { type: "button" });
    const { row } = this.props;
    this.attr(node, "aria-label", () => `${row.expression().hidden ? "Show" : "Hide"} row ${row.position()}`);
    this.html(node, () => {
      const e = row.expression();
      const type = iconType(e, row.result());
      return ICONS[type](e.color);
    });
    node.addEventListener("click", () => this.props.store.dispatch({ type: "toggle-hidden", id: row.id }));
    return node;
  }
}
class PlayButtonView extends View {
  build() {
    const node = el("button", "expr-play", { type: "button" });
    const { row, store } = this.props;
    const name = () => /^\s*([a-zA-Z])/.exec(row.expression().text)?.[1] ?? "";
    this.shown(node, () => row.expression().slider);
    this.toggleClass(node, "is-playing", () => store.state.playingId === row.id);
    this.attr(node, "aria-label", () => `${store.state.playingId === row.id ? "Stop" : "Animate"} ${name()}`);
    this.text(node, () => store.state.playingId === row.id ? "❚❚" : "▶");
    node.addEventListener("click", () => this.props.onPlay(row.id));
    return node;
  }
}
class GutterView extends View {
  build() {
    const node = el("div", "expr-gutter");
    const index = el("span", "expr-index");
    node.append(index);
    this.text(index, () => String(this.props.row.position()));
    this.toggleClass(node, "is-selected", () => this.props.row.selected());
    return node;
  }
  didMount() {
    this.child(new IconView(this.props), this.node);
    this.child(new PlayButtonView(this.props), this.node);
  }
}
class CursorView extends View {
  build() {
    const node = el("span", "math-cursor");
    this.shown(node, () => this.props.row.selected());
    return node;
  }
}
class MathFieldView extends View {
  build() {
    const node = el("div", "math-field");
    const { row } = this.props;
    this.input = el("textarea", "math-input", { autocapitalize: "off", autocomplete: "off", spellcheck: "false", tabindex: "0", rows: "1" });
    this.root = el("span", "math-root");
    node.append(this.input, this.root);
    this.attr(this.input, "aria-label", () => `Formula ${row.position()}`);
    this.toggleClass(node, "is-empty", () => row.expression().text === "");
    this.bind(
      () => row.expression().text,
      (text) => {
        let ast = null;
        try {
          ast = parse(text, this.props.store.userFunctions());
        } catch (error) {
          if (!(error instanceof ParseError))
            throw error;
        }
        this.root.innerHTML = typeset(ast, text);
        sizeBrackets(this.root);
      }
    );
    this.bind(
      () => row.selected() && row.expression().text,
      (active) => {
        if (active === false)
          return;
        const field = node.getBoundingClientRect();
        const content = this.root.getBoundingClientRect();
        node.scrollLeft = Math.max(0, content.width - field.width + 24);
        this.cursor.node.style.left = `${Math.min(content.width, field.width - 8) + 10}px`;
      }
    );
    this.input.addEventListener("keydown", (event) => this.props.onKey(row.id, event));
    node.addEventListener("mousedown", () => this.props.store.dispatch({ type: "select", id: row.id }));
    return node;
  }
  didMount() {
    this.cursor = this.child(new CursorView(this.props), this.node);
  }
}
class SliderView extends View {
  build() {
    const node = el("div", "expr-slider");
    const { row } = this.props;
    const min = el("span", "slider-bound");
    this.track = el("div", "slider-track", { role: "slider" });
    const fill = el("div", "slider-fill");
    const thumb = el("div", "slider-thumb");
    this.track.append(fill, thumb);
    const max = el("span", "slider-bound");
    node.append(min, this.track, max);
    const slider = () => row.expression().slider;
    const fraction = () => {
      const s = slider();
      const value = Number(/=\s*(-?[\d.]+)/.exec(row.expression().text)?.[1] ?? 0);
      return s ? (value - s.min) / (s.max - s.min) : 0;
    };
    this.shown(node, slider);
    this.html(min, () => slider() ? typeset({ type: "num", value: slider().min, text: formatNumber(slider().min) }) : "");
    this.html(max, () => slider() ? typeset({ type: "num", value: slider().max, text: formatNumber(slider().max) }) : "");
    this.style(thumb, "left", () => `${(100 * fraction()).toFixed(2)}%`);
    this.style(fill, "width", () => `${(100 * fraction()).toFixed(2)}%`);
    this.attr(this.track, "aria-valuenow", () => /=\s*(-?[\d.]+)/.exec(row.expression().text)?.[1] ?? null);
    this.track.addEventListener("mousedown", (event) => this.props.onSliderDown(row.id, this.track, event));
    return node;
  }
}
class EvaluationView extends View {
  build() {
    const node = el("div", "expr-eval");
    const value = el("span", "expr-eval-value");
    node.append(value);
    const { row } = this.props;
    const shown = () => {
      const r = row.result();
      return r && !r.error && r.kind === "value" && r.value !== void 0;
    };
    this.shown(node, shown);
    this.html(value, () => shown() ? `<span class="mo mo-rel">=</span>${typeset({ type: "num", value: row.result().value, text: formatNumber(row.result().value) })}` : "");
    return node;
  }
}
class ListPreviewView extends View {
  build() {
    const node = el("div", "expr-list-preview");
    const { row } = this.props;
    const preview = () => {
      const r = row.result();
      return r && !r.error && r.preview ? r.preview : null;
    };
    this.shown(node, preview);
    for (let i = 0; i < 10; i++) {
      const chip = el("span", "list-chip");
      node.append(chip);
      this.shown(chip, () => preview() && i < preview().length);
      this.text(chip, () => preview() && i < preview().length ? formatNumber(preview()[i]) : "");
    }
    const more = el("span", "list-more");
    node.append(more);
    this.text(more, () => preview() ? `${row.result().length} element list` : "");
    return node;
  }
}
class ErrorView extends View {
  build() {
    const node = el("div", "expr-error", { role: "status" });
    const { row } = this.props;
    this.shown(node, () => row.result()?.error && !row.selected());
    this.text(node, () => row.result()?.error ?? "");
    return node;
  }
}
class UsageView extends View {
  build() {
    const node = el("div", "expr-usage");
    const reads = el("span", "expr-usage-reads");
    const readers = el("span", "expr-usage-readers");
    node.append(reads, readers);
    const { row, store } = this.props;
    const usage = () => row.selected() ? store.usage(row.id) : null;
    this.shown(node, () => {
      const u = usage();
      return u && (u.reads.length || u.readers);
    });
    this.text(reads, () => {
      const u = usage();
      return u?.reads.length ? `uses ${u.reads.join(", ")}` : "";
    });
    this.text(readers, () => {
      const u = usage();
      if (!u?.readers)
        return "";
      return u.readers === 1 ? "read by 1 row" : `read by ${u.readers} rows`;
    });
    return node;
  }
}
class ExpressionRow extends View {
  build() {
    const { store, id } = this.props;
    this.id = id;
    const node = el("div", "expr-row", { role: "listitem" });
    this.attr(node, "aria-label", () => `Row ${this.position()}`);
    this.toggleClass(node, "is-selected", () => this.selected());
    this.toggleClass(node, "is-hidden", () => this.expression().hidden);
    this.toggleClass(node, "has-error", () => !!this.result()?.error);
    this.toggleClass(node, "is-input", () => store.relation(id) === "input");
    this.toggleClass(node, "is-output", () => store.relation(id) === "output");
    this.bind(
      () => this.result()?.kind ?? "pending",
      (kind) => {
        node.dataset.kind = kind;
      }
    );
    this.style(node, "--row-color", () => this.expression().color);
    this.main = el("div", "expr-main");
    this.remove = el("button", "expr-delete", { type: "button" });
    this.remove.textContent = "×";
    this.attr(this.remove, "aria-label", () => `Remove row ${this.position()}`);
    this.remove.addEventListener("click", () => store.dispatch({ type: "delete", id }));
    return node;
  }
  didMount() {
    const props = { ...this.props, row: this };
    this.child(new GutterView(props), this.node);
    this.node.append(this.main, this.remove);
    this.mathField = this.child(new MathFieldView(props), this.main);
    this.child(new SliderView(props), this.main);
    this.child(new EvaluationView(props), this.main);
    this.child(new ListPreviewView(props), this.main);
    this.child(new ErrorView(props), this.main);
    this.child(new UsageView(props), this.main);
  }
  expression() {
    return this.props.store.byId().get(this.id);
  }
  result() {
    return this.props.store.state.results.get(this.id);
  }
  position() {
    return this.props.store.positions().get(this.id) + 1;
  }
  selected() {
    return this.props.store.state.selectedId === this.id;
  }
  focus() {
    this.mathField.input.focus({ preventScroll: true });
  }
}
class ExpressionList extends View {
  build() {
    const node = el("div", "expr-panel");
    const header = el("div", "expr-header");
    this.add = el("button", "toolbar-button", { type: "button", "aria-label": "New row" });
    this.add.textContent = "+";
    this.undo = el("button", "toolbar-button", { type: "button", "aria-label": "Undo" });
    this.undo.textContent = "↶";
    this.redo = el("button", "toolbar-button", { type: "button", "aria-label": "Redo" });
    this.redo.textContent = "↷";
    const count = el("span", "expr-count");
    header.append(this.add, this.undo, this.redo, count);
    const list = el("div", "expr-list", { role: "list", "aria-label": "Rows" });
    node.append(header, list);
    const { store } = this.props;
    this.attr(this.undo, "disabled", () => store.state.undo.length === 0);
    this.attr(this.redo, "disabled", () => store.state.redo.length === 0);
    this.text(count, () => `${store.state.expressions.length} items`);
    this.add.addEventListener("click", () => store.dispatch({ type: "insert-row" }));
    this.undo.addEventListener("click", () => store.dispatch({ type: "undo" }));
    this.redo.addEventListener("click", () => store.dispatch({ type: "redo" }));
    this.listNode = list;
    return node;
  }
  didMount() {
    const { store } = this.props;
    this.rows = this.child(
      new KeyedList(
        this.listNode,
        () => store.state.expressions,
        (e) => e.id,
        (e) => new ExpressionRow({ ...this.props, id: e.id })
      ),
      this.listNode
    );
  }
  row(id) {
    return this.rows.viewFor(id);
  }
}
function niceStep(raw) {
  const power = 10 ** Math.floor(Math.log10(raw));
  const fraction = raw / power;
  const nice = fraction < 1.5 ? 1 : fraction < 3.5 ? 2 : fraction < 7.5 ? 5 : 10;
  return { major: nice * power, minor: nice * power / (nice === 2 ? 4 : 5) };
}
class GraphPaper extends View {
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
    const dx = (computedFor.xmin - view.xmin) / (view.xmax - view.xmin) * this.width;
    const dy = (view.ymax - computedFor.ymax) / (view.ymax - view.ymin) * this.height;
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
  #paths = /* @__PURE__ */ new WeakMap();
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
const CELL = 24;
class TraceIndex {
  constructor(results, view, expressions) {
    this.view = view;
    this.cols = Math.max(1, Math.ceil(view.width / CELL));
    this.rows = Math.max(1, Math.ceil(view.height / CELL));
    const cellCount = this.cols * this.rows;
    const hidden = new Set(expressions.filter((e) => e.hidden).map((e) => e.id));
    this.paths = results.filter((r) => r.path && r.path.length >= 4 && !hidden.has(r.id));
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
    best.x = v.xmin + best.px / v.width * (v.xmax - v.xmin);
    best.y = v.ymax - best.py / v.height * (v.ymax - v.ymin);
    return best;
  }
}
const SETTLED_EVENT = "graph-settled";
const ANIMATION_STOPPED_EVENT = "graph-animation-stopped";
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
  const worker = new Worker(new URL(
    /* @vite-ignore */
    "" + new URL("worker.js", import.meta.url).href,
    import.meta.url
  ), { type: "module" });
  await GraphConnection.handshake(worker);
  const handlers = {
    onKey: (id, event) => handleKey(id, event),
    onSliderDown: (id, track, event) => beginSliderDrag(id, track, event),
    onPlay: (id) => store.dispatch({ type: "toggle-play", id })
  };
  const panel = new ExpressionList({ store, input, ...handlers }).mount(workspace);
  const graph = new GraphPaper({ store, input }).mount(workspace);
  let traceIndex = null;
  const connection = new GraphConnection(
    worker,
    () => ({
      rev: store.state.rev,
      expressions: store.state.expressions.map((e) => ({ id: e.id, text: e.text, hidden: e.hidden })),
      view: graph.bounds(store.state.viewport)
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
    const scale = Math.min(5e3, Math.max(0.5, v.scale * factor));
    const wx = v.cx + (px - graph.width / 2) / v.scale;
    const wy = v.cy - (py - graph.height / 2) / v.scale;
    store.dispatch({ type: "set-viewport", viewport: { scale, cx: wx - (px - graph.width / 2) / scale, cy: wy + (py - graph.height / 2) / scale } });
  }
  graph.node.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      const rect = graph.node.getBoundingClientRect();
      zoomAbout(Math.exp(-event.deltaY * 15e-4), event.clientX - rect.left, event.clientY - rect.top);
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
//# sourceMappingURL=index.js.map
