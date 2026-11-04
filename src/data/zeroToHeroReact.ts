import { Challenge } from "./zeroToHeroJava";

export interface ReactCategory {
  id: number;
  title: string;
  description: string;
  count: number;
}

export const REACT_CATEGORIES: ReactCategory[] = [
  { id: 1, title: "1. Components & Props", description: "Mastering JSX, component composition, and reusable props.", count: 5 },
  { id: 2, title: "2. State & Hooks", description: "Understanding useState, useEffect, lifecycle, and event handling.", count: 10 },
  { id: 3, title: "3. Context & Refs", description: "Global state management, direct DOM access, and cross-component communication.", count: 5 },
  { id: 4, title: "4. Performance & Advanced", description: "useMemo, useCallback, React.memo, and reusable custom hooks.", count: 5 },
];

function makeSvgMockup(title: string, subtitle: string, items: string[]): string {
  const listSvg = items
    .map(
      (it, idx) =>
        `<g transform="translate(40, ${135 + idx * 34})">
          <circle cx="6" cy="6" r="4" fill="#38bdf8" opacity="0.8"/>
          <text x="20" y="10" fill="#e4e4e7" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="13">${it.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</text>
        </g>`
    )
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="340" viewBox="0 0 600 340">
    <rect width="600" height="340" fill="#18181b" rx="8" />
    <rect x="16" y="16" width="568" height="308" fill="#27272a" rx="6" stroke="#3f3f46" stroke-width="1"/>
    <circle cx="36" cy="36" r="4.5" fill="#ef4444"/>
    <circle cx="50" cy="36" r="4.5" fill="#f59e0b"/>
    <circle cx="64" cy="36" r="4.5" fill="#10b981"/>
    <text x="40" y="78" fill="#38bdf8" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="17" font-weight="600">${title.replace(/&/g, "&amp;")}</text>
    <text x="40" y="100" fill="#a1a1aa" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="12">${subtitle.replace(/&/g, "&amp;")}</text>
    <line x1="32" y1="112" x2="568" y2="112" stroke="#3f3f46" stroke-width="1"/>
    ${listSvg}
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function makeGreetingBadgeSvg(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="380" viewBox="0 0 600 380">
    <defs>
      <linearGradient id="cardGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1e293b"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </linearGradient>
      <linearGradient id="avatarGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="100%" stop-color="#2563eb"/>
      </linearGradient>
    </defs>
    <rect width="600" height="380" fill="#090d16" rx="8" />
    <rect x="16" y="16" width="568" height="348" fill="#111827" rx="6" stroke="#374151" stroke-width="1"/>
    <circle cx="36" cy="36" r="4.5" fill="#ef4444"/>
    <circle cx="50" cy="36" r="4.5" fill="#f59e0b"/>
    <circle cx="64" cy="36" r="4.5" fill="#10b981"/>
    <text x="84" y="40" fill="#9ca3af" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="12">Team Workspace — Live Component Preview</text>
    <line x1="16" y1="56" x2="584" y2="56" stroke="#374151" stroke-width="1"/>
    <text x="36" y="82" fill="#64748b" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="11" font-weight="600" letter-spacing="1">LIVE COMPONENT PREVIEW</text>
    <rect x="36" y="94" width="528" height="100" fill="url(#cardGrad)" rx="10" stroke="#38bdf8" stroke-width="1.5"/>
    <circle cx="76" cy="144" r="24" fill="url(#avatarGrad)"/>
    <text x="76" y="152" fill="#ffffff" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="20" font-weight="700" text-anchor="middle">A</text>
    <text x="116" y="134" fill="#f1f5f9" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="17" font-weight="600">Welcome, Alex Mercer!</text>
    <rect x="116" y="146" width="94" height="22" fill="#1e293b" rx="11" stroke="#38bdf8" stroke-width="1"/>
    <text x="163" y="161" fill="#38bdf8" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="11" font-weight="600" text-anchor="middle">Lead Engineer</text>
    <rect x="218" y="146" width="76" height="22" fill="#064e3b" rx="11" stroke="#10b981" stroke-width="1"/>
    <circle cx="230" cy="157" r="3.5" fill="#10b981"/>
    <text x="256" y="161" fill="#34d399" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="11" font-weight="600" text-anchor="middle">Online</text>
    <text x="36" y="222" fill="#64748b" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="11" font-weight="600" letter-spacing="1">INTERACTIVE CONTROLS</text>
    <rect x="36" y="234" width="528" height="110" fill="#1e293b" rx="10" stroke="#334155" stroke-width="1"/>
    <text x="56" y="260" fill="#94a3b8" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="12">Display Name</text>
    <rect x="56" y="268" width="230" height="32" fill="#0f172a" rx="6" stroke="#38bdf8" stroke-width="1"/>
    <text x="68" y="289" fill="#f1f5f9" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="13">Alex Mercer</text>
    <text x="306" y="260" fill="#94a3b8" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="12">Assigned Role</text>
    <rect x="306" y="268" width="238" height="32" fill="#0f172a" rx="6" stroke="#334155" stroke-width="1"/>
    <text x="318" y="289" fill="#f1f5f9" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="13">Lead Engineer ▼</text>
    <circle cx="64" cy="324" r="6" fill="#0284c7" stroke="#38bdf8" stroke-width="1.5"/>
    <path d="M61 324 L63 326 L67 322" stroke="#ffffff" stroke-width="1.5" fill="none"/>
    <text x="78" y="328" fill="#e2e8f0" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="12">Set status to Online</text>
    <rect x="464" y="312" width="80" height="24" fill="transparent" rx="4" stroke="#475569" stroke-width="1"/>
    <text x="504" y="328" fill="#94a3b8" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif" font-size="11" text-anchor="middle">Reset</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const ALL_REACT_QUESTIONS: Challenge[] = [
  // ══════════════════════════════════════════════════════════════════════════
  // ── 1. Components & Props (1001–1005) ──
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 1001,
    title: "Build a Dynamic User Greeting Badge",
    category: "components",
    categoryIndex: 1,
    categoryName: "1. Components & Props",
    slug: "react-q1-build-a-hello-world-component",
    difficulty: "easy",
    description: "You are building the onboarding identity badge widget for a team workspace application. Rather than a flat single file, this project is structured as a real modular repository with separated component logic, an interactive dashboard harness, custom CSS styles, and automated Jest/RTL unit tests.\n\nYour task is to build and polish the `GreetingBadge` component in `/src/components/GreetingBadge.js` and verify it in the live harness and automated test runner.",
    expectedBehavior: "Modular component architecture: GreetingBadge handles prop defaults, whitespace trimming, and status indicators. App provides real-time interactive controls. All React Testing Library tests pass.",
    starterCode: JSON.stringify({
      "/package.json": JSON.stringify({
        name: "greeting-badge-project",
        version: "1.0.0",
        main: "/index.js",
        dependencies: {
          react: "^18.2.0",
          "react-dom": "^18.2.0"
        },
        devDependencies: {
          "@testing-library/react": "^13.4.0",
          "@testing-library/jest-dom": "^5.16.5",
          "@testing-library/user-event": "^14.4.3"
        }
      }, null, 2),
      "/index.js": `import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./src/styles.css";
import App from "./src/App";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);`,
      "/src/components/GreetingBadge.js": `import React from "react";

export default function GreetingBadge({
  name = "Guest",
  role = "Explorer",
  isOnline = false,
}) {
  // TODO: Implement the GreetingBadge component requirements:
  // 1. If name is not provided, empty, or only whitespace, default to "Guest"
  // 2. Display formatted greeting: "Welcome, {name}!" inside data-testid="greeting-title"
  // 3. Display role inside data-testid="user-role" (default: "Explorer")
  // 4. Display status in data-testid="status-indicator":
  //    - If isOnline is true: text "Online" and className includes "status-online"
  //    - If isOnline is false: text "Offline" and className includes "status-offline"

  const trimmed = typeof name === "string" ? name.trim() : "";
  const displayName = trimmed || "Guest";

  return (
    <div className="greeting-card">
      <div className="card-header">
        <div className="avatar-circle">
          {displayName.charAt(0).toUpperCase()}
        </div>
        <div className="header-info">
          <h2 data-testid="greeting-title" className="greeting-title">
            Welcome, {displayName}!
          </h2>
          <div className="meta-badges">
            <span data-testid="user-role" className="badge-role">
              {role || "Explorer"}
            </span>
            <span
              data-testid="status-indicator"
              className={\`status-pill \${isOnline ? "status-online" : "status-offline"}\`}
            >
              <span className="status-dot" />
              {isOnline ? "Online" : "Offline"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
`,
      "/src/App.js": `import React, { useState } from "react";
import GreetingBadge from "./components/GreetingBadge";

const AVAILABLE_ROLES = ["Explorer", "Developer", "Admin", "Team Lead"];

export default function App() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("Explorer");
  const [isOnline, setIsOnline] = useState(false);

  const handleReset = () => {
    setName("");
    setRole("Explorer");
    setIsOnline(false);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Team Workspace</h1>
        <p className="app-subtitle">Interactive User Profile Onboarding Widget</p>
      </header>

      <main className="app-main">
        {/* Live Component Preview */}
        <section className="preview-section">
          <h3 className="section-label">Live Component Preview</h3>
          <GreetingBadge name={name} role={role} isOnline={isOnline} />
        </section>

        {/* Interactive Controls */}
        <section className="controls-section">
          <h3 className="section-label">Interactive Controls</h3>
          <div className="control-group">
            <label htmlFor="name-input">Display Name:</label>
            <input
              id="name-input"
              data-testid="name-input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name..."
              className="text-input"
            />
          </div>

          <div className="control-group">
            <label htmlFor="role-select">Assigned Role:</label>
            <select
              id="role-select"
              data-testid="role-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="select-input"
            >
              {AVAILABLE_ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div className="control-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                data-testid="status-toggle"
                checked={isOnline}
                onChange={(e) => setIsOnline(e.target.checked)}
              />
              <span>Set status to Online</span>
            </label>
          </div>

          <div className="control-actions">
            <button type="button" onClick={handleReset} className="btn-reset">
              Reset Controls
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
`,
      "/src/styles.css": `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  background-color: #0f172a;
  color: #f8fafc;
  padding: 24px;
  -webkit-font-smoothing: antialiased;
}

.app-container {
  max-width: 540px;
  margin: 0 auto;
}

.app-header {
  margin-bottom: 20px;
  border-bottom: 1px solid #1e293b;
  padding-bottom: 12px;
}

.app-header h1 {
  font-size: 20px;
  font-weight: 700;
  color: #38bdf8;
  letter-spacing: -0.02em;
}

.app-subtitle {
  font-size: 13px;
  color: #94a3b8;
  margin-top: 4px;
}

.section-label {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #64748b;
  margin-bottom: 8px;
  font-weight: 600;
}

.preview-section {
  margin-bottom: 20px;
}

/* Greeting Card */
.greeting-card {
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 18px;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.4);
  transition: border-color 0.2s ease;
}

.greeting-card:hover {
  border-color: #38bdf8;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 16px;
}

.avatar-circle {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #38bdf8, #2563eb);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 700;
  box-shadow: 0 4px 12px rgba(56, 189, 248, 0.3);
  flex-shrink: 0;
}

.header-info {
  flex: 1;
  min-width: 0;
}

.greeting-title {
  font-size: 18px;
  font-weight: 600;
  color: #f1f5f9;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.meta-badges {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
}

.badge-role {
  background: #1e293b;
  color: #38bdf8;
  border: 1px solid rgba(56, 189, 248, 0.3);
  padding: 2px 10px;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 600;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 8px;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 500;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.status-online {
  background: rgba(16, 185, 129, 0.15);
  color: #34d399;
  border: 1px solid rgba(16, 185, 129, 0.3);
}

.status-online .status-dot {
  background: #10b981;
  box-shadow: 0 0 8px #10b981;
}

.status-offline {
  background: rgba(148, 163, 184, 0.1);
  color: #94a3b8;
  border: 1px solid rgba(148, 163, 184, 0.2);
}

.status-offline .status-dot {
  background: #64748b;
}

/* Controls */
.controls-section {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 18px;
}

.control-group {
  margin-bottom: 12px;
}

.control-group label {
  display: block;
  font-size: 12px;
  color: #94a3b8;
  margin-bottom: 6px;
  font-weight: 500;
}

.text-input,
.select-input {
  width: 100%;
  padding: 8px 12px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 6px;
  color: #f1f5f9;
  font-size: 13px;
  outline: none;
  transition: border-color 0.2s;
}

.text-input:focus,
.select-input:focus {
  border-color: #38bdf8;
}

.checkbox-group {
  display: flex;
  align-items: center;
  margin-top: 10px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 13px;
  color: #cbd5e1;
}

.control-actions {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid #334155;
}

.btn-reset {
  background: transparent;
  border: 1px solid #475569;
  color: #cbd5e1;
  padding: 6px 14px;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-reset:hover {
  background: #334155;
  color: #ffffff;
  border-color: #64748b;
}
`,
      "/src/App.test.js": `import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import GreetingBadge from "./components/GreetingBadge";
import App from "./App";

describe("GreetingBadge Component Tests", () => {
  test("1. renders default 'Welcome, Guest!' and 'Explorer' role when no props passed", () => {
    render(<GreetingBadge />);
    expect(screen.getByTestId("greeting-title")).toHaveTextContent("Welcome, Guest!");
    expect(screen.getByTestId("user-role")).toHaveTextContent("Explorer");
    expect(screen.getByTestId("status-indicator")).toHaveTextContent("Offline");
  });

  test("2. renders personalized greeting with custom name, role, and online status", () => {
    render(<GreetingBadge name="Alex Mercer" role="Lead Engineer" isOnline={true} />);
    expect(screen.getByTestId("greeting-title")).toHaveTextContent("Welcome, Alex Mercer!");
    expect(screen.getByTestId("user-role")).toHaveTextContent("Lead Engineer");
    const status = screen.getByTestId("status-indicator");
    expect(status).toHaveTextContent("Online");
    expect(status.className).toMatch(/status-online/);
  });

  test("3. handles empty or whitespace-only name by falling back to 'Guest'", () => {
    const { rerender } = render(<GreetingBadge name="" />);
    expect(screen.getByTestId("greeting-title")).toHaveTextContent("Welcome, Guest!");

    rerender(<GreetingBadge name="     " />);
    expect(screen.getByTestId("greeting-title")).toHaveTextContent("Welcome, Guest!");
  });

  test("4. displays 'Offline' indicator when isOnline is false", () => {
    render(<GreetingBadge name="Taylor" isOnline={false} />);
    const status = screen.getByTestId("status-indicator");
    expect(status).toHaveTextContent("Offline");
    expect(status.className).toMatch(/status-offline/);
  });
});

describe("App Integration Tests", () => {
  test("5. typing in the name input updates the greeting title reactively", async () => {
    render(<App />);
    const input = screen.getByTestId("name-input");
    expect(screen.getByTestId("greeting-title")).toHaveTextContent("Welcome, Guest!");

    await userEvent.clear(input);
    await userEvent.type(input, "Samantha");
    expect(screen.getByTestId("greeting-title")).toHaveTextContent("Welcome, Samantha!");
  });

  test("6. toggling status checkbox switches status between Offline and Online", async () => {
    render(<App />);
    const toggle = screen.getByTestId("status-toggle");
    expect(screen.getByTestId("status-indicator")).toHaveTextContent("Offline");

    await userEvent.click(toggle);
    expect(screen.getByTestId("status-indicator")).toHaveTextContent("Online");

    await userEvent.click(toggle);
    expect(screen.getByTestId("status-indicator")).toHaveTextContent("Offline");
  });
});
`
    }),
    hints: [
      "Check default prop values in functional components: ({ name = 'Guest', role = 'Explorer', isOnline = false })",
      "Sanitize inputs using typeof name === 'string' ? name.trim() : '' to handle whitespace-only strings gracefully.",
      "Check className conditional string interpolation for the status pill: status-online vs status-offline"
    ],
    explanationQuestions: [
      "Why is it important to sanitize string props and handle edge cases like whitespace-only input?",
      "How does separating presentational components (GreetingBadge) from stateful container components (App) improve testability and maintainability?"
    ],
    active: true,
    previewImage: makeGreetingBadgeSvg(),
  },

  {
    id: 1002,
    title: "Create a Reusable Button Component",
    category: "components",
    categoryIndex: 1,
    categoryName: "1. Components & Props",
    slug: "react-q2-create-a-reusable-button-component",
    difficulty: "easy",
    description: "Create a versatile `Button` component supporting: `variant` ('primary' | 'secondary' | 'danger'), `size` ('sm' | 'md' | 'lg'), `disabled` boolean, and `children`. In `App`, render a showcase of each variant and size.",
    expectedBehavior: "Render buttons with distinct background and text colors according to their variant, appropriate padding according to size, and reduced opacity with disabled pointer events when disabled.",
    starterCode: JSON.stringify({
      "/App.js": `import { useState } from "react";

function Button({ variant = "primary", size = "md", disabled = false, onClick, children }) {
  // TODO: Style based on variant ('primary', 'secondary', 'danger') and size ('sm', 'md', 'lg')
  const styles = {
    padding: size === "sm" ? "4px 8px" : size === "lg" ? "12px 24px" : "8px 16px",
    background: variant === "danger" ? "#ef4444" : variant === "secondary" ? "#64748b" : "#3b82f6",
    color: "#fff",
    border: "none",
    borderRadius: 4,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.6 : 1,
    fontSize: size === "sm" ? 12 : size === "lg" ? 16 : 14,
    marginRight: 8,
    marginBottom: 8,
  };

  return (
    <button style={styles} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}

export default function App() {
  const [clickCount, setClickCount] = useState(0);

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24 }}>
      <h2>Reusable Button Showcase</h2>
      <p>Clicked: {clickCount} times</p>
      <div>
        <Button variant="primary" size="md" onClick={() => setClickCount(c => c + 1)}>Primary</Button>
        <Button variant="secondary" size="md" onClick={() => setClickCount(c => c + 1)}>Secondary</Button>
        <Button variant="danger" size="md" onClick={() => setClickCount(c => c + 1)}>Danger</Button>
        <Button variant="primary" size="sm" onClick={() => setClickCount(c => c + 1)}>Small</Button>
        <Button variant="primary" size="lg" onClick={() => setClickCount(c => c + 1)}>Large</Button>
        <Button disabled>Disabled</Button>
      </div>
    </div>
  );
}
`
    }),
    hints: [
      "Map variant and size props to predefined style objects or class names.",
      "Always forward children and onClick to the native <button>."
    ],
    explanationQuestions: [
      "Why is component composition preferred over copy-pasting raw HTML buttons?",
      "How do you ensure accessibility (a11y) when designing custom buttons?"
    ],
    active: true,
    previewImage: makeSvgMockup("Reusable Button", "Component Variant Showcase", [
      "[ Primary ] (Blue, md size)",
      "[ Secondary ] (Slate gray, md size)",
      "[ Danger ] (Red, md size)",
      "[ Small ] (sm size) and [ Large ] (lg size)",
      "[ Disabled ] (faded, non-clickable)"
    ]),
  },

  {
    id: 1003,
    title: "Render a List of User Cards",
    category: "components",
    categoryIndex: 1,
    categoryName: "1. Components & Props",
    slug: "react-q3-render-a-list-of-user-cards",
    difficulty: "easy",
    description: "Given a list of user objects with `id`, `name`, `role`, and `email`, build a `UserCard` component and render them in a responsive flex/grid layout using `.map()`. Ensure each card includes a unique `key` prop.",
    expectedBehavior: "Render an array of user cards. Each card displays the user's name, role badge, email link, and initials avatar.",
    starterCode: JSON.stringify({
      "/App.js": `const USERS = [
  { id: 1, name: "Sarah Chen", role: "Software Architect", email: "sarah@example.com" },
  { id: 2, name: "Marcus Miller", role: "UI Designer", email: "marcus@example.com" },
  { id: 3, name: "Amina Yusuf", role: "Data Scientist", email: "amina@example.com" },
  { id: 4, name: "Devon Vance", role: "DevOps Engineer", email: "devon@example.com" },
];

function UserCard({ user }) {
  // TODO: Render a styled card with avatar, name, role, and email
  return (
    <div style={{ border: "1px solid #e2e8f0", borderRadius: 8, padding: 16, width: 200, background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
      <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#38bdf8", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold" }}>
        {user.name.split(" ").map(n => n[0]).join("")}
      </div>
      <h3 style={{ margin: "8px 0 4px", fontSize: 16 }}>{user.name}</h3>
      <span style={{ fontSize: 11, background: "#f1f5f9", padding: "2px 6px", borderRadius: 4, color: "#475569" }}>
        {user.role}
      </span>
      <p style={{ fontSize: 12, color: "#64748b", margin: "8px 0 0" }}>{user.email}</p>
    </div>
  );
}

export default function App() {
  return (
    <div style={{ fontFamily: "sans-serif", padding: 24 }}>
      <h2>Team Directory</h2>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 16 }}>
        {/* TODO: Map USERS into UserCard components */}
        {USERS.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}
`
    }),
    hints: [
      "Always provide a stable, unique key prop (e.g., user.id, never array index if order can change).",
      "Deconstruct user properties cleanly inside UserCard."
    ],
    explanationQuestions: [
      "Why is using array index as a 'key' discouraged in React lists?",
      "How does React's reconciliation algorithm utilize keys during re-renders?"
    ],
    active: true,
    previewImage: makeSvgMockup("User Cards Directory", "List Mapping & Key Attributes", [
      "Card: [SC] Sarah Chen | Software Architect | sarah@example.com",
      "Card: [MM] Marcus Miller | UI Designer | marcus@example.com",
      "Card: [AY] Amina Yusuf | Data Scientist | amina@example.com",
      "Uniform card grid with unique key={user.id}"
    ]),
  },

  {
    id: 1004,
    title: "Conditional Rendering with User Profile",
    category: "components",
    categoryIndex: 1,
    categoryName: "1. Components & Props",
    slug: "react-q4-conditional-rendering-with-user-profile",
    difficulty: "easy",
    description: "Build an authenticated `UserProfile` component that demonstrates conditional rendering. If logged in, display the user's avatar, name, and an 'Active Now' green indicator with a 'Log Out' button. If logged out, display a 'Guest' message with a 'Log In' button.",
    expectedBehavior: "Toggle between authenticated state and unauthenticated state using conditional ternary or logical && expressions.",
    starterCode: JSON.stringify({
      "/App.js": `import { useState } from "react";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({ name: "Alex Rivera", isOnline: true });

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 360, margin: "auto" }}>
      <div style={{ border: "1px solid #cbd5e1", borderRadius: 8, padding: 20 }}>
        {/* TODO: Conditionally render based on isLoggedIn */}
        {isLoggedIn ? (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: user.isOnline ? "#22c55e" : "#94a3b8" }} />
              <h3 style={{ margin: 0 }}>{user.name}</h3>
            </div>
            <p style={{ fontSize: 13, color: "#64748b" }}>Status: {user.isOnline ? "Active Now" : "Away"}</p>
            <button
              onClick={() => setIsLoggedIn(false)}
              style={{ marginTop: 12, padding: "6px 14px", background: "#f1f5f9", border: "1px solid #cbd5e1", borderRadius: 4, cursor: "pointer" }}
            >
              Log Out
            </button>
          </div>
        ) : (
          <div>
            <h3>Welcome, Guest</h3>
            <p style={{ fontSize: 13, color: "#64748b" }}>Please log in to view your account dashboard.</p>
            <button
              onClick={() => setIsLoggedIn(true)}
              style={{ marginTop: 12, padding: "6px 14px", background: "#38bdf8", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" }}
            >
              Log In
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
`
    }),
    hints: [
      "Use ternary operator (condition ? <TrueView /> : <FalseView />) for binary views.",
      "Use logical AND (isOnline && <OnlineBadge />) for optional elements."
    ],
    explanationQuestions: [
      "What are the tradeoffs between inline ternary operators vs early returns for conditional rendering?",
      "What pitfall can occur when using 'count && <List />' when count is 0?"
    ],
    active: true,
    previewImage: makeSvgMockup("Conditional Rendering", "Logged In vs Guest State", [
      "Logged In: (● Green dot) Alex Rivera | Active Now | [Log Out]",
      "Logged Out: Welcome, Guest | Please sign in | [Log In]",
      "Clean toggle between UI branches"
    ]),
  },

  {
    id: 1005,
    title: "Create a Layout Wrapper using Children Prop",
    category: "components",
    categoryIndex: 1,
    categoryName: "1. Components & Props",
    slug: "react-q5-create-a-layout-wrapper-using-children-prop",
    difficulty: "easy",
    description: "Create a reusable `Panel` card layout component that accepts `title`, an optional `headerAction` button, and arbitrary content passed via `children`. Use it to render multiple distinct sections in `App`.",
    expectedBehavior: "The Panel renders a consistent title bar and borders around whatever child elements are passed inside its JSX opening and closing tags.",
    starterCode: JSON.stringify({
      "/App.js": `function Panel({ title, headerAction, children }) {
  return (
    <div style={{ border: "1px solid #e2e8f0", borderRadius: 8, overflow: "hidden", marginBottom: 16 }}>
      <div style={{ background: "#f8fafc", padding: "12px 16px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ margin: 0, fontSize: 15, color: "#1e293b" }}>{title}</h3>
        {headerAction}
      </div>
      <div style={{ padding: 16 }}>
        {children}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 500, margin: "auto" }}>
      <Panel title="System Stats" headerAction={<button style={{ fontSize: 11, padding: "2px 8px" }}>Refresh</button>}>
        <p style={{ margin: 0, fontSize: 13 }}>CPU Load: <strong>32%</strong> | Memory: <strong>4.2 GB / 16 GB</strong></p>
      </Panel>

      <Panel title="Recent Notifications">
        <ul style={{ margin: 0, paddingLeft: 20, fontSize: 13 }}>
          <li>Deployment completed successfully</li>
          <li>New user registered from London</li>
        </ul>
      </Panel>
    </div>
  );
}
`
    }),
    hints: [
      "Access nested elements using props.children inside the component.",
      "Support slot pattern by passing React elements in props (like headerAction)."
    ],
    explanationQuestions: [
      "How does the children prop enable component composition in React?",
      "How does composition compare with inheritance in React component architecture?"
    ],
    active: true,
    previewImage: makeSvgMockup("Layout Wrapper (children)", "Reusable Container Pattern", [
      "Panel 1: [System Stats] [Refresh] -> CPU Load: 32%",
      "Panel 2: [Recent Notifications] -> Notification bullet list",
      "Uniform header, border, and padding via children prop"
    ]),
  },

  // ══════════════════════════════════════════════════════════════════════════
  // ── 2. State & Hooks (1006–1015) ──
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 1006,
    title: "Build a Counter with useState",
    category: "hooks",
    categoryIndex: 2,
    categoryName: "2. State & Hooks",
    slug: "react-q6-build-a-counter-with-usestate",
    difficulty: "medium",
    description: "Build an interactive Counter component with: `+1` (increment), `-1` (decrement with min bound 0), and `Reset` buttons. Allow the user to select the step size (1, 5, or 10) dynamically.",
    expectedBehavior: "Display current count. Clicking + increases count by selected step; - decreases count by step (never below 0); Reset sets count to 0.",
    starterCode: JSON.stringify({
      "/App.js": `import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const increment = () => setCount((prev) => prev + step);
  const decrement = () => setCount((prev) => Math.max(0, prev - step));
  const reset = () => setCount(0);

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 360, margin: "auto", textAlign: "center" }}>
      <h2>Counter App</h2>
      <div style={{ fontSize: 48, fontWeight: "bold", margin: "16px 0", color: "#38bdf8" }}>
        {count}
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={{ fontSize: 13, marginRight: 8 }}>Step Size:</label>
        <select value={step} onChange={(e) => setStep(Number(e.target.value))} style={{ padding: "4px 8px" }}>
          <option value={1}>1</option>
          <option value={5}>5</option>
          <option value={10}>10</option>
        </select>
      </div>

      <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
        <button onClick={decrement} style={{ padding: "8px 16px", borderRadius: 4, background: "#ef4444", color: "#fff", border: "none", cursor: "pointer" }}>
          -{step}
        </button>
        <button onClick={reset} style={{ padding: "8px 16px", borderRadius: 4, background: "#64748b", color: "#fff", border: "none", cursor: "pointer" }}>
          Reset
        </button>
        <button onClick={increment} style={{ padding: "8px 16px", borderRadius: 4, background: "#22c55e", color: "#fff", border: "none", cursor: "pointer" }}>
          +{step}
        </button>
      </div>
    </div>
  );
}
`
    }),
    hints: [
      "Use functional state updates: setCount(prev => prev + step) to ensure reliability.",
      "Use Math.max(0, prev - step) to prevent the count from going negative."
    ],
    explanationQuestions: [
      "Why is the functional updater form 'setCount(c => c + 1)' preferred over 'setCount(count + 1)'?",
      "What causes state updates to be batched in React 18+?"
    ],
    active: true,
    previewImage: makeSvgMockup("Counter with useState", "Counter Controls & Step Selector", [
      "Large Count Display: [ 0 ]",
      "Step Selector: [ 1 | 5 | 10 ]",
      "Actions: [-1 / -Step] [ Reset ] [+1 / +Step]",
      "Floor boundary: Count never drops below 0"
    ]),
  },

  {
    id: 1007,
    title: "Create a Two-way binding Input",
    category: "hooks",
    categoryIndex: 2,
    categoryName: "2. State & Hooks",
    slug: "react-q7-create-a-two-way-binding-input",
    difficulty: "medium",
    description: "Build a controlled text area input with two-way data binding. As the user types, show live word count, character count, uppercase preview, and a 'Clear All' button.",
    expectedBehavior: "Live synchronization between input and displayed statistics. Max 150 characters with remaining count counter.",
    starterCode: JSON.stringify({
      "/App.js": `import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const MAX_CHARS = 150;

  const charCount = text.length;
  const wordCount = text.trim() ? text.trim().split(/\\s+/).length : 0;
  const remaining = MAX_CHARS - charCount;

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 440, margin: "auto" }}>
      <h2>Two-Way Binding Input</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS))}
        placeholder="Type your message here..."
        rows={4}
        style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #cbd5e1", boxSizing: "border-box" }}
      />
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: remaining < 10 ? "#ef4444" : "#64748b", marginTop: 4 }}>
        <span>Words: {wordCount} | Chars: {charCount}</span>
        <span>{remaining} chars left</span>
      </div>

      <div style={{ marginTop: 16 }}>
        <button onClick={() => setText("")} style={{ padding: "6px 12px", background: "#f1f5f9", border: "1px solid #cbd5e1", borderRadius: 4, cursor: "pointer" }}>
          Clear All
        </button>
      </div>

      {text && (
        <div style={{ marginTop: 16, padding: 12, background: "#f8fafc", borderRadius: 6, border: "1px dashed #cbd5e1" }}>
          <span style={{ fontSize: 11, color: "#94a3b8", display: "block" }}>UPPERCASE PREVIEW:</span>
          <p style={{ margin: "4px 0 0", fontSize: 13, wordBreak: "break-all" }}>{text.toUpperCase()}</p>
        </div>
      )}
    </div>
  );
}
`
    }),
    hints: [
      "In a controlled input, set value={text} and onChange={(e) => setText(e.target.value)}.",
      "Derive word count and remaining character count during render instead of storing redundant state."
    ],
    explanationQuestions: [
      "What is the difference between controlled and uncontrolled components?",
      "Why should derived values (like character count) not be stored in separate state variables?"
    ],
    active: true,
    previewImage: makeSvgMockup("Two-Way Input", "Controlled Textarea & Metrics", [
      "Textarea: Controlled input syncing to state",
      "Metrics bar: Words: X | Chars: Y | Remaining: Z",
      "Live uppercase preview panel below",
      "Clear button to reset textarea"
    ]),
  },

  {
    id: 1008,
    title: "Toggle Visibility of a Modal",
    category: "hooks",
    categoryIndex: 2,
    categoryName: "2. State & Hooks",
    slug: "react-q8-toggle-visibility-of-a-modal",
    difficulty: "medium",
    description: "Build an accessible Modal dialog with open/close state. The modal should open on button click, and close on: (1) close 'X' button, (2) backdrop click, or (3) pressing the Escape key.",
    expectedBehavior: "Render an 'Open Modal' button. When open, display a darkened overlay and modal box. Clicking outside or pressing Escape closes it.",
    starterCode: JSON.stringify({
      "/App.js": `import { useState, useEffect } from "react";

function Modal({ isOpen, onClose, title, children }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ background: "#fff", borderRadius: 8, padding: 24, maxWidth: 400, width: "90%", boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)" }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h3 style={{ margin: 0, fontSize: 18 }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 18, cursor: "pointer", color: "#64748b" }}>×</button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24, textAlign: "center" }}>
      <h2>Modal Dialog Demo</h2>
      <button onClick={() => setOpen(true)} style={{ padding: "8px 16px", background: "#38bdf8", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" }}>
        Open Modal
      </button>

      <Modal isOpen={open} onClose={() => setOpen(false)} title="Confirm Action">
        <p style={{ fontSize: 14, color: "#475569" }}>Are you sure you want to proceed with this operation?</p>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 20 }}>
          <button onClick={() => setOpen(false)} style={{ padding: "6px 12px", borderRadius: 4, border: "1px solid #cbd5e1", background: "#f8fafc", cursor: "pointer" }}>Cancel</button>
          <button onClick={() => { alert("Confirmed!"); setOpen(false); }} style={{ padding: "6px 12px", borderRadius: 4, border: "none", background: "#22c55e", color: "#fff", cursor: "pointer" }}>Confirm</button>
        </div>
      </Modal>
    </div>
  );
}
`
    }),
    hints: [
      "Use e.stopPropagation() on the modal container so clicking inside doesn't trigger the backdrop onClose.",
      "Clean up the window 'keydown' event listener in the useEffect return function."
    ],
    explanationQuestions: [
      "Why must event listeners added in useEffect be cleaned up in the return statement?",
      "What is event bubbling, and why did we call e.stopPropagation() on the modal dialog?"
    ],
    active: true,
    previewImage: makeSvgMockup("Modal Dialog", "Overlay & Dismiss Interactions", [
      "Trigger: [ Open Modal ] button",
      "Backdrop: Semi-transparent dark overlay (click to close)",
      "Modal Box: Title, Body text, [Cancel] [Confirm]",
      "Keyboard shortcut: Escape key automatically closes modal"
    ]),
  },

  {
    id: 1009,
    title: "Fetch data with useEffect",
    category: "hooks",
    categoryIndex: 2,
    categoryName: "2. State & Hooks",
    slug: "react-q9-fetch-data-with-useeffect",
    difficulty: "medium",
    description: "Build a component that simulates an asynchronous API call to fetch a user list on mount using `useEffect`. Display a loading spinner or indicator during the request, and render the fetched list once complete.",
    expectedBehavior: "Show 'Loading users...' initially. After 600ms simulated delay, render the list of users with a 'Refetch' button to trigger the fetch again.",
    starterCode: JSON.stringify({
      "/App.js": `import { useState, useEffect } from "react";

const MOCK_API_DATA = [
  { id: 1, name: "Leanne Graham", company: "Romaguera-Crona" },
  { id: 2, name: "Ervin Howell", company: "Deckow-Crist" },
  { id: 3, name: "Clementine Bauch", company: "Romaguera-Jacobson" },
];

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setUsers(MOCK_API_DATA);
      setLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [reloadKey]);

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 440, margin: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ margin: 0 }}>User Directory</h2>
        <button onClick={() => setReloadKey(k => k + 1)} style={{ padding: "4px 10px", fontSize: 12 }}>
          Refetch
        </button>
      </div>

      <div style={{ marginTop: 16 }}>
        {loading ? (
          <p style={{ color: "#38bdf8", fontWeight: "bold" }}>Loading users from API...</p>
        ) : (
          <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
            {users.map(u => (
              <li key={u.id}>
                <strong>{u.name}</strong> - <span style={{ color: "#64748b" }}>{u.company}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
`
    }),
    hints: [
      "Use an empty dependency array [] to run the effect only on initial mount.",
      "Always track loading and error states when fetching asynchronous data."
    ],
    explanationQuestions: [
      "What happens if you omit the dependency array in useEffect?",
      "How do you handle race conditions or cancelled requests if the component unmounts mid-fetch?"
    ],
    active: true,
    previewImage: makeSvgMockup("Data Fetching with useEffect", "Asynchronous States & Mount Cycle", [
      "State 1: 'Loading users from API...' spinner/text",
      "State 2: Rendered list of users and companies",
      "Action: [Refetch] button triggers fresh fetch cycle"
    ]),
  },

  {
    id: 1010,
    title: "Build a Timer with useEffect cleanup",
    category: "hooks",
    categoryIndex: 2,
    categoryName: "2. State & Hooks",
    slug: "react-q10-build-a-timer-with-useeffect-cleanup",
    difficulty: "medium",
    description: "Build a Stopwatch / Timer component that tracks elapsed seconds. Support Start, Pause, and Reset controls. Ensure `setInterval` is properly cleared in the `useEffect` cleanup function to prevent memory leaks.",
    expectedBehavior: "Display formatted time (mm:ss). Ticking occurs every second when active, pauses when toggled, and resets cleanly to 00:00.",
    starterCode: JSON.stringify({
      "/App.js": `import { useState, useEffect } from "react";

export default function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    // Cleanup interval on pause or unmount
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning]);

  const formatTime = (totalSeconds) => {
    const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const secs = String(totalSeconds % 60).padStart(2, "0");
    return \`\${mins}:\${secs}\`;
  };

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24, textAlign: "center", maxWidth: 320, margin: "auto" }}>
      <h2>Stopwatch Timer</h2>
      <div style={{ fontSize: 56, fontFamily: "monospace", margin: "20px 0", color: "#38bdf8" }}>
        {formatTime(seconds)}
      </div>

      <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
        <button
          onClick={() => setIsRunning(!isRunning)}
          style={{ padding: "8px 18px", borderRadius: 4, background: isRunning ? "#f59e0b" : "#22c55e", color: "#fff", border: "none", cursor: "pointer", fontWeight: "bold" }}
        >
          {isRunning ? "Pause" : "Start"}
        </button>
        <button
          onClick={() => { setIsRunning(false); setSeconds(0); }}
          style={{ padding: "8px 18px", borderRadius: 4, background: "#64748b", color: "#fff", border: "none", cursor: "pointer" }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
`
    }),
    hints: [
      "Return a cleanup function from useEffect that calls clearInterval.",
      "Use setSeconds(prev => prev + 1) to avoid stale closures in the timer callback."
    ],
    explanationQuestions: [
      "What is a stale closure in React, and how does functional state update solve it?",
      "Why is clearing intervals or timeouts essential when components unmount?"
    ],
    active: true,
    previewImage: makeSvgMockup("Timer with Cleanup", "Interval Management & Format", [
      "Monospace Display: [ 00:15 ] (mm:ss format)",
      "Action: [ Start ] / [ Pause ] toggle",
      "Action: [ Reset ] stops and clears to 00:00",
      "Clean clearInterval on state change or unmount"
    ]),
  },

  {
    id: 1011,
    title: "Form Validation with useState",
    category: "hooks",
    categoryIndex: 2,
    categoryName: "2. State & Hooks",
    slug: "react-q11-form-validation-with-usestate",
    difficulty: "medium",
    description: "Build a signup form with `email` and `password` fields. Implement client-side validation: email must contain `@` and a domain dot; password must be at least 8 characters. Show validation error messages and disable the Submit button until valid.",
    expectedBehavior: "Real-time or on-blur validation error messages. Successful submission shows confirmation banner.",
    starterCode: JSON.stringify({
      "/App.js": `import { useState } from "react";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isEmailValid = email.includes("@") && email.includes(".");
  const isPasswordValid = password.length >= 8;
  const isFormValid = isEmailValid && isPasswordValid;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isFormValid) setSubmitted(true);
  };

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 360, margin: "auto" }}>
      <h2>Sign Up Form</h2>
      {submitted ? (
        <div style={{ padding: 16, background: "#dcfce7", color: "#166534", borderRadius: 6 }}>
          Account created successfully for <strong>{email}</strong>!
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 12 }}>
            <label style={{ display: "block", fontSize: 13, marginBottom: 4 }}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
              style={{ width: "100%", padding: 8, borderRadius: 4, border: "1px solid #cbd5e1" }}
            />
            {email && !isEmailValid && (
              <span style={{ fontSize: 11, color: "#ef4444" }}>Enter a valid email address</span>
            )}
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 13, marginBottom: 4 }}>Password (min 8 chars)</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{ width: "100%", padding: 8, borderRadius: 4, border: "1px solid #cbd5e1" }}
            />
            {password && !isPasswordValid && (
              <span style={{ fontSize: 11, color: "#ef4444" }}>Password must be at least 8 characters</span>
            )}
          </div>

          <button
            type="submit"
            disabled={!isFormValid}
            style={{ width: "100%", padding: 10, background: isFormValid ? "#38bdf8" : "#cbd5e1", color: "#fff", border: "none", borderRadius: 4, cursor: isFormValid ? "pointer" : "not-allowed", fontWeight: "bold" }}
          >
            Create Account
          </button>
        </form>
      )}
    </div>
  );
}
`
    }),
    hints: [
      "Derive isFormValid from field validation rules instead of managing extra state variables.",
      "Disable the submit button when isFormValid is false."
    ],
    explanationQuestions: [
      "Why is validating forms on submit or blur often preferred over showing errors on first keystroke?",
      "How do uncontrolled forms using FormData compare to controlled useState forms?"
    ],
    active: true,
    previewImage: makeSvgMockup("Form Validation", "Real-Time Field Constraints", [
      "Email input: checks for '@' and '.'",
      "Password input: minimum 8 characters check",
      "Validation warnings: displayed below invalid fields",
      "[ Create Account ]: button disabled until inputs are valid"
    ]),
  },

  {
    id: 1012,
    title: "Implement a search filter on a list",
    category: "hooks",
    categoryIndex: 2,
    categoryName: "2. State & Hooks",
    slug: "react-q12-implement-a-search-filter-on-a-list",
    difficulty: "medium",
    description: "Implement a real-time search filter over a list of programming languages. Filter items by name case-insensitively, and show an 'No matching languages found' message when the filter returns zero results.",
    expectedBehavior: "Typing into the input filters the displayed list instantly. Clearing the input restores all items.",
    starterCode: JSON.stringify({
      "/App.js": `import { useState } from "react";

const LANGUAGES = [
  "JavaScript", "TypeScript", "Python", "Java", "C++",
  "Go", "Rust", "Ruby", "Swift", "Kotlin", "PHP", "Dart"
];

export default function App() {
  const [query, setQuery] = useState("");

  const filtered = LANGUAGES.filter((lang) =>
    lang.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 380, margin: "auto" }}>
      <h2>Language Filter</h2>
      <input
        type="text"
        placeholder="Search languages..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ width: "100%", padding: 8, borderRadius: 4, border: "1px solid #cbd5e1", marginBottom: 16 }}
      />

      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {filtered.map((lang) => (
          <li key={lang} style={{ padding: "8px 12px", borderBottom: "1px solid #f1f5f9", fontSize: 14 }}>
            {lang}
          </li>
        ))}
      </ul>

      {filtered.length === 0 && (
        <p style={{ color: "#94a3b8", textAlign: "center", fontStyle: "italic", marginTop: 16 }}>
          No languages matching "{query}"
        </p>
      )}
    </div>
  );
}
`
    }),
    hints: [
      "Use .toLowerCase().includes(...) on both query and item text for case-insensitive filtering.",
      "Calculate filtered items during the render pass; do not sync filtered list to separate state."
    ],
    explanationQuestions: [
      "Why should the filtered array be derived during render rather than maintained in a second useState?",
      "At what list size does client-side filtering benefit from useMemo or virtualization?"
    ],
    active: true,
    previewImage: makeSvgMockup("Search Filter", "Case-Insensitive List Filtering", [
      "Search bar: 'Search languages...'",
      "Filtered list items: matching items rendered with keys",
      "Empty state: 'No languages matching...' when query misses"
    ]),
  },

  {
    id: 1013,
    title: "Create an Image Carousel",
    category: "hooks",
    categoryIndex: 2,
    categoryName: "2. State & Hooks",
    slug: "react-q13-create-an-image-carousel",
    difficulty: "medium",
    description: "Build an Image Carousel component with: Previous and Next navigation buttons, slide indicator dots, and wraparound indexing (clicking Next on the last image returns to the first).",
    expectedBehavior: "Display active image slide with title, Prev/Next buttons that update current index, and clickable indicator dots.",
    starterCode: JSON.stringify({
      "/App.js": `import { useState } from "react";

const SLIDES = [
  { id: 1, title: "Mountain Vista", color: "#0284c7" },
  { id: 2, title: "Emerald Valley", color: "#059669" },
  { id: 3, title: "Sunset Dunes", color: "#d97706" },
  { id: 4, title: "Violet Aurora", color: "#7c3aed" },
];

export default function App() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent((c) => (c + 1) % SLIDES.length);
  const prevSlide = () => setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length);

  const active = SLIDES[current];

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 420, margin: "auto", textAlign: "center" }}>
      <h2>Image Carousel</h2>
      
      {/* Slide Display */}
      <div style={{ height: 200, background: active.color, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 22, fontWeight: "bold", transition: "background 0.3s" }}>
        {active.title}
      </div>

      {/* Navigation Controls */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16 }}>
        <button onClick={prevSlide} style={{ padding: "6px 14px", borderRadius: 4, border: "1px solid #ccc", cursor: "pointer" }}>← Prev</button>
        
        {/* Indicator Dots */}
        <div style={{ display: "flex", gap: 6 }}>
          {SLIDES.map((s, idx) => (
            <div
              key={s.id}
              onClick={() => setCurrent(idx)}
              style={{ width: 10, height: 10, borderRadius: "50%", background: idx === current ? "#38bdf8" : "#cbd5e1", cursor: "pointer" }}
            />
          ))}
        </div>

        <button onClick={nextSlide} style={{ padding: "6px 14px", borderRadius: 4, border: "1px solid #ccc", cursor: "pointer" }}>Next →</button>
      </div>
    </div>
  );
}
`
    }),
    hints: [
      "Use modulo arithmetic: (curr + 1) % length to wrap forward.",
      "Use (curr - 1 + length) % length to wrap backward safely without negative indexes."
    ],
    explanationQuestions: [
      "How does modulo arithmetic prevent index out of bounds in circular carousels?",
      "How would you add an automatic slideshow timer using useEffect?"
    ],
    active: true,
    previewImage: makeSvgMockup("Image Carousel", "Wraparound Slider & Indicators", [
      "Slide display box with color and title",
      "[ ← Prev ] and [ Next → ] navigation buttons",
      "Indicator dots: [ • • • • ] showing active slide position"
    ]),
  },

  {
    id: 1014,
    title: "Accordion component",
    category: "hooks",
    categoryIndex: 2,
    categoryName: "2. State & Hooks",
    slug: "react-q14-accordion-component",
    difficulty: "medium",
    description: "Build an expandable Accordion FAQ list. When an accordion item header is clicked, its body content expands. Clicking an already-expanded item collapses it. Only one item should be open at any given time.",
    expectedBehavior: "Render FAQ panels. Clicking a header expands that panel and collapses any previously opened panel.",
    starterCode: JSON.stringify({
      "/App.js": `import { useState } from "react";

const FAQ = [
  { id: 1, question: "What is React?", answer: "React is a JavaScript library for building component-driven user interfaces." },
  { id: 2, question: "What are React Hooks?", answer: "Hooks are functions that let functional components hook into React state and lifecycle features." },
  { id: 3, question: "What is the Virtual DOM?", answer: "A lightweight in-memory representation of the real DOM used to compute efficient UI updates." },
];

export default function App() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 440, margin: "auto" }}>
      <h2>Frequently Asked Questions</h2>
      <div style={{ border: "1px solid #e2e8f0", borderRadius: 8, overflow: "hidden" }}>
        {FAQ.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} style={{ borderBottom: "1px solid #e2e8f0" }}>
              <button
                onClick={() => toggle(item.id)}
                style={{ width: "100%", padding: "14px 16px", background: "#f8fafc", border: "none", textAlign: "left", fontSize: 14, fontWeight: "600", display: "flex", justifyContent: "space-between", cursor: "pointer" }}
              >
                <span>{item.question}</span>
                <span>{isOpen ? "−" : "+"}</span>
              </button>
              {isOpen && (
                <div style={{ padding: 16, fontSize: 13, color: "#475569", background: "#fff", lineHeight: 1.6 }}>
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
`
    }),
    hints: [
      "Track openId (number | null) in state.",
      "If clicked id equals openId, set to null; otherwise set to clicked id."
    ],
    explanationQuestions: [
      "How would you modify this accordion to support multiple simultaneously opened panels?",
      "Why is conditionally rendering content ({isOpen && <Content />}) often preferred over CSS display: none?"
    ],
    active: true,
    previewImage: makeSvgMockup("Expandable Accordion", "Single-Panel Toggle Interaction", [
      "[+] What is React? (collapsed)",
      "[−] What are React Hooks? (expanded panel with answer)",
      "[+] What is the Virtual DOM? (collapsed)",
      "Opening one panel automatically closes any other"
    ]),
  },

  {
    id: 1015,
    title: "Debounced search input",
    category: "hooks",
    categoryIndex: 2,
    categoryName: "2. State & Hooks",
    slug: "react-q15-debounced-search-input",
    difficulty: "medium",
    description: "Implement a debounced search input component. The input text updates immediately as the user types, but the debounced search query only updates 400ms after the user stops typing.",
    expectedBehavior: "Live input value shows instant keystrokes. 'Executing API search for: [term]' indicator updates only after 400ms pause.",
    starterCode: JSON.stringify({
      "/App.js": `import { useState, useEffect } from "react";

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    setIsTyping(true);
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
      setIsTyping(false);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 420, margin: "auto" }}>
      <h2>Debounced Search Input</h2>
      <input
        type="text"
        placeholder="Type quickly..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #cbd5e1", fontSize: 14 }}
      />

      <div style={{ marginTop: 16, padding: 14, background: "#f8fafc", borderRadius: 6, border: "1px solid #e2e8f0" }}>
        <p style={{ margin: "0 0 6px", fontSize: 13, color: "#64748b" }}>
          Immediate Value: <strong>{searchTerm || "(empty)"}</strong>
        </p>
        <p style={{ margin: 0, fontSize: 13, color: isTyping ? "#f59e0b" : "#059669" }}>
          {isTyping ? "⏳ Waiting for typing to pause..." : \`🚀 Debounced Query: "\${debouncedTerm}"\`}
        </p>
      </div>
    </div>
  );
}
`
    }),
    hints: [
      "In useEffect, create a setTimeout that updates debounced state after 400ms.",
      "Always return () => clearTimeout(timer) to abort previous timers on each keystroke."
    ],
    explanationQuestions: [
      "Why is debouncing critical for search autocompletes that query a backend server?",
      "What is the difference between debouncing and throttling?"
    ],
    active: true,
    previewImage: makeSvgMockup("Debounced Search", "Timeout Delay & Cleanup", [
      "Input field: updates immediately on each keystroke",
      "Timer: 400ms delay countdown reset on every keypress",
      "Debounced query: fires API search only after user pauses"
    ]),
  },

  // ══════════════════════════════════════════════════════════════════════════
  // ── 3. Context & Refs (1016–1020) ──
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 1016,
    title: "Focus an input using useRef",
    category: "context",
    categoryIndex: 3,
    categoryName: "3. Context & Refs",
    slug: "react-q16-focus-an-input-using-useref",
    difficulty: "medium",
    description: "Use `useRef` to directly access an `<input>` element in the DOM. Programmatically trigger `.focus()` and `.select()` when the user clicks dedicated action buttons.",
    expectedBehavior: "Clicking 'Focus Input' sets cursor inside the input; clicking 'Select All' highlights input text without re-rendering the component.",
    starterCode: JSON.stringify({
      "/App.js": `import { useRef } from "react";

export default function App() {
  const inputRef = useRef(null);

  const handleFocus = () => {
    if (inputRef.current) inputRef.current.focus();
  };

  const handleSelectAll = () => {
    if (inputRef.current) inputRef.current.select();
  };

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 360, margin: "auto", textAlign: "center" }}>
      <h2>Input Focus with useRef</h2>
      <input
        ref={inputRef}
        type="text"
        defaultValue="Highlight me!"
        style={{ width: "100%", padding: 8, borderRadius: 4, border: "1px solid #cbd5e1", marginBottom: 12, fontSize: 14 }}
      />
      <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
        <button onClick={handleFocus} style={{ padding: "6px 12px", background: "#38bdf8", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" }}>
          Focus Input
        </button>
        <button onClick={handleSelectAll} style={{ padding: "6px 12px", background: "#64748b", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" }}>
          Select All
        </button>
      </div>
    </div>
  );
}
`
    }),
    hints: [
      "Attach the ref via <input ref={inputRef} />.",
      "Access the underlying DOM node via inputRef.current."
    ],
    explanationQuestions: [
      "Why does modifying ref.current not trigger a component re-render?",
      "When is it appropriate to use useRef for DOM access vs relying on declarative React state?"
    ],
    active: true,
    previewImage: makeSvgMockup("DOM Access with useRef", "Direct Node Manipulation", [
      "Input element bound via ref={inputRef}",
      "[ Focus Input ] button invokes inputRef.current.focus()",
      "[ Select All ] button highlights input text",
      "Zero unnecessary re-renders"
    ]),
  },

  {
    id: 1017,
    title: "Track previous state with useRef",
    category: "context",
    categoryIndex: 3,
    categoryName: "3. Context & Refs",
    slug: "react-q17-track-previous-state-with-useref",
    difficulty: "medium",
    description: "Create a custom hook `usePrevious(value)` utilizing a `useRef` and `useEffect` to remember the previous value of a state across renders without initiating an infinite loop.",
    expectedBehavior: "Display both current count and previous count, plus a delta indicator showing whether the count increased or decreased.",
    starterCode: JSON.stringify({
      "/App.js": `import { useState, useRef, useEffect } from "react";

function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}

export default function App() {
  const [count, setCount] = useState(0);
  const prevCount = usePrevious(count);

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 360, margin: "auto", textAlign: "center" }}>
      <h2>Previous State Tracker</h2>
      <div style={{ padding: 16, background: "#f8fafc", borderRadius: 8, border: "1px solid #e2e8f0", margin: "16px 0" }}>
        <p style={{ margin: "4px 0", fontSize: 16 }}>Current Count: <strong>{count}</strong></p>
        <p style={{ margin: "4px 0", fontSize: 14, color: "#64748b" }}>
          Previous Count: <strong>{prevCount !== undefined ? prevCount : "N/A"}</strong>
        </p>
      </div>
      <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
        <button onClick={() => setCount(c => c - 1)} style={{ padding: "6px 14px", borderRadius: 4 }}>-1</button>
        <button onClick={() => setCount(c => c + 1)} style={{ padding: "6px 14px", borderRadius: 4, background: "#38bdf8", color: "#fff", border: "none" }}>+1</button>
      </div>
    </div>
  );
}
`
    }),
    hints: [
      "useEffect runs AFTER the render phase. So returning ref.current in render returns the value from the previous render.",
      "The ref updates in useEffect ready for the NEXT render."
    ],
    explanationQuestions: [
      "Explain the exact render vs effect timing that makes usePrevious work.",
      "Why would storing previous value in a second useState cause an infinite loop?"
    ],
    active: true,
    previewImage: makeSvgMockup("Track Previous State", "usePrevious Hook Mechanism", [
      "Current Count: [ 5 ]",
      "Previous Count: [ 4 ]",
      "Buttons: [-1] [+1] modifying current count",
      "Effect timing preserves previous value across renders"
    ]),
  },

  {
    id: 1018,
    title: "Create a ThemeProvider with Context",
    category: "context",
    categoryIndex: 3,
    categoryName: "3. Context & Refs",
    slug: "react-q18-create-a-themeprovider-with-context",
    difficulty: "medium",
    description: "Build a `ThemeContext` and `ThemeProvider` that manages 'light' vs 'dark' theme modes. Deeply nested child components should consume the context via a custom `useTheme()` hook to adapt colors and toggle theme.",
    expectedBehavior: "Render header and body cards that switch between dark and light themes dynamically without prop drilling.",
    starterCode: JSON.stringify({
      "/App.js": `import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark");
  const toggleTheme = () => setTheme(t => t === "dark" ? "light" : "dark");

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function useTheme() {
  return useContext(ThemeContext);
}

function ThemedCard() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div style={{
      background: isDark ? "#1e293b" : "#ffffff",
      color: isDark ? "#f8fafc" : "#0f172a",
      border: isDark ? "1px solid #334155" : "1px solid #e2e8f0",
      padding: 24,
      borderRadius: 8,
      textAlign: "center",
      transition: "all 0.3s"
    }}>
      <h3>Current Theme: {theme.toUpperCase()}</h3>
      <p style={{ color: isDark ? "#94a3b8" : "#64748b", fontSize: 13 }}>
        This component consumes theme state from ThemeContext without any prop drilling!
      </p>
      <button
        onClick={toggleTheme}
        style={{
          marginTop: 12,
          padding: "8px 16px",
          borderRadius: 4,
          background: isDark ? "#38bdf8" : "#0f172a",
          color: isDark ? "#0f172a" : "#ffffff",
          border: "none",
          cursor: "pointer",
          fontWeight: "bold"
        }}
      >
        Switch to {isDark ? "Light" : "Dark"} Mode
      </button>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <div style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 440, margin: "auto" }}>
        <ThemedCard />
      </div>
    </ThemeProvider>
  );
}
`
    }),
    hints: [
      "Create context with createContext(), wrap with Provider value={{ ... }}, consume with useContext(ThemeContext).",
      "Provide custom hook useTheme() to keep consumers clean."
    ],
    explanationQuestions: [
      "What problem does React Context solve that prop drilling causes?",
      "Why should the Context value object be memoized in high-frequency update apps?"
    ],
    active: true,
    previewImage: makeSvgMockup("Theme Context Provider", "Global Theme Consumption", [
      "ThemeProvider: wraps component hierarchy",
      "Consumer: ThemedCard reading theme & toggleTheme()",
      "Live toggle: Dark mode (#1e293b) <-> Light mode (#ffffff)",
      "Zero prop drilling through intermediate components"
    ]),
  },

  {
    id: 1019,
    title: "AuthContext for user login state",
    category: "context",
    categoryIndex: 3,
    categoryName: "3. Context & Refs",
    slug: "react-q19-authcontext-for-user-login-state",
    difficulty: "medium",
    description: "Implement an authentication state container with `AuthContext`. Manage `{ user, isAuthenticated, login, logout }`. Build navigation bar and profile view components that update when authentication state changes.",
    expectedBehavior: "Clicking 'Log In' populates user credentials and shows the user dashboard. Clicking 'Log Out' resets state back to guest mode.",
    starterCode: JSON.stringify({
      "/App.js": `import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email) => setUser({ email, name: email.split("@")[0] });
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  return useContext(AuthContext);
}

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: "12px 16px", background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
      <strong>Proofstack App</strong>
      {isAuthenticated ? (
        <div>
          <span style={{ fontSize: 13, marginRight: 10 }}>Hi, {user.name}</span>
          <button onClick={logout} style={{ fontSize: 12, padding: "4px 8px" }}>Log Out</button>
        </div>
      ) : (
        <span style={{ fontSize: 12, color: "#94a3b8" }}>Not Logged In</span>
      )}
    </nav>
  );
}

function Dashboard() {
  const { user, isAuthenticated, login } = useAuth();
  return (
    <div style={{ padding: 20 }}>
      {isAuthenticated ? (
        <div>
          <h3>Welcome to your Dashboard, {user.name}!</h3>
          <p style={{ color: "#475569", fontSize: 13 }}>Email: {user.email}</p>
        </div>
      ) : (
        <div>
          <h3>Guest Portal</h3>
          <button onClick={() => login("developer@code.gessions.com")} style={{ padding: "8px 16px", background: "#38bdf8", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" }}>
            Log in as developer@code.gessions.com
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <div style={{ fontFamily: "sans-serif", maxWidth: 440, margin: "auto", border: "1px solid #e2e8f0", borderRadius: 8, overflow: "hidden" }}>
        <Navbar />
        <Dashboard />
      </div>
    </AuthProvider>
  );
}
`
    }),
    hints: [
      "Use isAuthenticated: Boolean(user) to expose a convenient boolean flag.",
      "Wrap application tree in AuthProvider to make auth available everywhere."
    ],
    explanationQuestions: [
      "How would you persist auth state across page reloads using localStorage?",
      "Why is context appropriate for auth user state?"
    ],
    active: true,
    previewImage: makeSvgMockup("Auth Context", "Global Authentication State", [
      "Navbar: displays current user name or 'Not Logged In'",
      "Dashboard: switches between guest login and user dashboard",
      "State: user, isAuthenticated, login(email), logout()"
    ]),
  },

  {
    id: 1020,
    title: "Multistep form using Context",
    category: "context",
    categoryIndex: 3,
    categoryName: "3. Context & Refs",
    slug: "react-q20-multistep-form-using-context",
    difficulty: "medium",
    description: "Build a 3-step wizard form (Step 1: Account Info, Step 2: Preferences, Step 3: Confirmation) where form data is preserved in a shared Context as the user steps forward and backward.",
    expectedBehavior: "Step progress indicator (1 of 3, 2 of 3, 3 of 3). Next and Back buttons preserve inputs across step transitions.",
    starterCode: JSON.stringify({
      "/App.js": `import { createContext, useContext, useState } from "react";

const FormContext = createContext();

function FormProvider({ children }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ username: "", plan: "Pro" });

  const updateField = (field, val) => setFormData(prev => ({ ...prev, [field]: val }));
  const nextStep = () => setStep(s => Math.min(3, s + 1));
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  return (
    <FormContext.Provider value={{ step, formData, updateField, nextStep, prevStep }}>
      {children}
    </FormContext.Provider>
  );
}

const useFormWizard = () => useContext(FormContext);

function StepContent() {
  const { step, formData, updateField } = useFormWizard();

  if (step === 1) {
    return (
      <div>
        <h4>Step 1: Account Info</h4>
        <input
          type="text"
          placeholder="Enter username"
          value={formData.username}
          onChange={(e) => updateField("username", e.target.value)}
          style={{ width: "100%", padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
        />
      </div>
    );
  }
  if (step === 2) {
    return (
      <div>
        <h4>Step 2: Choose Plan</h4>
        <select
          value={formData.plan}
          onChange={(e) => updateField("plan", e.target.value)}
          style={{ width: "100%", padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
        >
          <option value="Starter">Starter - Free</option>
          <option value="Pro">Pro - $19/mo</option>
          <option value="Enterprise">Enterprise - $99/mo</option>
        </select>
      </div>
    );
  }
  return (
    <div>
      <h4>Step 3: Confirmation</h4>
      <p>Username: <strong>{formData.username || "(not provided)"}</strong></p>
      <p>Selected Plan: <strong>{formData.plan}</strong></p>
    </div>
  );
}

export default function App() {
  return (
    <FormProvider>
      <div style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 380, margin: "auto", border: "1px solid #e2e8f0", borderRadius: 8 }}>
        <h3>Registration Wizard</h3>
        <StepContent />
        <NavigationButtons />
      </div>
    </FormProvider>
  );
}

function NavigationButtons() {
  const { step, nextStep, prevStep } = useFormWizard();
  return (
    <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20 }}>
      <button onClick={prevStep} disabled={step === 1} style={{ padding: "6px 14px", borderRadius: 4 }}>
        Back
      </button>
      <button onClick={nextStep} style={{ padding: "6px 14px", borderRadius: 4, background: "#38bdf8", color: "#fff", border: "none" }}>
        {step === 3 ? "Complete" : "Next"}
      </button>
    </div>
  );
}
`
    }),
    hints: [
      "Keep form state in context so transitioning between steps doesn't wipe unsubmitted inputs.",
      "Disable Back button on Step 1; change Next button text to 'Complete' on Step 3."
    ],
    explanationQuestions: [
      "What are the benefits of decoupling form step components via Context?",
      "How do you perform step-by-step validation before allowing nextStep() to proceed?"
    ],
    active: true,
    previewImage: makeSvgMockup("Multi-Step Wizard", "Context-Backed Multi-Step Form", [
      "Step 1: Account credentials (username/email)",
      "Step 2: Plan selector (Starter / Pro / Enterprise)",
      "Step 3: Review & Confirmation summary",
      "[Back] and [Next / Complete] buttons with preserved state"
    ]),
  },

  // ══════════════════════════════════════════════════════════════════════════
  // ── 4. Performance & Advanced (1021–1025) ──
  // ══════════════════════════════════════════════════════════════════════════
  {
    id: 1021,
    title: "Optimize a slow list with React.memo",
    category: "performance",
    categoryIndex: 4,
    categoryName: "4. Performance & Advanced",
    slug: "react-q21-optimize-a-slow-list-with-react-memo",
    difficulty: "hard",
    description: "Demonstrate `React.memo` performance optimization. Prevent child list items from re-rendering when an unrelated parent input state changes. Show render counters next to each item to prove whether it re-rendered.",
    expectedBehavior: "Typing in the top filter input does not trigger re-renders on memoized child items whose props remained identical.",
    starterCode: JSON.stringify({
      "/App.js": `import React, { useState, useRef } from "react";

// Memoized Child Component
const ListItem = React.memo(function ListItem({ text }) {
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <div style={{ padding: "8px 12px", borderBottom: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", fontSize: 13 }}>
      <span>{text}</span>
      <span style={{ fontSize: 11, background: "#e0f2fe", color: "#0369a1", padding: "2px 6px", borderRadius: 4 }}>
        Renders: {renderCount.current}
      </span>
    </div>
  );
});

export default function App() {
  const [unrelatedCount, setUnrelatedCount] = useState(0);
  const [items] = useState(["Optimized Item Alpha", "Optimized Item Beta", "Optimized Item Gamma"]);

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 420, margin: "auto" }}>
      <h2>React.memo Optimization</h2>
      <div style={{ marginBottom: 16 }}>
        <button onClick={() => setUnrelatedCount(c => c + 1)} style={{ padding: "8px 14px", background: "#38bdf8", color: "#fff", border: "none", borderRadius: 4 }}>
          Re-render Parent ({unrelatedCount})
        </button>
        <p style={{ fontSize: 12, color: "#64748b", margin: "6px 0 0" }}>
          Notice that child item render counters do NOT increment because of React.memo!
        </p>
      </div>

      <div style={{ border: "1px solid #e2e8f0", borderRadius: 6, overflow: "hidden" }}>
        {items.map((it) => (
          <ListItem key={it} text={it} />
        ))}
      </div>
    </div>
  );
}
`
    }),
    hints: [
      "Wrap components with React.memo(Component) to shallowly compare incoming props.",
      "If props are unchanged, React skips rendering the component and reuses the last rendered output."
    ],
    explanationQuestions: [
      "What is the difference between shallow prop comparison and deep prop comparison?",
      "Why does passing an inline object or arrow function break React.memo unless useCallback/useMemo is used?"
    ],
    active: true,
    previewImage: makeSvgMockup("React.memo Optimization", "Shallow Prop Memoization", [
      "Parent Button: Re-renders parent state (unrelatedCount)",
      "Memoized items: [Item Alpha] (Renders: 1)",
      "Memoized items: [Item Beta] (Renders: 1)",
      "Render counters remain frozen despite parent re-renders"
    ]),
  },

  {
    id: 1022,
    title: "Memoize heavy calculations with useMemo",
    category: "performance",
    categoryIndex: 4,
    categoryName: "4. Performance & Advanced",
    slug: "react-q22-memoize-heavy-calculations-with-usememo",
    difficulty: "hard",
    description: "Use `useMemo` to cache an expensive computation (counting primes or summing large arrays). Verify that toggling unrelated state (like dark/light theme) does not re-run the expensive calculation.",
    expectedBehavior: "Heavy computation only re-runs when its dependency changes. UI theme toggling responds instantaneously without lag.",
    starterCode: JSON.stringify({
      "/App.js": `import { useState, useMemo } from "react";

function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

export default function App() {
  const [max, setMax] = useState(5000);
  const [darkTheme, setDarkTheme] = useState(false);

  // Memoized expensive prime counter
  const primeCount = useMemo(() => {
    console.log("Computing prime count for max =", max);
    let count = 0;
    for (let i = 2; i <= max; i++) {
      if (isPrime(i)) count++;
    }
    return count;
  }, [max]);

  return (
    <div style={{
      fontFamily: "sans-serif",
      padding: 24,
      maxWidth: 440,
      margin: "auto",
      background: darkTheme ? "#0f172a" : "#ffffff",
      color: darkTheme ? "#f8fafc" : "#0f172a",
      borderRadius: 8,
      border: "1px solid #cbd5e1"
    }}>
      <h2>useMemo Heavy Calculation</h2>
      <p style={{ fontSize: 13, color: darkTheme ? "#94a3b8" : "#64748b" }}>
        Primes up to {max}: <strong style={{ color: "#38bdf8" }}>{primeCount}</strong>
      </p>

      <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
        <button onClick={() => setMax(m => m + 1000)} style={{ padding: "6px 12px", borderRadius: 4 }}>
          Increase Max (+1000)
        </button>
        <button onClick={() => setDarkTheme(!darkTheme)} style={{ padding: "6px 12px", borderRadius: 4, background: "#64748b", color: "#fff", border: "none" }}>
          Toggle Theme (Instant)
        </button>
      </div>
    </div>
  );
}
`
    }),
    hints: [
      "Wrap computation in useMemo(() => compute(dep), [dep]).",
      "Notice that toggling theme re-renders the component, but the useMemo callback is not executed."
    ],
    explanationQuestions: [
      "What is the CPU vs memory tradeoff of using useMemo?",
      "When is premature optimization with useMemo harmful?"
    ],
    active: true,
    previewImage: makeSvgMockup("useMemo Computation", "Caching Expensive Calculations", [
      "Expensive Calculation: Primes up to N (memoized)",
      "[ Increase Max ]: changes dependency and recomputes",
      "[ Toggle Theme ]: re-renders instantly without recalculation"
    ]),
  },

  {
    id: 1023,
    title: "Prevent unnecessary renders with useCallback",
    category: "performance",
    categoryIndex: 4,
    categoryName: "4. Performance & Advanced",
    slug: "react-q23-prevent-unnecessary-renders-with-usecallback",
    difficulty: "hard",
    description: "Prevent breaking `React.memo` on child components by wrapping click handler functions in `useCallback`. Ensure the child component only re-renders when necessary.",
    expectedBehavior: "Passing a memoized callback ensures the child component's render count does not increase when parent state updates.",
    starterCode: JSON.stringify({
      "/App.js": `import React, { useState, useCallback, useRef } from "react";

const ActionButton = React.memo(function ActionButton({ onClick, label }) {
  const renders = useRef(0);
  renders.current += 1;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 12 }}>
      <button onClick={onClick} style={{ padding: "6px 14px", background: "#38bdf8", color: "#fff", border: "none", borderRadius: 4 }}>
        {label}
      </button>
      <span style={{ fontSize: 11, color: "#64748b" }}>Child Renders: {renders.current}</span>
    </div>
  );
});

export default function App() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  // Memoized callback function: stable reference across renders
  const handleAction = useCallback(() => {
    alert("Action clicked!");
  }, []);

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 420, margin: "auto" }}>
      <h2>useCallback Optimization</h2>
      <input
        type="text"
        placeholder="Type to trigger parent re-renders..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: "100%", padding: 8, borderRadius: 4, border: "1px solid #cbd5e1" }}
      />
      <p style={{ fontSize: 12, color: "#64748b" }}>Parent Text: {text}</p>

      <ActionButton onClick={handleAction} label="Stable Callback Button" />
    </div>
  );
}
`
    }),
    hints: [
      "Functions declared inside components get re-created as new references on every render.",
      "useCallback caches the function reference so React.memo prop equality check passes."
    ],
    explanationQuestions: [
      "Why does a new function reference break React.memo even if function logic is identical?",
      "What is referential equality in JavaScript, and how does React use Object.is?"
    ],
    active: true,
    previewImage: makeSvgMockup("useCallback Optimization", "Stable Function References", [
      "Input: Typing re-renders Parent Component",
      "useCallback: Keeps handleAction function reference identical",
      "Memoized ActionButton: Child Renders count stays at 1"
    ]),
  },

  {
    id: 1024,
    title: "Create a custom useFetch hook",
    category: "performance",
    categoryIndex: 4,
    categoryName: "4. Performance & Advanced",
    slug: "react-q24-create-a-custom-usefetch-hook",
    difficulty: "hard",
    description: "Extract data fetching logic into a reusable custom hook `useFetch(url)`. The hook should manage `data`, `loading`, `error`, and provide a `refetch()` method.",
    expectedBehavior: "Consume the custom hook in a component to display loading spinner, fetched data list, or error message with refetch control.",
    starterCode: JSON.stringify({
      "/App.js": `import { useState, useEffect, useCallback } from "react";

function useFetch(mockData, delay = 500) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(() => {
    setLoading(true);
    setError(null);
    const timer = setTimeout(() => {
      setData(mockData);
      setLoading(false);
    }, delay);
    return () => clearTimeout(timer);
  }, [mockData, delay]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}

const PRODUCTS = [
  { id: 1, name: "Mechanical Keyboard", price: "$120" },
  { id: 2, name: "Ultra-wide Monitor", price: "$450" },
  { id: 3, name: "Ergonomic Chair", price: "$300" },
];

export default function App() {
  const { data, loading, refetch } = useFetch(PRODUCTS, 600);

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 420, margin: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Custom useFetch Hook</h2>
        <button onClick={refetch} style={{ padding: "4px 10px", fontSize: 12 }}>Refetch</button>
      </div>

      <div style={{ marginTop: 16 }}>
        {loading ? (
          <p style={{ color: "#38bdf8" }}>Loading products...</p>
        ) : (
          <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
            {data && data.map(p => (
              <li key={p.id}>{p.name} - <strong>{p.price}</strong></li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
`
    }),
    hints: [
      "Custom hooks are JavaScript functions whose names start with 'use' and can call other hooks.",
      "Return an object containing { data, loading, error, refetch } for flexible destructuring."
    ],
    explanationQuestions: [
      "What are the Rules of Hooks and why must custom hooks start with 'use'?",
      "How does creating custom hooks promote code reusability across a large application?"
    ],
    active: true,
    previewImage: makeSvgMockup("Custom useFetch Hook", "Reusable Async State Hook", [
      "Hook Signature: const { data, loading, error, refetch } = useFetch(url)",
      "Loading indicator while async request is active",
      "Rendered product list with [ Refetch ] button"
    ]),
  },

  {
    id: 1025,
    title: "Create a custom useLocalStorage hook",
    category: "performance",
    categoryIndex: 4,
    categoryName: "4. Performance & Advanced",
    slug: "react-q25-create-a-custom-uselocalstorage-hook",
    difficulty: "hard",
    description: "Build a `useLocalStorage(key, initialValue)` hook that persists state into the browser's `localStorage` and synchronizes across component updates.",
    expectedBehavior: "State values entered by the user persist in localStorage. Refreshing or unmounting the component preserves the saved value.",
    starterCode: JSON.stringify({
      "/App.js": `import { useState, useEffect } from "react";

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      if (typeof window !== "undefined") {
        const item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : initialValue;
      }
    } catch (e) {
      console.error(e);
    }
    return initialValue;
  });

  useEffect(() => {
    try {
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(value));
      }
    } catch (e) {
      console.error(e);
    }
  }, [key, value]);

  return [value, setValue];
}

export default function App() {
  const [notes, setNotes] = useLocalStorage("proofstack_notes", "Hello from localStorage!");

  return (
    <div style={{ fontFamily: "sans-serif", padding: 24, maxWidth: 420, margin: "auto" }}>
      <h2>useLocalStorage Hook</h2>
      <p style={{ fontSize: 13, color: "#64748b" }}>
        Type notes below. Changes persist across browser page refreshes!
      </p>

      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        rows={5}
        style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #cbd5e1", boxSizing: "border-box" }}
      />

      <div style={{ marginTop: 12, display: "flex", justifyContent: "space-between" }}>
        <button onClick={() => setNotes("")} style={{ padding: "6px 12px" }}>Clear</button>
        <button onClick={() => setNotes("Saved default note at " + new Date().toLocaleTimeString())} style={{ padding: "6px 12px", background: "#38bdf8", color: "#fff", border: "none", borderRadius: 4 }}>
          Set Default
        </button>
      </div>
    </div>
  );
}
`
    }),
    hints: [
      "Use lazy initial state: useState(() => JSON.parse(localStorage.getItem(key)) || initialValue) to avoid reading storage on every render.",
      "Safeguard storage calls with try-catch to prevent errors in private browsing modes."
    ],
    explanationQuestions: [
      "Why is passing an initializer function to useState advantageous when accessing localStorage?",
      "How do you handle SSR (Server-Side Rendering) when accessing window.localStorage in Next.js?"
    ],
    active: true,
    previewImage: makeSvgMockup("Custom useLocalStorage Hook", "Browser Storage Synchronization", [
      "Hook Signature: const [notes, setNotes] = useLocalStorage(key, initial)",
      "Lazy initialization avoids redundant disk reads",
      "Persistent textarea notes surviving page reloads",
      "Automatic JSON serialization / deserialization"
    ]),
  },
];
