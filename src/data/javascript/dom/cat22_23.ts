import type { DomQuestionSeed } from "./types";

// ── CATEGORY 22: DOM Selection & Traversal (IDs 496–515, 20 Questions) ──
export const cat22Dom: DomQuestionSeed[] = [
  {
    title: "Simulate querySelector by ID (#id)",
    diff: "easy",
    desc: "Inspect index.html. Implement `findTagById(id)` using `document.querySelector` to return the lowercase tag name (e.g. 'section') of the matching element, or 'null' if not found.",
    expected: "findTagById('hero') returns 'section' and #output displays 'section'.",
    html: `<div id="app">
  <section id="hero" class="banner">Welcome Section</section>
  <article id="news" class="card">Latest Article</article>
</div>
<div id="output"></div>`,
    starterJs: `function findTagById(id) {
  // TODO: Use document.querySelector("#" + id) and return el.tagName.toLowerCase() or "null"
  
}

document.querySelector("#output").textContent = String(findTagById("hero"));`,
    domTests: [
      {
        name: "Find #hero element",
        inputLabel: "findTagById('hero')",
        expectedOutput: "section",
        testCode: `
          __assert(typeof findTagById === "function", "Define findTagById(id)");
          __eq(findTagById("hero"), "section", "findTagById('hero')");
          __eq(__out(), "section", "#output text");
        `,
      },
      {
        name: "Missing & other ID lookup",
        inputLabel: "findTagById('news') and findTagById('missing')",
        expectedOutput: "article / null",
        isHidden: true,
        testCode: `
          __eq(findTagById("news"), "article", "findTagById('news')");
          __eq(findTagById("does-not-exist"), "null", "missing id");
          __actualResult = findTagById("news") + " / " + findTagById("does-not-exist");
        `,
      },
    ],
    hints: ["Use `const el = document.querySelector('#' + id); return el ? el.tagName.toLowerCase() : 'null';`."],
  },
  {
    title: "Simulate querySelectorAll by Class Name",
    diff: "easy",
    desc: "Implement `getCardTags()` using `document.querySelectorAll('.card')` to return lowercase tag names joined by spaces (or 'NONE').",
    expected: "Returns 'article aside' and writes it to #output.",
    html: `<div id="app">
  <article class="card">Card 1</article>
  <p class="text">Plain paragraph</p>
  <aside class="card dark">Card 2</aside>
</div>
<div id="output"></div>`,
    starterJs: `function getCardTags() {
  // TODO: Select all ".card" elements and return lowercase tag names joined by " "
  
}

document.querySelector("#output").textContent = getCardTags();`,
    domTests: [
      {
        name: "Collect .card tags",
        expectedOutput: "article aside",
        testCode: `
          __assert(typeof getCardTags === "function", "Define getCardTags()");
          __eq(getCardTags(), "article aside");
          __eq(__out(), "article aside");
        `,
      },
      {
        name: "Updates dynamically with new .card",
        isHidden: true,
        expectedOutput: "article aside section",
        testCode: `
          const extra = document.createElement("section");
          extra.className = "card";
          document.querySelector("#app").appendChild(extra);
          const res = getCardTags();
          __eq(res, "article aside section");
          __actualResult = res;
        `,
      },
    ],
    hints: ["Use `[...document.querySelectorAll('.card')].map(el => el.tagName.toLowerCase()).join(' ') || 'NONE'`."],
  },
  {
    title: "Simulate getElementsByTagName",
    diff: "easy",
    desc: "Implement `countTag(tagName)` using `document.getElementsByTagName(tagName)` to return the count of matching elements in the document.",
    expected: "countTag('li') returns 2 and displays '2' in #output.",
    html: `<ul id="list">
  <li>Item 1</li>
  <li>Item 2</li>
  <span>Not an li</span>
</ul>
<div id="output"></div>`,
    starterJs: `function countTag(tagName) {
  // TODO: Return document.getElementsByTagName(tagName).length
  
}

document.querySelector("#output").textContent = String(countTag("li"));`,
    domTests: [
      {
        name: "Count <li> elements",
        expectedOutput: "2",
        testCode: `
          __eq(countTag("li"), 2);
          __eq(__out(), "2");
        `,
      },
      {
        name: "Case-insensitive & span count",
        isHidden: true,
        expectedOutput: "2 / 1",
        testCode: `
          __eq(countTag("LI"), 2);
          __eq(countTag("span"), 1);
          __actualResult = countTag("LI") + " / " + countTag("span");
        `,
      },
    ],
  },
  {
    title: "Parent Element Lookup (parentElement)",
    diff: "easy",
    desc: "Implement `getParentTag(id)` returning the lowercase tag name of `#id`'s `parentElement` (or 'null' if none).",
    expected: "getParentTag('btn') returns 'form'.",
    html: `<form id="signup">
  <button id="btn" type="button">Submit</button>
</form>
<div id="output"></div>`,
    starterJs: `function getParentTag(id) {
  // TODO: Find #id and return its parentElement.tagName.toLowerCase()
  
}

document.querySelector("#output").textContent = getParentTag("btn");`,
    domTests: [
      {
        name: "Parent of #btn",
        expectedOutput: "form",
        testCode: `
          __eq(getParentTag("btn"), "form");
          __eq(__out(), "form");
        `,
      },
      {
        name: "Parent of #signup",
        isHidden: true,
        expectedOutput: "body",
        testCode: `
          __eq(getParentTag("signup"), "body");
          __eq(getParentTag("missing"), "null");
          __actualResult = getParentTag("signup");
        `,
      },
    ],
  },
  {
    title: "Closest Ancestor Matching Class (.closest)",
    diff: "medium",
    desc: "Implement `findClosestTag(id, className)` using `el.closest('.' + className)` returning the lowercase tag name of the matching ancestor (or 'null').",
    expected: "findClosestTag('item', 'modal') returns 'div'.",
    html: `<div class="modal">
  <ul>
    <li id="item">Modal Option</li>
  </ul>
</div>
<div id="output"></div>`,
    starterJs: `function findClosestTag(id, className) {
  // TODO: Use document.getElementById(id)?.closest("." + className)
  
}

document.querySelector("#output").textContent = findClosestTag("item", "modal");`,
    domTests: [
      {
        name: "Find .modal from #item",
        expectedOutput: "div",
        testCode: `
          __eq(findClosestTag("item", "modal"), "div");
          __eq(__out(), "div");
        `,
      },
      {
        name: "Non-existent ancestor class",
        isHidden: true,
        expectedOutput: "null",
        testCode: `
          __eq(findClosestTag("item", "drawer"), "null");
          __actualResult = findClosestTag("item", "drawer");
        `,
      },
    ],
  },
  {
    title: "Next & Previous Element Sibling",
    diff: "easy",
    desc: "Implement `getSiblingIds(id)` using `previousElementSibling` and `nextElementSibling`, returning `'<prevId> <nextId>'` (using 'null' if absent).",
    expected: "getSiblingIds('b') returns 'a c'.",
    html: `<ul id="tabs">
  <li id="a">First</li>
  <li id="b">Second</li>
  <li id="c">Third</li>
</ul>
<div id="output"></div>`,
    starterJs: `function getSiblingIds(id) {
  // TODO: Return "<prevId> <nextId>" using previousElementSibling & nextElementSibling
  
}

document.querySelector("#output").textContent = getSiblingIds("b");`,
    domTests: [
      {
        name: "Middle sibling #b",
        expectedOutput: "a c",
        testCode: `
          __eq(getSiblingIds("b"), "a c");
          __eq(__out(), "a c");
        `,
      },
      {
        name: "Edge siblings #a and #c",
        isHidden: true,
        expectedOutput: "null b | b null",
        testCode: `
          __eq(getSiblingIds("a"), "null b");
          __eq(getSiblingIds("c"), "b null");
          __actualResult = getSiblingIds("a") + " | " + getSiblingIds("c");
        `,
      },
    ],
  },
  {
    title: "Count Element Children vs All Descendants",
    diff: "easy",
    desc: "Implement `countChildrenAndDescendants(selector)` returning `'<directChildren> <totalDescendants>'` using `.children.length` and `.querySelectorAll('*').length`.",
    expected: "Returns '2 3' for #container.",
    html: `<div id="container">
  <p><span>Nested</span></p>
  <p>Direct</p>
</div>
<div id="output"></div>`,
    starterJs: `function countChildrenAndDescendants(selector) {
  // TODO: Return "<el.children.length> <el.querySelectorAll('*').length>"
  
}

document.querySelector("#output").textContent = countChildrenAndDescendants("#container");`,
    domTests: [
      {
        name: "Count children vs descendants on #container",
        expectedOutput: "2 3",
        testCode: `
          __eq(countChildrenAndDescendants("#container"), "2 3");
          __eq(__out(), "2 3");
        `,
      },
      {
        name: "Dynamic child insertion updates counts",
        isHidden: true,
        expectedOutput: "3 4",
        testCode: `
          const p = document.createElement("p");
          document.querySelector("#container").appendChild(p);
          const res = countChildrenAndDescendants("#container");
          __eq(res, "3 4");
          __actualResult = res;
        `,
      },
    ],
  },
  {
    title: "First & Last Element Child",
    diff: "easy",
    desc: "Implement `getEdgeChildIds(selector)` using `firstElementChild` and `lastElementChild`, returning `'<firstId> <lastId>'`.",
    expected: "Returns 'first last' for #menu.",
    html: `<nav id="menu">
  <a id="first">Home</a>
  <a id="mid">Docs</a>
  <a id="last">Contact</a>
</nav>
<div id="output"></div>`,
    starterJs: `function getEdgeChildIds(selector) {
  // TODO: Return "<firstElementChild.id> <lastElementChild.id>"
  
}

document.querySelector("#output").textContent = getEdgeChildIds("#menu");`,
    domTests: [
      {
        name: "First and last child of #menu",
        expectedOutput: "first last",
        testCode: `
          __eq(getEdgeChildIds("#menu"), "first last");
          __eq(__out(), "first last");
        `,
      },
      {
        name: "After adding new last item",
        isHidden: true,
        expectedOutput: "first new-last",
        testCode: `
          const a = document.createElement("a");
          a.id = "new-last";
          document.querySelector("#menu").appendChild(a);
          const res = getEdgeChildIds("#menu");
          __eq(res, "first new-last");
          __actualResult = res;
        `,
      },
    ],
  },
  {
    title: "Check Node Containment (parent.contains(child))",
    diff: "medium",
    desc: "Implement `isInside(containerSelector, targetSelector)` using `container.contains(target)` returning boolean true/false.",
    expected: "isInside('#nav', '#btn') is true; isInside('#sidebar', '#btn') is false.",
    html: `<div id="root">
  <nav id="nav"><button id="btn">Go</button></nav>
  <aside id="sidebar"></aside>
</div>
<div id="output"></div>`,
    starterJs: `function isInside(containerSelector, targetSelector) {
  // TODO: Return container.contains(target)
  
}

document.querySelector("#output").textContent = String(isInside("#nav", "#btn"));`,
    domTests: [
      {
        name: "#nav contains #btn",
        expectedOutput: "true",
        testCode: `
          __eq(String(isInside("#nav", "#btn")), "true");
          __eq(__out(), "true");
        `,
      },
      {
        name: "#sidebar does not contain #btn",
        isHidden: true,
        expectedOutput: "false",
        testCode: `
          __eq(String(isInside("#sidebar", "#btn")), "false");
          __actualResult = String(isInside("#sidebar", "#btn"));
        `,
      },
    ],
  },
  {
    title: "Extract Ancestor Breadcrumb Path",
    diff: "medium",
    desc: "Implement `getTagPath(selector)` walking up `parentElement` from target to `body` and returning `>`-joined lowercase tag names (e.g. 'body>nav>a').",
    expected: "getTagPath('#link') returns 'body>nav>a'.",
    html: `<nav><a id="link" href="#">Home</a></nav>
<div id="output"></div>`,
    starterJs: `function getTagPath(selector) {
  // TODO: Walk parentElement up to document.body and join lowercase tags with ">"
  
}

document.querySelector("#output").textContent = getTagPath("#link");`,
    domTests: [
      {
        name: "Path to #link",
        expectedOutput: "body>nav>a",
        testCode: `
          __eq(getTagPath("#link"), "body>nav>a");
          __eq(__out(), "body>nav>a");
        `,
      },
      {
        name: "Path for nested span",
        isHidden: true,
        expectedOutput: "body>nav>a>span",
        testCode: `
          const sp = document.createElement("span");
          sp.id = "inner";
          document.querySelector("#link").appendChild(sp);
          const res = getTagPath("#inner");
          __eq(res, "body>nav>a>span");
          __actualResult = res;
        `,
      },
    ],
  },
  {
    title: "Attribute Selector Match ([data-role='admin'])",
    diff: "medium",
    desc: "Implement `findIdsByRole(role)` using `document.querySelectorAll(\`[data-role=\"\${role}\"]\`)` returning matching IDs separated by spaces.",
    expected: "findIdsByRole('admin') returns 'u1 u3'.",
    html: `<div id="users">
  <div id="u1" data-role="admin">Alice</div>
  <div id="u2" data-role="guest">Bob</div>
  <div id="u3" data-role="admin">Cara</div>
</div>
<div id="output"></div>`,
    starterJs: `function findIdsByRole(role) {
  // TODO: Query [data-role="..."] and join matching element IDs with spaces
  
}

document.querySelector("#output").textContent = findIdsByRole("admin");`,
    domTests: [
      {
        name: "Find admins",
        expectedOutput: "u1 u3",
        testCode: `
          __eq(findIdsByRole("admin"), "u1 u3");
          __eq(__out(), "u1 u3");
        `,
      },
      {
        name: "Find guest role",
        isHidden: true,
        expectedOutput: "u2",
        testCode: `
          __eq(findIdsByRole("guest"), "u2");
          __actualResult = findIdsByRole("guest");
        `,
      },
    ],
  },
  {
    title: "Simple Compound Selector (.btn.primary)",
    diff: "medium",
    desc: "Select all buttons matching BOTH `.btn` AND `.primary` (`document.querySelectorAll('.btn.primary')`), print their IDs space-separated into #output.",
    expected: "Displays 'b2' in #output.",
    html: `<div id="actions">
  <button id="b1" class="btn">Cancel</button>
  <button id="b2" class="btn primary">Save</button>
  <button id="b3" class="primary">Other</button>
</div>
<div id="output"></div>`,
    starterJs: `// TODO: Select elements with both .btn and .primary classes and print space-separated IDs to #output

`,
    domTests: [
      {
        name: "Matches compound .btn.primary",
        expectedOutput: "b2",
        testCode: `__eq(__out(), "b2");`,
      },
      {
        name: "Ignores partial class matches",
        isHidden: true,
        expectedOutput: "b2",
        testCode: `
          __assert(!__out().includes("b1") && !__out().includes("b3"), "Must require both classes");
          __eq(__out(), "b2");
        `,
      },
    ],
  },
  {
    title: "Descendant Combinator Selector (div span)",
    diff: "easy",
    desc: "Use CSS descendant selector `div span` with `document.querySelectorAll` to count every `<span>` inside any `<div>`, and display the count in #output.",
    expected: "Displays '2' in #output.",
    html: `<div><p><span>Nested 1</span></p><span>Direct 2</span></div>
<section><span>Outside div</span></section>
<div id="output"></div>`,
    starterJs: `// TODO: Count all 'div span' elements and write count to #output

`,
    domTests: [
      {
        name: "Count div span descendants",
        expectedOutput: "2",
        testCode: `__eq(__out(), "2");`,
      },
      {
        name: "Excludes spans outside div",
        isHidden: true,
        expectedOutput: "2",
        testCode: `
          __assert(document.querySelectorAll("span").length === 3, "HTML should have 3 spans total");
          __eq(__out(), "2");
        `,
      },
    ],
  },
  {
    title: "Direct Child Combinator Selector (ul > li)",
    diff: "medium",
    desc: "Use direct child combinator `ul > li` with `document.querySelectorAll` to count only direct `<li>` children of `#main-list`, and display the count in #output.",
    expected: "Displays '2' in #output.",
    html: `<ul id="main-list">
  <li>Direct 1</li>
  <li>Direct 2</li>
  <div><li>Inside div (not direct child of ul)</li></div>
</ul>
<div id="output"></div>`,
    starterJs: `// TODO: Count '#main-list > li' and write the count to #output

`,
    domTests: [
      {
        name: "Direct children only",
        expectedOutput: "2",
        testCode: `__eq(__out(), "2");`,
      },
      {
        name: "Excludes nested div > li",
        isHidden: true,
        expectedOutput: "2",
        testCode: `__assert(document.querySelectorAll("#main-list li").length === 3); __eq(__out(), "2");`,
      },
    ],
  },
  {
    title: "Depth of Deepest Leaf Node in DOM Tree",
    diff: "medium",
    desc: "Implement `getMaxDepth(el)` returning the maximum element depth starting at `#tree` (depth of `#tree` itself = 1).",
    expected: "getMaxDepth(document.querySelector('#tree')) returns 3.",
    html: `<div id="tree"><section><p>Leaf</p></section><span>Shallow</span></div>
<div id="output"></div>`,
    starterJs: `function getMaxDepth(el) {
  // TODO: Recursively compute max element depth (return 1 if no element children)
  
}

const tree = document.querySelector("#tree");
document.querySelector("#output").textContent = String(getMaxDepth(tree));`,
    domTests: [
      {
        name: "Depth of #tree",
        expectedOutput: "3",
        testCode: `__eq(__out(), "3");`,
      },
      {
        name: "Depth increases after nesting",
        isHidden: true,
        expectedOutput: "4",
        testCode: `
          const b = document.createElement("b");
          document.querySelector("#tree p").appendChild(b);
          const d = getMaxDepth(document.querySelector("#tree"));
          __eq(d, 4);
          __actualResult = String(d);
        `,
      },
    ],
  },
  {
    title: "Extract Visible Text Content (textContent)",
    diff: "easy",
    desc: "Select `#greeting` and read its combined `textContent` (collapsing whitespace cleanly) into `#output`.",
    expected: "Displays 'Hello World' in #output.",
    html: `<p id="greeting">Hello <strong>World</strong></p>
<div id="output"></div>`,
    starterJs: `// TODO: Write #greeting's textContent (trimmed) into #output

`,
    domTests: [
      {
        name: "Reads nested textContent",
        expectedOutput: "Hello World",
        testCode: `__eq(__out(), "Hello World");`,
      },
      {
        name: "Preserves nested bold word",
        isHidden: true,
        expectedOutput: "Hello World",
        testCode: `__assert(document.querySelector("#output").textContent.includes("World"));`,
      },
    ],
  },
  {
    title: "Filter Interactive Elements (a, button, input)",
    diff: "easy",
    desc: "Select all `a, button, input` inside `#toolbar`, skip elements with `.disabled === true` (`disabled` attribute), and write enabled IDs space-separated to `#output`.",
    expected: "Displays 'ok lnk' in #output.",
    html: `<div id="toolbar">
  <button id="ok">Save</button>
  <input id="off" disabled value="Disabled" />
  <a id="lnk" href="#">Help</a>
</div>
<div id="output"></div>`,
    starterJs: `// TODO: Filter enabled interactive elements inside #toolbar and join IDs by space into #output

`,
    domTests: [
      {
        name: "Filter non-disabled focusables",
        expectedOutput: "ok lnk",
        testCode: `__eq(__out(), "ok lnk");`,
      },
      {
        name: "Skips disabled input",
        isHidden: true,
        expectedOutput: "ok lnk",
        testCode: `__assert(!__out().includes("off"), "Must skip disabled input");`,
      },
    ],
  },
  {
    title: "TreeWalker Level-Order Element List",
    diff: "medium",
    desc: "Perform BFS level-order traversal starting at `#root` (`queue = [root]`), collecting lowercase tag names joined by spaces into `#output`.",
    expected: "Displays 'div h1 p span' in #output.",
    html: `<div id="root"><h1>Title</h1><p><span>Text</span></p></div>
<div id="output"></div>`,
    starterJs: `function bfsTags(root) {
  // TODO: Level-order BFS over el.children returning space-separated lowercase tag names
  
}

document.querySelector("#output").textContent = bfsTags(document.querySelector("#root"));`,
    domTests: [
      {
        name: "BFS order on #root",
        expectedOutput: "div h1 p span",
        testCode: `__eq(__out(), "div h1 p span");`,
      },
      {
        name: "BFS with added sibling",
        isHidden: true,
        expectedOutput: "div h1 p em span",
        testCode: `
          const em = document.createElement("em");
          document.querySelector("#root").appendChild(em);
          const res = bfsTags(document.querySelector("#root"));
          __eq(res, "div h1 p em span");
          __actualResult = res;
        `,
      },
    ],
  },
  {
    title: "Find All Heading Outline (h1..h6)",
    diff: "easy",
    desc: "Select all headings (`h1, h2, h3, h4, h5, h6`) inside `#doc` and format each as `<tag>:<text>` on separate lines in `#output`.",
    expected: "Displays 'h1:Intro\\nh2:Setup' in #output.",
    html: `<article id="doc">
  <h1>Intro</h1>
  <p>Body text</p>
  <h2>Setup</h2>
</article>
<div id="output"></div>`,
    starterJs: `// TODO: Query h1..h6 inside #doc and set #output.textContent to "<tag>:<text>" lines

`,
    domTests: [
      {
        name: "Heading outline extracted",
        expectedOutput: "h1:Intro\nh2:Setup",
        testCode: `__eq(__out(), "h1:Intro\\nh2:Setup");`,
      },
      {
        name: "Excludes paragraph text",
        isHidden: true,
        expectedOutput: "h1:Intro\nh2:Setup",
        testCode: `__assert(!__out().includes("Body"), "Must skip non-headings");`,
      },
    ],
  },
  {
    title: "Nth-Child Index Lookup",
    diff: "easy",
    desc: "Implement `getOneBasedIndex(el)` returning the 1-based position of `el` among `el.parentElement.children` (or -1 if none).",
    expected: "getOneBasedIndex(document.querySelector('#second')) returns 2.",
    html: `<ul id="steps">
  <li id="first">One</li>
  <li id="second">Two</li>
  <li id="third">Three</li>
</ul>
<div id="output"></div>`,
    starterJs: `function getOneBasedIndex(el) {
  // TODO: Find 1-based index of el in el.parentElement.children
  
}

document.querySelector("#output").textContent = String(getOneBasedIndex(document.querySelector("#second")));`,
    domTests: [
      {
        name: "Index of #second",
        expectedOutput: "2",
        testCode: `__eq(__out(), "2");`,
      },
      {
        name: "Index of #first and #third",
        isHidden: true,
        expectedOutput: "1 / 3",
        testCode: `
          const f = getOneBasedIndex(document.querySelector("#first"));
          const t = getOneBasedIndex(document.querySelector("#third"));
          __eq(f, 1);
          __eq(t, 3);
          __actualResult = f + " / " + t;
        `,
      },
    ],
  },
];

// ── CATEGORY 23: DOM Manipulation (IDs 516–540, 25 Questions) ──
export const cat23Dom: DomQuestionSeed[] = [
  {
    title: "Create Element & Render HTML String",
    diff: "easy",
    desc: "Use `document.createElement('button')` to create a button with `id=\"save\"` and text `\"Save\"`, append it to `#mount`, and display `#mount.innerHTML` in `#output`.",
    expected: "Creates <button id=\"save\">Save</button> inside #mount.",
    html: `<div id="mount"></div>
<div id="output"></div>`,
    starterJs: `// TODO: Create <button id="save">Save</button>, append to #mount, and set #output.textContent = mount.innerHTML

`,
    domTests: [
      {
        name: "Button exists in #mount",
        expectedOutput: `<button id="save">Save</button>`,
        testCode: `
          const btn = document.querySelector("#mount button#save");
          __assert(btn, "Expected button#save inside #mount");
          __eq(btn.textContent, "Save");
          __actualResult = document.querySelector("#mount").innerHTML.trim();
        `,
      },
      {
        name: "Rendered outerHTML check",
        isHidden: true,
        expectedOutput: `<button id="save">Save</button>`,
        testCode: `__eq(__out(), '<button id="save">Save</button>');`,
      },
    ],
  },
  {
    title: "classList Add, Remove, Toggle & Contains",
    diff: "easy",
    desc: "Using `el.classList` on `#badge`: add `'active'`, remove `'btn'`, toggle `'hidden'` twice, and set `#output.textContent` to `#badge.className`.",
    expected: "#badge has only class 'active'.",
    html: `<span id="badge" class="btn">Status</span>
<div id="output"></div>`,
    starterJs: `const badge = document.querySelector("#badge");
// TODO: Use classList.add, remove, and toggle, then write badge.className to #output

`,
    domTests: [
      {
        name: "Final classes on #badge",
        expectedOutput: "active",
        testCode: `
          const badge = document.querySelector("#badge");
          __assert(badge.classList.contains("active"), "Should have 'active'");
          __assert(!badge.classList.contains("btn"), "Should remove 'btn'");
          __assert(!badge.classList.contains("hidden"), "Should not stay hidden");
          __actualResult = badge.className.trim();
        `,
      },
      {
        name: "Output matches className",
        isHidden: true,
        expectedOutput: "active",
        testCode: `__eq(__out(), "active");`,
      },
    ],
  },
  {
    title: "Dataset Attribute Camelize & Kebab Mapping",
    diff: "medium",
    desc: "Read `data-user-profile-id` via `el.dataset.userProfileId` on `#profile`, set `el.dataset.status = 'verified'`, and print `id:<id> status:<status>` to `#output`.",
    expected: "Reads dataset property and sets data-status attribute.",
    html: `<div id="profile" data-user-profile-id="42">User</div>
<div id="output"></div>`,
    starterJs: `const el = document.querySelector("#profile");
// TODO: Read el.dataset.userProfileId, set el.dataset.status = "verified", display in #output

`,
    domTests: [
      {
        name: "Reads and writes dataset",
        expectedOutput: "id:42 status:verified",
        testCode: `
          const el = document.querySelector("#profile");
          __eq(el.getAttribute("data-status"), "verified", "data-status attribute");
          __eq(__out(), "id:42 status:verified");
        `,
      },
      {
        name: "DOM attribute synced",
        isHidden: true,
        expectedOutput: "verified",
        testCode: `__eq(document.querySelector("#profile").dataset.status, "verified");`,
      },
    ],
  },
  {
    title: "Append vs Prepend Child Nodes",
    diff: "easy",
    desc: "Given `#list` with `<li>b</li>`, use `.prepend()` to insert `<li id=\"a\">a</li>` before it and `.append()` to insert `<li id=\"c\">c</li>` after it.",
    expected: "Child IDs in order: a, b, c.",
    html: `<ul id="list"><li id="b">B</li></ul>
<div id="output"></div>`,
    starterJs: `const list = document.querySelector("#list");
// TODO: Create #a and #c <li> elements and prepend/append them to #list

`,
    domTests: [
      {
        name: "List child order is a b c",
        expectedOutput: "a b c",
        testCode: `
          const ids = [...document.querySelectorAll("#list > li")].map(x => x.id).join(" ");
          __eq(ids, "a b c");
          __actualResult = ids;
        `,
      },
      {
        name: "Uses real li nodes",
        isHidden: true,
        expectedOutput: "3",
        testCode: `__eq(document.querySelectorAll("#list > li").length, 3);`,
      },
    ],
  },
  {
    title: "Insert Before Reference Node",
    diff: "easy",
    desc: "Create `<li id=\"b\">B</li>` and insert it directly before `#c` using `parent.insertBefore(newNode, refNode)`.",
    expected: "List order becomes a b c.",
    html: `<ul id="items"><li id="a">A</li><li id="c">C</li></ul>`,
    starterJs: `const items = document.querySelector("#items");
const ref = document.querySelector("#c");
// TODO: Create <li id="b">B</li> and insert it before #c

`,
    domTests: [
      {
        name: "Inserted before #c",
        expectedOutput: "a b c",
        testCode: `
          const ids = [...document.querySelectorAll("#items > li")].map(x => x.id).join(" ");
          __eq(ids, "a b c");
          __actualResult = ids;
        `,
      },
      {
        name: "Element text is B",
        isHidden: true,
        expectedOutput: "B",
        testCode: `__eq(document.querySelector("#b")?.textContent, "B");`,
      },
    ],
  },
  {
    title: "Replace Child Node by ID",
    diff: "easy",
    desc: "Replace `#old-item` inside `#list` with a new `<li id=\"new-item\">Updated</li>` using `.replaceWith()` or `replaceChild()`.",
    expected: "Child IDs become a new-item c.",
    html: `<ul id="list"><li id="a">A</li><li id="old-item">Old</li><li id="c">C</li></ul>`,
    starterJs: `const oldEl = document.querySelector("#old-item");
// TODO: Create <li id="new-item">Updated</li> and replace #old-item

`,
    domTests: [
      {
        name: "Old element replaced",
        expectedOutput: "a new-item c",
        testCode: `
          __assert(!document.querySelector("#old-item"), "#old-item must be removed");
          const ids = [...document.querySelectorAll("#list > li")].map(x => x.id).join(" ");
          __eq(ids, "a new-item c");
          __actualResult = ids;
        `,
      },
      {
        name: "New element content",
        isHidden: true,
        expectedOutput: "Updated",
        testCode: `__eq(document.querySelector("#new-item")?.textContent, "Updated");`,
      },
    ],
  },
  {
    title: "Remove All Children Safely",
    diff: "easy",
    desc: "Clear all children of `#trash-list` (leaving `#keep` untouched) when `#clear-btn` is clicked (or on load via `clearList()`).",
    expected: "#trash-list has 0 children; #keep remains.",
    html: `<div id="app">
  <ul id="trash-list"><li>Item 1</li><li>Item 2</li></ul>
  <button id="clear-btn">Clear List</button>
  <footer id="keep">Footer intact</footer>
</div>`,
    starterJs: `function clearList() {
  // TODO: Clear all children of #trash-list
  
}

document.querySelector("#clear-btn").addEventListener("click", clearList);`,
    domTests: [
      {
        name: "Clicking #clear-btn empties #trash-list",
        inputLabel: "Click #clear-btn",
        expectedOutput: "0",
        testCode: `
          __click("#clear-btn");
          __eq(document.querySelector("#trash-list").children.length, 0);
          __assert(document.querySelector("#keep"), "#keep must stay intact");
          __actualResult = "0";
        `,
      },
      {
        name: "Pre-click starts with 2 items",
        isHidden: true,
        expectedOutput: "Footer intact",
        testCode: `__eq(document.querySelector("#keep").textContent, "Footer intact");`,
      },
    ],
  },
  {
    title: "Clone Node Deep vs Shallow",
    diff: "medium",
    desc: "Clone `#template-card` using `cloneNode(false)` (`#shallow-target`) and `cloneNode(true)` (`#deep-target`), append both into their targets, and write `'<shallowChildren> <deepChildren>'` to `#output`.",
    expected: "#output displays '0 1'.",
    html: `<div id="template-card" class="card"><p>Inner content</p></div>
<div id="shallow-target"></div>
<div id="deep-target"></div>
<div id="output"></div>`,
    starterJs: `const card = document.querySelector("#template-card");
// TODO: Clone shallow into #shallow-target and deep into #deep-target, then output child counts

`,
    domTests: [
      {
        name: "Shallow vs deep child count",
        expectedOutput: "0 1",
        testCode: `
          const sc = document.querySelector("#shallow-target > *")?.children.length;
          const dc = document.querySelector("#deep-target > *")?.children.length;
          __eq(sc, 0);
          __eq(dc, 1);
          __eq(__out(), "0 1");
        `,
      },
      {
        name: "Original template stays intact",
        isHidden: true,
        expectedOutput: "1",
        testCode: `__eq(document.querySelector("#template-card").children.length, 1);`,
      },
    ],
  },
  {
    title: "Batch DOM Append via DocumentFragment",
    diff: "easy",
    desc: "Implement `renderItems(n)` using `document.createDocumentFragment()` to build `n` `<li>` elements and append them in a single `ul.appendChild(frag)` call.",
    expected: "renderItems(5) creates 5 <li> items inside #list.",
    html: `<ul id="list"></ul>`,
    starterJs: `function renderItems(n) {
  const list = document.querySelector("#list");
  // TODO: Use document.createDocumentFragment() to append n <li> items
  
}

renderItems(5);`,
    domTests: [
      {
        name: "Initial 5 items rendered",
        expectedOutput: "5",
        testCode: `__eq(document.querySelectorAll("#list li").length, 5);`,
      },
      {
        name: "Calling renderItems(10) adds 10 more",
        isHidden: true,
        expectedOutput: "15",
        testCode: `
          renderItems(10);
          const count = document.querySelectorAll("#list li").length;
          __eq(count, 15);
          __actualResult = String(count);
        `,
      },
    ],
  },
  {
    title: "Escape XSS Safely (textContent vs innerHTML)",
    diff: "easy",
    desc: "Render untrusted comment string from `#comment-input` into `#comment-box` safely using `textContent` (never `innerHTML`) when `#post-btn` is clicked.",
    expected: "<img onerror='alert(1)'> renders as literal text with zero injected <img> tags.",
    html: `<input id="comment-input" value="<img onerror='alert(1)'>" />
<button id="post-btn">Post</button>
<div id="comment-box"></div>`,
    starterJs: `document.querySelector("#post-btn").addEventListener("click", () => {
  // TODO: Safely render #comment-input.value inside #comment-box using textContent
  
});`,
    domTests: [
      {
        name: "Renders script/img payload safely as text",
        inputLabel: "Click #post-btn with XSS payload",
        expectedOutput: "<img onerror='alert(1)'>",
        testCode: `
          __click("#post-btn");
          const box = document.querySelector("#comment-box");
          __eq(box.querySelectorAll("img").length, 0, "Must not inject HTML elements");
          __eq(box.textContent, "<img onerror='alert(1)'>");
          __actualResult = box.textContent;
        `,
      },
      {
        name: "Custom safe comment",
        isHidden: true,
        expectedOutput: "<b>Hi</b>",
        testCode: `
          __type("#comment-input", "<b>Hi</b>");
          __click("#post-btn");
          __eq(document.querySelector("#comment-box b"), null);
          __eq(document.querySelector("#comment-box").textContent, "<b>Hi</b>");
          __actualResult = "<b>Hi</b>";
        `,
      },
    ],
  },
  {
    title: "Build Nested HTML List From Array",
    diff: "easy",
    desc: "Implement `buildList(items)` creating a `<ul>` with one `<li>` per item string and mounting it inside `#mount`.",
    expected: "buildList(['One', 'Two']) renders <ul><li>One</li><li>Two</li></ul> in #mount.",
    html: `<div id="mount"></div>`,
    starterJs: `function buildList(items) {
  const mount = document.querySelector("#mount");
  // TODO: Clear #mount and render <ul> with <li> elements for each item
  
}

buildList(["One", "Two"]);`,
    domTests: [
      {
        name: "Renders 2 <li> nodes",
        expectedOutput: "<ul><li>One</li><li>Two</li></ul>",
        testCode: `
          __eq(document.querySelector("#mount").innerHTML.trim(), "<ul><li>One</li><li>Two</li></ul>");
        `,
      },
      {
        name: "Re-renders cleanly with 3 items",
        isHidden: true,
        expectedOutput: "<ul><li>A</li><li>B</li><li>C</li></ul>",
        testCode: `
          buildList(["A", "B", "C"]);
          const html = document.querySelector("#mount").innerHTML.trim();
          __eq(html, "<ul><li>A</li><li>B</li><li>C</li></ul>");
          __actualResult = html;
        `,
      },
    ],
  },
  {
    title: "Inline Style Object to CSS String",
    diff: "easy",
    desc: "Apply `{ fontSize: '14px', backgroundColor: 'red' }` onto `#box.style` via `Object.assign(box.style, styles)`.",
    expected: "#box has inline style fontSize = 14px and backgroundColor = red.",
    html: `<div id="box">Styled Box</div>`,
    starterJs: `const styles = { fontSize: "14px", backgroundColor: "red" };
// TODO: Apply styles onto #box.style

`,
    domTests: [
      {
        name: "Inline styles applied to #box",
        expectedOutput: "14px / red",
        testCode: `
          const box = document.querySelector("#box");
          __eq(box.style.fontSize, "14px");
          __eq(box.style.backgroundColor, "red");
          __actualResult = box.style.fontSize + " / " + box.style.backgroundColor;
        `,
      },
      {
        name: "Element exists with text",
        isHidden: true,
        expectedOutput: "Styled Box",
        testCode: `__eq(document.querySelector("#box").textContent, "Styled Box");`,
      },
    ],
  },
  {
    title: "InsertAdjacentHTML Position Simulator",
    diff: "medium",
    desc: "Use `el.insertAdjacentHTML('afterbegin', '<span>X</span>')` and `el.insertAdjacentHTML('beforeend', '<span>Y</span>')` on `#target`.",
    expected: "#target.innerHTML becomes <span>X</span>content<span>Y</span>.",
    html: `<div id="target">content</div>`,
    starterJs: `const target = document.querySelector("#target");
// TODO: Insert <span>X</span> at 'afterbegin' and <span>Y</span> at 'beforeend'

`,
    domTests: [
      {
        name: "Both span elements inserted at edges",
        expectedOutput: "<span>X</span>content<span>Y</span>",
        testCode: `__eq(document.querySelector("#target").innerHTML, "<span>X</span>content<span>Y</span>");`,
      },
      {
        name: "First and last child tags",
        isHidden: true,
        expectedOutput: "X Y",
        testCode: `
          const t = document.querySelector("#target");
          __eq(t.firstElementChild.textContent, "X");
          __eq(t.lastElementChild.textContent, "Y");
          __actualResult = "X Y";
        `,
      },
    ],
  },
  {
    title: "Sort Table Rows by Numeric Column",
    diff: "medium",
    desc: "Sort `<tbody>` rows ascending by the numeric score in the 2nd `<td>` when `#sort-btn` is clicked (re-appending sorted `<tr>` elements).",
    expected: "Row order becomes Alice (10), Cara (20), Bob (30).",
    html: `<button id="sort-btn">Sort by Score</button>
<table><tbody id="tbody">
  <tr><td>Bob</td><td>30</td></tr>
  <tr><td>Alice</td><td>10</td></tr>
  <tr><td>Cara</td><td>20</td></tr>
</tbody></table>`,
    starterJs: `document.querySelector("#sort-btn").addEventListener("click", () => {
  // TODO: Sort #tbody rows numerically by 2nd column and re-append
  
});`,
    domTests: [
      {
        name: "Click #sort-btn sorts rows",
        inputLabel: "Click #sort-btn",
        expectedOutput: "Alice Cara Bob",
        testCode: `
          __click("#sort-btn");
          const names = [...document.querySelectorAll("#tbody tr td:first-child")].map(td => td.textContent).join(" ");
          __eq(names, "Alice Cara Bob");
          __actualResult = names;
        `,
      },
      {
        name: "Scores ascending",
        isHidden: true,
        expectedOutput: "10 20 30",
        testCode: `
          __click("#sort-btn");
          const scores = [...document.querySelectorAll("#tbody tr td:nth-child(2)")].map(td => td.textContent).join(" ");
          __eq(scores, "10 20 30");
          __actualResult = scores;
        `,
      },
    ],
  },
  {
    title: "Filter List Elements by Search Query",
    diff: "easy",
    desc: "On `#search` `input` event, hide `<li>` items inside `#lang-list` whose text does not match the query case-insensitively (`li.hidden = !match`).",
    expected: "Typing 'ja' leaves Java and JavaScript visible and hides Python.",
    html: `<input id="search" placeholder="Filter..." />
<ul id="lang-list">
  <li>Java</li>
  <li>JavaScript</li>
  <li>Python</li>
</ul>`,
    starterJs: `document.querySelector("#search").addEventListener("input", (e) => {
  // TODO: Toggle li.hidden based on case-insensitive match with e.target.value
  
});`,
    domTests: [
      {
        name: "Filter by 'ja'",
        inputLabel: "Type 'ja' in #search",
        expectedOutput: "Java JavaScript",
        testCode: `
          __type("#search", "ja");
          const visible = [...document.querySelectorAll("#lang-list li")].filter(li => !li.hidden).map(li => li.textContent).join(" ");
          __eq(visible, "Java JavaScript");
          __actualResult = visible;
        `,
      },
      {
        name: "Filter by 'py' then clear",
        isHidden: true,
        expectedOutput: "Python -> Java JavaScript Python",
        testCode: `
          __type("#search", "py");
          const v1 = [...document.querySelectorAll("#lang-list li")].filter(li => !li.hidden).map(li => li.textContent).join(" ");
          __eq(v1, "Python");
          __type("#search", "");
          const v2 = [...document.querySelectorAll("#lang-list li")].filter(li => !li.hidden).map(li => li.textContent).join(" ");
          __eq(v2, "Java JavaScript Python");
          __actualResult = v1 + " -> " + v2;
        `,
      },
    ],
  },
  {
    title: "Highlight Matching Substring With <mark>",
    diff: "medium",
    desc: "Implement `highlight(term)` wrapping all case-insensitive occurrences of `term` inside `#para` with `<mark>...</mark>`, preserving original letter casing.",
    expected: "highlight('js') produces 'Learn <mark>JS</mark> and <mark>js</mark> tools'.",
    html: `<p id="para">Learn JS and js tools</p>`,
    starterJs: `const originalText = document.querySelector("#para").textContent;
function highlight(term) {
  // TODO: Replace matches in originalText safely with <mark>match</mark> in #para.innerHTML
  
}

highlight("js");`,
    domTests: [
      {
        name: "Highlight 'js'",
        expectedOutput: "Learn <mark>JS</mark> and <mark>js</mark> tools",
        testCode: `__eq(document.querySelector("#para").innerHTML, "Learn <mark>JS</mark> and <mark>js</mark> tools");`,
      },
      {
        name: "Count <mark> tags and new term",
        isHidden: true,
        expectedOutput: "2",
        testCode: `
          __eq(document.querySelectorAll("#para mark").length, 2);
          highlight("tools");
          __eq(document.querySelectorAll("#para mark").length, 1);
          __actualResult = "2";
        `,
      },
    ],
  },
  {
    title: "Update Active Tab Indicator State",
    diff: "easy",
    desc: "Add click handling on `.tab` buttons inside `#tabs` so clicking any tab gives ONLY that tab class `active` (removing `active` from siblings).",
    expected: "Clicking #tab-docs makes only #tab-docs active.",
    html: `<div id="tabs">
  <button id="tab-home" class="tab active">Home</button>
  <button id="tab-docs" class="tab">Docs</button>
  <button id="tab-settings" class="tab">Settings</button>
</div>`,
    starterJs: `// TODO: On clicking a .tab button, move class 'active' exclusively to the clicked tab

`,
    domTests: [
      {
        name: "Click Docs tab",
        inputLabel: "Click #tab-docs",
        expectedOutput: "tab-docs",
        testCode: `
          __click("#tab-docs");
          const active = [...document.querySelectorAll("#tabs .tab.active")].map(b => b.id).join(" ");
          __eq(active, "tab-docs");
          __actualResult = active;
        `,
      },
      {
        name: "Switch to Settings tab",
        isHidden: true,
        expectedOutput: "tab-settings",
        testCode: `
          __click("#tab-settings");
          const active = [...document.querySelectorAll("#tabs .tab.active")].map(b => b.id).join(" ");
          __eq(active, "tab-settings");
          __actualResult = active;
        `,
      },
    ],
  },
  {
    title: "Virtual DOM Simple Diff (Changed Text Nodes)",
    diff: "hard",
    desc: "Implement `patchList(nextItems)` taking `[{ id, text }]` and updating ONLY changed nodes in `#vdom-list` (or appending missing `data-id` items) without recreating unchanged nodes.",
    expected: "Existing unchanged node reference stays intact while updated/added items reflect new text.",
    html: `<ul id="vdom-list">
  <li data-id="1">A</li>
  <li data-id="2">B</li>
</ul>`,
    starterJs: `function patchList(nextItems) {
  const ul = document.querySelector("#vdom-list");
  // TODO: Update existing [data-id] text only if changed, append new <li> if missing
  
}`,
    domTests: [
      {
        name: "Updates #2 and adds #3 while preserving #1 DOM node",
        expectedOutput: "A C D",
        testCode: `
          const li1Before = document.querySelector('[data-id="1"]');
          patchList([{ id: 1, text: "A" }, { id: 2, text: "C" }, { id: 3, text: "D" }]);
          __assert(document.querySelector('[data-id="1"]') === li1Before, "Unchanged node 1 must not be recreated");
          const texts = [...document.querySelectorAll("#vdom-list li")].map(l => l.textContent).join(" ");
          __eq(texts, "A C D");
          __actualResult = texts;
        `,
      },
      {
        name: "Handles extra insertion",
        isHidden: true,
        expectedOutput: "4",
        testCode: `
          patchList([{ id: 1, text: "A" }, { id: 2, text: "C" }, { id: 3, text: "D" }, { id: 4, text: "E" }]);
          __eq(document.querySelectorAll("#vdom-list li").length, 4);
        `,
      },
    ],
  },
  {
    title: "Serialize Form Controls to Key-Value Map",
    diff: "easy",
    desc: "Use `new URLSearchParams(new FormData(form)).toString()` to serialize `#user-form` controls (skipping disabled inputs automatically) into `#output`.",
    expected: "Outputs 'u=bob&r=dev' in #output.",
    html: `<form id="user-form">
  <input name="u" value="bob" />
  <input name="x" value="1" disabled />
  <input name="r" value="dev" />
</form>
<div id="output"></div>`,
    starterJs: `const form = document.querySelector("#user-form");
// TODO: Serialize FormData to query string in #output

`,
    domTests: [
      {
        name: "Serializes enabled inputs only",
        expectedOutput: "u=bob&r=dev",
        testCode: `__eq(__out(), "u=bob&r=dev");`,
      },
      {
        name: "Excludes disabled input x",
        isHidden: true,
        expectedOutput: "u=bob&r=dev",
        testCode: `__assert(!__out().includes("x=1"));`,
      },
    ],
  },
  {
    title: "Toggle Aria-Expanded Accessibility Attribute",
    diff: "easy",
    desc: "When `#menu-btn` is clicked, toggle `aria-expanded` between `'false'` and `'true'` AND toggle class `hidden` on `#menu-panel`.",
    expected: "First click sets aria-expanded='true' and shows #menu-panel.",
    html: `<button id="menu-btn" aria-expanded="false">Menu</button>
<div id="menu-panel" class="hidden">Dropdown Items</div>`,
    starterJs: `document.querySelector("#menu-btn").addEventListener("click", () => {
  // TODO: Toggle aria-expanded and #menu-panel's 'hidden' class
  
});`,
    domTests: [
      {
        name: "Click opens menu & updates aria-expanded",
        inputLabel: "Click #menu-btn once",
        expectedOutput: "true / open",
        testCode: `
          __click("#menu-btn");
          __eq(document.querySelector("#menu-btn").getAttribute("aria-expanded"), "true");
          __assert(!document.querySelector("#menu-panel").classList.contains("hidden"), "Panel should be visible");
          __actualResult = "true / open";
        `,
      },
      {
        name: "Second click closes menu",
        isHidden: true,
        expectedOutput: "false / closed",
        testCode: `
          __click("#menu-btn");
          __click("#menu-btn");
          __eq(document.querySelector("#menu-btn").getAttribute("aria-expanded"), "false");
          __assert(document.querySelector("#menu-panel").classList.contains("hidden"), "Panel should be hidden");
          __actualResult = "false / closed";
        `,
      },
    ],
  },
  {
    title: "Template Placeholder Interpolator ({{key}})",
    diff: "easy",
    desc: "Implement `renderCard(data)` cloning `<template id=\"card-tpl\">` (or interpolating `{{name}}` and `{{score}}`) into `#output` safely.",
    expected: "renderCard({ name: 'Maya', score: 99 }) outputs 'Hello Maya, score: 99'.",
    html: `<template id="card-tpl">Hello {{name}}, score: {{score}}</template>
<div id="output"></div>`,
    starterJs: `function renderCard(data) {
  // TODO: Interpolate template #card-tpl and set #output.textContent
  
}

renderCard({ name: "Maya", score: 99 });`,
    domTests: [
      {
        name: "Interpolates initial card",
        expectedOutput: "Hello Maya, score: 99",
        testCode: `__eq(__out(), "Hello Maya, score: 99");`,
      },
      {
        name: "Re-renders with different data",
        isHidden: true,
        expectedOutput: "Hello Leo, score: 85",
        testCode: `
          renderCard({ name: "Leo", score: 85 });
          __eq(__out(), "Hello Leo, score: 85");
          __actualResult = __out();
        `,
      },
    ],
  },
  {
    title: "Deduplicate DOM List Nodes by Data Key",
    diff: "easy",
    desc: "Remove duplicate `<li>` elements inside `#tags` sharing the same `data-key`, keeping only the first occurrence in DOM order.",
    expected: "#tags retains items A and B only.",
    html: `<ul id="tags">
  <li data-key="1">A</li>
  <li data-key="2">B</li>
  <li data-key="1">A2</li>
</ul>`,
    starterJs: `// TODO: Remove duplicate [data-key] elements from #tags keeping the first

`,
    domTests: [
      {
        name: "Keeps unique items in order",
        expectedOutput: "A B",
        testCode: `
          const texts = [...document.querySelectorAll("#tags li")].map(x => x.textContent).join(" ");
          __eq(texts, "A B");
          __actualResult = texts;
        `,
      },
      {
        name: "List length is 2",
        isHidden: true,
        expectedOutput: "2",
        testCode: `__eq(document.querySelectorAll("#tags li").length, 2);`,
      },
    ],
  },
  {
    title: "Re-order Elements by Drag-and-Drop Index Move",
    diff: "medium",
    desc: "Implement `moveItem(fromIdx, toIdx)` moving the child `<li>` of `#board` from `fromIdx` to `toIdx` in the real DOM.",
    expected: "moveItem(0, 2) turns [A, B, C, D] into B C A D.",
    html: `<ul id="board"><li>A</li><li>B</li><li>C</li><li>D</li></ul>`,
    starterJs: `function moveItem(fromIdx, toIdx) {
  const board = document.querySelector("#board");
  // TODO: Reposition child at fromIdx to index toIdx
  
}

moveItem(0, 2);`,
    domTests: [
      {
        name: "Move index 0 to index 2",
        expectedOutput: "B C A D",
        testCode: `
          const texts = [...document.querySelectorAll("#board li")].map(x => x.textContent).join(" ");
          __eq(texts, "B C A D");
          __actualResult = texts;
        `,
      },
      {
        name: "Move last item to front",
        isHidden: true,
        expectedOutput: "D B C A",
        testCode: `
          moveItem(3, 0);
          const texts = [...document.querySelectorAll("#board li")].map(x => x.textContent).join(" ");
          __eq(texts, "D B C A");
          __actualResult = texts;
        `,
      },
    ],
  },
  {
    title: "Render Breadcrumb List With Separator",
    diff: "easy",
    desc: "Implement `renderBreadcrumb(path)` splitting `path` (ignoring empty segments) and rendering `<a class=\"crumb\">` nodes joined by `' / '` inside `#crumbs` starting with `'Home'`.",
    expected: "renderBreadcrumb('/docs/js/dom/') sets #crumbs textContent to 'Home / docs / js / dom'.",
    html: `<nav id="crumbs"></nav>`,
    starterJs: `function renderBreadcrumb(path) {
  const nav = document.querySelector("#crumbs");
  // TODO: Build Home / seg1 / seg2 ... inside #crumbs
  
}

renderBreadcrumb("/docs/js/dom/");`,
    domTests: [
      {
        name: "Initial breadcrumb",
        expectedOutput: "Home / docs / js / dom",
        testCode: `__eq(document.querySelector("#crumbs").textContent.trim(), "Home / docs / js / dom");`,
      },
      {
        name: "Root path",
        isHidden: true,
        expectedOutput: "Home",
        testCode: `
          renderBreadcrumb("/");
          __eq(document.querySelector("#crumbs").textContent.trim(), "Home");
          __actualResult = "Home";
        `,
      },
    ],
  },
  {
    title: "Create SVG/DOM Element With Namespace Tag Check",
    diff: "easy",
    desc: "Use `document.createElementNS('http://www.w3.org/2000/svg', 'svg')` and append a `<circle cx=\"25\" cy=\"25\" r=\"20\" fill=\"orange\" />` inside `#canvas-wrap`.",
    expected: "Creates real SVG and circle elements with SVG namespaceURI.",
    html: `<div id="canvas-wrap"></div>`,
    starterJs: `const SVG_NS = "http://www.w3.org/2000/svg";
// TODO: Create <svg> and <circle> using createElementNS and append to #canvas-wrap

`,
    domTests: [
      {
        name: "SVG and circle have SVG namespace",
        expectedOutput: "http://www.w3.org/2000/svg",
        testCode: `
          const svg = document.querySelector("#canvas-wrap svg");
          const circle = document.querySelector("#canvas-wrap circle");
          __assert(svg && circle, "Must create <svg> containing <circle>");
          __eq(circle.namespaceURI, "http://www.w3.org/2000/svg");
          __actualResult = circle.namespaceURI;
        `,
      },
      {
        name: "Circle radius attribute set",
        isHidden: true,
        expectedOutput: "20",
        testCode: `__eq(document.querySelector("#canvas-wrap circle").getAttribute("r"), "20");`,
      },
    ],
  },
];
