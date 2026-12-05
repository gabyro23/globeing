// Consistent per-country color across the Compare flow — slot cards, the
// chosen-country chips, and the individual-stats bars all use the same
// color for the same country (by selection order).
// Guía de estilos v2: country 1 = aqua, country 2 = coral, country 3 =
// fucsia. They differ in lightness (light / medium / dark), not only in
// hue, so they stay distinguishable for color-blind readers.
export const COMPARE_PALETTE = ["var(--aqua)", "var(--coral)", "var(--fucsia)"];

// Text that sits ON a country color: Space Indigo on aqua/coral, Floral on
// fucsia.
export const COMPARE_PALETTE_INK = ["var(--space-indigo)", "var(--space-indigo)", "var(--floral)"];

export function paletteColor(index) {
  return COMPARE_PALETTE[index] ?? COMPARE_PALETTE[COMPARE_PALETTE.length - 1];
}

export function paletteInk(index) {
  return COMPARE_PALETTE_INK[index] ?? COMPARE_PALETTE_INK[COMPARE_PALETTE_INK.length - 1];
}

// Guía v2 "color by data": GDP = fucsia, population = aqua, surface =
// coral. Any other indicator gets lima (the free accent). Returns the
// fill plus the text/icon color that reads on top of it.
const METRIC_COLORS = {
  population: "aqua",
  population_density: "aqua",
  urban_pct: "aqua",
  gdp_usd: "fucsia",
  gdp_per_capita_usd: "fucsia",
  gdp_growth_pct: "fucsia",
  area_km2: "coral",
};

export function metricColor(key) {
  const name = METRIC_COLORS[key] || "lima";
  return {
    name,
    fill: `var(--${name})`,
    ink: name === "fucsia" ? "var(--floral)" : name === "lima" ? "var(--ultramar)" : "var(--space-indigo)",
  };
}

// Hex twins of COMPARE_PALETTE / COMPARE_PALETTE_INK for SVG presentation
// attributes (fill="…"), which don't resolve CSS custom properties.
export const COMPARE_PALETTE_HEX = ["#78DEE4", "#F58480", "#DF2780"];
export const COMPARE_PALETTE_INK_HEX = ["#20243A", "#20243A", "#FFF9F2"];
export function paletteHex(index) {
  return COMPARE_PALETTE_HEX[index % COMPARE_PALETTE_HEX.length];
}
export function paletteInkHex(index) {
  return COMPARE_PALETTE_INK_HEX[index % COMPARE_PALETTE_INK_HEX.length];
}
