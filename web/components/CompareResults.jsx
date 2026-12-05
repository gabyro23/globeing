"use client";

import { useEffect, useMemo, useState } from "react";
import CountryPictogram from "./CountryPictogram";
import TrueScalePanel from "./TrueScalePanel";
import { paletteColor, paletteHex, paletteInkHex } from "../lib/palette";
import { CountryHead, BagScene, bagUnitFor, Bag, WorkforceGrid, GdpCoins, Person, PersonBody, formatMoneyLong } from "./VisualBits";
import CompareStatsGrid from "./CompareCharts";
import { CATEGORIES } from "../lib/indicators";
import { loadWorld, featuresByAlpha3 } from "../lib/worldAtlas";
import { niceIconValue, pictogramViewPad } from "../lib/pictogram";
import { formatNumber } from "../lib/format";



const BOX_SIZE = 260; // px — size of the largest country in the compared set
// Height reserved for each country's canvas: the reference size plus the
// padding the LARGEST country (the one that sets the scale) needs so its
// 3D edge and shadow don't get clipped or overlap the badge/title.
const CANVAS_HEIGHT = BOX_SIZE + pictogramViewPad(BOX_SIZE) * 2;


// The only four indicators the "Visual comparison" screen offers a
// dedicated pictogram for. (Individual stats below still lists every
// indicator from lib/indicators.js — this list is just the "Compare by"
// tabs.) "Density" bundles the three baseline stats (area, population,
// population density) because that's what the real-silhouette pictogram
// already visualizes together. `needsMap` gates the "Loading
// silhouettes…" wait on only the views that actually draw a country
// silhouette from the world atlas.
const COMPARISON_INDICATORS = [
  {
    key: "density",
    label: "Density",
    category: "Geography",
    needsMap: true,
    description: "Real silhouettes at relative scale based on area — the largest country sets the scale.",
  },
  {
    key: "gdp_usd",
    label: "GDP",
    category: "Economy",
    needsMap: true,
    description: "How big is each economy? Every coin's area matches the country's total GDP, so you can see at a glance how many times one fits in another.",
  },
  {
    key: "gdp_per_capita_usd",
    label: "GDP per capita",
    category: "Economy",
    needsMap: false,
    description: "How rich is the average person? Each person carries their share of the country's yearly output, in bags of US$ 2,000.",
  },
  {
    key: "unemployment_pct",
    label: "Unemployment",
    category: "Economy",
    needsMap: false,
    description: "Out of every 100 people who can and want to work, how many can't find a job?",
  },
];

const DEFAULT_INDICATOR_KEY = "density";

// The three people in "GDP per capita" strike different poses (design).
const GDPPC_POSES = ["stand", "wave", "walk"];

// "True scale" box: initial size (height in px, for the largest country in
// the group) and limits for the enlarge/shrink buttons.
const TRUE_SCALE_DEFAULT = 96;
const TRUE_SCALE_MIN = 56;
const TRUE_SCALE_MAX = 220;
const TRUE_SCALE_STEP = 24;

// The Compare results screen: a category filter (shared by the "Compare
// by" tabs and the stats grid below), the visual comparison for whichever
// indicator is active, and the individual-stats card grid. Lives inline in
// the results screen of app/compare/page.js (that page owns the "← Change
// countries" / Share / Download CSV header above this).
export default function CompareResults({ countries }) {
  const [featureMap, setFeatureMap] = useState(null);
  const [mapError, setMapError] = useState(null);
  const [category, setCategory] = useState("All");
  const [activeIndicator, setActiveIndicator] = useState(DEFAULT_INDICATOR_KEY);
  const [trueScaleSize, setTrueScaleSize] = useState(TRUE_SCALE_DEFAULT);

  const visibleIndicators = useMemo(
    () => COMPARISON_INDICATORS.filter((ind) => category === "All" || ind.category === category),
    [category]
  );

  // If switching category hides the active tab, fall back to the first
  // tab still visible instead of showing an indicator that's no longer in
  // the chip list above it.
  const activeView =
    visibleIndicators.find((ind) => ind.key === activeIndicator) ?? visibleIndicators[0];

  useEffect(() => {
    if (featureMap) return;
    loadWorld()
      .then((world) => setFeatureMap(featuresByAlpha3(world)))
      .catch((err) => setMapError(err.message));
  }, [featureMap]);

  const maxArea = useMemo(
    () => Math.max(...countries.map((c) => Number(c.area_km2) || 0), 1),
    [countries]
  );
  const maxPopulation = useMemo(
    () => Math.max(...countries.map((c) => Number(c.population) || 0), 1),
    [countries]
  );
  const iconValue = useMemo(() => niceIconValue(maxPopulation), [maxPopulation]);
  const largestCountry = useMemo(
    () => countries.find((c) => Number(c.area_km2) === maxArea) || countries[0],
    [countries, maxArea]
  );

  const maxGdp = useMemo(
    () => Math.max(...countries.map((c) => Number(c.gdp_usd) || 0), 1),
    [countries]
  );

  const maxGdpPerCapita = useMemo(
    () => Math.max(...countries.map((c) => Number(c.gdp_per_capita_usd) || 0), 1),
    [countries]
  );


  const smallestGdp = useMemo(() => {
    const withGdp = countries.filter((c) => Number(c.gdp_usd) > 0);
    if (withGdp.length === 0) return null;
    return withGdp.reduce((a, b) => (Number(b.gdp_usd) < Number(a.gdp_usd) ? b : a));
  }, [countries]);
  const smallestColor = smallestGdp ? paletteHex(countries.indexOf(smallestGdp)) : paletteHex(0);
  // Dots per row on the right of the GDP view: one dot = one "smallest
  // economy", unless the gap is so big a row would need more than ~60.
  const coinUnit = useMemo(() => {
    if (!smallestGdp) return 1;
    const maxRatio = maxGdp / Number(smallestGdp.gdp_usd);
    for (const u of [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000]) if (maxRatio / u <= 60) return u;
    return 1000;
  }, [maxGdp, smallestGdp]);
  const gdpPcUnit = useMemo(() => bagUnitFor(maxGdpPerCapita), [maxGdpPerCapita]);

  if (!activeView) return null;

  const needsMap = activeView.needsMap;
  const mapReady = !needsMap || (featureMap && !mapError);

  return (
    <>
      <div className="compare-category-filter">
        <span className="compare-category-filter__label">Category</span>
        <div className="compare-category-filter__list">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={"category-chip" + (category === cat ? " is-active" : "")}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="compare-modal vis-card">
        <header className="vis-card__header">
          <h2 className="vis-card__title">Visual comparison</h2>
          <p className="vis-card__desc">
            {activeView.key === "gdp_per_capita_usd"
              ? `How rich is the average person? Each person carries their share of the country's yearly output, in bags of US$ ${gdpPcUnit.toLocaleString("en-US")}.`
              : activeView.description}
          </p>
          <div className="vis-card__controls">
            <div className="vis-card__by">
              <span className="vis-card__by-label">Compare by:</span>
              {visibleIndicators.map((ind) => (
                <button
                  key={ind.key}
                  type="button"
                  aria-pressed={activeView.key === ind.key}
                  className={"vis-chip" + (activeView.key === ind.key ? " is-active" : "")}
                  onClick={() => setActiveIndicator(ind.key)}
                >
                  {ind.label}
                </button>
              ))}
            </div>
            <div className="vis-card__legend">
              {countries.map((c, i) => (
                <span key={c.iso3} className="vis-card__legend-item">
                  <span className="vis-dot" style={{ background: paletteHex(i) }} aria-hidden="true" />
                  {c.name}
                </span>
              ))}
            </div>
          </div>
        </header>

        {needsMap && mapError && (
          <div className="vis-card__status status status--error">
            <span>Couldn&apos;t load the map: {mapError}</span>
          </div>
        )}

        {needsMap && !mapError && !featureMap && (
          <div className="vis-card__status status">
            <span className="status__spinner" aria-hidden="true" />
            <span>Loading silhouettes…</span>
          </div>
        )}

        {mapReady && activeView.key === "density" && (
          <div className="vis-density">
            <TrueScalePanel
              countries={countries}
              featureMap={featureMap}
              maxArea={maxArea}
              size={trueScaleSize}
              onIncrease={() => setTrueScaleSize((s) => Math.min(s + TRUE_SCALE_STEP, TRUE_SCALE_MAX))}
              onDecrease={() => setTrueScaleSize((s) => Math.max(s - TRUE_SCALE_STEP, TRUE_SCALE_MIN))}
              canIncrease={trueScaleSize < TRUE_SCALE_MAX}
              canDecrease={trueScaleSize > TRUE_SCALE_MIN}
            />
            <div className="vis-density__cols">
              {countries.map((country, i) => (
                <div className="vis-col" key={country.iso3}>
                  <CountryHead
                    country={country}
                    feature={featureMap.get(country.iso3)}
                    color={paletteHex(i)}
                    label={`COUNTRY ${i + 1}`}
                  />
                  <CountryPictogram
                    country={country}
                    feature={featureMap.get(country.iso3)}
                    boxSize={BOX_SIZE}
                    canvasHeight={CANVAS_HEIGHT}
                    iconValue={iconValue}
                    accent={paletteColor(i)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {mapReady && activeView.key === "gdp_usd" && (
          <div className="vis-gdp">
            <div className="vis-gdp__left">
              <GdpCoins
                countries={countries}
                colors={countries.map((_, i) => paletteHex(i))}
                inks={countries.map((_, i) => paletteInkHex(i))}
                smallest={smallestGdp}
              />
              <div className="vis-gdp__cards">
                {countries.map((country, i) => (
                  <div className="vis-gdp__card" key={country.iso3}>
                    <CountryHead
                      country={country}
                      feature={featureMap.get(country.iso3)}
                      color={paletteHex(i)}
                      label={`COUNTRY ${i + 1}`}
                      shapeSize={36}
                      nameSize={17}
                    />
                    <span className="vis-gdp__value">{formatMoneyLong(country.gdp_usd)}</span>
                  </div>
                ))}
              </div>
            </div>
            {smallestGdp && (
              <div className="vis-gdp__right">
                <span className="vis-kicker">MEASURED IN {smallestGdp.name.toUpperCase()}S</span>
                <p className="vis-gdp__explain">
                  The smallest economy in the group becomes the unit: each {coinUnit > 1 ? "dot" : "coin"} is{" "}
                  {coinUnit > 1 ? `${coinUnit.toLocaleString("en-US")} ${smallestGdp.name}s` : `one ${smallestGdp.name}`},{" "}
                  {formatMoneyLong(Number(smallestGdp.gdp_usd) * coinUnit)}.
                </p>
                {countries.map((country) => {
                  const ratio = (Number(country.gdp_usd) || 0) / Number(smallestGdp.gdp_usd);
                  const dots = ratio / coinUnit;
                  const full = Math.floor(dots);
                  const frac = dots - full;
                  return (
                    <div className="vis-gdp__row" key={country.iso3}>
                      <div className="vis-gdp__row-head">
                        <span className="vis-gdp__row-name">
                          {country.flag} {country.name}
                        </span>
                        <span className="vis-pill">
                          ×{ratio >= 100 ? Math.round(ratio).toLocaleString("en-US") : ratio.toFixed(1)}
                        </span>
                      </div>
                      <div className="vis-gdp__dots">
                        {Array.from({ length: full }, (_, k) => (
                          <span key={k} className="vis-coin-dot" style={{ background: smallestColor }} />
                        ))}
                        {frac >= 0.05 && (
                          <span className="vis-coin-dot vis-coin-dot--partial">
                            <span style={{ width: `${Math.round(frac * 100)}%`, background: smallestColor }} />
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeView.key === "gdp_per_capita_usd" && (
          <div className="vis-cols">
            {countries.map((country, i) => {
              const v = Number(country.gdp_per_capita_usd) || 0;
              const ref = Number(countries[0].gdp_per_capita_usd) || 0;
              return (
                <div className="vis-col" key={country.iso3}>
                  <CountryHead
                    country={country}
                    feature={featureMap?.get(country.iso3)}
                    color={paletteHex(i)}
                    label={`COUNTRY ${i + 1}`}
                  />
                  <BagScene
                    value={v}
                    unit={gdpPcUnit}
                    color={paletteHex(i)}
                    ink={paletteInkHex(i)}
                    pose={GDPPC_POSES[i % GDPPC_POSES.length]}
                    idPrefix={`gdppc-${country.iso3}`}
                  />
                  <div className="vis-value-row">
                    <span className="vis-value">US$ {Math.round(v).toLocaleString("en-US")}</span>
                    <span className="vis-hand-note">
                      {i === 0 ? "the reference" : ref > 0 ? `${(v / ref).toFixed(1)}× ${countries[0].name}` : ""}
                    </span>
                  </div>
                  <span className="vis-caption">
                    per person, per year · ≈ {(v / gdpPcUnit).toFixed(1)} bags
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {activeView.key === "unemployment_pct" && (
          <div className="vis-cols">
            {countries.map((country, i) => {
              const rate = Number(country.unemployment_pct);
              const has = Number.isFinite(rate) && country.unemployment_pct != null;
              const n = has ? Math.round(rate) : 0;
              return (
                <div className="vis-col" key={country.iso3}>
                  <CountryHead
                    country={country}
                    feature={featureMap?.get(country.iso3)}
                    color={paletteHex(i)}
                    label={`COUNTRY ${i + 1}`}
                  />
                  <div className="vis-scene vis-scene--grid">
                    {has ? (
                      <WorkforceGrid
                        rate={rate}
                        color={paletteHex(i)}
                        label={`${rate.toFixed(1)}% unemployment: about ${n} of every 100 people in the workforce`}
                      />
                    ) : (
                      <p className="pictogram-missing">No unemployment data for {country.name}.</p>
                    )}
                  </div>
                  {has && (
                    <>
                      <div className="vis-value-row vis-value-row--start">
                        <span className="vis-value vis-value--xl">{rate.toFixed(1)}%</span>
                        <span className="vis-value-unit">unemployed</span>
                      </div>
                      <span className="vis-caption">
                        ≈ <strong>{n} of every 100</strong> people in the workforce are looking for a job.
                      </span>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {activeView.key === "density" && mapReady && (
          <footer className="vis-card__footer">
            <Person pose="stand" width={12} height={24} label="" />
            <span>
              Each icon represents {formatNumber(iconValue)} people. Size scale based on the real area of{" "}
              {largestCountry?.name} (the largest in the group).
            </span>
          </footer>
        )}

        {activeView.key === "gdp_usd" && mapReady && (
          <footer className="vis-card__footer">
            <span className="vis-coin-dot" style={{ background: smallestColor }} aria-hidden="true" />
            <span>Coin area is proportional to GDP (current US$). The smallest economy sets the unit.</span>
          </footer>
        )}

        {activeView.key === "gdp_per_capita_usd" && (
          <footer className="vis-card__footer">
            <Bag color="#20243A" ink="#FFF9F2" width={18} height={20} />
            <span>
              Each bag is US$ {gdpPcUnit.toLocaleString("en-US")} of yearly output per person (GDP per capita,
              current US$).
            </span>
          </footer>
        )}

        {activeView.key === "unemployment_pct" && (
          <footer className="vis-card__footer">
            <svg width="12" height="24" viewBox="14 14 32 102" aria-hidden="true" style={{ overflow: "visible" }}>
              <PersonBody pose="walk" shirt={paletteHex(0)} />
            </svg>
            <span>looking for work</span>
            <svg width="12" height="24" viewBox="14 14 32 102" aria-hidden="true" style={{ marginLeft: 16 }}>
              <PersonBody pose="stand" shirt="#E0D7CB" ink="#E0D7CB" />
            </svg>
            <span>employed</span>
            <span>· 100 people = the workforce. Rates are rounded to the nearest person.</span>
          </footer>
        )}
      </div>

      <CompareStatsGrid countries={countries} category={category} />
    </>
  );
}
