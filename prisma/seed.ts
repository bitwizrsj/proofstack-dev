import { PrismaClient } from "@prisma/client";

let prisma: PrismaClient;

if (process.env.DATABASE_URL?.startsWith("postgres")) {
  prisma = new PrismaClient();
} else {
  const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");
  const adapter = new PrismaBetterSqlite3({ url: "file:./dev.db" });
  prisma = new PrismaClient({ adapter });
}

const testSetup = {
  dependencies: {
    "@testing-library/react": "^13.4.0",
    "@testing-library/jest-dom": "^5.16.5",
    "@testing-library/user-event": "^14.4.3",
  },
};

const CHALLENGES_DATA: any[] = [
  // 1. Build a Counter
  {
    slug: "counter",
    title: "Build a Counter",
    difficulty: "easy",
    category: "frontend",
    challengeType: "debug_fix",
    language: "javascript",
    estimatedMinutes: 10,
    points: 80,
    tags: JSON.stringify(["useState", "events", "react"]),
    skillTags: JSON.stringify(["frontend", "debugging"]),
    description: `Implement the \`Counter\` component in **/Counter.js**.

It must render:
- the current count, inside an element with \`data-testid="count"\`
- a button labeled **+1** that increments the count
- a button labeled **-1** that decrements the count
- a button labeled **Reset** that sets the count back to \`0\`

The counter should start at \`0\`.`,
    expectedBehavior: "All increment, decrement, and reset actions update the counter state accurately and pass the automated React Testing Library spec.",
    starterCode: JSON.stringify({
      "/App.js": `import Counter from "./Counter";

export default function App() {
  return (
    <div style={{ fontFamily: "sans-serif", padding: 24 }}>
      <h1>Counter</h1>
      <Counter />
    </div>
  );
}
`,
      "/Counter.js": `import { useState } from "react";

export default function Counter() {
  // TODO: implement the counter
  return (
    <div>
      <p data-testid="count">0</p>
      <button>+1</button>
      <button>-1</button>
      <button>Reset</button>
    </div>
  );
}
`,
      "/App.test.js": `import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Counter from "./Counter";

test("starts at 0", () => {
  render(<Counter />);
  expect(screen.getByTestId("count")).toHaveTextContent("0");
});

test("increments on +1", async () => {
  render(<Counter />);
  await userEvent.click(screen.getByText("+1"));
  expect(screen.getByTestId("count")).toHaveTextContent("1");
});

test("decrements on -1", async () => {
  render(<Counter />);
  await userEvent.click(screen.getByText("-1"));
  expect(screen.getByTestId("count")).toHaveTextContent("-1");
});

test("reset returns to 0", async () => {
  render(<Counter />);
  await userEvent.click(screen.getByText("+1"));
  await userEvent.click(screen.getByText("+1"));
  await userEvent.click(screen.getByText("Reset"));
  expect(screen.getByTestId("count")).toHaveTextContent("0");
});
`,
    }),
    hints: JSON.stringify([
      "Initialize state with `useState(0)`.",
      "Add onClick handlers to update count state on button clicks."
    ])
  },

  // 2. Todo List
  {
    slug: "todo-list",
    title: "Todo List",
    difficulty: "medium",
    category: "frontend",
    challengeType: "debug_fix",
    language: "javascript",
    estimatedMinutes: 15,
    points: 120,
    tags: JSON.stringify(["useState", "lists", "forms", "react"]),
    skillTags: JSON.stringify(["frontend", "debugging"]),
    description: `Wire up **TodoList.js** and **TodoItem.js** into a working todo app.

Requirements:
- A text input (\`data-testid="todo-input"\`) and an **Add** button add a new todo to the list.
- Pressing **Enter** in the input also adds the todo.
- Each todo renders via \`TodoItem\` and shows its text.
- Clicking a todo's text toggles a "completed" state, which should add the class \`"completed"\` to its \`<li>\`.
- Each todo has a **Delete** button that removes it from the list.
- The input clears after a todo is added.`,
    expectedBehavior: "Todo items add, toggle completed state, and delete cleanly with form reset on submission.",
    starterCode: JSON.stringify({
      "/App.js": `import TodoList from "./TodoList";

export default function App() {
  return (
    <div style={{ fontFamily: "sans-serif", padding: 24 }}>
      <h1>Todo List</h1>
      <TodoList />
    </div>
  );
}
`,
      "/TodoList.js": `import { useState } from "react";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  // TODO: implement addTodo, toggleTodo, deleteTodo

  return (
    <div>
      <input
        data-testid="todo-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs doing?"
      />
      <button>Add</button>
      <ul>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </div>
  );
}
`,
      "/TodoItem.js": `export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={todo.done ? "completed" : ""}>
      <span onClick={() => onToggle && onToggle(todo.id)}>{todo.text}</span>
      <button onClick={() => onDelete && onDelete(todo.id)}>Delete</button>
    </li>
  );
}
`,
      "/App.test.js": `import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TodoList from "./TodoList";

test("adds a todo via the Add button", async () => {
  render(<TodoList />);
  await userEvent.type(screen.getByTestId("todo-input"), "Buy milk");
  await userEvent.click(screen.getByText("Add"));
  expect(screen.getByText("Buy milk")).toBeInTheDocument();
});

test("clears the input after adding", async () => {
  render(<TodoList />);
  const input = screen.getByTestId("todo-input");
  await userEvent.type(input, "Buy milk");
  await userEvent.click(screen.getByText("Add"));
  expect(input).toHaveValue("");
});

test("adds a todo via Enter key", async () => {
  render(<TodoList />);
  await userEvent.type(screen.getByTestId("todo-input"), "Walk dog{enter}");
  expect(screen.getByText("Walk dog")).toBeInTheDocument();
});

test("toggles completed state", async () => {
  render(<TodoList />);
  await userEvent.type(screen.getByTestId("todo-input"), "Read book{enter}");
  const item = screen.getByText("Read book");
  await userEvent.click(item);
  expect(item.closest("li")).toHaveClass("completed");
});

test("deletes a todo", async () => {
  render(<TodoList />);
  await userEvent.type(screen.getByTestId("todo-input"), "Temp task{enter}");
  await userEvent.click(screen.getByText("Delete"));
  expect(screen.queryByText("Temp task")).not.toBeInTheDocument();
});
`,
    }),
    hints: JSON.stringify([
      "Assign unique IDs to new todos using `Date.now()` or an incrementing counter.",
      "Handle form submit or input `onKeyDown` for Enter key support."
    ])
  },

  // 3. Fetch & Display Users
  {
    slug: "fetch-users",
    title: "Fetch & Display Users",
    difficulty: "medium",
    category: "frontend",
    challengeType: "debug_fix",
    language: "javascript",
    estimatedMinutes: 15,
    points: 120,
    tags: JSON.stringify(["useEffect", "async", "loading-states"]),
    skillTags: JSON.stringify(["frontend", "debugging"]),
    description: `**api.js** exports \`fetchUsers()\`, which returns a Promise resolving to an array of \`{ id, name }\` objects after a short delay (simulating a network call).

Implement **UserList.js** so that it:
- shows text \`"Loading..."\` (\`data-testid="status"\`) while the request is in flight
- calls \`fetchUsers()\` once, on mount, using \`useEffect\`
- once resolved, renders each user's name in an \`<li>\` inside a \`<ul>\`
- updates the status element to \`"Loaded"\` once data has arrived`,
    expectedBehavior: "Displays loading state initially, fetches users on mount, and renders user list with Loaded status.",
    starterCode: JSON.stringify({
      "/App.js": `import UserList from "./UserList";

export default function App() {
  return (
    <div style={{ fontFamily: "sans-serif", padding: 24 }}>
      <h1>Users</h1>
      <UserList />
    </div>
  );
}
`,
      "/api.js": `const USERS = [
  { id: 1, name: "Ada Lovelace" },
  { id: 2, name: "Grace Hopper" },
  { id: 3, name: "Margaret Hamilton" },
];

export function fetchUsers() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(USERS), 300);
  });
}
`,
      "/UserList.js": `import { useEffect, useState } from "react";
import { fetchUsers } from "./api";

export default function UserList() {
  // TODO: fetch users on mount and render them

  return (
    <div>
      <p data-testid="status">Loading...</p>
      <ul></ul>
    </div>
  );
}
`,
      "/App.test.js": `import { render, screen, waitFor } from "@testing-library/react";
import UserList from "./UserList";

test("shows Loading initially", () => {
  render(<UserList />);
  expect(screen.getByTestId("status")).toHaveTextContent("Loading...");
});

test("renders users once loaded", async () => {
  render(<UserList />);
  await waitFor(() =>
    expect(screen.getByTestId("status")).toHaveTextContent("Loaded")
  );
  expect(screen.getByText("Ada Lovelace")).toBeInTheDocument();
  expect(screen.getByText("Grace Hopper")).toBeInTheDocument();
  expect(screen.getByText("Margaret Hamilton")).toBeInTheDocument();
});
`,
    }),
    hints: JSON.stringify([
      "Call `fetchUsers()` inside a `useEffect` with an empty dependency array `[]`.",
      "Store loading status in a `useState` variable."
    ])
  },

  // 4. Accordion Panel
  {
    slug: "accordion",
    title: "Accordion Panel",
    difficulty: "easy",
    category: "frontend",
    challengeType: "debug_fix",
    language: "javascript",
    estimatedMinutes: 10,
    points: 90,
    tags: JSON.stringify(["conditional-rendering", "props", "react"]),
    skillTags: JSON.stringify(["frontend", "debugging"]),
    description: `Implement **Accordion.js**. It receives a \`sections\` prop: an array of \`{ title, content }\` objects.

- Render each section's \`title\` as a clickable header.
- Only one section's content may be expanded at a time.
- Clicking an already-open section's header collapses it.
- The open section's content should be present in the DOM; closed sections' content should not be (conditionally render, don't just hide with CSS).`,
    expectedBehavior: "Accordion headers expand and collapse single panels at a time conditionally.",
    starterCode: JSON.stringify({
      "/App.js": `import Accordion from "./Accordion";

const sections = [
  { title: "What is React?", content: "A JavaScript library for building UIs." },
  { title: "What is a Hook?", content: "A function that lets you use state and other React features." },
  { title: "What is JSX?", content: "A syntax extension that lets you write HTML-like code in JS." },
];

export default function App() {
  return (
    <div style={{ fontFamily: "sans-serif", padding: 24 }}>
      <h1>FAQ</h1>
      <Accordion sections={sections} />
    </div>
  );
}
`,
      "/Accordion.js": `export default function Accordion({ sections }) {
  // TODO: track which section (if any) is open, and toggle it on click

  return (
    <div>
      {sections.map((section, i) => (
        <div key={i}>
          <button>{section.title}</button>
        </div>
      ))}
    </div>
  );
}
`,
      "/App.test.js": `import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Accordion from "./Accordion";

const sections = [
  { title: "One", content: "Content One" },
  { title: "Two", content: "Content Two" },
];

test("no content visible initially", () => {
  render(<Accordion sections={sections} />);
  expect(screen.queryByText("Content One")).not.toBeInTheDocument();
  expect(screen.queryByText("Content Two")).not.toBeInTheDocument();
});

test("clicking a header opens its content", async () => {
  render(<Accordion sections={sections} />);
  await userEvent.click(screen.getByText("One"));
  expect(screen.getByText("Content One")).toBeInTheDocument();
});

test("only one section is open at a time", async () => {
  render(<Accordion sections={sections} />);
  await userEvent.click(screen.getByText("One"));
  await userEvent.click(screen.getByText("Two"));
  expect(screen.queryByText("Content One")).not.toBeInTheDocument();
  expect(screen.getByText("Content Two")).toBeInTheDocument();
});

test("clicking an open header closes it", async () => {
  render(<Accordion sections={sections} />);
  await userEvent.click(screen.getByText("One"));
  await userEvent.click(screen.getByText("One"));
  expect(screen.queryByText("Content One")).not.toBeInTheDocument();
});
`,
    }),
    hints: JSON.stringify([
      "Track active open index using `const [openIdx, setOpenIdx] = useState(null)`.",
      "If clicked index equals `openIdx`, toggle to `null`, otherwise set to clicked index."
    ])
  },

  // 5. Signup Form Validation
  {
    slug: "signup-form",
    title: "Signup Form Validation",
    difficulty: "hard",
    category: "frontend",
    challengeType: "debug_fix",
    language: "javascript",
    estimatedMinutes: 15,
    points: 140,
    tags: JSON.stringify(["forms", "validation", "controlled-inputs"]),
    skillTags: JSON.stringify(["frontend", "debugging"]),
    description: `Implement **SignupForm.js**: a controlled form with \`email\` and \`password\` fields (use \`data-testid="email"\` and \`data-testid="password"\`) and a **Sign up** submit button.

Validation rules, checked on submit:
- \`email\` must contain an \`"@"\` character
- \`password\` must be at least 8 characters long

On invalid submit:
- Do **not** call \`onSubmit\`.
- Show an error message containing the word \`"email"\` (case-insensitive) if the email is invalid, inside an element with \`data-testid="email-error"\`.
- Show an error message containing the word \`"password"\` if the password is invalid, inside an element with \`data-testid="password-error"\`.

On valid submit, call the \`onSubmit\` prop with \`{ email, password }\` and show no errors.`,
    expectedBehavior: "Validates controlled inputs on submission and calls onSubmit callback on valid data.",
    starterCode: JSON.stringify({
      "/App.js": `import SignupForm from "./SignupForm";

export default function App() {
  return (
    <div style={{ fontFamily: "sans-serif", padding: 24 }}>
      <h1>Sign up</h1>
      <SignupForm onSubmit={(data) => console.log("submitted", data)} />
    </div>
  );
}
`,
      "/SignupForm.js": `import { useState } from "react";

export default function SignupForm({ onSubmit }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // TODO: validate on submit and call onSubmit(data) when valid

  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        data-testid="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        data-testid="password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />
      <button type="submit">Sign up</button>
    </form>
  );
}
`,
      "/App.test.js": `import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SignupForm from "./SignupForm";

test("rejects an email without @", async () => {
  const onSubmit = jest.fn();
  render(<SignupForm onSubmit={onSubmit} />);
  await userEvent.type(screen.getByTestId("email"), "not-an-email");
  await userEvent.type(screen.getByTestId("password"), "longenoughpw");
  await userEvent.click(screen.getByText("Sign up"));
  expect(screen.getByTestId("email-error")).toHaveTextContent(/email/i);
  expect(onSubmit).not.toHaveBeenCalled();
});

test("rejects a short password", async () => {
  const onSubmit = jest.fn();
  render(<SignupForm onSubmit={onSubmit} />);
  await userEvent.type(screen.getByTestId("email"), "a@b.com");
  await userEvent.type(screen.getByTestId("password"), "short");
  await userEvent.click(screen.getByText("Sign up"));
  expect(screen.getByTestId("password-error")).toHaveTextContent(/password/i);
  expect(onSubmit).not.toHaveBeenCalled();
});

test("calls onSubmit with valid data", async () => {
  const onSubmit = jest.fn();
  render(<SignupForm onSubmit={onSubmit} />);
  await userEvent.type(screen.getByTestId("email"), "a@b.com");
  await userEvent.type(screen.getByTestId("password"), "longenoughpw");
  await userEvent.click(screen.getByText("Sign up"));
  expect(onSubmit).toHaveBeenCalledWith({ email: "a@b.com", password: "longenoughpw" });
});
`,
    }),
    hints: JSON.stringify([
      "Check `email.includes('@')` and `password.length >= 8`.",
      "Set state error messages and conditionally render elements with `data-testid=\"email-error\"` and `data-testid=\"password-error\"`."
    ])
  },

  // 6. Stale Cart Total Checkout
  {
    slug: "stale-cart-total-checkout",
    title: "Stale Cart Total in Checkout Widget",
    difficulty: "medium",
    category: "frontend",
    challengeType: "debug_fix",
    language: "javascript",
    estimatedMinutes: 15,
    points: 120,
    tags: JSON.stringify(["react", "state", "hooks"]),
    skillTags: JSON.stringify(["debugging", "frontend"]),
    description: "This component is live in a checkout flow. Users report that after removing an item from their cart, the total price doesn't update — it only updates after a full page refresh.\n\nYour task: Find the bug, explain the root cause, and fix it.",
    expectedBehavior: "Removing an item immediately updates the total price in the checkout summary widget using fresh state.",
    starterCode: JSON.stringify({
      "/App.js": `import CheckoutSummary from './CheckoutSummary';

export default function App() {
  return (
    <div style={{ fontFamily: "sans-serif", padding: 24 }}>
      <h1>Order Summary</h1>
      <CheckoutSummary cartId="cart_123" />
    </div>
  );
}
`,
      "/CheckoutSummary.js": `import { useState, useEffect } from 'react';

const mockCart = [
  { id: '1', name: 'Wireless Headphones', price: 99, qty: 1 },
  { id: '2', name: 'USB-C Cable', price: 15, qty: 2 },
  { id: '3', name: 'Screen Protector', price: 10, qty: 1 }
];
const fetchCartItems = async (id) => mockCart;

export default function CheckoutSummary({ cartId }) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetchCartItems(cartId).then(data => {
      setItems(data);
      calculateTotal(data);
    });
  }, [cartId]);

  function calculateTotal(itemList) {
    const sum = itemList.reduce((acc, item) => acc + item.price * item.qty, 0);
    setTotal(sum);
  }

  function handleRemoveItem(itemId) {
    const updated = items.filter(item => item.id !== itemId);
    setItems(updated);
    calculateTotal(items);
  }

  return (
    <div>
      {items.map(item => (
        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span>{item.name} — \${item.price} × {item.qty}</span>
          <button onClick={() => handleRemoveItem(item.id)}>Remove</button>
        </div>
      ))}
      <h3 data-testid="total">Total: \${total}</h3>
    </div>
  );
}
`,
      "/App.test.js": `import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CheckoutSummary from "./CheckoutSummary";

test("updates total when an item is removed", async () => {
  render(<CheckoutSummary cartId="c1" />);
  expect(await screen.findByTestId("total")).toHaveTextContent("Total: $139");
  const removeBtns = screen.getAllByText("Remove");
  await userEvent.click(removeBtns[0]);
  expect(screen.getByTestId("total")).toHaveTextContent("Total: $40");
});
`,
    }),
    hints: JSON.stringify([
      "`setItems(updated)` is asynchronous. React state updates are batched.",
      "`items` inside `handleRemoveItem` still points to the previous render's state snapshot when `calculateTotal(items)` is executed.",
      "Pass `updated` directly to `calculateTotal(updated)` or compute `total` dynamically based on state."
    ])
  },

  // 7. AI PR Review: Pagination Off-by-one
  {
    slug: "pr-review-pagination-bug",
    title: "AI PR Review: Pagination Bug",
    difficulty: "medium",
    category: "backend",
    challengeType: "code_review",
    language: "python",
    estimatedMinutes: 15,
    points: 150,
    tags: JSON.stringify(["python", "testing", "code-review", "pagination"]),
    skillTags: JSON.stringify(["debugging", "code_review", "backend"]),
    description: `Here's a snippet from a PR generated by an AI assistant. It passes the existing tests. Review it.

Instead of just describing the bug, **write a failing test** that exposes it.

Your task:
Write a test in \`test_pagination.py\` that fails against this buggy version (which proves you found the bug) but would pass against a correct implementation.`,
    expectedBehavior: "A test is written that targets the off-by-one error (e.g., requesting page 1 skips the first items because of 1-indexing vs 0-indexing confusion).",
    starterCode: JSON.stringify({
      "/pagination.py": `def get_page(items, page, page_size):
    """Return items for the given 1-indexed page."""
    start = page * page_size
    return items[start:start + page_size]
`,
      "/test_pagination.py": `from pagination import get_page

def test_get_page_basic():
    # The AI wrote these tests and they pass!
    items = list(range(100))
    assert len(get_page(items, 0, 10)) == 10
    assert len(get_page(items, 2, 10)) == 10

def test_expose_bug():
    # TODO: Write a test that fails on the buggy get_page
    # but would pass on a correct 1-indexed implementation.
    pass
`
    }),
    hints: JSON.stringify([
      "Read the docstring carefully. Is it 1-indexed or 0-indexed?",
      "What happens when page=1 is passed? What is the start index?"
    ])
  }
];

async function main() {
  console.log("Upserting challenges...");

  let inserted = 0;
  for (const data of CHALLENGES_DATA) {
    await prisma.challenge.upsert({
      where: { slug: data.slug },
      update: data,
      create: data,
    });
    inserted++;
    console.log(`  + upserted: ${data.slug}`);
  }

  console.log(`\nSeed complete. Upserted ${inserted} new Sandpack-compatible problems.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
