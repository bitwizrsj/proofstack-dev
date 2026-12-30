import fs from "fs";
import path from "path";
import { ALL_JAVA_QUESTIONS, ZERO_TO_HERO_CATEGORIES } from "@/data/zeroToHeroJava";
import { ALL_JAVASCRIPT_QUESTIONS, JAVASCRIPT_CATEGORIES } from "@/data/zeroToHeroJavaScript";
import { ALL_REACT_QUESTIONS, REACT_CATEGORIES } from "@/data/zeroToHeroReact";

export type CourseId = "java" | "javascript" | "react";
export type CourseStatus = "published" | "preparing";

export interface CourseConfigOverride {
  status?: CourseStatus;
  priceInr?: number;
  priceUsd?: number;
  freeCategoryCount?: number;
}

export interface CourseItem {
  id: CourseId;
  title: string;
  subtitle: string;
  href: string;
  status: CourseStatus;
  priceInr: number;
  priceUsd: number;
  freeCategoryCount: number;
  totalQuestions: number;
  activeQuestions: number;
  totalModules: number;
  accent: "orange" | "amber" | "sky";
  tags: string[];
}

const DEFAULT_COURSE_CONFIG: Record<
  CourseId,
  { status: CourseStatus; priceInr: number; priceUsd: number; freeCategoryCount: number }
> = {
  java: { status: "published", priceInr: 799, priceUsd: 15, freeCategoryCount: 1 },
  javascript: { status: "published", priceInr: 799, priceUsd: 15, freeCategoryCount: 1 },
  react: { status: "preparing", priceInr: 799, priceUsd: 15, freeCategoryCount: 1 },
};

const OVERRIDE_FILE_PATH = path.join(process.cwd(), ".data", "courses-status.json");

function readConfigOverrides(): Partial<Record<CourseId, CourseConfigOverride | CourseStatus>> {
  try {
    if (fs.existsSync(OVERRIDE_FILE_PATH)) {
      const raw = fs.readFileSync(OVERRIDE_FILE_PATH, "utf-8");
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        return parsed;
      }
    }
  } catch {
    // Fallback gracefully to defaults
  }
  return {};
}

function normalizeOverride(
  courseId: CourseId,
  raw?: CourseConfigOverride | CourseStatus
) {
  const def = DEFAULT_COURSE_CONFIG[courseId];
  if (!raw) return def;
  if (raw === "published" || raw === "preparing") {
    return { ...def, status: raw };
  }
  return {
    status: raw.status === "published" || raw.status === "preparing" ? raw.status : def.status,
    priceInr: typeof raw.priceInr === "number" && raw.priceInr >= 0 ? Math.round(raw.priceInr) : def.priceInr,
    priceUsd: typeof raw.priceUsd === "number" && raw.priceUsd >= 0 ? Math.round(raw.priceUsd) : def.priceUsd,
    freeCategoryCount:
      typeof raw.freeCategoryCount === "number" && raw.freeCategoryCount >= 0
        ? Math.round(raw.freeCategoryCount)
        : def.freeCategoryCount,
  };
}

export function getCourseConfigMap() {
  const overrides = readConfigOverrides();
  return {
    java: normalizeOverride("java", overrides.java),
    javascript: normalizeOverride("javascript", overrides.javascript),
    react: normalizeOverride("react", overrides.react),
  };
}

export function getCourseStatusMap(): Record<CourseId, CourseStatus> {
  const configs = getCourseConfigMap();
  return {
    java: configs.java.status,
    javascript: configs.javascript.status,
    react: configs.react.status,
  };
}

export function getCourseStatus(courseId: CourseId): CourseStatus {
  return getCourseConfigMap()[courseId].status;
}

export function getCourses(): CourseItem[] {
  const configs = getCourseConfigMap();

  return [
    {
      id: "java",
      title: "Java Track",
      subtitle:
        "Master core programming logic, algorithms, data structures, recursion, dynamic programming, and advanced system design in Java through hands-on coding.",
      href: "/zero-to-hero/java",
      ...configs.java,
      totalQuestions: ALL_JAVA_QUESTIONS.length,
      activeQuestions: ALL_JAVA_QUESTIONS.filter((q) => q.active).length,
      totalModules: ZERO_TO_HERO_CATEGORIES.length,
      accent: "orange",
      tags: ["Algorithms", "Data Structures", "OOP Design"],
    },
    {
      id: "javascript",
      title: "JavaScript Track",
      subtitle:
        "Master fundamentals, closures, prototypes, asynchronous event loops, DOM, Node.js, and advanced interview problem solving.",
      href: "/zero-to-hero/javascript",
      ...configs.javascript,
      totalQuestions: ALL_JAVASCRIPT_QUESTIONS.length,
      activeQuestions: ALL_JAVASCRIPT_QUESTIONS.filter((q) => q.active).length,
      totalModules: JAVASCRIPT_CATEGORIES.length,
      accent: "amber",
      tags: ["ES6+", "Async / Await", "Event Loop", "DOM"],
    },
    {
      id: "react",
      title: "React Track",
      subtitle:
        "Master React fundamentals, component architecture, hooks, state management, context, refs, and rendering optimization in an interactive IDE.",
      href: "/zero-to-hero/react",
      ...configs.react,
      totalQuestions: ALL_REACT_QUESTIONS.length,
      activeQuestions: ALL_REACT_QUESTIONS.filter((q) => q.active).length,
      totalModules: REACT_CATEGORIES.length,
      accent: "sky",
      tags: ["Components", "Custom Hooks", "State"],
    },
  ];
}

export function getCourseById(courseId: CourseId): CourseItem {
  return getCourses().find((c) => c.id === courseId)!;
}

export function updateCourseConfig(
  courseId: CourseId,
  patch: CourseConfigOverride
): CourseItem[] {
  const configs = getCourseConfigMap();
  const current = configs[courseId];
  const next = {
    ...configs,
    [courseId]: {
      status: patch.status ?? current.status,
      priceInr:
        typeof patch.priceInr === "number" && patch.priceInr >= 0
          ? Math.round(patch.priceInr)
          : current.priceInr,
      priceUsd:
        typeof patch.priceUsd === "number" && patch.priceUsd >= 0
          ? Math.round(patch.priceUsd)
          : current.priceUsd,
      freeCategoryCount:
        typeof patch.freeCategoryCount === "number" && patch.freeCategoryCount >= 0
          ? Math.round(patch.freeCategoryCount)
          : current.freeCategoryCount,
    },
  };

  const dir = path.dirname(OVERRIDE_FILE_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(OVERRIDE_FILE_PATH, JSON.stringify(next, null, 2), "utf-8");

  return getCourses();
}

export function updateCourseStatus(courseId: CourseId, status: CourseStatus): CourseItem[] {
  return updateCourseConfig(courseId, { status });
}
