# Platform Documentation

**Note:** *This is the formal, comprehensive system documentation. The project name "ProofStack Dev" is used as a placeholder.*

---

## 1. Project Overview
This platform is a next-generation educational environment designed to train software developers for the AI Era. Instead of solely focusing on writing boilerplate code from scratch, it trains developers to act as "Code Reviewers & AI Directors" by simulating modern AI-assisted development workflows.

## 2. Problem Statement
In modern software engineering, AI tools (Copilots, ChatGPT, Claude) generate a significant portion of boilerplate and structural code. Traditional coding practice platforms (e.g., LeetCode, HackerRank) that evaluate students purely on their ability to write syntax from scratch are becoming disconnected from real-world workflows. There is a critical lack of platforms that train students on how to read, debug, and architect code alongside AI.

## 3. Objectives
- Shift the developer training paradigm from "Code Authorship" to "Code Review and AI Direction."
- Ensure developers build deep conceptual understanding rather than relying on syntax memorization.
- Provide a realistic, IDE-like environment where users interact with buggy or suboptimal AI-generated code.
- Utilize large language models to grade both the correctness of a technical solution and the user's conceptual explanation.

## 4. Scope
The platform encompasses two primary learning tracks:
1. **Core Platform (AI Code Review & Prompt Engineering):** Users review AI-generated code and author precise instruction prompts to correct architectural flaws.
2. **Foundational Tracks:** Sequential coding challenges (e.g., React, Node.js) paired with "Concept Checks" to build baseline knowledge.

## 5. Requirements
- **Functional:** User authentication, code execution environment, AI-based grading system, voice-to-text recording for explanations, progress tracking.
- **Non-Functional:** High availability, secure execution of untrusted code, sub-3-second AI evaluation response times, responsive dark-mode UI.

## 6. Technology Stack
- **Frontend Framework:** Next.js (App Router), React 19
- **Styling:** Tailwind CSS (v4), Lucide React (Icons)
- **UI Components:** `react-resizable-panels` for IDE layout
- **In-Browser IDE:** `@codesandbox/sandpack-react` (for frontend tasks)
- **Backend Framework:** Next.js API Routes (Node.js)
- **Database ORM:** Prisma
- **Database Engine:** SQLite (Development) / PostgreSQL (Production)
- **AI Integration:** `@google/generative-ai` (Gemini API)

## 7. System Architecture
The application follows a monolithic, serverless-ready architecture via Next.js.
- **Client Tier:** Handles the rich IDE UI, local state management (autosaving to `localStorage`), and voice recognition (Web Speech API).
- **API Tier:** Next.js Route Handlers securely process submissions, interface with the Gemini API, and interact with the database.
- **Data Tier:** Prisma connects to the relational database to store user progress, challenge definitions, and evaluation histories.

## 8. System Design
The system relies heavily on a component-based architecture. The central hub is the `Workspace` component, which integrates the Sandpack editor, a markdown renderer for problem descriptions, and a custom grading panel. State is synced bidirectionally between the editor and local storage to prevent data loss.

## 9. Features & Modules
- **Authentication Module:** Login, Registration, JWT/Session management.
- **Challenge Explorer:** Grid view of available tracks, filtered by difficulty and completion status.
- **Interactive Workspace:** Split-pane IDE containing Problem Description, File Explorer, Code Editor, Live Preview, and Concept Checks.
- **Evaluation Engine:** Sends user prompts and code to Gemini, returning a structured JSON rubric (Scores 1-10).
- **User Dashboard:** Visualizes skill progression (Debugging, Architecture, Frontend).

## 10. User Flows
**Core Platform Flow:**
1. User selects an AI Collaboration challenge.
2. User reads the provided scenario and AI-generated code.
3. User identifies the flaw and writes a prompt (e.g., `// @AI: Fix this race condition by...`).
4. User submits the prompt.
5. System evaluates the accuracy and specificity of the prompt.
6. User receives detailed feedback and scores.

## 11. Database Design
Core Prisma Models:
- **`User`**: `id`, `email`, `hashedPassword`, `debuggingScore`, `frontendScore`, `streak`.
- **`Challenge`**: `id`, `challengeType`, `starterCode`, `expectedBehavior`, `hints`.
- **`Submission`**: `id`, `userId`, `challengeId`, `code`, `explanation`, `timeSpent`.
- **`Evaluation`**: `id`, `submissionId`, `correctness`, `explanationScore`, `feedback`.
- **`Draft`**: `id`, `userId`, `challengeId`, `code` (for cloud autosaving).

## 12. API Documentation
All routes are located under `/api/`.
- `GET /api/challenges`: Fetch available challenges.
- `GET /api/drafts`: Retrieve cloud-saved progress.
- `POST /api/drafts`: Autosave current workspace state.
- `POST /api/submissions`: Trigger the AI evaluation engine. Payload requires `challengeId`, `code`, and `explanation`.

## 13. UI/UX Documentation
- **Aesthetic:** Premium, dark-mode exclusive (`#1e1e1e`, `#252526` backgrounds).
- **Typography:** Monospace fonts for technical elements, modern sans-serif (Inter) for copy.
- **Layout:** Resizable split panels mimicking VS Code. The left panel houses rich-text problem descriptions, the center houses the code, and the right houses Concept Checks.

## 14. Project Structure
```text
/src
  /app           # Next.js App Router pages and API routes
  /components    # Reusable UI components (Workspace, Nav)
  /data          # Static challenge definitions (zeroToHeroReact.ts)
  /lib           # Utility functions, Prisma client instance
/prisma          # schema.prisma and seed scripts
```

## 15. Installation & Setup
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Create a `.env` file with `DATABASE_URL` and `GEMINI_API_KEY`.
4. Run `npx prisma db push` to generate the SQLite database.
5. Run `npm run dev` to start the development server.

## 16. Configuration
Environment Variables:
- `DATABASE_URL`: Connection string for Prisma.
- `GEMINI_API_KEY`: Required for the AI grading engine.
- `NEXTAUTH_SECRET`: (If using NextAuth) Key for signing JWTs.

## 17. Testing
- **Unit Testing:** Recommended to use Jest for pure utility functions.
- **E2E Testing:** Recommended to use Playwright to simulate the complex IDE interactions and Sandpack rendering.

## 18. Security
- **Untrusted Code Execution:** Frontend code execution relies on Sandpack (which runs securely in an iframe). Backend code execution (future) must run in isolated Docker containers (e.g., Piston).
- **Data:** Passwords hashed with `bcryptjs`. APIs protected by session verification middleware.

## 19. Deployment
- **Frontend/API:** Optimized for Vercel deployment.
- **Database:** Production deployment requires a managed PostgreSQL instance (e.g., Supabase, Neon) as SQLite is not viable for Vercel's serverless environment.

## 20. Troubleshooting
- **Prisma Errors:** Ensure `npx prisma generate` is run after dependency installation.
- **AI Evaluation Timeouts:** Gemini API may experience latency. Vercel serverless functions must have their execution timeout increased (e.g., `maxDuration = 60`).

## 21. Known Issues & Limitations
- **Voice Input:** The Web Speech API is not supported uniformly across all browsers (primarily supported in Chrome/Edge; may fail in Safari/Firefox).
- **Mobile Experience:** The complex, multi-pane IDE layout is fundamentally not suited for small mobile screens.

## 22. Future Enhancements
- **Multiplayer Mode:** Real-time collaborative code reviews.
- **Custom AI Agents:** Allowing users to choose which LLM they act as a "Director" for (e.g., Claude 3.5 vs GPT-4o).
- **GitHub Integration:** Pulling real-world PRs into the platform for review practice.

## 23. Maintenance
- Regular updates to `@codesandbox/sandpack-react` to ensure modern React features remain supported in the execution environment.
- Periodic review of Gemini API prompts to prevent "jailbreaks" or grading drift as underlying models change.

## 24. Version History
- **v0.1.0:** Initial Alpha. Integration of React Workspace, Sandpack, and base Prisma Schema.

## 25. References
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Google Gemini API](https://ai.google.dev/docs)
- [Sandpack React](https://sandpack.codesandbox.io/docs)

## 26. Appendix
- **Concept Check:** A mandatory short-answer or vocalized explanation required from the user to prove conceptual understanding.
- **AI Instruction Prompt:** The specific syntax (e.g., `// @AI:`) used by the student in the core platform to command the AI to fix a bug.
