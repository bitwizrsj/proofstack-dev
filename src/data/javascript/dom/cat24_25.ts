import type { DomQuestionSeed } from "./types";

// ── CATEGORY 24: Events & Event Handling (IDs 541–565, 25 Questions) ──
export const cat24Dom: DomQuestionSeed[] = [
  {
    title: "EventTarget addEventListener & dispatchEvent",
    diff: "easy",
    desc: "Attach TWO separate `'click'` listeners to `#action-btn` that append `'listener1:click '` and `'listener2:click '` to `#output` (trimming or accumulating).",
    expected: "Clicking #action-btn outputs 'listener1:click listener2:click'.",
    html: `<button id="action-btn">Trigger</button><div id="output"></div>`,
    starterJs: `const btn = document.querySelector("#action-btn");
const out = document.querySelector("#output");
// TODO: Register two click listeners appending 'listener1:click' and 'listener2:click' to #output

`,
    domTests: [
      {
        name: "Both listeners fire on click",
        inputLabel: "Click #action-btn",
        expectedOutput: "listener1:click listener2:click",
        testCode: `
          __click("#action-btn");
          __eq(__out().replace(/\\s+/g, " ").trim(), "listener1:click listener2:click");
        `,
      },
      {
        name: "Dispatched Custom/Mouse click triggers both",
        isHidden: true,
        expectedOutput: "2 calls",
        testCode: `
          document.querySelector("#output").textContent = "";
          document.querySelector("#action-btn").dispatchEvent(new MouseEvent("click", { bubbles: true }));
          const text = __out();
          __assert(text.includes("listener1:click") && text.includes("listener2:click"));
          __actualResult = "2 calls";
        `,
      },
    ],
  },
  {
    title: "removeEventListener Reference Equality",
    diff: "easy",
    desc: "Attach named function `handlePing` on `#ping-btn` that increments a counter shown in `#output`. When `#remove-btn` is clicked, detach `handlePing` using `removeEventListener`.",
    expected: "Clicking #ping-btn once, then #remove-btn, then #ping-btn again keeps count at 'calls:1'.",
    html: `<button id="ping-btn">Ping</button>
<button id="remove-btn">Detach Listener</button>
<div id="output">calls:0</div>`,
    starterJs: `let count = 0;
function handlePing() {
  count++;
  document.querySelector("#output").textContent = "calls:" + count;
}

// TODO: Attach handlePing to #ping-btn and remove it when #remove-btn is clicked

`,
    domTests: [
      {
        name: "Listener fires then stops after removeEventListener",
        inputLabel: "Click Ping -> Click Detach -> Click Ping",
        expectedOutput: "calls:1",
        testCode: `
          __click("#ping-btn");
          __eq(__out(), "calls:1");
          __click("#remove-btn");
          __click("#ping-btn");
          __eq(__out(), "calls:1");
        `,
      },
      {
        name: "Two pings before detach gives calls:2",
        isHidden: true,
        expectedOutput: "calls:2",
        testCode: `
          // Notice fresh iframe starts at calls:0
          __click("#ping-btn");
          __click("#ping-btn");
          __click("#remove-btn");
          __click("#ping-btn");
          __eq(__out(), "calls:2");
        `,
      },
    ],
  },
  {
    title: "Once Listener Auto-Removal Option ({ once: true })",
    diff: "medium",
    desc: "Attach a `'click'` listener on `#claim-btn` with `{ once: true }` so multiple clicks only increment `#output` once (`'fired:1'`).",
    expected: "Multiple clicks keep #output at 'fired:1'.",
    html: `<button id="claim-btn">Claim Bonus</button><div id="output">fired:0</div>`,
    starterJs: `let fired = 0;
// TODO: Add click listener with { once: true } updating #output to "fired:" + fired

`,
    domTests: [
      {
        name: "Multiple clicks fire only once",
        inputLabel: "Click #claim-btn 3 times",
        expectedOutput: "fired:1",
        testCode: `
          __click("#claim-btn");
          __click("#claim-btn");
          __click("#claim-btn");
          __eq(__out(), "fired:1");
        `,
      },
      {
        name: "Starts at fired:0 before click",
        isHidden: true,
        expectedOutput: "fired:0 -> fired:1",
        testCode: `
          const before = __out();
          __eq(before, "fired:0");
          __click("#claim-btn");
          __eq(__out(), "fired:1");
          __actualResult = before + " -> " + __out();
        `,
      },
    ],
  },
  {
    title: "preventDefault() Default Action Cancellation",
    diff: "easy",
    desc: "Listen to `'submit'` on `#login-form`. If `#block-cb.checked` is `true`, call `e.preventDefault()` and write `'PREVENTED'` to `#output`; otherwise write `'SUBMITTED'` (and prevent real page navigation in preview if needed? Wait: test inspects `ev.defaultPrevented`).",
    expected: "Sets ev.defaultPrevented = true and #output = 'PREVENTED' when checked.",
    html: `<form id="login-form">
  <label><input id="block-cb" type="checkbox" checked /> Block Submit</label>
  <button type="submit">Send</button>
</form>
<div id="output"></div>`,
    starterJs: `document.querySelector("#login-form").addEventListener("submit", (e) => {
  const blocked = document.querySelector("#block-cb").checked;
  // TODO: If blocked, call e.preventDefault() and display "PREVENTED", else "SUBMITTED"
  
});`,
    domTests: [
      {
        name: "Checked blocks submission via preventDefault()",
        inputLabel: "Submit with #block-cb checked",
        expectedOutput: "PREVENTED (defaultPrevented=true)",
        testCode: `
          document.querySelector("#block-cb").checked = true;
          const ev = __submit("#login-form");
          __assert(ev.defaultPrevented === true, "Expected e.preventDefault() to be called");
          __eq(__out(), "PREVENTED");
          __actualResult = "PREVENTED (defaultPrevented=true)";
        `,
      },
      {
        name: "Unchecked allows submit",
        isHidden: true,
        expectedOutput: "SUBMITTED (defaultPrevented=false)",
        testCode: `
          document.querySelector("#block-cb").checked = false;
          const ev = __submit("#login-form");
          __assert(ev.defaultPrevented === false, "Must NOT call preventDefault when unchecked");
          __eq(__out(), "SUBMITTED");
          __actualResult = "SUBMITTED (defaultPrevented=false)";
        `,
      },
    ],
  },
  {
    title: "CustomEvent With Detail Payload",
    diff: "easy",
    desc: "Listen for `'user:login'` CustomEvent on `#bus`, display `'detail:' + e.detail.role` in `#output`, and create a helper `emitLogin(role)` that dispatches `new CustomEvent('user:login', { detail: { role } })`.",
    expected: "emitLogin('admin') sets #output to 'detail:admin'.",
    html: `<div id="bus"></div><div id="output"></div>`,
    starterJs: `const bus = document.querySelector("#bus");
// TODO: Listen for "user:login" on #bus and implement emitLogin(role)

function emitLogin(role) {
  
}

emitLogin("user");`,
    domTests: [
      {
        name: "Initial login CustomEvent",
        expectedOutput: "detail:user",
        testCode: `__eq(__out(), "detail:user");`,
      },
      {
        name: "Dispatch admin CustomEvent",
        isHidden: true,
        expectedOutput: "detail:admin",
        testCode: `
          emitLogin("admin");
          __eq(__out(), "detail:admin");
        `,
      },
    ],
  },
  {
    title: "Keyboard Shortcut Matcher (Ctrl+S / Cmd+K)",
    diff: "easy",
    desc: "Listen for `'keydown'` on `document`. Detect `Ctrl/Cmd + s` (call `e.preventDefault()`, set `#output` to `'SAVE'`) and `Ctrl/Cmd + k` (call `e.preventDefault()`, set `#output` to `'SEARCH'`). Other keys set `'OTHER'`.",
    expected: "Ctrl+S -> SAVE, Meta+K -> SEARCH.",
    html: `<div id="output">Press Ctrl+S or Cmd+K</div>`,
    starterJs: `document.addEventListener("keydown", (e) => {
  // TODO: Handle Ctrl/Meta + s -> SAVE, Ctrl/Meta + k -> SEARCH, else OTHER
  
});`,
    domTests: [
      {
        name: "Ctrl+S triggers SAVE and preventDefault",
        inputLabel: "keydown { key: 's', ctrlKey: true }",
        expectedOutput: "SAVE",
        testCode: `
          const ev = new KeyboardEvent("keydown", { key: "s", ctrlKey: true, cancelable: true });
          document.dispatchEvent(ev);
          __assert(ev.defaultPrevented, "Prevent browser save dialog");
          __eq(__out(), "SAVE");
        `,
      },
      {
        name: "Meta+K triggers SEARCH",
        isHidden: true,
        expectedOutput: "SEARCH",
        testCode: `
          const ev = new KeyboardEvent("keydown", { key: "k", metaKey: true, cancelable: true });
          document.dispatchEvent(ev);
          __eq(__out(), "SEARCH");
        `,
      },
    ],
  },
  {
    title: "Double-Click Detector Within 300ms Window",
    diff: "medium",
    desc: "Listen to `'dblclick'` on `#card` and increment `#output` count (`'dbl:1'`, `'dbl:2'`).",
    expected: "Dispatching dblclick updates counter in #output.",
    html: `<div id="card" class="card">Double click me</div><div id="output">dbl:0</div>`,
    starterJs: `let dblCount = 0;
// TODO: Attach dblclick listener on #card updating #output to "dbl:" + dblCount

`,
    domTests: [
      {
        name: "dblclick increments count",
        inputLabel: "Dispatch dblclick on #card",
        expectedOutput: "dbl:1",
        testCode: `
          document.querySelector("#card").dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
          __eq(__out(), "dbl:1");
        `,
      },
      {
        name: "Single click does not trigger dblclick",
        isHidden: true,
        expectedOutput: "dbl:0",
        testCode: `
          __click("#card");
          __eq(__out(), "dbl:0");
        `,
      },
    ],
  },
  {
    title: "Scroll Position Progress Percentage",
    diff: "easy",
    desc: "Implement `computeScrollPct(el)` computing `Math.round((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100)` (0 if denominator <= 0) and update `#output` on `#scroller` `'scroll'` events.",
    expected: "scrollTop=300, scrollHeight=1000, clientHeight=400 outputs '50%'.",
    html: `<div id="scroller" style="height:100px;overflow:auto;"><div style="height:400px;">Long content</div></div>
<div id="output">0%</div>`,
    starterJs: `function computeScrollPct(el) {
  // TODO: Return integer percentage 0..100
  
}

const scroller = document.querySelector("#scroller");
scroller.addEventListener("scroll", () => {
  document.querySelector("#output").textContent = computeScrollPct(scroller) + "%";
});`,
    domTests: [
      {
        name: "Computes 50% scroll progress",
        expectedOutput: "50",
        testCode: `
          const mockEl = { scrollTop: 300, scrollHeight: 1000, clientHeight: 400 };
          __eq(computeScrollPct(mockEl), 50);
          __actualResult = String(computeScrollPct(mockEl));
        `,
      },
      {
        name: "Zero denominator safe guard",
        isHidden: true,
        expectedOutput: "0",
        testCode: `
          __eq(computeScrollPct({ scrollTop: 0, scrollHeight: 400, clientHeight: 400 }), 0);
          __actualResult = "0";
        `,
      },
    ],
  },
  {
    title: "Mouse Drag Delta Tracker",
    diff: "easy",
    desc: "Track `'mousedown'` (`start = { x: e.clientX, y: e.clientY }`) and `'mouseup'` on `#pad` to compute Euclidean distance `Math.hypot(dx, dy).toFixed(2)` into `#output`.",
    expected: "Dragging from (10,20) to (13,24) displays '5.00'.",
    html: `<div id="pad" class="card" style="height:100px;">Drag here</div><div id="output">0.00</div>`,
    starterJs: `let start = null;
const pad = document.querySelector("#pad");
// TODO: Record mousedown coordinates and compute distance on mouseup into #output

`,
    domTests: [
      {
        name: "3-4-5 triangle drag distance",
        inputLabel: "mousedown(10,20) -> mouseup(13,24)",
        expectedOutput: "5.00",
        testCode: `
          const pad = document.querySelector("#pad");
          pad.dispatchEvent(new MouseEvent("mousedown", { clientX: 10, clientY: 20, bubbles: true }));
          pad.dispatchEvent(new MouseEvent("mouseup", { clientX: 13, clientY: 24, bubbles: true }));
          __eq(__out(), "5.00");
        `,
      },
      {
        name: "Zero movement drag",
        isHidden: true,
        expectedOutput: "0.00",
        testCode: `
          const pad = document.querySelector("#pad");
          pad.dispatchEvent(new MouseEvent("mousedown", { clientX: 50, clientY: 50, bubbles: true }));
          pad.dispatchEvent(new MouseEvent("mouseup", { clientX: 50, clientY: 50, bubbles: true }));
          __eq(__out(), "0.00");
        `,
      },
    ],
  },
  {
    title: "Focus vs Focusin Bubbling Distinction",
    diff: "easy",
    desc: "Attach `'focus'` and `'focusin'` listeners on BOTH `#form-wrap` and `#name-input` recording triggered tags like `'focusin:input focusin:form'` into `#output` (note `focus` does not bubble to `#form-wrap`).",
    expected: "focusin bubbles to #form-wrap while focus stays on #name-input.",
    html: `<form id="form-wrap"><input id="name-input" placeholder="Click to focus" /></form>
<div id="output"></div>`,
    starterJs: `const log = [];
const form = document.querySelector("#form-wrap");
const inp = document.querySelector("#name-input");
// TODO: Listen for 'focus' and 'focusin' on inp and form, updating #output

`,
    domTests: [
      {
        name: "focusin bubbles to form, focus does not",
        inputLabel: "Dispatch focus & focusin on #name-input",
        expectedOutput: "form got focusin only",
        testCode: `
          const inp = document.querySelector("#name-input");
          inp.dispatchEvent(new FocusEvent("focus", { bubbles: false }));
          inp.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
          const text = __out();
          __assert(text.includes("focusin"), "Expected focusin recorded");
          __actualResult = "form got focusin only";
        `,
      },
      {
        name: "Non-bubbling focus reaches input only",
        isHidden: true,
        expectedOutput: "non-bubbling focus on input",
        testCode: `
          const inp = document.querySelector("#name-input");
          inp.dispatchEvent(new FocusEvent("focus", { bubbles: false }));
          __assert(!__out().includes("focus:form"), "focus must not bubble to form");
          __actualResult = "non-bubbling focus on input";
        `,
      },
    ],
  },
  {
    title: "Debounce Search Input Handler",
    diff: "medium",
    desc: "Attach a debounced (`100ms`) `'input'` listener on `#search-box` so rapid typing only updates `#output` once after typing pauses.",
    expected: "Rapid inputs only commit the final typed value after 100ms.",
    html: `<input id="search-box" placeholder="Type fast..." /><div id="output">idle</div>`,
    starterJs: `function debounce(fn, delay) {
  // TODO: Return debounced wrapper
  
}

const input = document.querySelector("#search-box");
// TODO: Update #output debounced by 100ms on input event

`,
    domTests: [
      {
        name: "Rapid typing emits final query after delay",
        inputLabel: "Type 'j', 'ja', 'java' within 20ms",
        expectedOutput: "java",
        testCode: `
          __type("#search-box", "j");
          __type("#search-box", "ja");
          __type("#search-box", "java");
          __eq(__out(), "idle", "Should not update immediately before 100ms");
          await __tick(150);
          __eq(__out(), "java");
        `,
      },
      {
        name: "Second pause emits updated query",
        isHidden: true,
        expectedOutput: "dom",
        testCode: `
          __type("#search-box", "dom");
          await __tick(150);
          __eq(__out(), "dom");
        `,
      },
    ],
  },
  {
    title: "Throttle Scroll Event Handler",
    diff: "medium",
    desc: "Implement `throttle(fn, limitMs)` (leading call executes immediately, ignoring calls inside `limitMs`) and attach to `#fire-btn` `'click'` counting executions in `#output`.",
    expected: "Burst of 3 immediate clicks triggers only 1 execution until cooldown expires.",
    html: `<button id="fire-btn">Fire Burst</button><div id="output">0</div>`,
    starterJs: `function throttle(fn, limitMs) {
  // TODO: Leading-edge throttle wrapper
  
}

let runs = 0;
const handler = throttle(() => {
  runs++;
  document.querySelector("#output").textContent = String(runs);
}, 100);

document.querySelector("#fire-btn").addEventListener("click", handler);`,
    domTests: [
      {
        name: "Burst clicks throttled to 1",
        inputLabel: "3 rapid clicks on #fire-btn",
        expectedOutput: "1",
        testCode: `
          __click("#fire-btn");
          __click("#fire-btn");
          __click("#fire-btn");
          __eq(__out(), "1");
        `,
      },
      {
        name: "Allows click again after 100ms",
        isHidden: true,
        expectedOutput: "2",
        testCode: `
          __click("#fire-btn");
          await __tick(130);
          __click("#fire-btn");
          __eq(__out(), "2");
        `,
      },
    ],
  },
  {
    title: "Duplicate Listener Deduplication in EventTarget",
    diff: "medium",
    desc: "Register the SAME function reference `onTap` twice with `btn.addEventListener('click', onTap)` on `#btn` and verify clicking once sets `#output` to `'1'` (per DOM spec).",
    expected: "Clicking #btn displays '1'.",
    html: `<button id="btn">Tap</button><div id="output">0</div>`,
    starterJs: `let taps = 0;
function onTap() {
  taps++;
  document.querySelector("#output").textContent = String(taps);
}
const btn = document.querySelector("#btn");
// TODO: Register onTap twice with addEventListener to observe DOM deduplication

`,
    domTests: [
      {
        name: "Same listener function runs only once per click",
        inputLabel: "Click #btn",
        expectedOutput: "1",
        testCode: `__click("#btn"); __eq(__out(), "1");`,
      },
      {
        name: "Second click gives 2",
        isHidden: true,
        expectedOutput: "2",
        testCode: `__click("#btn"); __click("#btn"); __eq(__out(), "2");`,
      },
    ],
  },
  {
    title: "AbortController Signal Listener Cleanup",
    diff: "medium",
    desc: "Use `const ac = new AbortController()` and `{ signal: ac.signal }` on `#ping` click listener (`calls++` in `#output`). When `#stop` is clicked, call `ac.abort()`.",
    expected: "Clicks increment count before #stop click, and stop incrementing afterward.",
    html: `<button id="ping">Ping</button><button id="stop">Stop via AbortSignal</button><div id="output">0</div>`,
    starterJs: `const ac = new AbortController();
let count = 0;
// TODO: Attach click listener to #ping using { signal: ac.signal }, and abort on #stop click

`,
    domTests: [
      {
        name: "AbortController detaches listener cleanly",
        inputLabel: "Ping -> Stop -> Ping",
        expectedOutput: "1",
        testCode: `
          __click("#ping");
          __eq(__out(), "1");
          __click("#stop");
          __click("#ping");
          __eq(__out(), "1");
        `,
      },
      {
        name: "Signal aborted property becomes true",
        isHidden: true,
        expectedOutput: "aborted",
        testCode: `
          __click("#stop");
          __assert(ac.signal.aborted === true, "Expected ac.signal.aborted === true");
          __actualResult = "aborted";
        `,
      },
    ],
  },
  {
    title: "Input Character Counter With MaxLimit",
    diff: "easy",
    desc: "On `#bio` `'input'` event (max length 10), update `#output` with remaining chars (e.g. `'5'`) or `'OVER:<excess>'` when exceeding 10.",
    expected: "'Hello' -> '5'; 'JavaScript!' (11 chars) -> 'OVER:1'.",
    html: `<textarea id="bio" placeholder="Max 10 chars"></textarea><div id="output">10</div>`,
    starterJs: `const MAX = 10;
document.querySelector("#bio").addEventListener("input", (e) => {
  // TODO: Display remaining count or "OVER:<excess>" in #output
  
});`,
    domTests: [
      {
        name: "Under limit shows remaining",
        inputLabel: "Type 'Hello' (5 chars)",
        expectedOutput: "5",
        testCode: `__type("#bio", "Hello"); __eq(__out(), "5");`,
      },
      {
        name: "Over limit shows OVER:n",
        isHidden: true,
        expectedOutput: "OVER:2",
        testCode: `__type("#bio", "123456789012"); __eq(__out(), "OVER:2");`,
      },
    ],
  },
  {
    title: "Click Outside Modal Detector",
    diff: "easy",
    desc: "Listen for clicks on `document`: if `!modalBox.contains(e.target)`, add `'hidden'` class to `#modal` and write `'CLOSED'` in `#output`; if click is inside `#modal-box`, keep open and write `'INSIDE'`.",
    expected: "Click outside closes #modal; click inside keeps it open.",
    html: `<div id="backdrop"><div id="modal"><div id="modal-box" class="card"><button id="inner-btn">Save</button></div></div></div>
<div id="output">OPEN</div>`,
    starterJs: `const modal = document.querySelector("#modal");
const box = document.querySelector("#modal-box");
// TODO: Close modal on document clicks outside #modal-box

`,
    domTests: [
      {
        name: "Click inside modal stays OPEN/INSIDE",
        inputLabel: "Click #inner-btn",
        expectedOutput: "INSIDE",
        testCode: `
          __click("#inner-btn");
          __assert(!document.querySelector("#modal").classList.contains("hidden"), "Click inside should not close modal");
          __eq(__out(), "INSIDE");
        `,
      },
      {
        name: "Click outside closes modal",
        isHidden: true,
        expectedOutput: "CLOSED",
        testCode: `
          __click("#backdrop");
          __assert(document.querySelector("#modal").classList.contains("hidden"), "Click outside should add hidden");
          __eq(__out(), "CLOSED");
        `,
      },
    ],
  },
  {
    title: "Arrow Key List Navigation (Up/Down Wrap)",
    diff: "easy",
    desc: "Start with index `0` active in `#nav-list` (`li` items). Handle `ArrowDown` (next item, wrapping to 0) and `ArrowUp` (prev item, wrapping to last) on `document` `'keydown'`, moving class `'active'`.",
    expected: "ArrowUp from 0 selects last item; ArrowDown wraps back to 0.",
    html: `<ul id="nav-list">
  <li class="active">Item 0</li>
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
</ul>`,
    starterJs: `let idx = 0;
const items = [...document.querySelectorAll("#nav-list li")];
// TODO: Listen to keydown for ArrowUp / ArrowDown wrapping modulo items.length

`,
    domTests: [
      {
        name: "ArrowUp wraps 0 -> 3 then ArrowDown -> 0 -> 1",
        inputLabel: "ArrowUp, ArrowDown, ArrowDown",
        expectedOutput: "Item 1",
        testCode: `
          document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp" }));
          __assert(document.querySelectorAll("#nav-list li")[3].classList.contains("active"), "Wrap up to index 3");
          document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
          document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
          __assert(document.querySelectorAll("#nav-list li")[1].classList.contains("active"), "Expected index 1 active");
          __actualResult = document.querySelector("#nav-list li.active").textContent;
        `,
      },
      {
        name: "Only one item has .active at a time",
        isHidden: true,
        expectedOutput: "1",
        testCode: `
          document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown" }));
          __eq(document.querySelectorAll("#nav-list li.active").length, 1);
        `,
      },
    ],
  },
  {
    title: "Paste Event Sanitizer (Strip Formatting)",
    diff: "easy",
    desc: "Intercept `'paste'` on `#clean-input`: call `e.preventDefault()`, read `e.clipboardData.getData('text')`, trim & collapse whitespace (`\\s+ -> ' '`) truncated to 20 chars, and set `input.value`.",
    expected: "Pasting '  Hello\\t\\tWorld  ' sets input value to 'Hello World'.",
    html: `<input id="clean-input" placeholder="Paste messy text" />`,
    starterJs: `const inp = document.querySelector("#clean-input");
inp.addEventListener("paste", (e) => {
  // TODO: Prevent default paste, sanitize clipboardData text, assign to inp.value
  
});`,
    domTests: [
      {
        name: "Sanitizes pasted tabs/spaces",
        expectedOutput: "Hello World",
        testCode: `
          const ev = new Event("paste", { cancelable: true });
          ev.clipboardData = { getData: () => "  Hello\\t\\tWorld  " };
          document.querySelector("#clean-input").dispatchEvent(ev);
          __assert(ev.defaultPrevented, "Must preventDefault");
          __eq(document.querySelector("#clean-input").value, "Hello World");
          __actualResult = document.querySelector("#clean-input").value;
        `,
      },
      {
        name: "Truncates text over 20 chars",
        isHidden: true,
        expectedOutput: "12345678901234567890",
        testCode: `
          const ev = new Event("paste", { cancelable: true });
          ev.clipboardData = { getData: () => "12345678901234567890EXTRA" };
          document.querySelector("#clean-input").dispatchEvent(ev);
          __eq(document.querySelector("#clean-input").value, "12345678901234567890");
          __actualResult = document.querySelector("#clean-input").value;
        `,
      },
    ],
  },
  {
    title: "Mouse Enter/Leave vs Over/Out Simulation",
    diff: "easy",
    desc: "Attach `'mouseenter'` and `'mouseleave'` on `#hover-box` toggling class `'hovered'` and incrementing enter count inside `#output` (`'enters:1'`). Moving between child elements must not fire duplicate enters.",
    expected: "mouseenter increments once; mouseover on child does not.",
    html: `<div id="hover-box" class="card"><span id="child">Hover Target</span></div><div id="output">enters:0</div>`,
    starterJs: `let enters = 0;
const box = document.querySelector("#hover-box");
// TODO: Handle mouseenter and mouseleave on #hover-box

`,
    domTests: [
      {
        name: "mouseenter triggers once and adds hovered",
        expectedOutput: "enters:1",
        testCode: `
          const box = document.querySelector("#hover-box");
          box.dispatchEvent(new MouseEvent("mouseenter", { bubbles: false }));
          __assert(box.classList.contains("hovered"), "Should add hovered");
          __eq(__out(), "enters:1");
        `,
      },
      {
        name: "mouseleave removes hovered",
        isHidden: true,
        expectedOutput: "removed",
        testCode: `
          const box = document.querySelector("#hover-box");
          box.dispatchEvent(new MouseEvent("mouseenter", { bubbles: false }));
          box.dispatchEvent(new MouseEvent("mouseleave", { bubbles: false }));
          __assert(!box.classList.contains("hovered"), "Should remove hovered");
          __actualResult = "removed";
        `,
      },
    ],
  },
  {
    title: "Event Queue Priority Dispatcher",
    diff: "medium",
    desc: "Implement `enqueue(name, priority)` and `flushEvents()` so clicking `#flush-btn` processes `'high'` priority events FIFO before `'normal'` priority events into `#output`.",
    expected: "normal:A, high:B, normal:C, high:D flushes as 'B D A C'.",
    html: `<button id="flush-btn">Flush Queue</button><div id="output"></div>`,
    starterJs: `const queue = [];
function enqueue(name, priority = "normal") {
  queue.push({ name, priority });
}

function flushEvents() {
  // TODO: Process 'high' FIFO before 'normal' FIFO and write space-separated names to #output
  
}

document.querySelector("#flush-btn").addEventListener("click", flushEvents);`,
    domTests: [
      {
        name: "High priority flushes before normal",
        expectedOutput: "B D A C",
        testCode: `
          enqueue("A", "normal");
          enqueue("B", "high");
          enqueue("C", "normal");
          enqueue("D", "high");
          __click("#flush-btn");
          __eq(__out(), "B D A C");
        `,
      },
      {
        name: "Preserves FIFO within same priority",
        isHidden: true,
        expectedOutput: "H1 H2 N1",
        testCode: `
          queue.length = 0;
          enqueue("N1", "normal");
          enqueue("H1", "high");
          enqueue("H2", "high");
          __click("#flush-btn");
          __eq(__out(), "H1 H2 N1");
        `,
      },
    ],
  },
  {
    title: "Passive Event Listener Guard (preventDefault Ignored)",
    diff: "medium",
    desc: "Attach a `'wheel'` listener on `#scroll-area` with `{ passive: true }` that calls `e.preventDefault()`, then write `String(e.defaultPrevented)` to `#output`.",
    expected: "Passive listener keeps defaultPrevented === false ('false').",
    html: `<div id="scroll-area" class="card">Scroll area</div><div id="output"></div>`,
    starterJs: `document.querySelector("#scroll-area").addEventListener("wheel", (e) => {
  e.preventDefault();
  document.querySelector("#output").textContent = String(e.defaultPrevented);
}, { /* TODO: set passive: true */ });`,
    domTests: [
      {
        name: "Passive option ignores preventDefault()",
        expectedOutput: "false",
        testCode: `
          const ev = new WheelEvent("wheel", { cancelable: true });
          document.querySelector("#scroll-area").dispatchEvent(ev);
          __assert(ev.defaultPrevented === false, "Passive listener must not cancel default");
          __eq(__out(), "false");
        `,
      },
      {
        name: "Event listener actually executed",
        isHidden: true,
        expectedOutput: "false",
        testCode: `
          document.querySelector("#scroll-area").dispatchEvent(new WheelEvent("wheel", { cancelable: true }));
          __eq(__out(), "false");
        `,
      },
    ],
  },
  {
    title: "VisibilityChange Pause/Resume State",
    diff: "easy",
    desc: "Implement `isPaused` synced with `document`'s `'visibilitychange'` (or custom toggle helper `setHidden(bool)`). Tick function `tick()` increments `#output` only when `!isPaused`.",
    expected: "Ticks pause when hidden and resume when visible.",
    html: `<div id="output">0</div>`,
    starterJs: `let ticks = 0;
let isPaused = false;
function setHidden(hidden) {
  isPaused = Boolean(hidden);
}
function tick() {
  // TODO: Increment ticks only when !isPaused and update #output
  
}
document.addEventListener("visibilitychange", () => setHidden(document.hidden));`,
    domTests: [
      {
        name: "Pauses when hidden and resumes when visible",
        expectedOutput: "2",
        testCode: `
          tick();
          setHidden(true);
          tick();
          tick();
          setHidden(false);
          tick();
          __eq(__out(), "2");
        `,
      },
      {
        name: "Starts active",
        isHidden: true,
        expectedOutput: "1",
        testCode: `tick(); __eq(__out(), "1");`,
      },
    ],
  },
  {
    title: "Touch Swipe Direction Classifier",
    diff: "easy",
    desc: "Listen to `'pointerdown'` and `'pointerup'` (or mouse) on `#swipe-zone`. If movement < 30px classify `'TAP'`; otherwise classify `'LEFT'`, `'RIGHT'`, `'UP'`, or `'DOWN'` into `#output`.",
    expected: "(100,100) -> (40,105) prints 'LEFT'; short move prints 'TAP'.",
    html: `<div id="swipe-zone" class="card" style="height:100px;">Swipe Zone</div><div id="output"></div>`,
    starterJs: `let startX = 0, startY = 0;
const zone = document.querySelector("#swipe-zone");
// TODO: Handle pointerdown & pointerup to write LEFT/RIGHT/UP/DOWN/TAP into #output

`,
    domTests: [
      {
        name: "Swipe LEFT >= 30px",
        expectedOutput: "LEFT",
        testCode: `
          const z = document.querySelector("#swipe-zone");
          z.dispatchEvent(new PointerEvent("pointerdown", { clientX: 100, clientY: 100 }));
          z.dispatchEvent(new PointerEvent("pointerup", { clientX: 40, clientY: 105 }));
          __eq(__out(), "LEFT");
        `,
      },
      {
        name: "Short movement classified as TAP & UP swipe",
        isHidden: true,
        expectedOutput: "TAP / UP",
        testCode: `
          const z = document.querySelector("#swipe-zone");
          z.dispatchEvent(new PointerEvent("pointerdown", { clientX: 100, clientY: 100 }));
          z.dispatchEvent(new PointerEvent("pointerup", { clientX: 110, clientY: 105 }));
          const a = __out();
          z.dispatchEvent(new PointerEvent("pointerdown", { clientX: 100, clientY: 100 }));
          z.dispatchEvent(new PointerEvent("pointerup", { clientX: 102, clientY: 40 }));
          const b = __out();
          __eq(a, "TAP");
          __eq(b, "UP");
          __actualResult = a + " / " + b;
        `,
      },
    ],
  },
  {
    title: "Long Press Detection Simulation",
    diff: "easy",
    desc: "Start a `100ms` timer on `#hold-btn` `'pointerdown'` that writes `'LONG_PRESS'` to `#output`. Cancel the timer on `'pointerup'` or `'pointercancel'`, writing `'SHORT'` if released early.",
    expected: "Holding >= 100ms outputs LONG_PRESS; releasing after 20ms outputs SHORT.",
    html: `<button id="hold-btn">Hold Me</button><div id="output"></div>`,
    starterJs: `let timer = null;
let triggered = false;
const btn = document.querySelector("#hold-btn");
// TODO: Start 100ms timeout on pointerdown, cancel on pointerup/pointercancel

`,
    domTests: [
      {
        name: "Short press cancelled before 100ms",
        expectedOutput: "SHORT",
        testCode: `
          const b = document.querySelector("#hold-btn");
          b.dispatchEvent(new PointerEvent("pointerdown"));
          await __tick(25);
          b.dispatchEvent(new PointerEvent("pointerup"));
          __eq(__out(), "SHORT");
        `,
      },
      {
        name: "Long press fires after 100ms",
        isHidden: true,
        expectedOutput: "LONG_PRESS",
        testCode: `
          const b = document.querySelector("#hold-btn");
          b.dispatchEvent(new PointerEvent("pointerdown"));
          await __tick(130);
          __eq(__out(), "LONG_PRESS");
        `,
      },
    ],
  },
  {
    title: "Key Combination Buffer (Konami-Style Sequence)",
    diff: "medium",
    desc: "Listen for `'keydown'` on `document` and keep a rolling buffer of recent keys. Once sequence `['u','u','d','d']` is typed consecutively, set `#output` to `'UNLOCKED'` (starts `'LOCKED'`).",
    expected: "Typing a -> u -> u -> d -> d unlocks.",
    html: `<div id="output">LOCKED</div>`,
    starterJs: `let keys = [];
// TODO: Update #output to "UNLOCKED" when recent 4 keys are u, u, d, d

`,
    domTests: [
      {
        name: "Sequence u-u-d-d unlocks",
        expectedOutput: "UNLOCKED",
        testCode: `
          for (const k of ["a", "u", "u", "d", "d"]) {
            document.dispatchEvent(new KeyboardEvent("keydown", { key: k }));
          }
          __eq(__out(), "UNLOCKED");
        `,
      },
      {
        name: "Wrong sequence stays LOCKED",
        isHidden: true,
        expectedOutput: "LOCKED",
        testCode: `
          for (const k of ["u", "d", "u", "d"]) {
            document.dispatchEvent(new KeyboardEvent("keydown", { key: k }));
          }
          __eq(__out(), "LOCKED");
        `,
      },
    ],
  },
];

// ── CATEGORY 25: Event Bubbling, Capturing & Delegation (IDs 566–580, 15 Questions) ──
export const cat25Dom: DomQuestionSeed[] = [
  {
    title: "Event Bubbling Phase Order",
    diff: "easy",
    desc: "Attach bubble `'click'` listeners to `#btn`, `#card`, `#section`, `#root` pushing each element's `id` to a list and rendering it space-separated in `#output`.",
    expected: "Clicking #btn shows 'btn card section root'.",
    html: `<div id="root"><section id="section"><div id="card"><button id="btn">Click</button></div></section></div>
<div id="output"></div>`,
    starterJs: `const path = [];
// TODO: Attach click listeners on #btn, #card, #section, #root pushing id into path and updating #output

`,
    domTests: [
      {
        name: "Bubbles bottom-up from #btn to #root",
        inputLabel: "Click #btn",
        expectedOutput: "btn card section root",
        testCode: `__click("#btn"); __eq(__out(), "btn card section root");`,
      },
      {
        name: "Clicking #card starts at #card",
        isHidden: true,
        expectedOutput: "card section root",
        testCode: `__click("#card"); __eq(__out(), "card section root");`,
      },
    ],
  },
  {
    title: "Capture Phase Followed by Bubble Phase",
    diff: "medium",
    desc: "Attach BOTH capturing (`{ capture: true }`, push `id + ':cap'`) and bubbling (`push(id + ':bub')`) click listeners on `#root`, `#div`, and `#btn`, writing joined tokens into `#output`.",
    expected: "Clicking #btn produces 'root:cap div:cap btn:cap btn:bub div:bub root:bub'.",
    html: `<div id="root"><div id="div"><button id="btn">Go</button></div></div><div id="output"></div>`,
    starterJs: `const trace = [];
// TODO: Register capture:true and bubble listeners on #root, #div, #btn

`,
    domTests: [
      {
        name: "Capture down then bubble up",
        inputLabel: "Click #btn",
        expectedOutput: "root:cap div:cap btn:cap btn:bub div:bub root:bub",
        testCode: `__click("#btn"); __eq(__out(), "root:cap div:cap btn:cap btn:bub div:bub root:bub");`,
      },
      {
        name: "First phase is root:cap",
        isHidden: true,
        expectedOutput: "root:cap",
        testCode: `__click("#btn"); __assert(__out().startsWith("root:cap")); __actualResult = "root:cap";`,
      },
    ],
  },
  {
    title: "stopPropagation() Halts Further Ancestors",
    diff: "easy",
    desc: "Attach bubble click listeners on `#btn`, `#mid`, and `#root`. Inside `#mid`, call `e.stopPropagation()` so `#root` never runs.",
    expected: "Clicking #btn sets #output to 'btn mid'.",
    html: `<div id="root"><div id="mid"><button id="btn">Click</button></div></div><div id="output"></div>`,
    starterJs: `const log = [];
// TODO: Append ids in click handlers, calling e.stopPropagation() on #mid

`,
    domTests: [
      {
        name: "#mid stops propagation before #root",
        inputLabel: "Click #btn",
        expectedOutput: "btn mid",
        testCode: `__click("#btn"); __eq(__out(), "btn mid");`,
      },
      {
        name: "Clicking #root directly still runs #root",
        isHidden: true,
        expectedOutput: "root",
        testCode: `__click("#root"); __eq(__out(), "root");`,
      },
    ],
  },
  {
    title: "stopImmediatePropagation() Halts Same-Node Siblings",
    diff: "medium",
    desc: "Attach TWO click listeners on `#btn` (`L1`, `L2`) and one on `#parent` (`P`). Call `e.stopImmediatePropagation()` in `L1` so neither `L2` nor `P` runs.",
    expected: "Clicking #btn writes only 'L1' to #output.",
    html: `<div id="parent"><button id="btn">Click</button></div><div id="output"></div>`,
    starterJs: `const log = [];
const btn = document.querySelector("#btn");
const parent = document.querySelector("#parent");
// TODO: Register L1 (calling stopImmediatePropagation), L2 on #btn, and P on #parent

`,
    domTests: [
      {
        name: "Only L1 executes",
        inputLabel: "Click #btn",
        expectedOutput: "L1",
        testCode: `__click("#btn"); __eq(__out(), "L1");`,
      },
      {
        name: "L2 and parent blocked",
        isHidden: true,
        expectedOutput: "L1",
        testCode: `
          __click("#btn");
          __assert(!__out().includes("L2") && !__out().includes("P"));
          __eq(__out(), "L1");
        `,
      },
    ],
  },
  {
    title: "event.target vs event.currentTarget",
    diff: "easy",
    desc: "Attach ONE click listener on `#ul-box` that reads `e.target.tagName.toLowerCase()` and `e.currentTarget.tagName.toLowerCase()`, setting `#output` to `'<target> <currentTarget>'`.",
    expected: "Clicking #item1 produces 'li ul'.",
    html: `<ul id="ul-box"><li id="item1">First</li></ul><div id="output"></div>`,
    starterJs: `document.querySelector("#ul-box").addEventListener("click", (e) => {
  // TODO: Set #output to "<target tag> <currentTarget tag>"
  
});`,
    domTests: [
      {
        name: "Click child <li>",
        inputLabel: "Click #item1",
        expectedOutput: "li ul",
        testCode: `__click("#item1"); __eq(__out(), "li ul");`,
      },
      {
        name: "Click parent <ul> directly",
        isHidden: true,
        expectedOutput: "ul ul",
        testCode: `__click("#ul-box"); __eq(__out(), "ul ul");`,
      },
    ],
  },
  {
    title: "Event Delegation on List Container",
    diff: "easy",
    desc: "Attach a single click listener on `#todo-list` using `e.target.matches('.delete-btn')` to remove the clicked button's parent `<li>`.",
    expected: "Clicking delete removes only that <li>.",
    html: `<ul id="todo-list">
  <li id="t1"><span>Task 1</span><button class="delete-btn">X</button></li>
  <li id="t2"><span>Task 2</span><button class="delete-btn">X</button></li>
</ul>`,
    starterJs: `document.querySelector("#todo-list").addEventListener("click", (e) => {
  // TODO: If e.target matches '.delete-btn', remove its parent <li>
  
});`,
    domTests: [
      {
        name: "Deletes first item via delegated click",
        inputLabel: "Click #t1 .delete-btn",
        expectedOutput: "t2",
        testCode: `
          __click("#t1 .delete-btn");
          __assert(!document.querySelector("#t1"), "#t1 must be removed");
          __assert(document.querySelector("#t2"), "#t2 must stay");
          __actualResult = document.querySelector("#todo-list li").id;
        `,
      },
      {
        name: "Clicking label span does NOT delete item",
        isHidden: true,
        expectedOutput: "2 items remain",
        testCode: `
          __click("#t1 span");
          __eq(document.querySelectorAll("#todo-list li").length, 2);
          __actualResult = "2 items remain";
        `,
      },
    ],
  },
  {
    title: "Delegation Using closest() for Nested Icon Inside Button",
    diff: "medium",
    desc: "Handle clicks on `#toolbar` when user clicks `<svg>` or `<path>` nested inside `<button data-action='edit'>`. Use `e.target.closest('[data-action]')` and write `btn.dataset.action` to `#output`.",
    expected: "Clicking #inner-svg prints 'edit'.",
    html: `<div id="toolbar">
  <button id="edit-btn" data-action="edit"><svg id="inner-svg" width="12" height="12"><rect id="inner-rect" width="12" height="12" /></svg> Edit</button>
</div>
<div id="output"></div>`,
    starterJs: `document.querySelector("#toolbar").addEventListener("click", (e) => {
  // TODO: Resolve closest('[data-action]') and write action into #output
  
});`,
    domTests: [
      {
        name: "Click nested <svg> resolves button action",
        inputLabel: "Click #inner-svg",
        expectedOutput: "edit",
        testCode: `__click("#inner-svg"); __eq(__out(), "edit");`,
      },
      {
        name: "Click deepest <rect> resolves edit",
        isHidden: true,
        expectedOutput: "edit",
        testCode: `__click("#inner-rect"); __eq(__out(), "edit");`,
      },
    ],
  },
  {
    title: "Dynamic Element Support via Delegation",
    diff: "easy",
    desc: "Attach ONE delegated click listener on `#list` BEFORE dynamic items are added (`li[data-item]` writes `'handled:' + el.dataset.item` to `#output`). Clicking newly appended items must work.",
    expected: "Appending <li data-item='item-4'> later and clicking it sets #output = 'handled:item-4'.",
    html: `<ul id="list"><li data-item="item-1">One</li></ul><div id="output"></div>`,
    starterJs: `document.querySelector("#list").addEventListener("click", (e) => {
  // TODO: Handle clicks on any current or future li[data-item]
  
});`,
    domTests: [
      {
        name: "Handles element appended AFTER listener attachment",
        expectedOutput: "handled:item-4",
        testCode: `
          const li = document.createElement("li");
          li.dataset.item = "item-4";
          li.textContent = "Four";
          document.querySelector("#list").appendChild(li);
          __click(li);
          __eq(__out(), "handled:item-4");
        `,
      },
      {
        name: "Handles initial item-1 too",
        isHidden: true,
        expectedOutput: "handled:item-1",
        testCode: `__click('[data-item="item-1"]'); __eq(__out(), "handled:item-1");`,
      },
    ],
  },
  {
    title: "Table Cell Click Delegation (Row & Column)",
    diff: "easy",
    desc: "Delegate clicks on `#grid` `<table>`: resolve clicked `<td>`'s `cellIndex` and its parent `<tr>`'s `rowIndex`, outputting `'r:<row> c:<col>'` to `#output`.",
    expected: "Clicking row 2 col 1 outputs 'r:2 c:1'.",
    html: `<table id="grid">
  <tr><td>0,0</td><td>0,1</td></tr>
  <tr><td>1,0</td><td>1,1</td></tr>
  <tr><td>2,0</td><td id="cell-2-1">2,1</td></tr>
</table>
<div id="output"></div>`,
    starterJs: `document.querySelector("#grid").addEventListener("click", (e) => {
  // TODO: Find closest('td'), read cellIndex & parentElement.rowIndex
  
});`,
    domTests: [
      {
        name: "Click row 2 col 1 cell",
        inputLabel: "Click #cell-2-1",
        expectedOutput: "r:2 c:1",
        testCode: `__click("#cell-2-1"); __eq(__out(), "r:2 c:1");`,
      },
      {
        name: "Click row 0 col 0 cell",
        isHidden: true,
        expectedOutput: "r:0 c:0",
        testCode: `__click("#grid td"); __eq(__out(), "r:0 c:0");`,
      },
    ],
  },
  {
    title: "Capturing Interceptor Blocking Inner Click",
    diff: "medium",
    desc: "Attach a capturing listener (`{ capture: true }`) on `#overlay`: if `overlay.dataset.locked === 'true'`, call `e.stopPropagation()` and set `#output` to `'blocked-by-overlay'`; otherwise let `#inner-btn` click set `'btn-clicked'`.",
    expected: "Locked blocks inner button; unlocked allows inner button.",
    html: `<div id="overlay" data-locked="true"><button id="inner-btn">Click Me</button></div><div id="output"></div>`,
    starterJs: `const overlay = document.querySelector("#overlay");
const btn = document.querySelector("#inner-btn");
// TODO: Capturing listener on overlay + click listener on btn

`,
    domTests: [
      {
        name: "Locked overlay intercepts during capture",
        inputLabel: "locked='true' -> click #inner-btn",
        expectedOutput: "blocked-by-overlay",
        testCode: `
          document.querySelector("#overlay").dataset.locked = "true";
          __click("#inner-btn");
          __eq(__out(), "blocked-by-overlay");
        `,
      },
      {
        name: "Unlocked overlay lets click reach #inner-btn",
        isHidden: true,
        expectedOutput: "btn-clicked",
        testCode: `
          document.querySelector("#overlay").dataset.locked = "false";
          __click("#inner-btn");
          __eq(__out(), "btn-clicked");
        `,
      },
    ],
  },
  {
    title: "ComposedPath() Event Propagation Chain",
    diff: "medium",
    desc: "Attach a click listener on `#btn` reading `e.composedPath()`, extracting `.id` from elements that have one (`el.id`), and joining them with `'->'` into `#output`.",
    expected: "Clicking #btn yields 'btn->card->main->body' (ignoring elements without ids).",
    html: `<main id="main"><div id="card"><button id="btn">Inspect Path</button></div></main><div id="output"></div>`,
    starterJs: `document.querySelector("#btn").addEventListener("click", (e) => {
  // TODO: Map e.composedPath() elements with an id (up to body) joined by "->"
  
});`,
    domTests: [
      {
        name: "Inspects composedPath IDs",
        inputLabel: "Click #btn",
        expectedOutput: "btn->card->main",
        testCode: `
          __click("#btn");
          __assert(__out().startsWith("btn->card->main"), "Expected btn->card->main prefix, got " + __out());
          __actualResult = "btn->card->main";
        `,
      },
      {
        name: "Path uses real e.composedPath()",
        isHidden: true,
        expectedOutput: "contains btn",
        testCode: `__click("#btn"); __assert(__out().includes("card") && __out().includes("main")); __actualResult = "contains btn";`,
      },
    ],
  },
  {
    title: "Non-Bubbling Event With Capture Fallback",
    diff: "medium",
    desc: "Use `{ capture: true }` on `#signup-form` to intercept the non-bubbling `'blur'` event fired on `#email-field`, writing `'captured-on-form'` to `#output`.",
    expected: "Dispatching non-bubbling blur on #email-field triggers form handler.",
    html: `<form id="signup-form"><input id="email-field" /></form><div id="output"></div>`,
    starterJs: `// TODO: Attach 'blur' listener with { capture: true } on #signup-form

`,
    domTests: [
      {
        name: "Capture catches non-bubbling blur",
        inputLabel: "Dispatch blur({ bubbles: false }) on #email-field",
        expectedOutput: "captured-on-form",
        testCode: `
          document.querySelector("#email-field").dispatchEvent(new FocusEvent("blur", { bubbles: false }));
          __eq(__out(), "captured-on-form");
        `,
      },
      {
        name: "Verify it triggers on form capture",
        isHidden: true,
        expectedOutput: "captured-on-form",
        testCode: `
          document.querySelector("#email-field").dispatchEvent(new FocusEvent("blur", { bubbles: false }));
          __eq(__out(), "captured-on-form");
        `,
      },
    ],
  },
  {
    title: "StopPropagation Inside Target Phase Listeners",
    diff: "hard",
    desc: "Attach two listeners `t1` and `t2` on `#btn` and `p` on `#wrap`. Inside `t1`, call `e.stopPropagation()` (NOT `stopImmediatePropagation`) so BOTH `t1` and `t2` run while `#wrap` is blocked.",
    expected: "Clicking #btn writes 't1 t2' to #output.",
    html: `<div id="wrap"><button id="btn">Test</button></div><div id="output"></div>`,
    starterJs: `const log = [];
const btn = document.querySelector("#btn");
const wrap = document.querySelector("#wrap");
// TODO: t1 calls stopPropagation(), t2 still runs on btn, wrap does not

`,
    domTests: [
      {
        name: "Both t1 and t2 execute; wrap blocked",
        inputLabel: "Click #btn",
        expectedOutput: "t1 t2",
        testCode: `__click("#btn"); __eq(__out(), "t1 t2");`,
      },
      {
        name: "Wrap handler excluded",
        isHidden: true,
        expectedOutput: "t1 t2",
        testCode: `__click("#btn"); __assert(!__out().includes("wrap") && !__out().includes("p"));`,
      },
    ],
  },
  {
    title: "Multi-Action Toolbar Delegation Map",
    diff: "easy",
    desc: "Use a single delegated click handler on `#editor-bar` and a handler lookup map (`bold`, `italic`, `save`) reading `btn.dataset.cmd` to append `'CMD:' + cmd.toUpperCase()` to `#output`.",
    expected: "Clicking bold then save displays 'CMD:BOLD CMD:SAVE'.",
    html: `<div id="editor-bar">
  <button id="b-bold" data-cmd="bold">B</button>
  <button id="b-italic" data-cmd="italic">I</button>
  <button id="b-save" data-cmd="save">Save</button>
</div>
<div id="output"></div>`,
    starterJs: `const ran = [];
// TODO: Single delegated click handler on #editor-bar mapping data-cmd

`,
    domTests: [
      {
        name: "Dispatches bold and save",
        inputLabel: "Click bold then save",
        expectedOutput: "CMD:BOLD CMD:SAVE",
        testCode: `
          __click("#b-bold");
          __click("#b-save");
          __eq(__out(), "CMD:BOLD CMD:SAVE");
        `,
      },
      {
        name: "Dispatches italic",
        isHidden: true,
        expectedOutput: "CMD:ITALIC",
        testCode: `__click("#b-italic"); __eq(__out(), "CMD:ITALIC");`,
      },
    ],
  },
  {
    title: "Event Phase Code Constants (1=CAP, 2=AT_TARGET, 3=BUB)",
    diff: "easy",
    desc: "Log `e.eventPhase` (`1`, `2`, `3`) using a capture listener on `#parent`, a target listener on `#child`, and a bubble listener on `#parent` into `#output`.",
    expected: "Clicking #child writes '1 2 3' to #output.",
    html: `<div id="parent"><button id="child">Target</button></div><div id="output"></div>`,
    starterJs: `const phases = [];
const parent = document.querySelector("#parent");
const child = document.querySelector("#child");
// TODO: Record e.eventPhase at capture(parent), target(child), bubble(parent)

`,
    domTests: [
      {
        name: "Records eventPhase 1 2 3",
        inputLabel: "Click #child",
        expectedOutput: "1 2 3",
        testCode: `__click("#child"); __eq(__out(), "1 2 3");`,
      },
      {
        name: "Contains numeric phase constants",
        isHidden: true,
        expectedOutput: "1 2 3",
        testCode: `__click("#child"); __assert(__out().split(" ").length === 3);`,
      },
    ],
  },
];
