// Shared design tokens (mirrored in global.css as CSS custom properties)
// and the matching Sandpack editor theme, so the code editor blends into
// the rest of the IDE-styled shell instead of looking like a bolted-on widget.

export const tokens = {
  bg: "#0a0e14",
  bgElevated: "#10161f",
  bgPanel: "#0d1219",
  bgInset: "#080b10",
  border: "#1c2530",
  borderStrong: "#2a3542",
  textPrimary: "#e6edf3",
  textSecondary: "#8b98a9",
  textDim: "#576374",
  amber: "#ffb454",
  amberDim: "#8a672f",
  teal: "#5eead4",
  red: "#ff6b6b",
  violet: "#b9a3ff",
};

export const sandpackTheme = {
  colors: {
    surface1: tokens.bgPanel,
    surface2: tokens.bgElevated,
    surface3: tokens.bgInset,
    clickable: tokens.textSecondary,
    base: tokens.textPrimary,
    disabled: tokens.textDim,
    hover: tokens.textPrimary,
    accent: tokens.amber,
    error: tokens.red,
    errorSurface: "#3a1f1f",
    warning: tokens.amber,
    warningSurface: "#3a2f1f",
  },
  syntax: {
    plain: tokens.textPrimary,
    comment: { color: tokens.textDim, fontStyle: "italic" },
    keyword: tokens.violet,
    tag: tokens.amber,
    punctuation: tokens.textSecondary,
    definition: tokens.teal,
    property: "#7dd3fc",
    static: tokens.violet,
    string: tokens.teal,
  },
  font: {
    body: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
    mono: '"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace',
    size: "13px",
    lineHeight: "1.6",
  },
};
