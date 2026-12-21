# Platform Launch Manifest & Architecture Document

This document records the launch-readiness cleanup, feature removals, renamings, and active architectural pillars for the platform.

---

## 1. Core Product Focus (The 2 Launch Pillars)

The platform has been streamlined and focused strictly on two core engineering pillars:

### Pillar 1: Language & Framework Tracks ("Learn" / Zero-to-Hero)
* **Route:** `/zero-to-hero` (and `/zero-to-hero/react`)
* **Purpose:** Hands-on developer skill development in an interactive in-browser Sandpack/IDE environment with step-by-step concept progression, instant code execution, and automated diagnostics.
* **Target Audience:** Engineers learning or sharpening language/framework fundamentals (React, JavaScript, TypeScript, Python).

### Pillar 2: Company Engineering Projects ("Company Projects")
* **Route:** `/simulations`
* **Purpose:** Realistic, multi-file software engineering project assessments modeled after technical interview assignments from top tech companies (Amazon, Google, Stripe, Microsoft).
* **Key Features:**
  - Full business brief, functional & non-functional requirements, technical constraints, and SLA targets.
  - Multi-file starter codebase with resizable 3-panel IDE layout.
  - In-browser unit test runner with instant feedback and hidden test evaluation.
  - Integrated AI Engineering Assistant with 4 distinct assistance modes:
    - 🟢 **Learning Mode** (Theory & conceptual explanations)
    - 🟡 **Hint Mode** (Progressive hints without revealing solutions)
    - 🔵 **Development Mode** (Pair programming & architecture guidance)
    - 🟣 **Review Mode** (Quality, security, and edge-case audit)
  - 7-dimension weighted evaluation and comprehensive performance report.

---

## 2. Removals & Prunings (Launch Cleanup)

The following modules and widgets have been removed from the primary user journey to eliminate clutter and focus on the two launch pillars:

| Removed Item | Former Location | Reason for Removal | Restoration Notes |
|---|---|---|---|
| **Today's Challenge** | Dashboard (`/dashboard`) | Shifted focus away from generic daily algorithm challenges to deep company project work. | Code preserved in Git history and can be restored from `src/app/dashboard/page.tsx` backup if needed. |
| **Challenges Section** | Navbar & Dashboard (`/challenges`) | Redundant with the 2 core pillars. The standalone bug-fix challenges diverted focus. | The `/challenges` routes and Prisma `Challenge` models remain intact in the codebase if needed for future extension. |
| **Leaderboard** | Navbar (`/leaderboard`) | Pruned to reduce premature gamification clutter before initial user launch. | Database schemas and `/leaderboard` page remain intact and can be re-enabled at any time by adding `{ href: "/leaderboard", label: "Leaderboard" }` back to `src/components/Header.tsx`. |
| **Navbar Clutter** | Navbar (`src/components/Header.tsx`) | Contained too many competing tabs (Dashboard, Challenges, Zero to Hero, Leaderboard, Submissions, Simulations). | Pruned to 3 high-impact navigation links: `Dashboard`, `Learn`, and `Company Projects`. |
| **Infosys Track** | Tracks Hub (`/zero-to-hero`) | Excluded from initial launch phase to focus on Java and React. | Re-enable by adding the Infosys track link block back to `src/app/zero-to-hero/page.tsx`. |
| **Java Exam Prep** | Tracks Hub (`/zero-to-hero`) | Excluded from initial launch phase until enterprise curriculum is finalized. | Re-enable by adding the Java Exam Prep block back to `src/app/zero-to-hero/page.tsx`. |

---

## 3. Renamed Items

| Original Name | New Launch Name | Location | Reason |
|---|---|---|---|
| **Simulations** | **Company Projects** | Navbar, Page titles, Badges | "Simulations" sounded clinical and ambiguous. "Company Projects" directly reflects Amazon/Google-style interview project practice. |
| **Zero to Hero** (in Navbar) | **Learn** | Top Navigation Bar (`src/components/Header.tsx`) | Clear, clean, and immediately understandable action verb for learning tracks. |

---

## 4. Current Site Map

```
/ (Landing Page)
├── /login (Authentication)
├── /register (Onboarding)
├── /dashboard (Personalized Launchpad)
│     ├── Pillar 1 Quick Link -> /zero-to-hero
│     └── Pillar 2 Quick Link -> /simulations
├── /zero-to-hero (Language & Framework Tracks)
│     ├── /zero-to-hero/javascript (JavaScript 7 Stages · 52 Modules Track)
│     ├── /zero-to-hero/java (Java Zero to Hero Roadmap)
│     └── /zero-to-hero/react (Interactive React IDE Playground)
└── /simulations (Company Projects)
      ├── /simulations/[id] (Project Briefing & Specs)
      ├── /simulations/[id]/workspace (Interactive 3-Panel IDE & AI Assistant)
      └── /simulations/[id]/report/[submissionId] (Comprehensive Performance Report)
```

---

## 5. How to Re-enable Past Features (Future Reference)

### To restore the Leaderboard:
Add `{ href: "/leaderboard", label: "Leaderboard" }` to `navItems` in [src/components/Header.tsx](file:///d:/rohit/proofstack-dev/src/components/Header.tsx).

### To restore Standalone Challenges:
Add `{ href: "/challenges", label: "Challenges" }` to `navItems` in [src/components/Header.tsx](file:///d:/rohit/proofstack-dev/src/components/Header.tsx).

---

## 6. Track Roadmap Architecture
- **Interactive Collapsible Accordion**: Implemented in [`src/components/TrackSyllabusAccordion.tsx`](file:///d:/rohit/proofstack-dev/src/components/TrackSyllabusAccordion.tsx).
  - Groups challenges by syllabus module.
  - Independent expand/collapse toggle per module.
  - Global "Expand All" / "Collapse All" toggle controls.
  - Integrated in [`/zero-to-hero/java`](file:///d:/rohit/proofstack-dev/src/app/zero-to-hero/java/page.tsx) and [`/zero-to-hero/react`](file:///d:/rohit/proofstack-dev/src/app/zero-to-hero/react/page.tsx).

---

## 7. Dashboard Modernization
- **Redesigned [`src/app/dashboard/page.tsx`](file:///d:/rohit/proofstack-dev/src/app/dashboard/page.tsx)**:
  - Aligned 100% with the Learn track design system (nested border radius hierarchy, `font-display`, light/dark mode surfaces).
  - Modernized greeting banner with flame streak pill and direct CTAs to both core launch pillars.
  - **Right Column**: 4 stat cards arranged in 2 rows $\times$ 2 columns (`Sessions`, `Challenges Solved`, `Streak`, `This Week`), with the **Weekly Activity** bar chart placed directly beneath.
  - **Left Column**: Horizontal sliding carousel of **Currently Solving Tracks** featuring portrait cards designed identically to the Learn track cards (icons, challenge count tags, progress bar, up next challenge, and direct "Continue Track" CTA button). Beneath it, featured FAANG company projects.
  - **Pruned Unneeded Modules**: Removed Skill Mastery bars and Recent Submissions list to maximize focus on active practice.

---

## 8. JavaScript Track Architecture
- **Full Curriculum**: 7 Stages, 52 Categories, and 1,085 questions generated across the syllabus.
- **Starter Code Policy**: Coding areas are generated blank with clean input scaffolding and `// TODO: Write your solution here` placeholders; no pre-filled answers.
- **Runnable Engine**: Submissions evaluated against automated stdin/stdout test cases using native Node.js execution.
- **Files**:
  - Catalog & Builder: [`src/data/zeroToHeroJavaScriptCatalog.ts`](file:///d:/rohit/proofstack-dev/src/data/zeroToHeroJavaScriptCatalog.ts)
  - Main Track Data: [`src/data/zeroToHeroJavaScript.ts`](file:///d:/rohit/proofstack-dev/src/data/zeroToHeroJavaScript.ts)
  - Roadmap View: [`src/app/zero-to-hero/javascript/page.tsx`](file:///d:/rohit/proofstack-dev/src/app/zero-to-hero/javascript/page.tsx)
