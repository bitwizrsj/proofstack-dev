import { ZeroToHeroJavaScriptQuestion } from "../zeroToHeroJavaScript";
import { buildDomQuestionsForCategory } from "./dom/types";
import { cat22Dom, cat23Dom } from "./dom/cat22_23";
import { cat24Dom, cat25Dom } from "./dom/cat24_25";
import { cat26Dom, cat27Dom, cat28Dom } from "./dom/cat26_28";

export const STAGE_4_QUESTIONS: ZeroToHeroJavaScriptQuestion[] = [
  ...buildDomQuestionsForCategory(22, "DOM Selection & Traversal", "dom_selection", 496, cat22Dom),
  ...buildDomQuestionsForCategory(23, "DOM Manipulation", "dom_manipulation", 516, cat23Dom),
  ...buildDomQuestionsForCategory(24, "Events & Event Handling", "events", 541, cat24Dom),
  ...buildDomQuestionsForCategory(25, "Event Bubbling, Capturing & Delegation", "event_delegation", 566, cat25Dom),
  ...buildDomQuestionsForCategory(26, "Forms & Validation", "forms", 581, cat26Dom),
  ...buildDomQuestionsForCategory(27, "Browser APIs", "browser_apis", 601, cat27Dom),
  ...buildDomQuestionsForCategory(28, "Browser Storage & Cookies", "storage", 626, cat28Dom),
];
