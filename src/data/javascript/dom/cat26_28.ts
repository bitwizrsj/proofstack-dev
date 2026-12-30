import type { DomQuestionSeed } from "./types";

// ── CATEGORY 26: Forms & Validation (IDs 581–600, 20 Questions) ──
export const cat26Dom: DomQuestionSeed[] = [
  {
    title: "Validate Required Form Fields",
    diff: "easy",
    desc: "On `#reg-form` submit, call `e.preventDefault()`, check `[name='name']`, `[name='email']`, `[name='age']` for non-empty values, and write `'VALID'` or missing field names space-separated to `#output`.",
    expected: "Valid form outputs 'VALID'; empty name & age outputs 'name age'.",
    html: `<form id="reg-form">
  <input name="name" value="" />
  <input name="email" value="a@b.c" />
  <input name="age" value="" />
  <button type="submit">Register</button>
</form>
<div id="output"></div>`,
    starterJs: `document.querySelector("#reg-form").addEventListener("submit", (e) => {
  e.preventDefault();
  // TODO: Check name, email, age fields; output "VALID" or missing names
  
});`,
    domTests: [
      {
        name: "Detects missing name and age",
        inputLabel: "Submit with empty name & age",
        expectedOutput: "name age",
        testCode: `__submit("#reg-form"); __eq(__out(), "name age");`,
      },
      {
        name: "Passes when all required fields filled",
        isHidden: true,
        expectedOutput: "VALID",
        testCode: `
          __type('[name="name"]', "Alex");
          __type('[name="age"]', "21");
          __submit("#reg-form");
          __eq(__out(), "VALID");
        `,
      },
    ],
  },
  {
    title: "Email & Domain Allowlist Validator",
    diff: "easy",
    desc: "On `#email-form` submit, prevent default and validate `#email` value matches basic email syntax AND ends with `@company.com` or `@edu.org`. Display `'VALID'` or `'INVALID'` in `#output`.",
    expected: "dev@company.com -> VALID; dev@gmail.com -> INVALID.",
    html: `<form id="email-form">
  <input id="email" value="dev@company.com" />
  <button type="submit">Verify</button>
</form>
<div id="output"></div>`,
    starterJs: `document.querySelector("#email-form").addEventListener("submit", (e) => {
  e.preventDefault();
  // TODO: Validate email & domain allowlist into #output
  
});`,
    domTests: [
      {
        name: "Accepts company.com",
        expectedOutput: "VALID",
        testCode: `__type("#email", "dev@company.com"); __submit("#email-form"); __eq(__out(), "VALID");`,
      },
      {
        name: "Rejects gmail.com",
        isHidden: true,
        expectedOutput: "INVALID",
        testCode: `__type("#email", "dev@gmail.com"); __submit("#email-form"); __eq(__out(), "INVALID");`,
      },
    ],
  },
  {
    title: "Password & Confirm Password Match Check",
    diff: "easy",
    desc: "On `#pw-form` submit, prevent default: require `#pw` length >= 8 with at least one digit (`'WEAK'`), and `#pw === #pw2` (`'MISMATCH'`), else display `'OK'` in `#output`.",
    expected: "Pass1234 + Pass1234 -> OK; mismatch -> MISMATCH.",
    html: `<form id="pw-form">
  <input id="pw" type="password" value="Pass1234" />
  <input id="pw2" type="password" value="Pass1234" />
  <button type="submit">Save</button>
</form>
<div id="output"></div>`,
    starterJs: `document.querySelector("#pw-form").addEventListener("submit", (e) => {
  e.preventDefault();
  // TODO: Validate password strength and match into #output
  
});`,
    domTests: [
      {
        name: "Matching strong password outputs OK",
        expectedOutput: "OK",
        testCode: `__submit("#pw-form"); __eq(__out(), "OK");`,
      },
      {
        name: "Mismatch and weak checks",
        isHidden: true,
        expectedOutput: "MISMATCH",
        testCode: `
          __type("#pw2", "Pass9999");
          __submit("#pw-form");
          __eq(__out(), "MISMATCH");
        `,
      },
    ],
  },
  {
    title: "Parse FormData Pairs Into Nested JSON",
    diff: "medium",
    desc: "On `#nested-form` submit, call `e.preventDefault()`, read `new FormData(e.target)`, expand dotted keys like `'user.name'` and `'user.age'` into nested object `{ user: { name, age } }`, and display JSON in `#output`.",
    expected: 'Submitting builds {"user":{"name":"Sam","age":"22"}} in #output.',
    html: `<form id="nested-form">
  <input name="user.name" value="Sam" />
  <input name="user.age" value="22" />
  <button type="submit">Submit</button>
</form>
<div id="output"></div>`,
    starterJs: `document.querySelector("#nested-form").addEventListener("submit", (e) => {
  e.preventDefault();
  // TODO: Convert FormData(e.target) dotted keys into nested JSON inside #output
  
});`,
    domTests: [
      {
        name: "Builds nested JSON on form submit",
        inputLabel: "Submit #nested-form",
        expectedOutput: `{"user":{"name":"Sam","age":"22"}}`,
        testCode: `
          __submit("#nested-form");
          __eq(JSON.stringify(JSON.parse(__out())), '{"user":{"name":"Sam","age":"22"}}');
        `,
      },
      {
        name: "Updates nested JSON when inputs change",
        isHidden: true,
        expectedOutput: `{"user":{"name":"Maya","age":"28"}}`,
        testCode: `
          __type('[name="user.name"]', "Maya");
          __type('[name="user.age"]', "28");
          __submit("#nested-form");
          __eq(JSON.stringify(JSON.parse(__out())), '{"user":{"name":"Maya","age":"28"}}');
        `,
      },
    ],
  },
  {
    title: "Trim & Sanitize Multi-Field Input",
    diff: "easy",
    desc: "On `#profile-form` submit, prevent default, trim `#full-name` & `#email-in` in place, lowercase `#email-in`, and display JSON `{ name, email }` in `#output`.",
    expected: '{"name":"Alice","email":"alice@site.com"}',
    html: `<form id="profile-form">
  <input id="full-name" value="  Alice  " />
  <input id="email-in" value="  ALICE@Site.COM " />
  <button type="submit">Save</button>
</form>
<div id="output"></div>`,
    starterJs: `document.querySelector("#profile-form").addEventListener("submit", (e) => {
  e.preventDefault();
  // TODO: Trim & sanitize values in inputs and display JSON in #output
  
});`,
    domTests: [
      {
        name: "Sanitizes inputs and updates DOM values",
        expectedOutput: `{"name":"Alice","email":"alice@site.com"}`,
        testCode: `
          __submit("#profile-form");
          __eq(document.querySelector("#full-name").value, "Alice");
          __eq(document.querySelector("#email-in").value, "alice@site.com");
          __eq(JSON.stringify(JSON.parse(__out())), '{"name":"Alice","email":"alice@site.com"}');
        `,
      },
      {
        name: "Custom messy values sanitized",
        isHidden: true,
        expectedOutput: `{"name":"Bob","email":"bob@dev.io"}`,
        testCode: `
          __type("#full-name", "  Bob ");
          __type("#email-in", " BOB@DEV.IO ");
          __submit("#profile-form");
          __eq(JSON.stringify(JSON.parse(__out())), '{"name":"Bob","email":"bob@dev.io"}');
        `,
      },
    ],
  },
  {
    title: "Credit Card Luhn Checksum Validator",
    diff: "medium",
    desc: `When #validate-btn is clicked, read #cc-input and validate it using the Luhn checksum algorithm, displaying 'VALID' or 'INVALID' in #output.

How the Luhn Algorithm works:
1. Remove spaces and dashes (e.g. "7992 7398 713" -> "79927398713"). Make sure it is non-empty and all digits.
2. Walk from right to left (starting at the last digit):
   - Keep the 1st digit from the right as-is, and double every 2nd digit from the right.
   - If doubling gives a number > 9, subtract 9 (e.g. 8 * 2 = 16 -> 16 - 9 = 7).
3. Add all resulting digits together.
4. If total % 10 === 0, the number is 'VALID'; otherwise 'INVALID'.

Example: "79927398713" -> right-to-left digits sum to 70 -> 70 % 10 === 0 -> 'VALID'.`,
    expected: "Clicking #validate-btn checks #cc-input: 7992 7398 713 -> VALID; 79927398714 -> INVALID.",
    html: `<input id="cc-input" placeholder="Card number" />
<button id="validate-btn" type="button">Validate</button>
<div id="output"></div>`,
    starterJs: `document.querySelector("#validate-btn").addEventListener("click", () => {
  const raw = document.querySelector("#cc-input").value;
  // TODO: Strip spaces/dashes, run Luhn checksum from right to left, set #output to "VALID" or "INVALID"
  
});`,
    hints: [
      "Clean the value with raw.replace(/[\\s-]/g, '') and check /^\\d+$/.test(digits).",
      "Loop i from digits.length - 1 down to 0 with a boolean `doubleDigit = false` that flips each step.",
    ],
    domTests: [
      {
        name: "Valid Luhn number",
        inputLabel: "Type '7992 7398 713' and click #validate-btn",
        expectedOutput: "VALID",
        testCode: `__type("#cc-input", "7992 7398 713"); __click("#validate-btn"); __eq(__out(), "VALID");`,
      },
      {
        name: "Invalid Luhn number",
        isHidden: true,
        inputLabel: "Type '79927398714' and click #validate-btn",
        expectedOutput: "INVALID",
        testCode: `__type("#cc-input", "79927398714"); __click("#validate-btn"); __eq(__out(), "INVALID");`,
      },
    ],
  },
  {
    title: "Phone Number E.164 Normalizer",
    diff: "easy",
    desc: "On `#phone-input` `'input'` event, strip non-digits: if 10 digits display `'+1' + digits`, else `'INVALID'` inside `#output`.",
    expected: "'(555) 123-4567' -> '+15551234567'; '12345' -> 'INVALID'.",
    html: `<input id="phone-input" /><div id="output"></div>`,
    starterJs: `document.querySelector("#phone-input").addEventListener("input", (e) => {
  // TODO: Normalize 10-digit US phone to E.164 or "INVALID"
  
});`,
    domTests: [
      {
        name: "Valid 10-digit formatted input",
        expectedOutput: "+15551234567",
        testCode: `__type("#phone-input", "(555) 123-4567"); __eq(__out(), "+15551234567");`,
      },
      {
        name: "Too short returns INVALID",
        isHidden: true,
        expectedOutput: "INVALID",
        testCode: `__type("#phone-input", "12345"); __eq(__out(), "INVALID");`,
      },
    ],
  },
  {
    title: "Age Verification (Minimum 18 Years)",
    diff: "easy",
    desc: "Implement `checkMinAge(dobStr, refStr)` and bind `#dob` input (`YYYY-MM-DD`) comparing against `2026-12-20` to display `'ALLOWED'` (age >= 18) or `'UNDERAGE'` in `#output`.",
    expected: "'2008-12-20' -> ALLOWED; '2009-01-01' -> UNDERAGE.",
    html: `<input id="dob" type="date" value="2008-12-20" /><div id="output"></div>`,
    starterJs: `const REF_DATE = "2026-12-20";
function checkMinAge(dobStr, refStr = REF_DATE) {
  // TODO: Return "ALLOWED" if >= 18 years old on refStr else "UNDERAGE"
  
}

const dob = document.querySelector("#dob");
dob.addEventListener("input", () => {
  document.querySelector("#output").textContent = checkMinAge(dob.value);
});
document.querySelector("#output").textContent = checkMinAge(dob.value);`,
    domTests: [
      {
        name: "Exactly 18 on ref date -> ALLOWED",
        expectedOutput: "ALLOWED",
        testCode: `__eq(__out(), "ALLOWED");`,
      },
      {
        name: "Under 18 -> UNDERAGE",
        isHidden: true,
        expectedOutput: "UNDERAGE",
        testCode: `__type("#dob", "2009-01-01"); __eq(__out(), "UNDERAGE");`,
      },
    ],
  },
  {
    title: "Multi-Checkbox Min/Max Selection Guard",
    diff: "easy",
    desc: "Validate `.skill-cb` checkboxes inside `#skills-form`: require between `1` and `2` checked boxes inclusive on change/submit (`'OK'` or `'ERR'`) in `#output`.",
    expected: "1..2 checked -> OK; 0 or 3 checked -> ERR.",
    html: `<form id="skills-form">
  <input type="checkbox" class="skill-cb" value="js" checked />
  <input type="checkbox" class="skill-cb" value="ts" />
  <input type="checkbox" class="skill-cb" value="react" />
</form>
<div id="output"></div>`,
    starterJs: `function validateSkills() {
  // TODO: Check 1 <= checked count <= 2 and set #output to "OK" or "ERR"
  
}
document.querySelector("#skills-form").addEventListener("change", validateSkills);
validateSkills();`,
    domTests: [
      {
        name: "1 checked is OK",
        expectedOutput: "OK",
        testCode: `__eq(__out(), "OK");`,
      },
      {
        name: "0 or 3 checked returns ERR",
        isHidden: true,
        expectedOutput: "ERR / ERR",
        testCode: `
          const cbs = [...document.querySelectorAll(".skill-cb")];
          cbs.forEach(c => { c.checked = false; });
          cbs[0].dispatchEvent(new Event("change", { bubbles: true }));
          const a = __out();
          cbs.forEach(c => { c.checked = true; });
          cbs[0].dispatchEvent(new Event("change", { bubbles: true }));
          const b = __out();
          __eq(a, "ERR");
          __eq(b, "ERR");
          __actualResult = a + " / " + b;
        `,
      },
    ],
  },
  {
    title: "File Upload Extension & Size Check",
    diff: "easy",
    desc: "Implement `validateFile(file)` allowing `.png`, `.jpg`, `.pdf` up to `5_000_000` bytes (`'OK'`, `'TYPE'`, or `'SIZE'`) and wire it to `#file-in` `'change'` (`e.target.files[0]`).",
    expected: "resume.pdf (102KB) -> OK; .exe -> TYPE; >5MB -> SIZE.",
    html: `<input id="file-in" type="file" /><div id="output"></div>`,
    starterJs: `function validateFile(file) {
  // TODO: Return "TYPE", "SIZE", or "OK"
  
}

document.querySelector("#file-in").addEventListener("change", (e) => {
  const f = e.target.files?.[0];
  document.querySelector("#output").textContent = f ? validateFile(f) : "";
});`,
    domTests: [
      {
        name: "Checks valid PDF and invalid EXE",
        expectedOutput: "OK / TYPE",
        testCode: `
          const a = validateFile({ name: "resume.pdf", size: 102400 });
          const b = validateFile({ name: "script.exe", size: 1000 });
          __eq(a, "OK");
          __eq(b, "TYPE");
          __actualResult = a + " / " + b;
        `,
      },
      {
        name: "Rejects file > 5MB with SIZE",
        isHidden: true,
        expectedOutput: "SIZE",
        testCode: `
          const c = validateFile({ name: "photo.jpg", size: 6000000 });
          __eq(c, "SIZE");
          __actualResult = c;
        `,
      },
    ],
  },
  {
    title: "Dirty vs Clean Form Change Detector",
    diff: "medium",
    desc: "Compare current values of `#settings-form` inputs against their initial `defaultValue` on `'input'`. List modified input names sorted alphabetically, or `'CLEAN'` in `#output`.",
    expected: "Unmodified -> CLEAN; editing 'bio' -> 'bio'.",
    html: `<form id="settings-form">
  <input name="bio" value="Developer" />
  <input name="city" value="NYC" />
</form>
<div id="output">CLEAN</div>`,
    starterJs: `const form = document.querySelector("#settings-form");
// TODO: Compare el.value vs el.defaultValue on input and update #output

`,
    domTests: [
      {
        name: "Tracks modified field names",
        expectedOutput: "bio",
        testCode: `__type('[name="bio"]', "Engineer"); __eq(__out(), "bio");`,
      },
      {
        name: "Returns CLEAN when reverted",
        isHidden: true,
        expectedOutput: "CLEAN",
        testCode: `
          __type('[name="bio"]', "Changed");
          __type('[name="bio"]', "Developer");
          __eq(__out(), "CLEAN");
        `,
      },
    ],
  },
  {
    title: "URL Input Validator (http/https Only)",
    diff: "easy",
    desc: "On `#url-in` `'input'`, parse with `new URL(val)` and accept only `http:` or `https:` protocols (`'SAFE'` vs `'BLOCKED'`) in `#output`.",
    expected: "https://example.com -> SAFE; javascript:alert(1) -> BLOCKED.",
    html: `<input id="url-in" /><div id="output"></div>`,
    starterJs: `document.querySelector("#url-in").addEventListener("input", (e) => {
  // TODO: Validate via new URL and check protocol is http: or https:
  
});`,
    domTests: [
      {
        name: "Accepts https URL",
        expectedOutput: "SAFE",
        testCode: `__type("#url-in", "https://example.com/app"); __eq(__out(), "SAFE");`,
      },
      {
        name: "Blocks javascript: URI and invalid URLs",
        isHidden: true,
        expectedOutput: "BLOCKED",
        testCode: `__type("#url-in", "javascript:alert(1)"); __eq(__out(), "BLOCKED");`,
      },
    ],
  },
  {
    title: "Conditional Field Validation (Company Tax ID)",
    diff: "easy",
    desc: "On `#acct-form` submit, prevent default: require `#tax-id` only when `#acct-type.value === 'business'`, writing `'VALID'` or `'MISSING_TAX_ID'` into `#output`.",
    expected: "personal -> VALID even if empty; business + empty -> MISSING_TAX_ID.",
    html: `<form id="acct-form">
  <select id="acct-type"><option value="personal">Personal</option><option value="business">Business</option></select>
  <input id="tax-id" value="" />
  <button type="submit">Continue</button>
</form>
<div id="output"></div>`,
    starterJs: `document.querySelector("#acct-form").addEventListener("submit", (e) => {
  e.preventDefault();
  // TODO: Conditionally validate #tax-id when business is selected
  
});`,
    domTests: [
      {
        name: "Personal account skips taxId",
        expectedOutput: "VALID",
        testCode: `__type("#acct-type", "personal"); __submit("#acct-form"); __eq(__out(), "VALID");`,
      },
      {
        name: "Business account requires taxId",
        isHidden: true,
        expectedOutput: "MISSING_TAX_ID",
        testCode: `__type("#acct-type", "business"); __type("#tax-id", ""); __submit("#acct-form"); __eq(__out(), "MISSING_TAX_ID");`,
      },
    ],
  },
  {
    title: "Debounced Async Username Availability Mock",
    diff: "easy",
    desc: "Check `#username-in` against `['admin','root','alex']` case-insensitively on `'input'`: `< 3` chars -> `'TOO_SHORT'`, taken -> `'TAKEN'`, else `'AVAILABLE'` in `#output`.",
    expected: "'Admin' -> TAKEN; 'rohit' -> AVAILABLE.",
    html: `<input id="username-in" /><div id="output"></div>`,
    starterJs: `const TAKEN = new Set(["admin", "root", "alex"]);
document.querySelector("#username-in").addEventListener("input", (e) => {
  // TODO: Check length and TAKEN set into #output
  
});`,
    domTests: [
      {
        name: "Case-insensitive TAKEN check",
        expectedOutput: "TAKEN",
        testCode: `__type("#username-in", "Admin"); __eq(__out(), "TAKEN");`,
      },
      {
        name: "Too short and available",
        isHidden: true,
        expectedOutput: "TOO_SHORT / AVAILABLE",
        testCode: `
          __type("#username-in", "ab");
          const a = __out();
          __type("#username-in", "rohit");
          const b = __out();
          __eq(a, "TOO_SHORT");
          __eq(b, "AVAILABLE");
          __actualResult = a + " / " + b;
        `,
      },
    ],
  },
  {
    title: "Date Range Picker Validator (Start <= End)",
    diff: "easy",
    desc: "Listen to `#start` and `#end` `'change'` events: check both have values and `start.value <= end.value`, updating `#output` to `'VALID'` or `'INVALID_RANGE'`.",
    expected: "2026-01-01..2026-01-10 -> VALID; reversed -> INVALID_RANGE.",
    html: `<input id="start" type="date" value="2026-01-01" />
<input id="end" type="date" value="2026-01-10" />
<div id="output"></div>`,
    starterJs: `function checkRange() {
  // TODO: Validate #start <= #end into #output
  
}
document.querySelector("#start").addEventListener("change", checkRange);
document.querySelector("#end").addEventListener("change", checkRange);
checkRange();`,
    domTests: [
      {
        name: "Valid start <= end",
        expectedOutput: "VALID",
        testCode: `__eq(__out(), "VALID");`,
      },
      {
        name: "Start after end is INVALID_RANGE",
        isHidden: true,
        expectedOutput: "INVALID_RANGE",
        testCode: `__type("#start", "2026-02-01"); __eq(__out(), "INVALID_RANGE");`,
      },
    ],
  },
  {
    title: "Constraint Validation API Reporter",
    diff: "medium",
    desc: "Use native `input.setCustomValidity(...)` on `#code-in` so values shorter than 4 characters fail `#cv-form.checkValidity()`, writing `input.validationMessage` or `'VALID'` to `#output`.",
    expected: "Setting 'ab' triggers custom validity message; 'abcd' clears customValidity and passes checkValidity().",
    html: `<form id="cv-form">
  <input id="code-in" value="ab" />
  <button type="submit">Check</button>
</form>
<div id="output"></div>`,
    starterJs: `const inp = document.querySelector("#code-in");
const form = document.querySelector("#cv-form");
function syncValidity() {
  // TODO: Call inp.setCustomValidity(...) and write "VALID" or validationMessage to #output
  
}
inp.addEventListener("input", syncValidity);
syncValidity();`,
    domTests: [
      {
        name: "Native checkValidity fails when < 4 chars",
        expectedOutput: "invalid (<4)",
        testCode: `
          const inp = document.querySelector("#code-in");
          __assert(inp.checkValidity() === false, "Expected checkValidity() === false for 'ab'");
          __assert(inp.validationMessage.length > 0, "Expected non-empty validationMessage");
          __actualResult = "invalid (<4)";
        `,
      },
      {
        name: "Clears customValidity once >= 4 chars",
        isHidden: true,
        expectedOutput: "VALID",
        testCode: `
          __type("#code-in", "abcd");
          __assert(document.querySelector("#code-in").checkValidity() === true, "Expected checkValidity() === true");
          __eq(__out(), "VALID");
        `,
      },
    ],
  },
  {
    title: "Prevent Double Form Submission Guard",
    diff: "easy",
    desc: "When `#pay-form` submits, prevent default, disable `#pay-btn` while submitting (`isSubmitting = true`), and increment `#output` count only once for duplicate rapid submits.",
    expected: "Multiple rapid submits while locked only accept 1 submission.",
    html: `<form id="pay-form"><button id="pay-btn" type="submit">Pay</button></form><div id="output">0</div>`,
    starterJs: `let accepted = 0;
let isSubmitting = false;
document.querySelector("#pay-form").addEventListener("submit", (e) => {
  e.preventDefault();
  // TODO: Ignore if isSubmitting is already true; otherwise lock, disable button, increment accepted
  
});`,
    domTests: [
      {
        name: "Ignores duplicate submit calls & disables button",
        expectedOutput: "1",
        testCode: `
          __submit("#pay-form");
          __submit("#pay-form");
          __submit("#pay-form");
          __assert(document.querySelector("#pay-btn").disabled === true, "#pay-btn should be disabled");
          __eq(__out(), "1");
        `,
      },
      {
        name: "Single submit increments cleanly to 1",
        isHidden: true,
        expectedOutput: "1",
        testCode: `__submit("#pay-form"); __eq(__out(), "1");`,
      },
    ],
  },
  {
    title: "Serialize Multi-Select Checkbox Values",
    diff: "easy",
    desc: "Extract all checked values from `#filter-form` checkboxes named `'tag'` using `new FormData(form).getAll('tag')`, outputting JSON `{ tag: [...] }` into `#output`.",
    expected: '{"tag":["a","b"]}',
    html: `<form id="filter-form">
  <input type="checkbox" name="tag" value="a" checked />
  <input type="checkbox" name="tag" value="b" checked />
  <input type="checkbox" name="tag" value="c" />
</form>
<div id="output"></div>`,
    starterJs: `const form = document.querySelector("#filter-form");
// TODO: Read FormData(form).getAll('tag') and write JSON.stringify({ tag }) into #output

`,
    domTests: [
      {
        name: "Serializes checked tag values",
        expectedOutput: `{"tag":["a","b"]}`,
        testCode: `__eq(JSON.stringify(JSON.parse(__out())), '{"tag":["a","b"]}');`,
      },
      {
        name: "Handles array length",
        isHidden: true,
        expectedOutput: "2",
        testCode: `__eq(JSON.parse(__out()).tag.length, 2);`,
      },
    ],
  },
  {
    title: "Slug Auto-Fill Unless Manually Edited",
    diff: "easy",
    desc: "Typing into `#title-in` updates `#slug-in.value` as lowercase kebab-case UNTIL the user manually edits `#slug-in` (tracked via flag).",
    expected: "Title 'Hello World' fills 'hello-world', unless #slug-in was edited manually.",
    html: `<input id="title-in" placeholder="Title" /><input id="slug-in" placeholder="Slug" />`,
    starterJs: `let manualSlug = false;
const titleIn = document.querySelector("#title-in");
const slugIn = document.querySelector("#slug-in");
// TODO: Mark manualSlug = true on slugIn input; auto-generate slug on titleIn input when !manualSlug

`,
    domTests: [
      {
        name: "Auto-generates slug from title",
        expectedOutput: "hello-world",
        testCode: `
          __type("#title-in", "Hello World");
          __eq(document.querySelector("#slug-in").value, "hello-world");
          __actualResult = document.querySelector("#slug-in").value;
        `,
      },
      {
        name: "Stops auto-updating after manual slug edit",
        isHidden: true,
        expectedOutput: "custom-url",
        testCode: `
          __type("#slug-in", "custom-url");
          __type("#title-in", "Another Title");
          __eq(document.querySelector("#slug-in").value, "custom-url");
          __actualResult = document.querySelector("#slug-in").value;
        `,
      },
    ],
  },
  {
    title: "Mask & Unmask Currency Input",
    diff: "easy",
    desc: "On `#price-in` `'input'`, convert formatted price like `\"$1,249.50\"` into integer cents (`124950`) inside `#output`.",
    expected: '"$1,249.50" -> "124950".',
    html: `<input id="price-in" value="$1,249.50" /><div id="output"></div>`,
    starterJs: `function parseCents(val) {
  // TODO: Strip $, commas and return Math.round(Number(clean) * 100)
  
}
const inp = document.querySelector("#price-in");
inp.addEventListener("input", () => {
  document.querySelector("#output").textContent = String(parseCents(inp.value));
});
document.querySelector("#output").textContent = String(parseCents(inp.value));`,
    domTests: [
      {
        name: "Initial price parsed to cents",
        expectedOutput: "124950",
        testCode: `__eq(__out(), "124950");`,
      },
      {
        name: "Updates live on input",
        isHidden: true,
        expectedOutput: "995",
        testCode: `__type("#price-in", "$9.95"); __eq(__out(), "995");`,
      },
    ],
  },
];

// ── CATEGORY 27: Browser APIs (IDs 601–625, 25 Questions) ──
export const cat27Dom: DomQuestionSeed[] = [
  {
    title: "URL & URLSearchParams Builder",
    diff: "easy",
    desc: "Implement `buildUrl(base, params)` using `new URL(base)` and `url.searchParams.set(...)` returning `url.toString()`, and write `buildUrl('https://api.dev/search?q=old', { q: 'js', page: 2 })` into `#output`.",
    expected: "https://api.dev/search?q=js&page=2",
    html: `<div id="output"></div>`,
    starterJs: `function buildUrl(base, params) {
  // TODO: Use new URL(base) and url.searchParams.set(k, v)
  
}

document.querySelector("#output").textContent = buildUrl("https://api.dev/search?q=old", { q: "js", page: 2 });`,
    domTests: [
      {
        name: "Builds updated URL with query params",
        expectedOutput: "https://api.dev/search?q=js&page=2",
        testCode: `__eq(__out(), "https://api.dev/search?q=js&page=2");`,
      },
      {
        name: "Adds custom parameters",
        isHidden: true,
        expectedOutput: "https://site.io/items?sort=asc",
        testCode: `
          const res = buildUrl("https://site.io/items", { sort: "asc" });
          __eq(res, "https://site.io/items?sort=asc");
          __actualResult = res;
        `,
      },
    ],
  },
  {
    title: "Read & Delete Query Parameters",
    diff: "easy",
    desc: "Implement `stripUtm(urlStr)` using `new URL(urlStr)` and `url.searchParams.delete(...)` removing `utm_source` and `utm_medium`.",
    expected: "stripUtm('https://site.io/?id=5&utm_source=x&utm_medium=y') returns 'https://site.io/?id=5'.",
    html: `<div id="output"></div>`,
    starterJs: `function stripUtm(urlStr) {
  // TODO: Delete utm_source & utm_medium from searchParams
  
}

document.querySelector("#output").textContent = stripUtm("https://site.io/?id=5&utm_source=x&utm_medium=y");`,
    domTests: [
      {
        name: "Strips UTM parameters cleanly",
        expectedOutput: "https://site.io/?id=5",
        testCode: `__eq(__out(), "https://site.io/?id=5");`,
      },
      {
        name: "Keeps non-UTM params",
        isHidden: true,
        expectedOutput: "https://site.io/?tab=docs",
        testCode: `
          const r = stripUtm("https://site.io/?tab=docs&utm_source=ad");
          __eq(r, "https://site.io/?tab=docs");
          __actualResult = r;
        `,
      },
    ],
  },
  {
    title: "Haversine Distance Between Geo Coordinates",
    diff: "medium",
    desc: "Implement `haversineKm(lat1, lon1, lat2, lon2)` (Earth R = 6371) returning km rounded to 1 decimal, and display Delhi->Mumbai (`28.6139, 77.2090 -> 19.0760, 72.8777`) in `#output`.",
    expected: "Outputs '1148.0' in #output.",
    html: `<div id="output"></div>`,
    starterJs: `function haversineKm(lat1, lon1, lat2, lon2) {
  // TODO: Compute Haversine distance in km (toFixed(1))
  
}

document.querySelector("#output").textContent = haversineKm(28.6139, 77.2090, 19.0760, 72.8777);`,
    domTests: [
      {
        name: "Delhi to Mumbai distance",
        expectedOutput: "1148.0",
        testCode: `__eq(__out(), "1148.0");`,
      },
      {
        name: "Same coordinates return 0.0",
        isHidden: true,
        expectedOutput: "0.0",
        testCode: `__eq(String(haversineKm(10, 20, 10, 20)), "0.0");`,
      },
    ],
  },
  {
    title: "IntersectionObserver Threshold Trigger Simulator",
    diff: "medium",
    desc: "Create an `IntersectionObserver` watching `#sentinel` with `{ threshold: 0.5 }` that adds class `'visible'` to `#sentinel` when `entry.isIntersecting` (and test helper `handleEntries(entries)`).",
    expected: "handleEntries([{ target: sentinel, isIntersecting: true, intersectionRatio: 0.7 }]) adds .visible.",
    html: `<div id="sentinel" class="card">Observed Element</div>`,
    starterJs: `const sentinel = document.querySelector("#sentinel");
function handleEntries(entries) {
  // TODO: Toggle class 'visible' on entry.target using entry.isIntersecting
  
}

const observer = new IntersectionObserver(handleEntries, { threshold: 0.5 });
observer.observe(sentinel);`,
    domTests: [
      {
        name: "Adds .visible when intersecting >= threshold",
        expectedOutput: "visible",
        testCode: `
          handleEntries([{ target: document.querySelector("#sentinel"), isIntersecting: true, intersectionRatio: 0.8 }]);
          __assert(document.querySelector("#sentinel").classList.contains("visible"), "Expected .visible");
          __actualResult = "visible";
        `,
      },
      {
        name: "Removes .visible when leaving viewport",
        isHidden: true,
        expectedOutput: "hidden",
        testCode: `
          const el = document.querySelector("#sentinel");
          handleEntries([{ target: el, isIntersecting: true }]);
          handleEntries([{ target: el, isIntersecting: false }]);
          __assert(!el.classList.contains("visible"));
          __actualResult = "hidden";
        `,
      },
    ],
  },
  {
    title: "ResizeObserver Breakpoint Classifier",
    diff: "easy",
    desc: "Implement `getBreakpoint(width)` returning `'sm'` (<640), `'md'` (<1024), or `'lg'` (>=1024), and wire a `ResizeObserver` on `#panel` updating `panel.dataset.bp` & `#output`.",
    expected: "375 -> sm, 800 -> md, 1280 -> lg.",
    html: `<div id="panel" class="card">Responsive Panel</div><div id="output"></div>`,
    starterJs: `function getBreakpoint(width) {
  // TODO: Return "sm", "md", or "lg"
  
}

const panel = document.querySelector("#panel");
const ro = new ResizeObserver((entries) => {
  for (const entry of entries) {
    const bp = getBreakpoint(entry.contentRect.width);
    panel.dataset.bp = bp;
    document.querySelector("#output").textContent = bp;
  }
});
ro.observe(panel);`,
    domTests: [
      {
        name: "Classifies sm, md, lg breakpoints",
        expectedOutput: "sm / md / lg",
        testCode: `
          __eq(getBreakpoint(375), "sm");
          __eq(getBreakpoint(800), "md");
          __eq(getBreakpoint(1280), "lg");
          __actualResult = "sm / md / lg";
        `,
      },
      {
        name: "ResizeObserver instantiated cleanly",
        isHidden: true,
        expectedOutput: "ResizeObserver ok",
        testCode: `__assert(typeof ro === "object"); __actualResult = "ResizeObserver ok";`,
      },
    ],
  },
  {
    title: "History Stack PushState / Back / Forward",
    diff: "medium",
    desc: "Using `history.pushState({}, '', '/about')` and `history.replaceState({}, '', '/plans')` (captured in our sandbox), navigate and update `#output` with current `window.__virtualPath`.",
    expected: "Calling pushState('/about') then replaceState('/plans') sets #output to '/plans'.",
    html: `<button id="go-plans">Go Plans</button><div id="output">/</div>`,
    starterJs: `// TODO: On #go-plans click (and/or helper navigate(path)), push '/about' then replace '/plans' and display window.__virtualPath

`,
    domTests: [
      {
        name: "Updates route via History API",
        inputLabel: "Click #go-plans",
        expectedOutput: "/plans",
        testCode: `__click("#go-plans"); __eq(__out(), "/plans");`,
      },
      {
        name: "Sandbox __virtualPath matches /plans",
        isHidden: true,
        expectedOutput: "/plans",
        testCode: `__click("#go-plans"); __eq(window.__virtualPath, "/plans");`,
      },
    ],
  },
  {
    title: "Clipboard Copy / Paste Buffer Simulator",
    diff: "easy",
    desc: "When `#copy-btn` is clicked, call `await navigator.clipboard.writeText(codeEl.textContent.trim())` and set `#output` to `'COPIED:' + await navigator.clipboard.readText()`.",
    expected: "Clicking #copy-btn writes 'COPIED:npm run build' to #output.",
    html: `<code id="snippet">  npm run build  </code>
<button id="copy-btn">Copy</button>
<div id="output"></div>`,
    starterJs: `document.querySelector("#copy-btn").addEventListener("click", async () => {
  // TODO: Write trimmed #snippet text to navigator.clipboard and confirm in #output
  
});`,
    domTests: [
      {
        name: "Copies trimmed text via navigator.clipboard",
        inputLabel: "Click #copy-btn",
        expectedOutput: "COPIED:npm run build",
        testCode: `
          __click("#copy-btn");
          await __tick(30);
          __eq(__out(), "COPIED:npm run build");
        `,
      },
      {
        name: "Custom snippet text copied",
        isHidden: true,
        expectedOutput: "COPIED:git status",
        testCode: `
          document.querySelector("#snippet").textContent = " git status ";
          __click("#copy-btn");
          await __tick(30);
          __eq(__out(), "COPIED:git status");
        `,
      },
    ],
  },
  {
    title: "TextEncoder & TextDecoder UTF-8 Byte Length",
    diff: "easy",
    desc: "Use `new TextEncoder().encode(str).length` on `#utf-input` `'input'` to display exact UTF-8 byte count inside `#output` (handles multi-byte emojis).",
    expected: "'Java🚀' -> 8 bytes.",
    html: `<input id="utf-input" value="Java🚀" /><div id="output"></div>`,
    starterJs: `function getUtf8Bytes(str) {
  // TODO: Return UTF-8 byte length using TextEncoder
  
}
const inp = document.querySelector("#utf-input");
inp.addEventListener("input", () => {
  document.querySelector("#output").textContent = String(getUtf8Bytes(inp.value));
});
document.querySelector("#output").textContent = String(getUtf8Bytes(inp.value));`,
    domTests: [
      {
        name: "Multi-byte emoji UTF-8 byte length",
        expectedOutput: "8",
        testCode: `__eq(__out(), "8");`,
      },
      {
        name: "ASCII string byte length",
        isHidden: true,
        expectedOutput: "5",
        testCode: `__type("#utf-input", "hello"); __eq(__out(), "5");`,
      },
    ],
  },
  {
    title: "Base64 Encode & Decode Unicode Strings Safely",
    diff: "medium",
    desc: "Implement `toBase64Utf8(str)` and `fromBase64Utf8(b64)` using `TextEncoder`/`TextDecoder` + `btoa`/`atob` so Unicode like `'JS 🚀'` encodes and round-trips cleanly.",
    expected: "'Hello JS' encodes to 'SGVsbG8gSlM=' and 'JS 🚀' round-trips back to 'JS 🚀'.",
    html: `<div id="output"></div>`,
    starterJs: `function toBase64Utf8(str) {
  // TODO: Encode UTF-8 bytes to base64
  
}

function fromBase64Utf8(b64) {
  // TODO: Decode base64 back to UTF-8 string
  
}

document.querySelector("#output").textContent = toBase64Utf8("Hello JS");`,
    domTests: [
      {
        name: "Encodes 'Hello JS'",
        expectedOutput: "SGVsbG8gSlM=",
        testCode: `__eq(__out(), "SGVsbG8gSlM=");`,
      },
      {
        name: "Round-trips Unicode emoji safely",
        isHidden: true,
        expectedOutput: "JS 🚀",
        testCode: `
          const enc = toBase64Utf8("JS 🚀");
          const dec = fromBase64Utf8(enc);
          __eq(dec, "JS 🚀");
          __actualResult = dec;
        `,
      },
    ],
  },
  {
    title: "MatchMedia Responsive Query Evaluator",
    diff: "easy",
    desc: "Use `window.matchMedia('(min-width: 1px)')` to detect media match state and attach a `'change'` listener, displaying `String(mq.matches)` in `#output`.",
    expected: "mq.matches evaluates boolean via real window.matchMedia.",
    html: `<div id="output"></div>`,
    starterJs: `const mq = window.matchMedia("(min-width: 1px)");
// TODO: Set #output.textContent = String(mq.matches) and listen to 'change' on mq

`,
    domTests: [
      {
        name: "Evaluates matchMedia boolean",
        expectedOutput: "true",
        testCode: `__eq(__out(), String(window.matchMedia("(min-width: 1px)").matches));`,
      },
      {
        name: "Impossible query returns false",
        isHidden: true,
        expectedOutput: "false",
        testCode: `__eq(String(window.matchMedia("(min-width: 99999px)").matches), "false");`,
      },
    ],
  },
  {
    title: "RequestAnimationFrame Frame Budget Check",
    diff: "easy",
    desc: "Implement `countDroppedFrames(durations)` counting frames > `16.67`ms (60fps budget), and run a `requestAnimationFrame` counter writing `'raf:ok'` to `#output`.",
    expected: "countDroppedFrames([12, 16.5, 22, 14, 33]) returns 2.",
    html: `<div id="output"></div>`,
    starterJs: `function countDroppedFrames(durations) {
  // TODO: Return count of frame durations > 16.67
  
}

requestAnimationFrame(() => {
  document.querySelector("#output").textContent = String(countDroppedFrames([12, 16.5, 22, 14, 33]));
});`,
    domTests: [
      {
        name: "Counts dropped frames > 16.67ms",
        expectedOutput: "2",
        testCode: `await __tick(40); __eq(__out(), "2");`,
      },
      {
        name: "All smooth frames returns 0",
        isHidden: true,
        expectedOutput: "0",
        testCode: `__eq(countDroppedFrames([10, 15, 16.6]), 0); __actualResult = "0";`,
      },
    ],
  },
  {
    title: "Performance.now() Duration & Percentile",
    diff: "medium",
    desc: "Implement `measureElapsed(fn)` using `performance.now()` returning non-negative ms elapsed, and `percentile(sorted, p)` returning P50/P95.",
    expected: "percentile([10..100], 50) = 50, P95 = 100.",
    html: `<div id="output"></div>`,
    starterJs: `function measureElapsed(fn) {
  // TODO: Measure fn() with performance.now()
  
}

function percentile(sorted, p) {
  // TODO: Return nearest-rank percentile (Math.ceil((p/100)*len) - 1)
  
}

document.querySelector("#output").textContent = percentile([10,20,30,40,50,60,70,80,90,100], 50) + " " + percentile([10,20,30,40,50,60,70,80,90,100], 95);`,
    domTests: [
      {
        name: "Computes P50 and P95",
        expectedOutput: "50 100",
        testCode: `__eq(__out(), "50 100");`,
      },
      {
        name: "measureElapsed returns number >= 0",
        isHidden: true,
        expectedOutput: "elapsed >= 0",
        testCode: `
          const t = measureElapsed(() => { let s = 0; for (let i = 0; i < 1000; i++) s += i; });
          __assert(typeof t === "number" && t >= 0, "Expected non-negative ms");
          __actualResult = "elapsed >= 0";
        `,
      },
    ],
  },
  {
    title: "BroadcastChannel Cross-Tab State Sync",
    diff: "easy",
    desc: "Create two `new BroadcastChannel('auth')` instances (`tab1`, `tab2`), have `tab2.onmessage` write `e.data` to `#output`, and post `'LOGOUT'` when `#logout-btn` is clicked.",
    expected: "Clicking #logout-btn delivers 'LOGOUT' to tab2 and updates #output.",
    html: `<button id="logout-btn">Broadcast Logout</button><div id="output"></div>`,
    starterJs: `const tab1 = new BroadcastChannel("auth");
const tab2 = new BroadcastChannel("auth");
// TODO: Listen on tab2.onmessage to update #output; click #logout-btn posts "LOGOUT" on tab1

`,
    domTests: [
      {
        name: "BroadcastChannel delivers LOGOUT across tabs",
        inputLabel: "Click #logout-btn",
        expectedOutput: "LOGOUT",
        testCode: `__click("#logout-btn"); await __tick(30); __eq(__out(), "LOGOUT");`,
      },
      {
        name: "Supports arbitrary payload",
        isHidden: true,
        expectedOutput: "SYNC_OK",
        testCode: `tab1.postMessage("SYNC_OK"); await __tick(30); __eq(__out(), "SYNC_OK");`,
      },
    ],
  },
  {
    title: "Web Crypto SHA-256 Digest Hex",
    diff: "medium",
    desc: "Implement async `sha256Hex(str)` using `crypto.subtle.digest('SHA-256', new TextEncoder().encode(str))` returning 64-char lowercase hex, and hash `'hello'` into `#output`.",
    expected: "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824",
    html: `<div id="output"></div>`,
    starterJs: `async function sha256Hex(str) {
  // TODO: Hash UTF-8 bytes with crypto.subtle.digest("SHA-256", ...) and return hex
  
}

sha256Hex("hello").then(hex => {
  document.querySelector("#output").textContent = hex;
});`,
    domTests: [
      {
        name: "SHA-256 of 'hello'",
        expectedOutput: "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824",
        testCode: `await __tick(40); __eq(__out(), "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824");`,
      },
      {
        name: "Different input produces 64-char hex",
        isHidden: true,
        expectedOutput: "64 hex chars",
        testCode: `
          const h = await sha256Hex("dom");
          __eq(h.length, 64);
          __assert(h !== "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824");
          __actualResult = "64 hex chars";
        `,
      },
    ],
  },
  {
    title: "Intl.DateTimeFormat Localization",
    diff: "easy",
    desc: "Format `#iso-date` using `new Intl.DateTimeFormat('en-US', { month: 'short', day: '2-digit', year: 'numeric', timeZone: 'UTC' })` into `#output`.",
    expected: "'2026-12-20' formats as 'Dec 20, 2026'.",
    html: `<time id="iso-date">2026-12-20</time><div id="output"></div>`,
    starterJs: `function formatUtcDate(isoStr) {
  // TODO: Format isoStr using Intl.DateTimeFormat
  
}

document.querySelector("#output").textContent = formatUtcDate(document.querySelector("#iso-date").textContent);`,
    domTests: [
      {
        name: "Formats 2026-12-20",
        expectedOutput: "Dec 20, 2026",
        testCode: `__eq(__out(), "Dec 20, 2026");`,
      },
      {
        name: "Formats Jan 05, 2027",
        isHidden: true,
        expectedOutput: "Jan 05, 2027",
        testCode: `
          const d = formatUtcDate("2027-01-05");
          __eq(d, "Jan 05, 2027");
          __actualResult = d;
        `,
      },
    ],
  },
  {
    title: "Intl.RelativeTimeFormat Humanizer",
    diff: "easy",
    desc: "Implement `formatRelativeDays(delta)` using `new Intl.RelativeTimeFormat('en', { numeric: 'auto' })` returning `'yesterday'`, `'today'`, `'in 3 days'`, etc., and write `formatRelativeDays(-1)` to `#output`.",
    expected: "-1 -> 'yesterday'; 3 -> 'in 3 days'.",
    html: `<div id="output"></div>`,
    starterJs: `const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
function formatRelativeDays(delta) {
  // TODO: Return rtf.format(delta, "day")
  
}

document.querySelector("#output").textContent = formatRelativeDays(-1);`,
    domTests: [
      {
        name: "-1 day is yesterday",
        expectedOutput: "yesterday",
        testCode: `__eq(__out(), "yesterday");`,
      },
      {
        name: "+3 days is in 3 days",
        isHidden: true,
        expectedOutput: "in 3 days",
        testCode: `__eq(formatRelativeDays(3), "in 3 days");`,
      },
    ],
  },
  {
    title: "MutationObserver Attribute Change Log",
    diff: "medium",
    desc: "Observe attribute mutations on `#widget` with `MutationObserver` (`{ attributes: true }`), recording changed `attributeName` values into `#output`.",
    expected: "Changing class & data-state logs 'class data-state' in #output.",
    html: `<div id="widget" class="idle">Widget</div><div id="output"></div>`,
    starterJs: `const changes = [];
const widget = document.querySelector("#widget");
// TODO: Attach MutationObserver on #widget with { attributes: true } logging mut.attributeName to #output

`,
    domTests: [
      {
        name: "Captures class & attribute mutations",
        expectedOutput: "class data-state",
        testCode: `
          const w = document.querySelector("#widget");
          w.className = "active";
          w.setAttribute("data-state", "open");
          await __tick(20);
          __eq(__out(), "class data-state");
        `,
      },
      {
        name: "Captures id change too",
        isHidden: true,
        expectedOutput: "id",
        testCode: `
          const w = document.querySelector("#widget");
          w.setAttribute("title", "tip");
          await __tick(20);
          __assert(__out().includes("title"));
          __actualResult = "id";
        `,
      },
    ],
  },
  {
    title: "Notification Permission State Machine",
    diff: "easy",
    desc: "Implement `Notifier` state machine (`state = 'default'`, `request(choice)` transitions once to `'granted'` or `'denied'`, ignoring subsequent requests) and display `n.state` in `#output`.",
    expected: "Granting then attempting deny keeps state 'granted'.",
    html: `<div id="output"></div>`,
    starterJs: `function createNotifier() {
  // TODO: Return { get state(), request(decision) } preventing re-prompt once decided
  
}

const notifier = createNotifier();
notifier.request("granted");
notifier.request("denied");
document.querySelector("#output").textContent = notifier.state;`,
    domTests: [
      {
        name: "Locks decision after first request",
        expectedOutput: "granted",
        testCode: `__eq(__out(), "granted");`,
      },
      {
        name: "Denied locks against later grant",
        isHidden: true,
        expectedOutput: "denied",
        testCode: `
          const n2 = createNotifier();
          n2.request("denied");
          n2.request("granted");
          __eq(n2.state, "denied");
          __actualResult = n2.state;
        `,
      },
    ],
  },
  {
    title: "Navigator Online/Offline Sync Queue",
    diff: "medium",
    desc: "Build `createSyncQueue()` that queues payloads while `isOnline === false` and flushes them FIFO when `window` receives `'online'` (or `setOnline(true)`), rendering flushed items in `#output`.",
    expected: "Actions queued offline flush in order when coming online.",
    html: `<div id="output"></div>`,
    starterJs: `function createSyncQueue() {
  let online = false;
  const pending = [];
  const flushed = [];
  // TODO: Return { send(item), setOnline(bool), getFlushed() }
  
}

const sync = createSyncQueue();
sync.send("m1");
sync.send("m2");
sync.setOnline(true);
document.querySelector("#output").textContent = sync.getFlushed().join(" ");`,
    domTests: [
      {
        name: "Flushes m1 m2 when online",
        expectedOutput: "m1 m2",
        testCode: `__eq(__out(), "m1 m2");`,
      },
      {
        name: "Stays empty while offline",
        isHidden: true,
        expectedOutput: "0 -> 1",
        testCode: `
          const s = createSyncQueue();
          s.send("x");
          const before = s.getFlushed().length;
          s.setOnline(true);
          const after = s.getFlushed().length;
          __eq(before, 0);
          __eq(after, 1);
          __actualResult = before + " -> " + after;
        `,
      },
    ],
  },
  {
    title: "Canvas Bounding Box Hit-Testing",
    diff: "easy",
    desc: "Draw a filled rectangle `(10, 10, 50, 40)` on `<canvas id=\"cv\">` and implement `hitTest(px, py)` returning `'HIT'` if inside inclusive bounds else `'MISS'`.",
    expected: "(35, 25) -> HIT; (65, 25) -> MISS.",
    html: `<canvas id="cv" width="120" height="80"></canvas><div id="output"></div>`,
    starterJs: `const canvas = document.querySelector("#cv");
const ctx = canvas.getContext("2d");
ctx.fillStyle = "#f59e0b";
ctx.fillRect(10, 10, 50, 40);

function hitTest(px, py) {
  // TODO: Return "HIT" if inside rect (x:10..60, y:10..50) else "MISS"
  
}

document.querySelector("#output").textContent = hitTest(35, 25);`,
    domTests: [
      {
        name: "Point inside rectangle hits",
        expectedOutput: "HIT",
        testCode: `__eq(__out(), "HIT");`,
      },
      {
        name: "Point outside misses",
        isHidden: true,
        expectedOutput: "MISS",
        testCode: `__eq(hitTest(65, 25), "MISS");`,
      },
    ],
  },
  {
    title: "DOMRect Overlap / Viewport Intersection",
    diff: "easy",
    desc: "Implement `rectsOverlap(r1, r2)` checking if two `{ left, right, top, bottom }` DOMRects overlap (including checking real `#box1.getBoundingClientRect()` vs `#box2.getBoundingClientRect()`).",
    expected: "Overlapping boxes return true; separated boxes return false.",
    html: `<div id="box1" style="position:absolute;left:0;top:0;width:50px;height:50px;"></div>
<div id="box2" style="position:absolute;left:25px;top:25px;width:50px;height:50px;"></div>
<div id="output"></div>`,
    starterJs: `function rectsOverlap(r1, r2) {
  // TODO: Return boolean whether two DOMRects overlap
  
}

const b1 = document.querySelector("#box1").getBoundingClientRect();
const b2 = document.querySelector("#box2").getBoundingClientRect();
document.querySelector("#output").textContent = String(rectsOverlap(b1, b2));`,
    domTests: [
      {
        name: "Overlapping #box1 and #box2 return true",
        expectedOutput: "true",
        testCode: `__eq(__out(), "true");`,
      },
      {
        name: "Separated rects return false",
        isHidden: true,
        expectedOutput: "false",
        testCode: `
          const res = rectsOverlap(
            { left: 0, right: 10, top: 0, bottom: 10 },
            { left: 20, right: 30, top: 20, bottom: 30 }
          );
          __eq(String(res), "false");
          __actualResult = "false";
        `,
      },
    ],
  },
  {
    title: "Structured Clone Transferable Message Size",
    diff: "easy",
    desc: "Implement `safeClone(msg)` using `structuredClone(msg)`: return cloned object on valid plain data, or `'DataCloneError'` when `structuredClone` throws on functions/DOM nodes.",
    expected: "Plain object succeeds; object with function returns 'DataCloneError'.",
    html: `<div id="output"></div>`,
    starterJs: `function safeClone(msg) {
  // TODO: Use structuredClone(msg) inside try/catch returning "DataCloneError" on error
  
}

const ok = safeClone({ user: "Alice" });
const bad = safeClone({ fn: () => {} });
document.querySelector("#output").textContent = (ok?.user === "Alice" ? "OK" : "ERR") + " " + bad;`,
    domTests: [
      {
        name: "Clones plain object and catches function error",
        expectedOutput: "OK DataCloneError",
        testCode: `__eq(__out(), "OK DataCloneError");`,
      },
      {
        name: "Deep clone creates distinct object reference",
        isHidden: true,
        expectedOutput: "distinct",
        testCode: `
          const src = { nested: { v: 1 } };
          const copy = safeClone(src);
          __assert(copy !== src && copy.nested !== src.nested && copy.nested.v === 1);
          __actualResult = "distinct";
        `,
      },
    ],
  },
  {
    title: "AbortSignal.any / Combined Cancellation",
    diff: "medium",
    desc: "Combine `userController.signal` and `timeoutController.signal` with `AbortSignal.any(...)` and record abort reason into `#output` when `#cancel-btn` or timeout aborts.",
    expected: "Aborting either signal triggers abort on the combined signal.",
    html: `<button id="cancel-btn">Cancel</button><div id="output">ACTIVE</div>`,
    starterJs: `const userCtrl = new AbortController();
const autoCtrl = new AbortController();
// TODO: Combine signals with AbortSignal.any([userCtrl.signal, autoCtrl.signal]) and update #output on abort

document.querySelector("#cancel-btn").addEventListener("click", () => userCtrl.abort("user"));`,
    domTests: [
      {
        name: "Clicking #cancel-btn aborts combined signal",
        inputLabel: "Click #cancel-btn",
        expectedOutput: "ABORTED:user",
        testCode: `
          __click("#cancel-btn");
          __eq(__out(), "ABORTED:user");
        `,
      },
      {
        name: "Second controller abort also fires",
        isHidden: true,
        expectedOutput: "ABORTED:timeout",
        testCode: `
          autoCtrl.abort("timeout");
          __eq(__out(), "ABORTED:timeout");
        `,
      },
    ],
  },
  {
    title: "Service Worker Cache-First Strategy",
    diff: "medium",
    desc: "Implement `cacheFirst(url, fetcher)` using an in-memory `Map` cache: on miss fetch & store `'network:' + val`, on repeat hit return `'cache:' + val` without calling `fetcher` again.",
    expected: "First request returns network:data1; second returns cache:data1.",
    html: `<div id="output"></div>`,
    starterJs: `const cache = new Map();
async function cacheFirst(url, fetcher) {
  // TODO: Cache-first lookup storing result in cache Map
  
}

(async () => {
  const r1 = await cacheFirst("/api/1", async () => "data1");
  const r2 = await cacheFirst("/api/1", async () => "data1");
  document.querySelector("#output").textContent = r1 + " " + r2;
})();`,
    domTests: [
      {
        name: "Returns network then cache on repeat URL",
        expectedOutput: "network:data1 cache:data1",
        testCode: `await __tick(30); __eq(__out(), "network:data1 cache:data1");`,
      },
      {
        name: "Does not invoke fetcher on cache hit",
        isHidden: true,
        expectedOutput: "1 call",
        testCode: `
          let calls = 0;
          await cacheFirst("/api/x", async () => { calls++; return "v"; });
          await cacheFirst("/api/x", async () => { calls++; return "v"; });
          __eq(calls, 1);
          __actualResult = "1 call";
        `,
      },
    ],
  },
  {
    title: "Web Worker Message Protocol Router",
    diff: "easy",
    desc: "Implement `handleWorkerMessage({ id, type, payload })` supporting `'SUM'` and `'MAX'` over numeric array `payload`, returning `{ id, result }`, and render result JSON in `#output`.",
    expected: '{ id: 1, type: "SUM", payload: [2,4,6] } -> {"id":1,"result":12}.',
    html: `<div id="output"></div>`,
    starterJs: `function handleWorkerMessage(msg) {
  // TODO: Handle SUM and MAX message types returning { id: msg.id, result }
  
}

document.querySelector("#output").textContent = JSON.stringify(handleWorkerMessage({ id: 1, type: "SUM", payload: [2, 4, 6] }));`,
    domTests: [
      {
        name: "SUM worker message",
        expectedOutput: `{"id":1,"result":12}`,
        testCode: `__eq(JSON.stringify(JSON.parse(__out())), '{"id":1,"result":12}');`,
      },
      {
        name: "MAX worker message",
        isHidden: true,
        expectedOutput: `{"id":2,"result":9}`,
        testCode: `
          const res = JSON.stringify(handleWorkerMessage({ id: 2, type: "MAX", payload: [3, 9, 1] }));
          __eq(res, '{"id":2,"result":9}');
          __actualResult = res;
        `,
      },
    ],
  },
];

// ── CATEGORY 28: Browser Storage & Cookies (IDs 626–640, 15 Questions) ──
export const cat28Dom: DomQuestionSeed[] = [
  {
    title: "LocalStorage JSON Wrapper (get/set/remove)",
    diff: "easy",
    desc: "Implement `store.set(k, v)`, `store.get(k, fallback)`, and `store.remove(k)` backed by real `window.localStorage` JSON serialization.",
    expected: "Stores and retrieves parsed objects/strings cleanly with fallback.",
    html: `<div id="output"></div>`,
    starterJs: `const store = {
  // TODO: Implement set(k, v), get(k, fallback), remove(k) using localStorage
  
};

store.set("theme", { mode: "dark" });
document.querySelector("#output").textContent = store.get("theme", { mode: "light" }).mode;`,
    domTests: [
      {
        name: "Reads saved JSON from localStorage",
        expectedOutput: "dark",
        testCode: `
          __eq(__out(), "dark");
          __assert(localStorage.getItem("theme")?.includes("dark"), "Must persist in real localStorage");
        `,
      },
      {
        name: "Returns fallback after remove or missing key",
        isHidden: true,
        expectedOutput: "light",
        testCode: `
          store.remove("theme");
          const val = store.get("theme", { mode: "light" }).mode;
          __eq(val, "light");
          __actualResult = val;
        `,
      },
    ],
  },
  {
    title: "Storage With Expiration TTL",
    diff: "medium",
    desc: "Implement `setWithTTL(k, v, ttlMs, now)` and `getWithTTL(k, now)` over `localStorage` so expired keys are deleted and return `null`.",
    expected: "Returns 'abc' before TTL expiry and null after expiry.",
    html: `<div id="output"></div>`,
    starterJs: `function setWithTTL(k, v, ttlMs, now = Date.now()) {
  // TODO: Store { v, exp: now + ttlMs } in localStorage
  
}

function getWithTTL(k, now = Date.now()) {
  // TODO: Return v if not expired, else removeItem(k) and return null
  
}

setWithTTL("token", "abc", 1000, 0);
document.querySelector("#output").textContent = String(getWithTTL("token", 500)) + "\\n" + String(getWithTTL("token", 1500));`,
    domTests: [
      {
        name: "Valid before TTL and null after",
        expectedOutput: "abc\nnull",
        testCode: `__eq(__out(), "abc\\nnull");`,
      },
      {
        name: "Deletes expired entry from localStorage",
        isHidden: true,
        expectedOutput: "deleted",
        testCode: `
          __eq(localStorage.getItem("token"), null);
          __actualResult = "deleted";
        `,
      },
    ],
  },
  {
    title: "Parse document.cookie String Into Object",
    diff: "easy",
    desc: "Set `document.cookie = 'session=xyz'` and `'lang=en%20US'`, then implement `parseCookies()` decoding `document.cookie` into a key-value object and printing JSON in `#output`.",
    expected: '{"session":"xyz","lang":"en US"}',
    html: `<div id="output"></div>`,
    starterJs: `document.cookie = "session=xyz";
document.cookie = "lang=en%20US";

function parseCookies() {
  // TODO: Parse document.cookie using decodeURIComponent
  
}

document.querySelector("#output").textContent = JSON.stringify(parseCookies());`,
    domTests: [
      {
        name: "Parses real document.cookie",
        expectedOutput: `{"session":"xyz","lang":"en US"}`,
        testCode: `__eq(JSON.stringify(JSON.parse(__out())), '{"session":"xyz","lang":"en US"}');`,
      },
      {
        name: "Handles newly added cookie",
        isHidden: true,
        expectedOutput: "dark",
        testCode: `
          document.cookie = "ui=dark";
          __eq(parseCookies().ui, "dark");
          __actualResult = "dark";
        `,
      },
    ],
  },
  {
    title: "Serialize Cookie With Flags (Path, Max-Age, SameSite)",
    diff: "easy",
    desc: "Implement `buildCookieString({ name, value, maxAge, sameSite, httpOnly })` outputting `'name=value; Path=/; Max-Age=...; SameSite=...; HttpOnly'` when flagged.",
    expected: "sid=123; Path=/; Max-Age=3600; SameSite=Lax; HttpOnly",
    html: `<div id="output"></div>`,
    starterJs: `function buildCookieString({ name, value, maxAge, sameSite, httpOnly }) {
  // TODO: Format Set-Cookie attribute string
  
}

document.querySelector("#output").textContent = buildCookieString({
  name: "sid", value: "123", maxAge: 3600, sameSite: "Lax", httpOnly: true
});`,
    domTests: [
      {
        name: "Builds full Set-Cookie string",
        expectedOutput: "sid=123; Path=/; Max-Age=3600; SameSite=Lax; HttpOnly",
        testCode: `__eq(__out(), "sid=123; Path=/; Max-Age=3600; SameSite=Lax; HttpOnly");`,
      },
      {
        name: "Omits HttpOnly when false",
        isHidden: true,
        expectedOutput: "theme=dark; Path=/; Max-Age=60; SameSite=Strict",
        testCode: `
          const c = buildCookieString({ name: "theme", value: "dark", maxAge: 60, sameSite: "Strict", httpOnly: false });
          __eq(c, "theme=dark; Path=/; Max-Age=60; SameSite=Strict");
          __actualResult = c;
        `,
      },
    ],
  },
  {
    title: "Delete Cookie via Max-Age=0",
    diff: "easy",
    desc: "Set `document.cookie = 'auth_token=abc'`, then implement `deleteCookie(name)` writing `name + '=; Path=/; Max-Age=0'` so `'auth_token'` disappears from `document.cookie`.",
    expected: "deleteCookie('auth_token') removes auth_token from document.cookie.",
    html: `<div id="output"></div>`,
    starterJs: `document.cookie = "auth_token=abc";
document.cookie = "keep=1";

function deleteCookie(name) {
  // TODO: Expire cookie via Max-Age=0
  
}

deleteCookie("auth_token");
document.querySelector("#output").textContent = document.cookie;`,
    domTests: [
      {
        name: "auth_token expired and keep=1 preserved",
        expectedOutput: "keep=1",
        testCode: `
          __assert(!document.cookie.includes("auth_token="), "auth_token should be deleted");
          __assert(document.cookie.includes("keep=1"), "keep=1 should remain");
          __actualResult = document.cookie.trim();
        `,
      },
      {
        name: "Deleting missing cookie does not throw",
        isHidden: true,
        expectedOutput: "ok",
        testCode: `deleteCookie("none"); __actualResult = "ok";`,
      },
    ],
  },
  {
    title: "Storage Quota Enforcement Simulator (5MB Cap)",
    diff: "medium",
    desc: "Implement `createBoundedStorage(maxBytes)` enforcing UTF-16 byte cap (`(k.length + v.length) * 2`) and throwing `new DOMException('Quota exceeded', 'QuotaExceededError')` when exceeded.",
    expected: "Rejects write exceeding maxBytes keeping previous state untouched.",
    html: `<div id="output"></div>`,
    starterJs: `function createBoundedStorage(maxBytes) {
  // TODO: Enforce total UTF-16 byte size across stored key+value pairs
  
}

const mem = createBoundedStorage(10);
mem.set("a", "12"); // (1+2)*2 = 6 bytes
let status = "OK";
try { mem.set("b", "1234"); } catch (e) { status = e.name; }
document.querySelector("#output").textContent = status + ":" + mem.usedBytes();`,
    domTests: [
      {
        name: "Throws QuotaExceededError on overflow",
        expectedOutput: "QuotaExceededError:6",
        testCode: `__eq(__out(), "QuotaExceededError:6");`,
      },
      {
        name: "Allows write within remaining budget",
        isHidden: true,
        expectedOutput: "10",
        testCode: `mem.set("b", "1"); __eq(mem.usedBytes(), 10);`,
      },
    ],
  },
  {
    title: "SessionStorage vs LocalStorage Tab Isolation",
    diff: "easy",
    desc: "Store `'shared'` in `localStorage` and `'tabOnly'` in `sessionStorage`, verifying both keys exist on their respective Web Storage objects (`#output`).",
    expected: "localStorage has 'shared' and sessionStorage has 'tabOnly'.",
    html: `<div id="output"></div>`,
    starterJs: `// TODO: Write 'theme'='dark' to localStorage and 'draft'='hello' to sessionStorage, then summarize in #output

`,
    domTests: [
      {
        name: "Uses distinct localStorage and sessionStorage",
        expectedOutput: "dark / hello",
        testCode: `
          const ls = localStorage.getItem("theme");
          const ss = sessionStorage.getItem("draft");
          __eq(ls, "dark");
          __eq(ss, "hello");
          __actualResult = ls + " / " + ss;
        `,
      },
      {
        name: "Keys are isolated across storages",
        isHidden: true,
        expectedOutput: "isolated",
        testCode: `
          __eq(localStorage.getItem("draft"), null);
          __eq(sessionStorage.getItem("theme"), null);
          __actualResult = "isolated";
        `,
      },
    ],
  },
  {
    title: "Migrate Schema Version in Storage",
    diff: "medium",
    desc: "Seed `localStorage.setItem('user', JSON.stringify({ fullName: 'Rohit Singh' }))`. Implement `loadUser()` upgrading legacy v1 shape to `{ first: 'Rohit', last: 'Singh', v: 2 }` and saving back.",
    expected: '{"first":"Rohit","last":"Singh","v":2}',
    html: `<div id="output"></div>`,
    starterJs: `localStorage.setItem("user", JSON.stringify({ fullName: "Rohit Singh" }));

function loadUser() {
  // TODO: Migrate v1 -> v2 and persist back in localStorage
  
}

document.querySelector("#output").textContent = JSON.stringify(loadUser());`,
    domTests: [
      {
        name: "Migrates v1 user and persists v2",
        expectedOutput: `{"first":"Rohit","last":"Singh","v":2}`,
        testCode: `
          __eq(JSON.stringify(JSON.parse(__out())), '{"first":"Rohit","last":"Singh","v":2}');
          __eq(JSON.parse(localStorage.getItem("user")).v, 2);
        `,
      },
      {
        name: "Preserves already-migrated v2 record",
        isHidden: true,
        expectedOutput: "Maya",
        testCode: `
          localStorage.setItem("user", JSON.stringify({ first: "Maya", last: "Lin", v: 2 }));
          __eq(loadUser().first, "Maya");
          __actualResult = "Maya";
        `,
      },
    ],
  },
  {
    title: "Storage Event Diff Listener Simulation",
    diff: "easy",
    desc: "Implement `writeTracked(key, val, onChange)` backed by `localStorage` that invokes `onChange({ key, oldValue, newValue })` ONLY when `newValue !== oldValue`.",
    expected: "SET x=1, SET x=1 (no-op), SET x=2 emits 'x:null->1 x:1->2'.",
    html: `<div id="output"></div>`,
    starterJs: `const log = [];
function writeTracked(key, val, onChange) {
  // TODO: Call onChange only if localStorage value actually changes
  
}

const record = (e) => log.push(\`\${e.key}:\${e.oldValue}->\${e.newValue}\`);
writeTracked("x", "1", record);
writeTracked("x", "1", record);
writeTracked("x", "2", record);
document.querySelector("#output").textContent = log.join(" ");`,
    domTests: [
      {
        name: "Emits only real diffs",
        expectedOutput: "x:null->1 x:1->2",
        testCode: `__eq(__out(), "x:null->1 x:1->2");`,
      },
      {
        name: "Duplicate write ignored",
        isHidden: true,
        expectedOutput: "2 events",
        testCode: `__eq(__out().split(" ").length, 2); __actualResult = "2 events";`,
      },
    ],
  },
  {
    title: "Namespace-Prefixed Storage Helper",
    diff: "easy",
    desc: "Implement `nsClear(prefix)` clearing ONLY `localStorage` keys starting with `prefix` (`'app_v1:'`) while preserving unrelated keys like `'otherKey'`.",
    expected: "Clears prefixed keys only; 'otherKey' stays in localStorage.",
    html: `<div id="output"></div>`,
    starterJs: `localStorage.setItem("app_v1:token", "123");
localStorage.setItem("app_v1:user", "sam");
localStorage.setItem("otherKey", "keep");

function nsClear(prefix) {
  // TODO: Remove only localStorage keys starting with prefix
  
}

nsClear("app_v1:");
document.querySelector("#output").textContent = localStorage.getItem("otherKey") || "";`,
    domTests: [
      {
        name: "Preserves non-prefixed keys & removes prefixed",
        expectedOutput: "keep",
        testCode: `
          __eq(localStorage.getItem("otherKey"), "keep");
          __eq(localStorage.getItem("app_v1:token"), null);
          __eq(localStorage.getItem("app_v1:user"), null);
        `,
      },
      {
        name: "Only 1 key left in localStorage",
        isHidden: true,
        expectedOutput: "1",
        testCode: `__eq(localStorage.length, 1);`,
      },
    ],
  },
  {
    title: "Cookie Consent Filter (Essential vs Analytics)",
    diff: "easy",
    desc: "Implement `applyCookies(cookies, consented)` setting `document.cookie` ONLY for items whose `category === 'essential'` or in `consented` Set.",
    expected: "Only 'sid' is written when consent only includes 'essential'.",
    html: `<div id="output"></div>`,
    starterJs: `function applyCookies(cookies, consented) {
  // TODO: Write allowed cookies to document.cookie
  
}

applyCookies(
  [{ name: "sid", val: "1", category: "essential" }, { name: "ga", val: "2", category: "analytics" }],
  new Set(["essential"])
);
document.querySelector("#output").textContent = document.cookie;`,
    domTests: [
      {
        name: "Blocks non-consented analytics cookie",
        expectedOutput: "sid=1",
        testCode: `
          __assert(document.cookie.includes("sid=1"), "Expected sid=1");
          __assert(!document.cookie.includes("ga=2"), "Analytics must be blocked without consent");
          __actualResult = "sid=1";
        `,
      },
      {
        name: "Allows analytics once consented",
        isHidden: true,
        expectedOutput: "ga allowed",
        testCode: `
          applyCookies([{ name: "ga", val: "2", category: "analytics" }], new Set(["essential", "analytics"]));
          __assert(document.cookie.includes("ga=2"));
          __actualResult = "ga allowed";
        `,
      },
    ],
  },
  {
    title: "IndexedDB Object Store CRUD Simulation",
    diff: "medium",
    desc: "Implement a Promise-based `Store` supporting `put({ id, name })`, `get(id)`, `delete(id)`, and `getAll()` sorted by `id` ascending.",
    expected: "PUT(2,Bob), PUT(1,Alice), DELETE(2), GET(1) -> 'Alice'.",
    html: `<div id="output"></div>`,
    starterJs: `function createStore() {
  // TODO: Return async { put, get, delete, getAll } keyed by 'id'
  
}

(async () => {
  const db = createStore();
  await db.put({ id: 2, name: "Bob" });
  await db.put({ id: 1, name: "Alice" });
  await db.delete(2);
  const rec = await db.get(1);
  document.querySelector("#output").textContent = rec?.name || "";
})();`,
    domTests: [
      {
        name: "Async CRUD store puts, deletes, and retrieves Alice",
        expectedOutput: "Alice",
        testCode: `await __tick(30); __eq(__out(), "Alice");`,
      },
      {
        name: "getAll returns records sorted ascending by id",
        isHidden: true,
        expectedOutput: "1,3",
        testCode: `
          const db2 = createStore();
          await db2.put({ id: 3, name: "C" });
          await db2.put({ id: 1, name: "A" });
          const all = await db2.getAll();
          const ids = all.map(x => x.id).join(",");
          __eq(ids, "1,3");
          __actualResult = ids;
        `,
      },
    ],
  },
  {
    title: "IndexedDB Secondary Index Lookup",
    diff: "medium",
    desc: "Index `[ { id: 1, name: 'A', role: 'user' }, { id: 2, name: 'B', role: 'admin' }, { id: 3, name: 'C', role: 'admin' } ]` by `role` and implement `queryByRole(role)` returning matching names space-separated.",
    expected: "queryByRole('admin') returns 'B C'.",
    html: `<div id="output"></div>`,
    starterJs: `const records = [
  { id: 1, name: "A", role: "user" },
  { id: 2, name: "B", role: "admin" },
  { id: 3, name: "C", role: "admin" },
];
// TODO: Build Map index by role and implement queryByRole(role)
function queryByRole(role) {
  
}

document.querySelector("#output").textContent = queryByRole("admin");`,
    domTests: [
      {
        name: "Queries admin records via index",
        expectedOutput: "B C",
        testCode: `__eq(__out(), "B C");`,
      },
      {
        name: "Queries user role & missing role",
        isHidden: true,
        expectedOutput: "A / ",
        testCode: `
          __eq(queryByRole("user"), "A");
          __eq(queryByRole("guest"), "");
          __actualResult = "A / ";
        `,
      },
    ],
  },
  {
    title: "Safe JSON Parse With Corrupt Storage Recovery",
    diff: "easy",
    desc: "Set `localStorage.setItem('prefs', '{corrupt')` and implement `readSafePrefs()` returning `{}` (while clearing/repairing corrupt storage) instead of throwing `SyntaxError`.",
    expected: "Returns {} safely on corrupt localStorage JSON.",
    html: `<div id="output"></div>`,
    starterJs: `localStorage.setItem("prefs", "{corrupt");
function readSafePrefs() {
  // TODO: Parse localStorage 'prefs' safely, recovering {} on SyntaxError
  
}

document.querySelector("#output").textContent = JSON.stringify(readSafePrefs());`,
    domTests: [
      {
        name: "Recovers safely from corrupt JSON",
        expectedOutput: "{}",
        testCode: `__eq(__out(), "{}");`,
      },
      {
        name: "Reads valid JSON normally",
        isHidden: true,
        expectedOutput: `{"ok":true}`,
        testCode: `
          localStorage.setItem("prefs", '{"ok":true}');
          __eq(JSON.stringify(readSafePrefs()), '{"ok":true}');
          __actualResult = '{"ok":true}';
        `,
      },
    ],
  },
  {
    title: "LRU Eviction When LocalStorage Is Full",
    diff: "hard",
    desc: "Implement `createLruStorage(capacity)` backed by `Map` (plus mirroring active keys into `localStorage`) so `get(k)` refreshes recency and `set(k, v)` evicts the least-recently-used key when exceeding `capacity`.",
    expected: "Cap 2: set(a), set(b), get(a), set(c) keeps keys 'a c'.",
    html: `<div id="output"></div>`,
    starterJs: `function createLruStorage(capacity) {
  // TODO: Return { set(k, v), get(k), keys() } with LRU eviction + localStorage sync
  
}

const lru = createLruStorage(2);
lru.set("a", 1);
lru.set("b", 2);
lru.get("a");
lru.set("c", 3);
document.querySelector("#output").textContent = lru.keys().join(" ");`,
    domTests: [
      {
        name: "Evicts b after get(a) and set(c)",
        expectedOutput: "a c",
        testCode: `__eq(__out(), "a c");`,
      },
      {
        name: "get(missing) returns undefined",
        isHidden: true,
        expectedOutput: "undefined",
        testCode: `__eq(String(lru.get("b")), "undefined");`,
      },
    ],
  },
];
