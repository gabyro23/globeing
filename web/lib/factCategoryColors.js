// Guía v2 colour per Random Facts category (dot + hero tag), from the
// Random Facts artboard. Unknown categories fall back to aqua.
const CATEGORY_COLORS = {
  culture: "#DF2780",
  economy: "#E9D20D",
  food: "#FF603B",
  geography: "#82C5FF",
  history: "#F58480",
  invention: "#78DEE4",
  nature: "#DAFB5E",
  sports: "#261993",
  wildlife: "#20243A",
};
const DARK = new Set(["sports", "wildlife", "culture"]);

export function categoryColor(category) {
  return CATEGORY_COLORS[String(category).toLowerCase()] || "#78DEE4";
}

// Text colour for a tag filled with the category colour.
export function categoryInk(category) {
  return DARK.has(String(category).toLowerCase()) ? "#FFF9F2" : "#20243A";
}
