export interface DomTestCase {
  name: string;
  inputLabel?: string;
  expectedOutput: string;
  testCode: string;
  isHidden?: boolean;
}

export interface DomTestResult {
  name: string;
  inputLabel?: string;
  expectedOutput: string;
  actualOutput: string;
  passed: boolean;
  error?: string;
  logs: string[];
  isHidden: boolean;
}

function escapeScriptClose(src: string): string {
  return src.replace(/<\/script>/gi, "<\\/script>");
}

const DEFAULT_PREVIEW_CSS = `
  *, *::before, *::after { box-sizing: border-box; }
  body {
    font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    margin: 0;
    padding: 16px;
    line-height: 1.5;
    color: #0f172a;
    background: #ffffff;
  }
  button {
    cursor: pointer;
    padding: 6px 12px;
    border-radius: 6px;
    border: 1px solid #cbd5e1;
    background: #f8fafc;
    color: #0f172a;
    font: inherit;
    font-size: 13px;
  }
  button:hover { background: #f1f5f9; }
  input, select, textarea {
    padding: 6px 10px;
    border-radius: 6px;
    border: 1px solid #cbd5e1;
    font: inherit;
    font-size: 13px;
  }
  .active {
    background: #f59e0b !important;
    color: #111827 !important;
    border-color: #d97706 !important;
    font-weight: 600;
  }
  .hidden { display: none !important; }
  .card {
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 12px;
    margin: 8px 0;
    background: #f8fafc;
  }
  #output, .output-box {
    margin-top: 12px;
    padding: 10px 12px;
    border-radius: 6px;
    border: 1px dashed #cbd5e1;
    background: #f8fafc;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 12px;
    white-space: pre-wrap;
  }
`;

function buildSandboxPrelude(runId: string, mode: "preview" | "test"): string {
  return `
<script>
(function() {
  var __runId = ${JSON.stringify(runId)};
  var __mode = ${JSON.stringify(mode)};
  window.__logs = [];
  window.__userError = null;

  function __fmt(arg) {
    if (typeof arg === "string") return arg;
    if (arg === null) return "null";
    if (arg === undefined) return "undefined";
    try { return JSON.stringify(arg); } catch (e) { return String(arg); }
  }

  function __emitLog(level, args) {
    var line = Array.prototype.slice.call(args).map(__fmt).join(" ");
    window.__logs.push(line);
    if (__mode === "preview") {
      try {
        window.parent.postMessage({ type: "dom-preview-log", runId: __runId, level: level, text: line }, "*");
      } catch (e) {}
    }
  }

  var origLog = console.log.bind(console);
  var origWarn = console.warn.bind(console);
  var origError = console.error.bind(console);
  console.log = function() { __emitLog("log", arguments); origLog.apply(console, arguments); };
  console.warn = function() { __emitLog("warn", arguments); origWarn.apply(console, arguments); };
  console.error = function() { __emitLog("error", arguments); origError.apply(console, arguments); };

  window.addEventListener("error", function(ev) {
    var msg = ev && ev.message ? ev.message : "Runtime error";
    window.__userError = window.__userError || msg;
    __emitLog("error", [msg]);
  });

  window.addEventListener("unhandledrejection", function(ev) {
    var msg = ev && ev.reason ? (ev.reason.message || String(ev.reason)) : "Unhandled promise rejection";
    window.__userError = window.__userError || msg;
    __emitLog("error", [msg]);
  });

  // Safe storage polyfills for sandbox="allow-scripts" (opaque origin)
  function makeStorage() {
    var store = Object.create(null);
    return {
      get length() { return Object.keys(store).length; },
      clear: function() { store = Object.create(null); },
      getItem: function(k) { var key = String(k); return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null; },
      key: function(i) { return Object.keys(store)[i] ?? null; },
      removeItem: function(k) { delete store[String(k)]; },
      setItem: function(k, v) { store[String(k)] = String(v); }
    };
  }
  try {
    var _ls = window.localStorage;
    _ls.setItem("__ps_probe__", "1");
    _ls.removeItem("__ps_probe__");
  } catch (e) {
    try { Object.defineProperty(window, "localStorage", { value: makeStorage(), configurable: true }); } catch (err) {}
  }
  try {
    var _ss = window.sessionStorage;
    _ss.setItem("__ps_probe__", "1");
    _ss.removeItem("__ps_probe__");
  } catch (e) {
    try { Object.defineProperty(window, "sessionStorage", { value: makeStorage(), configurable: true }); } catch (err) {}
  }

  // Safe document.cookie shim when opaque origin blocks cookies
  var __cookieProbeOk = false;
  try {
    document.cookie = "__ps_c__=1";
    __cookieProbeOk = document.cookie.indexOf("__ps_c__=1") !== -1;
    document.cookie = "__ps_c__=; Max-Age=0";
  } catch (e) {}
  if (!__cookieProbeOk) {
    var __cookieMap = Object.create(null);
    try {
      Object.defineProperty(document, "cookie", {
        configurable: true,
        get: function() {
          return Object.keys(__cookieMap).map(function(k) { return k + "=" + __cookieMap[k]; }).join("; ");
        },
        set: function(raw) {
          var parts = String(raw).split(";");
          var first = parts[0] || "";
          var eq = first.indexOf("=");
          if (eq === -1) return;
          var name = first.slice(0, eq).trim();
          var val = first.slice(eq + 1).trim();
          var expired = false;
          for (var i = 1; i < parts.length; i++) {
            var attr = parts[i].trim().toLowerCase();
            if (attr.indexOf("max-age=") === 0 && Number(attr.slice(8)) <= 0) {
              expired = true;
            }
          }
          if (expired) {
            delete __cookieMap[name];
          } else {
            __cookieMap[name] = val;
          }
        }
      });
    } catch (err) {}
  }

  // Safe history path shim for opaque srcDoc origin
  try {
    window.__virtualPath = "/";
    var origPush = history.pushState.bind(history);
    var origReplace = history.replaceState.bind(history);
    history.pushState = function(state, unused, url) {
      window.__virtualPath = url ? String(url) : window.__virtualPath;
      try { return origPush(state, unused, url); } catch (e) {}
    };
    history.replaceState = function(state, unused, url) {
      window.__virtualPath = url ? String(url) : window.__virtualPath;
      try { return origReplace(state, unused, url); } catch (e) {}
    };
  } catch (e) {}

  // Safe clipboard fallback
  try {
    var __clipText = "";
    if (!navigator.clipboard) {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: {
          writeText: function(t) { __clipText = String(t); return Promise.resolve(); },
          readText: function() { return Promise.resolve(__clipText); }
        }
      });
    }
  } catch (e) {}

  // Safe in-iframe BroadcastChannel fallback for opaque srcDoc origins
  try {
    var __bcProbe = new BroadcastChannel("__ps_bc_probe__");
    __bcProbe.close();
  } catch (e) {
    var __bcHub = Object.create(null);
    window.BroadcastChannel = function BroadcastChannel(name) {
      var self = this;
      this.name = String(name);
      this.onmessage = null;
      this._listeners = [];
      if (!__bcHub[this.name]) __bcHub[this.name] = [];
      __bcHub[this.name].push(this);
      this.postMessage = function(data) {
        var peers = (__bcHub[self.name] || []).slice();
        setTimeout(function() {
          for (var i = 0; i < peers.length; i++) {
            var target = peers[i];
            if (target === self) continue;
            var ev = { data: data, type: "message" };
            if (typeof target.onmessage === "function") target.onmessage(ev);
            for (var j = 0; j < target._listeners.length; j++) target._listeners[j](ev);
          }
        }, 0);
      };
      this.addEventListener = function(type, fn) {
        if (type === "message" && typeof fn === "function") self._listeners.push(fn);
      };
      this.close = function() {
        var arr = __bcHub[self.name] || [];
        var idx = arr.indexOf(self);
        if (idx !== -1) arr.splice(idx, 1);
      };
    };
  }

  // Fallback for AbortSignal.any in older browsers
  if (typeof AbortSignal !== "undefined" && typeof AbortSignal.any !== "function") {
    AbortSignal.any = function(signals) {
      var ctrl = new AbortController();
      for (var i = 0; i < signals.length; i++) {
        var s = signals[i];
        if (!s) continue;
        if (s.aborted) { ctrl.abort(s.reason); break; }
        (function(sig) {
          sig.addEventListener("abort", function() { ctrl.abort(sig.reason); }, { once: true });
        })(s);
      }
      return ctrl.signal;
    };
  }
})();
</script>`;
}

export function buildDomDocument({
  html,
  css = "",
  js,
  mode,
  testCode = "",
  runId = "preview",
}: {
  html: string;
  css?: string;
  js: string;
  mode: "preview" | "test";
  testCode?: string;
  runId?: string;
}): string {
  const safeJs = escapeScriptClose(js || "");
  const safeTest = escapeScriptClose(testCode || "");
  const prelude = buildSandboxPrelude(runId, mode);
  const styleBlock = `<style>${DEFAULT_PREVIEW_CSS}\n${css}</style>`;

  const userScript = `
<script>
try {
${safeJs}
} catch (err) {
  window.__userError = err && err.message ? err.message : String(err);
  console.error(window.__userError);
}
</script>`;

  const testHarness =
    mode === "test"
      ? `
<script>
(async function() {
  var __runId = ${JSON.stringify(runId)};
  function __tick(ms) { return new Promise(function(r) { setTimeout(r, ms || 20); }); }
  function __get(selOrEl) {
    return typeof selOrEl === "string" ? document.querySelector(selOrEl) : selOrEl;
  }
  function __assert(cond, msg) {
    if (!cond) throw new Error(msg || "Assertion failed");
  }
  function __eq(actual, expected, label) {
    var a = actual === undefined || actual === null ? String(actual) : String(actual).trim();
    var b = expected === undefined || expected === null ? String(expected) : String(expected).trim();
    if (a !== b) {
      throw new Error((label ? label + ": " : "") + "Expected " + JSON.stringify(b) + ", got " + JSON.stringify(a));
    }
  }
  function __click(selOrEl) {
    var el = __get(selOrEl);
    __assert(el, "Element not found for click: " + selOrEl);
    el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
  }
  function __type(selOrEl, val) {
    var el = __get(selOrEl);
    __assert(el, "Element not found for input: " + selOrEl);
    el.value = String(val);
    el.dispatchEvent(new Event("input", { bubbles: true, cancelable: true }));
    el.dispatchEvent(new Event("change", { bubbles: true, cancelable: true }));
  }
  function __submit(selOrEl) {
    var el = __get(selOrEl);
    __assert(el, "Form not found for submit: " + selOrEl);
    var ev = new Event("submit", { bubbles: true, cancelable: true });
    el.dispatchEvent(ev);
    return ev;
  }
  function __out() {
    var el = document.querySelector("#output");
    return el ? el.textContent.trim() : "";
  }

  try {
    if (window.__userError) {
      throw new Error("Syntax/Runtime error in main.js: " + window.__userError);
    }
    var __actualResult = undefined;
    ${safeTest}
    window.parent.postMessage({
      type: "dom-test-result",
      runId: __runId,
      passed: true,
      actual: __actualResult !== undefined ? String(__actualResult) : (__out() || window.__logs.join("\\n") || "Passed"),
      logs: window.__logs
    }, "*");
  } catch (err) {
    window.parent.postMessage({
      type: "dom-test-result",
      runId: __runId,
      passed: false,
      actual: __out() || window.__logs.join("\\n") || "",
      error: err && err.message ? err.message : String(err),
      logs: window.__logs
    }, "*");
  }
})();
</script>`
      : "";

  const hasBody = /<body[\s>]/i.test(html);
  if (hasBody) {
    let doc = html;
    if (/<head[\s>]/i.test(doc)) {
      doc = doc.replace(/<head([^>]*)>/i, `<head$1>${prelude}${styleBlock}`);
    } else {
      doc = doc.replace(/<html([^>]*)>/i, `<html$1><head>${prelude}${styleBlock}</head>`);
    }
    doc = doc.replace(/<\/body>/i, `${userScript}${testHarness}</body>`);
    return doc;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  ${prelude}
  ${styleBlock}
</head>
<body>
  ${html}
  ${userScript}
  ${testHarness}
</body>
</html>`;
}

function runSingleDomTest(
  html: string,
  js: string,
  tc: DomTestCase,
  timeoutMs = 3500
): Promise<DomTestResult> {
  return new Promise((resolve) => {
    const runId = `dom_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    const iframe = document.createElement("iframe");
    iframe.setAttribute("sandbox", "allow-scripts");
    iframe.style.display = "none";

    let settled = false;
    const cleanup = () => {
      window.removeEventListener("message", onMessage);
      clearTimeout(timer);
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    };

    const onMessage = (ev: MessageEvent) => {
      const data = ev.data;
      if (!data || data.type !== "dom-test-result" || data.runId !== runId) return;
      if (settled) return;
      settled = true;
      cleanup();
      resolve({
        name: tc.name,
        inputLabel: tc.inputLabel,
        expectedOutput: tc.expectedOutput,
        actualOutput: data.passed
          ? data.actual || tc.expectedOutput
          : data.error || data.actual || "Assertion failed",
        passed: Boolean(data.passed),
        error: data.error,
        logs: Array.isArray(data.logs) ? data.logs : [],
        isHidden: Boolean(tc.isHidden),
      });
    };

    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve({
        name: tc.name,
        inputLabel: tc.inputLabel,
        expectedOutput: tc.expectedOutput,
        actualOutput: "Execution timed out (possible infinite loop or missing callback)",
        passed: false,
        error: "Timed out after 3.5s",
        logs: [],
        isHidden: Boolean(tc.isHidden),
      });
    }, timeoutMs);

    window.addEventListener("message", onMessage);
    iframe.srcdoc = buildDomDocument({
      html,
      js,
      mode: "test",
      testCode: tc.testCode,
      runId,
    });
    document.body.appendChild(iframe);
  });
}

export async function runDomTestSuite(
  html: string,
  js: string,
  tests: DomTestCase[]
): Promise<DomTestResult[]> {
  const results: DomTestResult[] = [];
  for (const tc of tests) {
    const res = await runSingleDomTest(html, js, tc);
    results.push(res);
  }
  return results;
}
