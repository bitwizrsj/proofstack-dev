# Bench — a LeetCode-style practice site for React

Practice React by solving small, real component problems in the browser:
multi-file starter code, a live preview, and an automated test suite you can
run on demand — no backend, no account required.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build for production / static hosting:

```bash
npm run build
npm run preview   # serve the production build locally
```

## How it works

- **Live preview & editor** — powered by [Sandpack](https://sandpack.codesandbox.io/)
  (`@codesandbox/sandpack-react`), running entirely in-browser. No server-side
  code execution, so it works on any static host (Vercel, Netlify, GitHub Pages, ...).
- **Multi-file problems** — each problem in `src/data/problems.js` ships a
  `files` map (the editable starter project) and a separate `tests` map (a
  hidden `App.test.js`). Both are loaded into the same Sandpack sandbox, and
  the file explorer panel lets users browse every file tied to a problem.
- **Automated tests** — the terminal-styled panel at the bottom of the
  workspace wraps Sandpack's built-in test runner (`SandpackTests`), which
  runs real Jest + React Testing Library tests against the user's code
  in-browser via `jest-lite`. Pass/fail counts are parsed from the results
  and a problem is marked "solved" (green dot on the problem list) once every
  test passes.
- **No accounts, but no data loss either** — since there's no login, each
  problem's in-progress code and its solved status are persisted to
  `localStorage` per browser (`src/utils/storage.js`), debounced on every
  edit, and restored automatically when you come back.

## Adding a new problem

Add an entry to the `problems` array in `src/data/problems.js`:

```js
{
  id: 6,
  slug: "my-problem",             // used in the URL: /problem/my-problem
  title: "My Problem",
  difficulty: "Easy" | "Medium" | "Hard",
  tags: ["useState"],
  prompt: `Problem description. Supports **bold**, \`code\`, and "- " bullet lists.`,
  files: { "/App.js": `...`, "/MyComponent.js": `...` }, // starter files
  activeFile: "/MyComponent.js",  // file opened by default
  tests: { "/App.test.js": `...` },  // Testing Library + Jest tests
  customSetup: {
    dependencies: {
      "@testing-library/react": "^13.4.0",
      "@testing-library/jest-dom": "^5.16.5",
      "@testing-library/user-event": "^14.4.3",
    },
  },
}
```

There's no admin UI yet — problems are code-defined. If you want an in-app
admin panel for authoring problems (and/or real user accounts so solutions
sync across devices) those are natural next additions; the data model above
is already shaped to make both straightforward to bolt on later.

## Stack

Vite + React 19, React Router, Sandpack, lucide-react icons. Styling is plain
CSS (`src/styles/global.css`) — no framework — using a small set of CSS
custom properties as the design tokens (see `src/styles/theme.js` for the
Sandpack-side mirror of the same palette).
