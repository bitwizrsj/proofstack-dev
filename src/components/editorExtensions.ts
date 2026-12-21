import { indentationMarkers } from "@replit/codemirror-indentation-markers";

export const defaultEditorExtensions = [
  indentationMarkers({
    highlightActiveBlock: true,
    hideFirstIndent: false,
    markerType: "fullScope",
    thickness: 1,
    activeThickness: 1.5,
    colors: {
      light: "#CBD5E1",
      dark: "#383838",
      activeLight: "#64748B",
      activeDark: "#737373",
    },
  }),
];
