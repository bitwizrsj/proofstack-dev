const KEY_PREFIX = "react-bench:solution:";
const SOLVED_KEY = "react-bench:solved";

export function loadSavedFiles(slug) {
  try {
    const raw = localStorage.getItem(KEY_PREFIX + slug);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveFiles(slug, filesMap) {
  try {
    // Sandpack's onFilesChange payload uses { code, ... } per file; normalize to plain code strings.
    const plain = {};
    Object.entries(filesMap).forEach(([path, value]) => {
      plain[path] = typeof value === "string" ? value : value.code;
    });
    localStorage.setItem(KEY_PREFIX + slug, JSON.stringify(plain));
  } catch {
    // storage full or unavailable — fail silently, editing still works in-session
  }
}

export function getSolvedSet() {
  try {
    const raw = localStorage.getItem(SOLVED_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

export function markSolved(slug) {
  const set = getSolvedSet();
  set.add(slug);
  try {
    localStorage.setItem(SOLVED_KEY, JSON.stringify([...set]));
  } catch {
    // ignore
  }
}
