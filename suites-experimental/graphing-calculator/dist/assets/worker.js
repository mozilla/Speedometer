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
const MATH = {
  sin: "Math.sin",
  cos: "Math.cos",
  tan: "Math.tan",
  arcsin: "Math.asin",
  arccos: "Math.acos",
  arctan: "Math.atan",
  sinh: "Math.sinh",
  cosh: "Math.cosh",
  tanh: "Math.tanh",
  sqrt: "Math.sqrt",
  abs: "Math.abs",
  exp: "Math.exp",
  ln: "Math.log",
  log: "Math.log10",
  floor: "Math.floor",
  ceil: "Math.ceil",
  round: "Math.round",
  sign: "Math.sign",
  min: "Math.min",
  max: "Math.max"
};
const CONSTANT_VALUES = { e: Math.E, π: Math.PI, τ: 2 * Math.PI };
const PRELUDE = '"use strict"; const mod = (a, b) => ((a % b) + b) % b;\n';
const MAX_LIST_LENGTH = 1e4;
class CompileError extends Error {
}
function literal(value) {
  if (Number.isNaN(value))
    return "NaN";
  if (!Number.isFinite(value))
    return value > 0 ? "Infinity" : "-Infinity";
  return value < 0 ? `(${value})` : String(value);
}
class Compiler {
  #cache = /* @__PURE__ */ new Map();
  compiledCount = 0;
  // Bounded so a long editing session doesn't hold every function it ever made.
  makeFunction(params, body) {
    const source = PRELUDE + body;
    const key = `${params.join(",")}|${source}`;
    let fn = this.#cache.get(key);
    if (fn) {
      this.#cache.delete(key);
      this.#cache.set(key, fn);
      return fn;
    }
    fn = new Function(...params, source);
    this.compiledCount++;
    this.#cache.set(key, fn);
    if (this.#cache.size > 400)
      this.#cache.delete(this.#cache.keys().next().value);
    return fn;
  }
}
class Environment {
  constructor(analysis, compiler2) {
    this.analysis = analysis;
    this.compiler = compiler2;
    this.values = /* @__PURE__ */ new Map();
    this.lists = /* @__PURE__ */ new Map();
    this.functions = /* @__PURE__ */ new Map();
    this.errors = /* @__PURE__ */ new Map();
    for (const [name, item] of analysis.symbols) {
      if (item.definition.kind === "function")
        this.functions.set(name, { param: item.definition.param, body: item.ast.right });
    }
    for (const name of analysis.symbols.keys())
      this.resolve(name, /* @__PURE__ */ new Set());
  }
  resolve(name, visiting) {
    if (this.values.has(name) || this.lists.has(name))
      return;
    const item = this.analysis.symbols.get(name);
    if (!item || item.kind === "error")
      return;
    const def = item.definition;
    if (def.kind === "function")
      return;
    if (visiting.has(name))
      throw new CompileError(`"${name}" refers to itself`);
    visiting.add(name);
    if (def.kind === "slider") {
      this.values.set(name, def.value);
    } else if (def.kind === "value") {
      const code = this.scalar(item.ast.right, /* @__PURE__ */ new Map(), visiting);
      this.values.set(name, this.compiler.makeFunction([], `return ${code};`)());
    } else if (def.kind === "list") {
      this.lists.set(name, this.evaluateList(item.ast.right, visiting));
    }
    visiting.delete(name);
  }
  evaluateList(node, visiting) {
    if (node.type === "range") {
      const from = this.compiler.makeFunction([], `return ${this.scalar(node.from, /* @__PURE__ */ new Map(), visiting)};`)();
      const to = this.compiler.makeFunction([], `return ${this.scalar(node.to, /* @__PURE__ */ new Map(), visiting)};`)();
      const length = Math.max(0, Math.min(MAX_LIST_LENGTH, Math.floor(to - from) + 1));
      const values2 = new Float64Array(length);
      for (let i = 0; i < length; i++)
        values2[i] = from + i;
      return values2;
    }
    const values = new Float64Array(node.items.length);
    node.items.forEach((itemNode, i) => {
      values[i] = this.compiler.makeFunction([], `return ${this.scalar(itemNode, /* @__PURE__ */ new Map(), visiting)};`)();
    });
    return values;
  }
  // `bound` maps names to JS expressions: plot variables, function
  // parameters, and list elements inside a broadcast loop.
  scalar(node, bound, visiting = /* @__PURE__ */ new Set()) {
    switch (node.type) {
      case "num":
        return literal(node.value);
      case "var": {
        if (bound.has(node.name))
          return bound.get(node.name);
        if (CONSTANTS.has(node.name))
          return literal(CONSTANT_VALUES[node.name]);
        this.resolve(node.name, visiting);
        if (this.values.has(node.name))
          return literal(this.values.get(node.name));
        if (this.lists.has(node.name))
          throw new CompileError(`List "${node.name}" used where a number is needed`);
        throw new CompileError(`Undefined: ${node.name}`);
      }
      case "bin": {
        const left = this.scalar(node.left, bound, visiting);
        const right = this.scalar(node.right, bound, visiting);
        if (node.op === "^")
          return node.right.type === "num" && node.right.value === 2 ? `((${left})*(${left}))` : `Math.pow(${left},${right})`;
        return `(${left}${node.op}${right})`;
      }
      case "neg":
        return `(-${this.scalar(node.arg, bound, visiting)})`;
      case "paren":
        return this.scalar(node.arg, bound, visiting);
      case "call": {
        const args = node.args.map((arg) => this.scalar(arg, bound, visiting));
        if (node.user) {
          const fn = this.functions.get(node.name);
          if (!fn)
            throw new CompileError(`Undefined function: ${node.name}`);
          const key = `${node.name}()`;
          if (visiting.has(key))
            throw new CompileError(`"${node.name}" calls itself`);
          visiting.add(key);
          const inner = new Map(bound);
          inner.set(fn.param, `(${args[0]})`);
          const code = this.scalar(fn.body, inner, visiting);
          visiting.delete(key);
          return `(${code})`;
        }
        switch (node.name) {
          case "sec":
            return `(1/Math.cos(${args[0]}))`;
          case "csc":
            return `(1/Math.sin(${args[0]}))`;
          case "cot":
            return `(1/Math.tan(${args[0]}))`;
          case "mod":
            return `mod(${args[0]},${args[1] ?? "1"})`;
        }
        return `${MATH[node.name]}(${args.join(",")})`;
      }
    }
    throw new CompileError("Can't evaluate this");
  }
  // Lists a broadcast expression reads, so its loop can index them.
  listsUsed(node) {
    const names = [];
    const walk = (n) => {
      if (!n)
        return;
      if (n.type === "var" && this.lists.has(n.name) && !names.includes(n.name))
        names.push(n.name);
      for (const key of ["left", "right", "arg", "from", "to"])
        walk(n[key]);
      for (const child of n.args ?? n.items ?? [])
        walk(child);
    };
    walk(node);
    return names;
  }
  // Returns { fn, lists, length } where fn(out, ...lists) fills out with
  // one value (or an x, y pair) per list element.
  broadcast(nodes) {
    const lists = [...new Set(nodes.flatMap((n) => this.listsUsed(n)))];
    const bound = new Map(lists.map((name, i) => [name, `L${i}[i]`]));
    const length = lists.length ? Math.min(...lists.map((name) => this.lists.get(name).length)) : 1;
    const width = nodes.length;
    const stores = nodes.map((n, k) => `out[${width}*i+${k}]=${this.scalar(n, bound)};`).join("");
    const params = ["out", "n", ...lists.map((_, i) => `L${i}`)];
    const fn = this.compiler.makeFunction(params, `for(let i=0;i<n;i++){${stores}}`);
    return { fn, lists: lists.map((name) => this.lists.get(name)), length, width };
  }
}
const MAX_DEPTH = 10;
const TOLERANCE = 0.35;
const MAX_POIS = 200;
class PathBuilder {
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
function sampleExplicit(fn, view, swap = false) {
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
  function domainEdge(u02, u1, finiteAtStart) {
    let a = u02;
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
  function extremum(u02, u1) {
    const ratio = 0.6180339887;
    let a = u02;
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
  function zero(u02, v02, u1) {
    let a = u02;
    let b = u1;
    let fa = v02;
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
  function segment(u02, v02, u1, v1, depth) {
    const finite0 = Number.isFinite(v02);
    const finite1 = Number.isFinite(v1);
    if (!finite0 && !finite1) {
      path.breakPath();
      return;
    }
    if (finite0 !== finite1) {
      const edge = domainEdge(u02, u1, finite0);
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
      emit(u02, v02);
    const um = (u02 + u1) / 2;
    const vm = fn(um);
    const x0 = sx(u02, v02);
    const y0 = sy(u02, v02);
    const x1 = sx(u1, v1);
    const y1 = sy(u1, v1);
    const xm = sx(um, vm);
    const ym = sy(um, vm);
    const chord = Math.hypot(x1 - x0, y1 - y0);
    const deviation = chord === 0 ? 0 : Math.abs((x1 - x0) * (ym - y0) - (y1 - y0) * (xm - x0)) / chord;
    const jump = Math.abs(along(u1, v1) - along(u02, v02));
    const offscreen = y0 < -extent && y1 < -extent && ym < -extent || y0 > 2 * extent && y1 > 2 * extent && ym > 2 * extent;
    if (depth < MAX_DEPTH && !offscreen && (deviation > TOLERANCE || !Number.isFinite(vm) || jump > extent / 2)) {
      segment(u02, v02, um, vm, depth + 1);
      segment(um, vm, u1, v1, depth + 1);
      return;
    }
    if (depth >= MAX_DEPTH && jump > extent / 2) {
      path.breakPath();
      emit(u1, v1);
      return;
    }
    if (pois.length < 2 * MAX_POIS) {
      if ((vm - v02) * (v1 - vm) < 0)
        extremum(u02, u1);
      if (v02 * v1 < 0)
        zero(u02, v02, u1);
    }
    emit(u1, v1);
  }
  let u0 = lo;
  let v0 = fn(lo);
  for (let k = 1; k <= steps; k++) {
    const u1 = lo + (hi - lo) * k / steps;
    const v1 = fn(u1);
    segment(u0, v0, u1, v1, 0);
    u0 = u1;
    v0 = v1;
  }
  return { path: path.result(), pois: new Float32Array(pois) };
}
function samplePolar(fn, view) {
  const vp = new Viewport(view);
  const path = new PathBuilder();
  const steps = 360;
  const end = 2 * Math.PI;
  const point = (t) => {
    const r = fn(t);
    return [vp.mapX(r * Math.cos(t)), vp.mapY(r * Math.sin(t))];
  };
  function segment(t02, p02, t1, p1, depth) {
    const finite = Number.isFinite(p02[0]) && Number.isFinite(p02[1]) && Number.isFinite(p1[0]) && Number.isFinite(p1[1]);
    if (!finite) {
      path.breakPath();
      return;
    }
    const tm = (t02 + t1) / 2;
    const pm = point(tm);
    const chord = Math.hypot(p1[0] - p02[0], p1[1] - p02[1]);
    const deviation = chord === 0 ? 0 : Math.abs((p1[0] - p02[0]) * (pm[1] - p02[1]) - (p1[1] - p02[1]) * (pm[0] - p02[0])) / chord;
    if (depth < 8 && (deviation > TOLERANCE || chord > 6)) {
      segment(t02, p02, tm, pm, depth + 1);
      segment(tm, pm, t1, p1, depth + 1);
      return;
    }
    if (!path.isOpen)
      path.addPoint(p02[0], p02[1]);
    path.addPoint(p1[0], p1[1]);
  }
  let t0 = 0;
  let p0 = point(0);
  for (let k = 1; k <= steps; k++) {
    const t1 = end * k / steps;
    const p1 = point(t1);
    segment(t0, p0, t1, p1, 0);
    t0 = t1;
    p0 = p1;
  }
  return { path: path.result(), pois: new Float32Array(0) };
}
function sampleImplicit(fn, view, cell = 12) {
  const vp = new Viewport(view);
  const cols = Math.ceil(vp.width / cell);
  const rows = Math.ceil(vp.height / cell);
  const toX = (px) => vp.xmin + px / vp.sx;
  const toY = (py) => vp.ymax - py / vp.sy;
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
  const lerp = (p0, p1, v0, v1) => p0 + (p1 - p0) * v0 / (v0 - v1);
  function leaf(x, y, size, v00, v10, v01, v11) {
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
function linkSegments(segments) {
  const count = segments.length / 4;
  const key = (x, y) => (Math.round(x * 64) + 65536) * 262144 + Math.round(y * 64) + 65536;
  const ends = /* @__PURE__ */ new Map();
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
const compiler = new Compiler();
const LIST_PREVIEW = 10;
let previousSamples = /* @__PURE__ */ new Map();
let currentSamples = /* @__PURE__ */ new Map();
function sampleCached(key, sample) {
  let sampled = previousSamples.get(key) ?? currentSamples.get(key);
  if (!sampled)
    sampled = sample();
  currentSamples.set(key, sampled);
  return { path: sampled.path.slice(), pois: sampled.pois.slice() };
}
function evaluate({ expressions, view }) {
  previousSamples = currentSamples;
  currentSamples = /* @__PURE__ */ new Map();
  const analysis = analyzeGraph(expressions);
  let env;
  try {
    env = new Environment(analysis, compiler);
  } catch (error) {
    const message = error instanceof CompileError ? error.message : "Can't evaluate this";
    return { results: analysis.items.map((item) => ({ id: item.id, kind: "error", error: message })), undefinedNames: [] };
  }
  const hidden = new Set(expressions.filter((e) => e.hidden).map((e) => e.id));
  const results = [];
  const transfer = [];
  for (const item of analysis.items) {
    const result = { id: item.id, kind: item.kind, error: item.error, missing: item.missing };
    results.push(result);
    if (item.error || item.kind === "empty")
      continue;
    try {
      switch (item.kind) {
        case "slider":
          result.value = env.values.get(item.definition.name);
          break;
        case "value":
          result.value = item.definition ? env.values.get(item.definition.name) : compiler.makeFunction([], `return ${env.scalar(item.ast, /* @__PURE__ */ new Map())};`)();
          break;
        case "list": {
          const values = env.lists.get(item.definition.name);
          result.length = values.length;
          result.preview = Array.from(values.subarray(0, LIST_PREVIEW));
          break;
        }
        case "list-value": {
          const { fn, lists, length } = env.broadcast([item.ast]);
          const out = new Float64Array(length);
          fn(out, length, ...lists);
          result.length = length;
          result.preview = Array.from(out.subarray(0, LIST_PREVIEW));
          break;
        }
        case "function":
          break;
        default:
          if (!hidden.has(item.id))
            plot(item, env, view, result, transfer);
      }
    } catch (error) {
      result.kind = "error";
      result.error = error instanceof CompileError ? error.message : "Can't evaluate this";
    }
  }
  return { results, undefinedNames: [...analysis.undefinedNames], transfer };
}
function plot(item, env, view, result, transfer) {
  const xy = /* @__PURE__ */ new Map([
    ["x", "x"],
    ["y", "y"]
  ]);
  const viewKey = `${view.xmin},${view.xmax},${view.ymin},${view.ymax},${view.width},${view.height}`;
  let sampled;
  switch (item.kind) {
    case "explicit-x": {
      const body = item.ast.type === "eq" ? item.ast.right : item.ast;
      const params = ["x"];
      const source = `return ${env.scalar(body, /* @__PURE__ */ new Map([["x", "x"]]))};`;
      sampled = sampleCached(`sampleExplicit|${params}|${source}|${viewKey}`, () => sampleExplicit(env.compiler.makeFunction(params, source), view));
      break;
    }
    case "explicit-y": {
      const params = ["y"];
      const source = `return ${env.scalar(item.ast.right, /* @__PURE__ */ new Map([["y", "y"]]))};`;
      sampled = sampleCached(`sampleExplicit|${params}|${source}|${viewKey}`, () => sampleExplicit(env.compiler.makeFunction(params, source), view, true));
      break;
    }
    case "polar": {
      const params = ["t"];
      const source = `return ${env.scalar(item.ast.right, /* @__PURE__ */ new Map([["θ", "t"]]))};`;
      sampled = sampleCached(`samplePolar|${params}|${source}|${viewKey}`, () => samplePolar(env.compiler.makeFunction(params, source), view));
      break;
    }
    case "implicit": {
      const bound = new Map([...xy, ["r", "Math.hypot(x,y)"], ["θ", "Math.atan2(y,x)"]]);
      const left = env.scalar(item.ast.left, bound);
      const right = env.scalar(item.ast.right, bound);
      const params = ["x", "y"];
      const source = `return (${left})-(${right});`;
      sampled = sampleCached(`sampleImplicit|${params}|${source}|${viewKey}`, () => sampleImplicit(env.compiler.makeFunction(params, source), view));
      break;
    }
    case "point":
    case "point-list": {
      const { fn, lists, length } = env.broadcast(item.ast.items);
      const out = new Float64Array(2 * length);
      fn(out, length, ...lists);
      const sx = view.width / (view.xmax - view.xmin);
      const sy = view.height / (view.ymax - view.ymin);
      const points = new Float32Array(2 * length);
      for (let i = 0; i < length; i++) {
        points[2 * i] = (out[2 * i] - view.xmin) * sx;
        points[2 * i + 1] = (view.ymax - out[2 * i + 1]) * sy;
      }
      result.points = points;
      result.length = length;
      transfer.push(points.buffer);
      return;
    }
    default:
      return;
  }
  result.path = sampled.path;
  result.pois = sampled.pois;
  transfer.push(sampled.path.buffer, sampled.pois.buffer);
}
self.onmessage = (event) => {
  const message = event.data;
  if (message.type === "hello") {
    self.postMessage({ type: "ready" });
    return;
  }
  if (message.type !== "evaluate")
    return;
  const { results, undefinedNames, transfer } = evaluate(message);
  self.postMessage({ type: "result", rev: message.rev, view: message.view, results, undefinedNames, compiled: compiler.compiledCount }, transfer ?? []);
};
//# sourceMappingURL=worker.js.map
