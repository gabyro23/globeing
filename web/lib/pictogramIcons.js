// Shared "personita" icon set (from the project's Personitas design doc):
// flat vector figures, same outfit (yellow shirt, dark pants), six poses
// for variety across a population grid, plus a money-bag icon used
// wherever a pictogram represents money (GDP, GDP per capita) instead of
// population. Colors are fixed (not theme-aware) — like the logo mark,
// these are meant to read the same regardless of light/dark mode.
//
// Used by CountryPictogram (population/GDP icons scattered inside a
// country's real silhouette) and GdpPerCapitaPictogram (a single figure
// next to a stack of bags, not shaped by geography) so both draw from the
// exact same figures.

import { createElement } from "react";

// Guía v2 personita: flat, no shading — ultramar shirt/arms, Space
// Indigo legs and head. Money bags take the country's color through the
// --pg-fill custom property (set on the pictogram's root element).
const SHIRT = "#261993";
const SHIRT_D = "#261993";
const SHIRT_L = "#261993";
const PANT = "#20243A";
const PANT_D = "#20243A";
const HAIR = "#20243A";
const SKIN = "#20243A";
const BAG_FILL = "var(--pg-fill, #DF2780)";

export const POSES = {
  front: [
    ["ellipse", { cx: 30, cy: 114, rx: 13, ry: 3.6, fill: PANT, opacity: 0 }],
    ["rect", { x: 17, y: 39, width: 5.4, height: 30, rx: 2.7, fill: SHIRT }],
    ["rect", { x: 37.6, y: 39, width: 5.4, height: 30, rx: 2.7, fill: SHIRT_D }],
    ["rect", { x: 24, y: 68, width: 5.6, height: 45, rx: 2.8, fill: PANT }],
    ["rect", { x: 30.4, y: 68, width: 5.6, height: 45, rx: 2.8, fill: PANT_D }],
    ["rect", { x: 21, y: 36, width: 18, height: 34, rx: 6, fill: SHIRT }],
    ["rect", { x: 32, y: 36, width: 7, height: 34, rx: 5, fill: SHIRT_D }],
    ["rect", { x: 27, y: 30, width: 6, height: 8, fill: SKIN }],
    ["circle", { cx: 30, cy: 25, r: 9, fill: HAIR }],
  ],
  back: [
    ["ellipse", { cx: 30, cy: 114, rx: 13, ry: 3.6, fill: PANT, opacity: 0 }],
    ["rect", { x: 16.6, y: 39, width: 5.4, height: 31, rx: 2.7, fill: SHIRT }],
    ["rect", { x: 38, y: 39, width: 5.4, height: 31, rx: 2.7, fill: SHIRT_D }],
    ["rect", { x: 23.4, y: 68, width: 5.8, height: 45, rx: 2.9, fill: PANT }],
    ["rect", { x: 30.8, y: 68, width: 5.8, height: 45, rx: 2.9, fill: PANT_D }],
    ["rect", { x: 20.6, y: 36, width: 18.8, height: 34, rx: 6, fill: SHIRT }],
    ["rect", { x: 33, y: 36, width: 6.4, height: 34, rx: 5, fill: SHIRT }],
    ["rect", { x: 27, y: 30, width: 6, height: 8, fill: SKIN }],
    ["circle", { cx: 30, cy: 25, r: 9, fill: HAIR }],
  ],
  right: [
    ["ellipse", { cx: 30, cy: 114, rx: 9, ry: 3.2, fill: PANT, opacity: 0 }],
    ["rect", { x: 27.6, y: 68, width: 5.4, height: 45, rx: 2.7, fill: PANT_D }],
    ["rect", { x: 30.4, y: 68, width: 5.4, height: 45, rx: 2.7, fill: PANT }],
    ["rect", { x: 26, y: 36, width: 11, height: 34, rx: 5, fill: SHIRT }],
    ["rect", { x: 32.6, y: 36, width: 4.4, height: 34, rx: 4, fill: SHIRT_D }],
    ["rect", { x: 29.6, y: 39, width: 4.6, height: 29, rx: 2.3, fill: SHIRT_L }],
    ["rect", { x: 29.6, y: 30, width: 5, height: 8, fill: SKIN }],
    ["circle", { cx: 31.6, cy: 25, r: 8.2, fill: HAIR }],
    ["rect", { x: 38, y: 23.4, width: 3.4, height: 4.4, rx: 1.7, fill: SKIN }],
  ],
  left: [
    ["ellipse", { cx: 30, cy: 114, rx: 9, ry: 3.2, fill: PANT, opacity: 0 }],
    ["rect", { x: 27, y: 68, width: 5.4, height: 45, rx: 2.7, fill: PANT_D }],
    ["rect", { x: 24.2, y: 68, width: 5.4, height: 45, rx: 2.7, fill: PANT }],
    ["rect", { x: 23, y: 36, width: 11, height: 34, rx: 5, fill: SHIRT }],
    ["rect", { x: 30.6, y: 36, width: 3.4, height: 34, rx: 3, fill: SHIRT_D }],
    ["rect", { x: 25.8, y: 39, width: 4.6, height: 29, rx: 2.3, fill: SHIRT_L }],
    ["rect", { x: 25.4, y: 30, width: 5, height: 8, fill: SKIN }],
    ["circle", { cx: 28.4, cy: 25, r: 8.2, fill: HAIR }],
    ["rect", { x: 18.6, y: 23.4, width: 3.4, height: 4.4, rx: 1.7, fill: SKIN }],
  ],
  walk: [
    ["ellipse", { cx: 30, cy: 114, rx: 15, ry: 3.6, fill: PANT, opacity: 0 }],
    ["rect", { x: 25, y: 68, width: 5.6, height: 45, rx: 2.8, fill: PANT_D, transform: "rotate(13 27.8 70)" }],
    ["rect", { x: 29.4, y: 68, width: 5.6, height: 45, rx: 2.8, fill: PANT, transform: "rotate(-14 32.2 70)" }],
    ["rect", { x: 21.4, y: 36, width: 18, height: 34, rx: 6, fill: SHIRT }],
    ["rect", { x: 32.4, y: 36, width: 7, height: 34, rx: 5, fill: SHIRT_D }],
    ["rect", { x: 17.4, y: 39, width: 5.4, height: 29, rx: 2.7, fill: SHIRT, transform: "rotate(-16 20.1 41)" }],
    ["rect", { x: 38, y: 39, width: 5.4, height: 29, rx: 2.7, fill: SHIRT_D, transform: "rotate(15 40.7 41)" }],
    ["rect", { x: 27.4, y: 30, width: 6, height: 8, fill: SKIN }],
    ["circle", { cx: 30.4, cy: 25, r: 9, fill: HAIR }],
  ],
  wave: [
    ["ellipse", { cx: 30, cy: 114, rx: 13, ry: 3.6, fill: PANT, opacity: 0 }],
    ["rect", { x: 17, y: 39, width: 5.4, height: 30, rx: 2.7, fill: SHIRT }],
    ["rect", { x: 37.6, y: 20, width: 5.4, height: 28, rx: 2.7, fill: SHIRT_D, transform: "rotate(18 40.3 46)" }],
    ["rect", { x: 25.4, y: 68, width: 5.6, height: 45, rx: 2.8, fill: PANT, transform: "rotate(-7 28.2 70)" }],
    ["rect", { x: 30.4, y: 68, width: 5.6, height: 45, rx: 2.8, fill: PANT_D, transform: "rotate(6 33.2 70)" }],
    ["rect", { x: 21, y: 36, width: 18, height: 34, rx: 6, fill: SHIRT }],
    ["rect", { x: 32, y: 36, width: 7, height: 34, rx: 5, fill: SHIRT_D }],
    ["rect", { x: 27, y: 30, width: 6, height: 8, fill: SKIN }],
    ["circle", { cx: 29.4, cy: 25, r: 9, fill: HAIR }],
  ],
};
export const POSE_NAMES = ["front", "back", "right", "left", "walk", "wave"];

// Money bag — same visual language as the personitas (flat shapes, side
// shading, ground shadow) — used as the icon for any pictogram showing an
// amount of money (total GDP or GDP per capita) instead of population.
export const BAG = [
  ["ellipse", { cx: 30, cy: 84, rx: 23, ry: 29, fill: BAG_FILL }],
  ["rect", { x: 21, y: 40, width: 18, height: 18, rx: 4, fill: BAG_FILL }],
  ["rect", { x: 18.5, y: 49, width: 23, height: 8, rx: 4, fill: PANT }],
  ["rect", { x: 23, y: 31, width: 14, height: 11, rx: 5.5, fill: BAG_FILL }],
  ["text", { x: 21, y: 96, fontSize: 30, fontWeight: 800, fill: PANT, fontFamily: "Archivo, Helvetica, Arial, sans-serif" }, "$"],
];

// A fill written as a CSS custom property ("var(--pg-fill, …)") only
// resolves as a style, not as an SVG presentation attribute.
export function primitiveProps(props) {
  if (typeof props.fill === "string" && props.fill.startsWith("var(")) {
    const { fill, ...rest } = props;
    return { ...rest, style: { ...(rest.style || {}), fill } };
  }
  return props;
}

export function renderPrimitives(list) {
  return list.map(([tag, props, text], i) => createElement(tag, { key: i, ...primitiveProps(props) }, text));
}
