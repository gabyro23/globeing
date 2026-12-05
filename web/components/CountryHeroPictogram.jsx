"use client";

import { useEffect, useMemo, useState } from "react";
import CountryPictogram from "./CountryPictogram";
import { MiniShape, BagScene, Person } from "./VisualBits";
import { formatArea, formatPopulation, formatIndicatorValue, formatNumber } from "../lib/format";
import { loadWorld, featuresByAlpha3 } from "../lib/worldAtlas";
import { niceIconValue } from "../lib/pictogram";

const BOX_SIZE = 420;


// Client-only wrapper so the /country/[slug] server page can stay a
// server component (needed for generateStaticParams + real metadata):
// this is the one piece that needs the browser (d3 + the world atlas
// fetched from a CDN), same pattern as compare/fill-the-country/page.js.
// The surrounding page already renders the same numbers in a plain <dl>,
// so these silhouettes are a progressive-enhancement visual, not
// something search engines need to see.
//
// Shows two pictograms side by side, same as the /compare tool's
// multi-metric layout: the country's real silhouette filled with
// personitas (population) next to one personita and its stack of money
// bags (GDP per capita) — both reusing the exact components CompareResults
// uses, just for a single country instead of a compared group.
export default function CountryHeroPictogram({ country }) {
  // `loading` and `feature` are deliberately separate rather than using
  // "feature is still null" to mean "still loading" — now that /country
  // covers 209 countries (not just the 2 this component was first built
  // for), a handful of them have no shape in the world atlas at all (see
  // lib/countryIndex.js's excluded-territory list), and those need to
  // fall through to the "no shape available" message below instead of
  // being stuck on the loading skeleton forever.
  const [loading, setLoading] = useState(true);
  const [feature, setFeature] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    loadWorld()
      .then((world) => {
        if (cancelled) return;
        const byAlpha3 = featuresByAlpha3(world);
        setFeature(byAlpha3.get(country.iso3) || null);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [country.iso3]);

  const iconValue = useMemo(() => niceIconValue(Number(country.population) || 0), [country.population]);

  if (error) {
    return <p className="pictogram-missing">Couldn&apos;t load the map: {error}</p>;
  }

  if (loading) {
    return (
      <div className="skeleton country-hero-pictogram__loading" aria-busy="true" style={{ height: BOX_SIZE }} />
    );
  }

  const gdpPc = Number(country.gdp_per_capita_usd) || 0;
  const density = Number(country.population_density) || 0;

  const head = (kicker) => (
    <div className="vis-head">
      <MiniShape feature={feature} color="#78DEE4" width={62} height={40} />
      <div className="vis-head__text">
        <span className="vis-head__label">{kicker}</span>
        <span className="vis-head__name">
          {country.flag} {country.name}
        </span>
      </div>
    </div>
  );

  return (
    <div className="hs-cards">
      <div className="hs-card">
        {head("DENSITY")}
        {feature ? (
          <div className="hs-card__shape vis-col">
            <CountryPictogram
              country={country}
              feature={feature}
              boxSize={BOX_SIZE}
              iconValue={iconValue}
              accent="var(--aqua)"
            />
          </div>
        ) : (
          <p className="pictogram-missing">We don&apos;t have a detailed map shape for {country.name} yet.</p>
        )}
        <div className="vis-value-row vis-value-row--start">
          <span className="hs-card__big">{density ? formatNumber(Math.round(density)) : "—"}</span>
          <span className="vis-value-unit">people per km²</span>
        </div>
        <dl>
          <div>
            <dt>Area</dt>
            <dd>{formatArea(country.area_km2)}</dd>
          </div>
          <div>
            <dt>Population</dt>
            <dd>{formatPopulation(country.population)}</dd>
          </div>
        </dl>
        <p className="hs-card__legend">
          <Person pose="stand" width={12} height={24} label="" />
          Each icon represents {formatNumber(iconValue)} people.
        </p>
      </div>

      <div className="hs-card">
        {head("GDP PER CAPITA")}
        {gdpPc > 0 ? (
          <>
            <BagScene value={gdpPc} color="#78DEE4" ink="#20243A" pose="wave" idPrefix={`hs-${country.iso3}`} bagSize={30} />
            <div className="vis-value-row">
              <span className="hs-card__big">{formatIndicatorValue(gdpPc, "US$")}</span>
              <span className="vis-hand-note hs-card__note">≈ {Math.round(gdpPc / 2000).toLocaleString("en-US")} bags each!</span>
            </div>
            <p className="hs-card__caption">
              per person, per year. Each bag is US$ 2,000 of yearly output (GDP per capita, current US$).
            </p>
          </>
        ) : (
          <p className="pictogram-missing">No GDP per capita data for {country.name}.</p>
        )}
      </div>
    </div>
  );
}
