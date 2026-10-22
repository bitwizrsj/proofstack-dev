import { Challenge } from "./zeroToHeroJava";

export interface ReactCategory {
  id: number;
  title: string;
  description: string;
  count: number;
}

export const REACT_CATEGORIES: ReactCategory[] = [
  { id: 1, title: "1. Components & Props", description: "Mastering JSX and reusable components.", count: 5 },
  { id: 2, title: "2. State & Hooks", description: "Understanding useState, useEffect, and component lifecycle.", count: 10 },
  { id: 3, title: "3. Context & Refs", description: "Global state management and DOM access.", count: 5 },
  { id: 4, title: "4. Performance & Advanced", description: "useMemo, useCallback, and custom hooks.", count: 5 },
];

function getReactQuestionsForTitle(title: string): string[] {
  const t = title.toLowerCase();
  let q1 = "What is the time complexity or rendering performance impact of your solution?";
  let q2 = "Can you walk through your component's lifecycle and re-rendering behavior?";
  
  if (t.includes('prop') || t.includes('component')) {
    q1 = "How did you ensure that your components remain reusable and loosely coupled?";
    q2 = "Did you encounter any prop drilling? If so, how might you solve it in a larger app?";
  } else if (t.includes('state') || t.includes('hook') || t.includes('counter')) {
    q1 = "How did you manage the asynchronous nature of state updates in React?";
    q2 = "What dependency array did you use for any effects, and why?";
  } else if (t.includes('context') || t.includes('ref')) {
    q1 = "Why was Context or Refs appropriate here instead of standard state?";
    q2 = "How did you avoid unnecessary re-renders when the Context value changes?";
  } else if (t.includes('memo') || t.includes('callback') || t.includes('performance')) {
    q1 = "What specific re-renders were you trying to prevent using memoization?";
    q2 = "Is there a tradeoff to using useMemo/useCallback everywhere? Explain.";
  }

  return [q1, q2];
}

export const ALL_REACT_QUESTIONS: Challenge[] = [
  // ── 1. Components & Props ──
  ...[
    "Build a Hello World Component",
    "Create a reusable Button Component",
    "Render a list of User Cards",
    "Conditional rendering with User Profile",
    "Create a layout wrapper using children prop"
  ].map((title, i) => ({
    id: 1001 + i,
    title,
    category: "components",
    categoryIndex: 1,
    categoryName: "1. Components & Props",
    slug: `react-q${1 + i}-${title.toLowerCase().replace(/[^a-z0-0]+/g, '-')}`,
    difficulty: "easy" as const,
    description: `Solve the React challenge: ${title}. Build the requested UI and ensure all tests pass.`,
    expectedBehavior: "Correct React rendering and prop passing.",
    starterCode: JSON.stringify({
      "/App.js": `export default function App() {\n  return (\n    <div>\n      <h1>${title}</h1>\n      {/* Your code here */}\n    </div>\n  );\n}\n`,
      "/App.test.js": `import { render, screen } from '@testing-library/react';\nimport App from './App';\n\ntest('renders without crashing', () => {\n  render(<App />);\n  expect(screen.getByText('${title}')).toBeInTheDocument();\n});\n`
    }),
    hints: ["Check the test file to see exactly what output is expected."],
    explanationQuestions: getReactQuestionsForTitle(title),
    active: true,
    previewImage: `https://placehold.co/600x400/252526/38bdf8?text=${encodeURIComponent(title.split(' ').join('+'))}`,
  })),

  // ── 2. State & Hooks ──
  ...[
    "Build a Counter with useState",
    "Create a Two-way binding Input",
    "Toggle visibility of a modal",
    "Fetch data with useEffect",
    "Build a Timer with useEffect cleanup",
    "Form validation with useState",
    "Implement a search filter on a list",
    "Create an Image Carousel",
    "Accordion component",
    "Debounced search input"
  ].map((title, i) => ({
    id: 1006 + i,
    title,
    category: "hooks",
    categoryIndex: 2,
    categoryName: "2. State & Hooks",
    slug: `react-q${6 + i}-${title.toLowerCase().replace(/[^a-z0-0]+/g, '-')}`,
    difficulty: "medium" as const,
    description: `Solve the React challenge: ${title}. Manage state correctly and handle side-effects safely.`,
    expectedBehavior: "Proper state management and hook usage.",
    starterCode: JSON.stringify({
      "/App.js": `import { useState } from 'react';\n\nexport default function App() {\n  return (\n    <div>\n      <h1>${title}</h1>\n      {/* Your code here */}\n    </div>\n  );\n}\n`,
      "/App.test.js": `import { render, screen } from '@testing-library/react';\nimport App from './App';\n\ntest('renders without crashing', () => {\n  render(<App />);\n  expect(screen.getByText('${title}')).toBeInTheDocument();\n});\n`
    }),
    hints: ["Check the test file to see exactly what output is expected."],
    explanationQuestions: getReactQuestionsForTitle(title),
    active: true,
    previewImage: `https://placehold.co/600x400/252526/38bdf8?text=${encodeURIComponent(title.split(' ').join('+'))}`,
  })),

  // ── 3. Context & Refs ──
  ...[
    "Focus an input using useRef",
    "Track previous state with useRef",
    "Create a ThemeProvider with Context",
    "AuthContext for user login state",
    "Multistep form using Context"
  ].map((title, i) => ({
    id: 1016 + i,
    title,
    category: "context",
    categoryIndex: 3,
    categoryName: "3. Context & Refs",
    slug: `react-q${16 + i}-${title.toLowerCase().replace(/[^a-z0-0]+/g, '-')}`,
    difficulty: "medium" as const,
    description: `Solve the React challenge: ${title}. Avoid prop-drilling or manage direct DOM elements.`,
    expectedBehavior: "Correct usage of useRef and Context API.",
    starterCode: JSON.stringify({
      "/App.js": `export default function App() {\n  return (\n    <div>\n      <h1>${title}</h1>\n      {/* Your code here */}\n    </div>\n  );\n}\n`,
      "/App.test.js": `import { render, screen } from '@testing-library/react';\nimport App from './App';\n\ntest('renders without crashing', () => {\n  render(<App />);\n  expect(screen.getByText('${title}')).toBeInTheDocument();\n});\n`
    }),
    hints: ["Check the test file to see exactly what output is expected."],
    explanationQuestions: getReactQuestionsForTitle(title),
    active: true,
    previewImage: `https://placehold.co/600x400/252526/38bdf8?text=${encodeURIComponent(title.split(' ').join('+'))}`,
  })),

  // ── 4. Performance & Advanced ──
  ...[
    "Optimize a slow list with React.memo",
    "Memoize heavy calculations with useMemo",
    "Prevent unnecessary renders with useCallback",
    "Create a custom useFetch hook",
    "Create a custom useLocalStorage hook"
  ].map((title, i) => ({
    id: 1021 + i,
    title,
    category: "performance",
    categoryIndex: 4,
    categoryName: "4. Performance & Advanced",
    slug: `react-q${21 + i}-${title.toLowerCase().replace(/[^a-z0-0]+/g, '-')}`,
    difficulty: "hard" as const,
    description: `Solve the React challenge: ${title}. Focus on performance optimization and custom hooks.`,
    expectedBehavior: "Prevent unnecessary re-renders and abstract logic.",
    starterCode: JSON.stringify({
      "/App.js": `export default function App() {\n  return (\n    <div>\n      <h1>${title}</h1>\n      {/* Your code here */}\n    </div>\n  );\n}\n`,
      "/App.test.js": `import { render, screen } from '@testing-library/react';\nimport App from './App';\n\ntest('renders without crashing', () => {\n  render(<App />);\n  expect(screen.getByText('${title}')).toBeInTheDocument();\n});\n`
    }),
    hints: ["Check the test file to see exactly what output is expected."],
    explanationQuestions: getReactQuestionsForTitle(title),
    active: true,
    previewImage: `https://placehold.co/600x400/252526/38bdf8?text=${encodeURIComponent(title.split(' ').join('+'))}`,
  }))
];
