"use client";

import { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import * as topojson from "topojson-client";
import topoIds from "../lib/countryTopoIds.json";
import { readDraggedAlpha3 } from "../lib/dnd";
import { formatPopulationCompact, formatNumber } from "../lib/format";
import { paletteColor } from "../lib/palette";

const WORLD_ATLAS_URL =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// "48.8M · 97 people/km²" line shown under the country name in the hover
// tooltip, so people get a first data point before they even click.
function formatTooltipStats(stats) {
  const parts = [];
  if (stats.population) parts.push(formatPopulationCompact(stats.population));
  if (stats.population_density) parts.push(`${formatNumber(stats.population_density)} people/km²`);
  return parts.join(" · ");
}

// Port of js/components/mapView.js
export default function WorldMap({
  selectedAlpha3,
  filteredAlpha3,
  onToggleCountry,
  onDropAlpha3,
  statsByAlpha3,
}) {
  const containerRef = useRef(null);
  const mapApiRef = useRef(null);
  const [world, setWorld] = useState(null);
  const [error, setError] = useState(null);

  // The map-building effect below only runs once per `world` load (it
  // would be wasteful to tear down and redraw the whole SVG every time the
  // stats change), so the hover tooltip reads the *current* stats through
  // this ref instead of closing over whatever /api/countries had (or
  // hadn't yet) returned when that effect last ran.
  const statsByAlpha3Ref = useRef(statsByAlpha3);
  useEffect(() => {
    statsByAlpha3Ref.current = statsByAlpha3;
  }, [statsByAlpha3]);

  useEffect(() => {
    fetch(WORLD_ATLAS_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Couldn't load the map (${res.status})`);
        return res.json();
      })
      .then(setWorld)
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    if (!world || !containerRef.current) return;

    const normalizeId = (id) => String(Number(id));
    const byId = new Map(topoIds.map((c) => [normalizeId(c.id), c]));
    const land = topojson
      .feature(world, world.objects.countries)
      .features.filter((f) => byId.has(normalizeId(f.id)) && f.properties?.name !== "Antarctica");
    const countryOf = (feature) => byId.get(normalizeId(feature.id));
    const isMac = typeof navigator !== "undefined" && /mac/i.test(navigator.userAgent);

    const width = 960;
    const height = 480;
    const projection = d3
      .geoNaturalEarth1()
      .fitSize([width - 16, height - 16], { type: "FeatureCollection", features: land });
    const path = d3.geoPath(projection);

    const container = containerRef.current;
    container.innerHTML = "";

    const wrapper = d3.select(container).append("div").attr("class", "map-view");
    const tooltip = wrapper.append("div").attr("class", "map-tooltip").attr("hidden", true);
    const zoomHint = wrapper
      .append("div")
      .attr("class", "map-view__zoom-hint")
      .attr("hidden", true)
      .text(isMac ? "Hold ⌘ and scroll to zoom" : "Hold Ctrl and scroll to zoom");

    const svg = wrapper
      .append("svg")
      .attr("class", "map-view__svg")
      .attr("viewBox", `0 0 ${width} ${height}`)
      .attr("role", "img")
      .attr("aria-label", "Interactive world map");

    const zoomLayer = svg.append("g");

    zoomLayer
      .append("rect")
      .attr("class", "map-view__ocean")
      .attr("x", 0)
      .attr("y", 0)
      .attr("width", width)
      .attr("height", height);

    const countryPaths = zoomLayer
      .selectAll("path.country")
      .data(land, (d) => d.id)
      .join("path")
      .attr("class", "country")
      .attr("d", path)
      .attr("tabindex", 0)
      .attr("role", "button")
      .attr("aria-label", (d) => countryOf(d)?.name ?? "")
      .on("click", (event, d) => {
        const c = countryOf(d);
        if (c) onToggleCountry(c.alpha3);
      })
      .on("keydown", (event, d) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          const c = countryOf(d);
          if (c) onToggleCountry(c.alpha3);
        }
      })
      .on("mousemove", (event, d) => {
        const c = countryOf(d);
        if (!c) return;
        const [x, y] = d3.pointer(event, container);
        const stats = statsByAlpha3Ref.current?.get(c.alpha3);
        const statLine = stats
          ? `<span class="map-tooltip__stat">${formatTooltipStats(stats)}</span>`
          : "";
        tooltip
          .attr("hidden", null)
          .style("left", `${x + 14}px`)
          .style("top", `${y + 10}px`)
          .html(`<strong>${c.name}</strong>${statLine}`);
      })
      .on("mouseleave", () => tooltip.attr("hidden", true));

    // Wheel-scroll only zooms the map while Cmd (Mac) or Ctrl (Windows/Linux)
    // is held, so a plain scroll over the map keeps scrolling the page
    // instead of getting trapped zooming in and out.
    const zoom = d3
      .zoom()
      .scaleExtent([1, 8])
      .translateExtent([
        [0, 0],
        [width, height],
      ])
      .filter((event) => {
        if (event.type === "wheel") return event.ctrlKey || event.metaKey;
        return !event.ctrlKey && !event.button;
      })
      .on("zoom", (event) => zoomLayer.attr("transform", event.transform));
    svg.call(zoom);

    // Nudge the user with a brief hint (like Google Maps) when they scroll
    // over the map without the modifier key held.
    let hintTimer = null;
    svg.on("wheel.zoomHint", (event) => {
      if (event.ctrlKey || event.metaKey) {
        zoomHint.attr("hidden", true);
        return;
      }
      zoomHint.attr("hidden", null).classed("is-visible", true);
      if (hintTimer) clearTimeout(hintTimer);
      hintTimer = setTimeout(() => {
        zoomHint.classed("is-visible", false);
      }, 1200);
    });

    // The map is also a drop zone (for dragging a card from the list).
    container.addEventListener("dragover", (event) => event.preventDefault());
    container.addEventListener("drop", (event) => {
      event.preventDefault();
      const alpha3 = readDraggedAlpha3(event);
      if (alpha3) onDropAlpha3?.(alpha3);
    });

    // Name pills for the selected countries (Guía v2: Space Indigo pill
    // with a short leader line to the country), redrawn on selection.
    const labelLayer = zoomLayer.append("g").attr("class", "map-view__labels").attr("aria-hidden", "true");

    mapApiRef.current = { countryPaths, countryOf, wrapper, labelLayer, path, land, width };

    return () => {
      if (hintTimer) clearTimeout(hintTimer);
      mapApiRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [world]);

  // Highlight the selection without redrawing the whole map
  useEffect(() => {
    const api = mapApiRef.current;
    if (!api) return;
    api.wrapper.classed("has-selection", selectedAlpha3.size > 0);
    api.countryPaths.classed("is-selected", (d) => selectedAlpha3.has(api.countryOf(d)?.alpha3));
    // Each selected country takes its slot's color (country 1 aqua, 2
    // coral, 3 fucsia), same as the slot cards and chips.
    const order = [...selectedAlpha3];
    api.countryPaths.style("fill", (d) => {
      const i = order.indexOf(api.countryOf(d)?.alpha3);
      return i >= 0 ? paletteColor(i) : null;
    });

    api.labelLayer.selectAll("*").remove();
    order.forEach((alpha3, i) => {
      const feature = api.land.find((f) => api.countryOf(f)?.alpha3 === alpha3);
      if (!feature) return;
      const name = api.countryOf(feature).name;
      const [cx, cy] = api.path.centroid(feature);
      if (!Number.isFinite(cx)) return;
      const w = Math.max(56, name.length * 7.4 + 26);
      const side = cx > api.width * 0.7 ? -1 : 1;
      const lx = cx + side * (36 + (i % 2) * 10);
      const ly = cy + (i - 1) * 16 - 6;
      const g = api.labelLayer.append("g");
      g.append("line")
        .attr("x1", cx)
        .attr("y1", cy)
        .attr("x2", lx)
        .attr("y2", ly)
        .attr("class", "map-view__label-line");
      g.append("circle").attr("cx", cx).attr("cy", cy).attr("r", 2.6).attr("class", "map-view__label-dot");
      const x0 = side > 0 ? lx : lx - w;
      g.append("rect")
        .attr("x", x0)
        .attr("y", ly - 11)
        .attr("width", w)
        .attr("height", 22)
        .attr("rx", 11)
        .attr("class", "map-view__label-pill");
      g.append("text")
        .attr("x", x0 + w / 2)
        .attr("y", ly + 4)
        .attr("text-anchor", "middle")
        .attr("class", "map-view__label-text")
        .text(name);
    });
  }, [selectedAlpha3, world]);

  // Dim the countries that don't pass the active filter
  useEffect(() => {
    const api = mapApiRef.current;
    if (!api) return;
    api.countryPaths.classed(
      "is-dimmed",
      (d) => filteredAlpha3 && !filteredAlpha3.has(api.countryOf(d)?.alpha3)
    );
  }, [filteredAlpha3, world]);

  if (error) {
    return (
      <div className="p-4 text-sm" style={{ color: "var(--danger)" }}>
        Couldn&apos;t load the map: {error}
      </div>
    );
  }

  return <div ref={containerRef} className="map-view-container" />;
}
