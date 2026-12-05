import Link from "next/link";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "Data Sources",
  description:
    "Where Globeing's numbers, country facts, and shapes come from — World Bank Open Data, official country facts, world-atlas map data, and individually cited daily facts.",
  path: "/data-sources",
});

// Guía v2: one flat pictogram per data source, in a circle of the data's
// color (Space Indigo on light fills, Floral on ultramar).
function PopIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
      <rect x="6" y="18" width="8" height="12" rx="2" fill="#20243A" />
      <rect x="16" y="10" width="8" height="20" rx="2" fill="#20243A" />
      <rect x="26" y="4" width="8" height="26" rx="2" fill="#20243A" />
    </svg>
  );
}

function NamesIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="18" r="12" fill="none" stroke="#20243A" strokeWidth="3.5" />
      <path
        d="M20 10 V26 M15 14 H23 Q26 14 26 17 Q26 20 20 20 Q14 20 14 23 Q14 26 18 26 H25"
        fill="none"
        stroke="#20243A"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WageIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
      <rect x="4" y="9" width="32" height="20" rx="4" fill="#20243A" />
      <circle cx="20" cy="19" r="5" fill="#E9D20D" />
    </svg>
  );
}

function ShapesIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M8 12 C 10 6, 18 5, 22 8 C 27 6, 33 10, 32 16 C 35 21, 31 28, 25 28 C 21 33, 12 32, 10 27 C 4 25, 4 16, 8 12 Z" fill="#20243A" />
    </svg>
  );
}

function WarIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
      <rect x="4" y="9" width="32" height="5" rx="2.5" fill="#FFF9F2" />
      <rect x="10" y="18" width="20" height="5" rx="2.5" fill="#FFF9F2" />
      <rect x="16" y="27" width="16" height="5" rx="2.5" fill="#FFF9F2" />
    </svg>
  );
}

function EnergyIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M22 4 L10 22 H19 L16 36 L30 16 H21 Z" fill="#20243A" />
    </svg>
  );
}

function FactsIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 5 L24 15 L35 16 L27 23 L29 34 L20 28 L11 34 L13 23 L5 16 L16 15 Z" fill="#20243A" />
    </svg>
  );
}

// Every category of data used across the site, and exactly where it comes
// from — linked from the footer so it's never more than one click away
// from any page. Keep this in sync with lib/countryPageData.js and
// lib/worldAtlas.js/randomFacts.js whenever a new data source is added.
const SOURCES = [
  {
    id: "pop",
    color: "var(--aqua)",
    Icon: PopIcon,
    title: "Population, GDP & economic indicators",
    where: "Used on every country page's quick facts, rankings, and the Compare and Rankings tools.",
    body: (
      <>
        <p>
          Population, area, population density, urban population, GDP, GDP per capita, GDP growth,
          inflation, unemployment, life expectancy, and internet usage all come from the{" "}
          <a href="https://data.worldbank.org/" target="_blank" rel="noreferrer">
            World Bank Open Data
          </a>{" "}
          API. For each country and indicator, we keep the most recent non-null value reported between
          2018 and 2024 — not every country reports every indicator every year, so a figure might be a
          year or two older for some countries than others.
        </p>
        <p>
          Not every country reports every indicator — small island nations, micro-states, and a few
          others are missing figures like inflation or unemployment because the World Bank itself
          doesn&apos;t have them on file.
        </p>
      </>
    ),
  },
  {
    id: "names",
    color: "var(--lima)",
    Icon: NamesIcon,
    title: "Official name, currency & language",
    where: "Used on indexed country pages' quick facts, currency, and FAQ sections.",
    body: (
      <>
        <p>
          Each country&apos;s official/constitutional name, currency (name, ISO 4217 code, and symbol),
          and official language(s) come from{" "}
          <a href="https://github.com/mledoze/countries" target="_blank" rel="noreferrer">
            world-countries
          </a>
          , an open, freely-licensed dataset that compiles ISO 4217 currency codes, ISO 639 language
          codes, the CIA World Factbook, and Wikipedia into one place. We fetch it live and refresh our
          copy from it directly, rather than keeping our own hand-typed list.
        </p>
        <p>
          A few of these are inherently unsettled — official names can be politically contested, and
          currencies occasionally change faster than any dataset can track (Zimbabwe&apos;s 2024
          currency reform, for one — we patch in a small number of known gaps like this by hand until
          the upstream dataset catches up). We do our best to keep these current and welcome a
          correction if you spot one out of date.
        </p>
      </>
    ),
  },
  {
    id: "wage",
    color: "var(--dorado)",
    Icon: WageIcon,
    title: "Minimum wage",
    where: "Used on each country page's quick facts and FAQ.",
    body: (
      <>
        <p>
          Statutory minimum wage figures (in each country&apos;s own currency) come from{" "}
          <a href="https://ilostat.ilo.org/" target="_blank" rel="noreferrer">
            ILOSTAT
          </a>
          , the International Labour Organization&apos;s statistics database. Coverage years vary by
          country, so we always show the year a figure was last reported alongside it. A blank figure
          usually means the country has no statutory minimum wage — pay is set some other way, like
          collective bargaining (this is the case for Sweden, Denmark, Norway, Finland, Iceland,
          Switzerland, and Austria, among others) — not that the data is missing, though for a handful
          of small territories ILOSTAT genuinely has no figure on file either way.
        </p>
        <p>
          The USD figure shown alongside it is a plain currency conversion — the local-currency amount
          converted using the{" "}
          <a href="https://data.worldbank.org/indicator/PA.NUS.FCRF" target="_blank" rel="noreferrer">
            World Bank&apos;s official market exchange rate
          </a>{" "}
          for that same reporting year. It is not adjusted for purchasing power or cost of living, so
          it&apos;s meant for a quick, literal dollar comparison only — not a claim that two countries&apos;
          minimum wages buy the same amount of goods.
        </p>
      </>
    ),
  },
  {
    id: "shapes",
    color: "var(--coral)",
    Icon: ShapesIcon,
    title: "Country shapes & outlines",
    where: "Used for the world map, the silhouette pictograms, Guess the Country, and Fill the Country.",
    body: (
      <p>
        Country borders and outlines come from{" "}
        <a href="https://github.com/topojson/world-atlas" target="_blank" rel="noreferrer">
          world-atlas
        </a>{" "}
        (110m resolution), a TopoJSON build of{" "}
        <a href="https://www.naturalearthdata.com/" target="_blank" rel="noreferrer">
          Natural Earth
        </a>
        &apos;s public domain map data. At this resolution, shapes are simplified for smooth rendering
        rather than surveyed precision — good for a recognizable silhouette, not for cartographic or
        legal boundary claims.
      </p>
    ),
  },
  {
    id: "war",
    color: "var(--ultramar)",
    Icon: WarIcon,
    title: "War history",
    where: "Used on the War Timeline page and on each indexed country page's war history section.",
    body: (
      <>
        <p>
          Which countries have been at war, against/with whom, and in what years comes from the{" "}
          <a href="https://ucdp.uu.se/downloads/" target="_blank" rel="noreferrer">
            UCDP/PRIO Armed Conflict Dataset
          </a>
          , produced by the Uppsala Conflict Data Program (Uppsala University) with PRIO Oslo — the
          standard academic and UN-referenced source for this. It&apos;s free and{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">
            CC BY 4.0
          </a>{" "}
          licensed: Gleditsch, Wallensteen, Eriksson, Sollenberg &amp; Strand (2002) &quot;Armed
          Conflict 1946-2001: A New Dataset&quot;, <em>Journal of Peace Research</em> 39(5), plus UCDP&apos;s
          annual &quot;Organized violence&quot; article (see the dataset&apos;s own codebook for that year&apos;s
          exact citation).
        </p>
        <p>
          This is a narrow, deliberate slice of the dataset: only conflicts that reached at least 1,000
          battle-related deaths in a calendar year (UCDP&apos;s own &quot;war&quot; threshold) are included, and
          only from 1946 onward — UCDP&apos;s own coverage starts at the end of WWII. A country not showing
          any wars doesn&apos;t mean it&apos;s never had an armed conflict, only that none crossed this specific
          threshold. Interstate wars are shown on both countries&apos; pages.
        </p>
      </>
    ),
  },
  {
    id: "energy",
    color: "var(--tomate)",
    Icon: EnergyIcon,
    title: "Energy mix",
    where: "Used on each indexed country page's energy mix section.",
    body: (
      <>
        <p>
          The share of each country&apos;s own electricity generation that comes from coal, oil, gas,
          nuclear, hydropower, wind, solar, bioenergy and other renewables comes from{" "}
          <a href="https://github.com/owid/energy-data" target="_blank" rel="noreferrer">
            Our World in Data&apos;s energy dataset
          </a>
          , which combines{" "}
          <a href="https://ember-energy.org/data/yearly-electricity-data/" target="_blank" rel="noreferrer">
            Ember&apos;s Yearly Electricity Data
          </a>{" "}
          with the{" "}
          <a href="https://www.energyinst.org/statistical-review" target="_blank" rel="noreferrer">
            Energy Institute&apos;s Statistical Review of World Energy
          </a>{" "}
          (the direct successor to the BP Statistical Review). Each country&apos;s numbers are a
          snapshot of its single most recent reported year, not a time series — the year is shown
          alongside the percentages since it varies a lot by country.
        </p>
        <p>
          A country missing this section entirely has no data in the source at all (mostly small
          states/territories without their own standalone electricity grid) — it&apos;s a genuine
          coverage gap, not a claim that the country generates no electricity. Where a country does
          have data, a real 0% for one fuel is shown as 0%, not left out.
        </p>
      </>
    ),
  },
  {
    id: "facts",
    color: "var(--maya)",
    Icon: FactsIcon,
    title: "Random & daily facts",
    where: "Used on the homepage and the Random Facts page.",
    body: (
      <p>
        Each of our 365 daily facts is individually researched and cited — every fact card links to its
        own source (mostly Wikipedia) so you can read further or double-check it yourself.
      </p>
    ),
  },
];

export default function DataSourcesPage() {
  return (
    <>
      <div className="app-hero">
        <span className="eyebrow">About</span>
        <h1 className="app-hero__title">
          Data <span className="marker">sources</span>
        </h1>
        <p className="app-hero__subtitle">
          Where every number, fact, and shape on Globeing comes from — and how fresh it is.
        </p>
      </div>

      <div className="data-sources-layout">
        <div className="data-sources">
          {SOURCES.map((s) => (
            <section className="data-sources__item" id={s.id} key={s.title}>
              <span className="data-sources__icon" style={{ background: s.color }}>
                <s.Icon />
              </span>
              <div className="data-sources__content">
                <h2 className="data-sources__title">{s.title}</h2>
                <p className="data-sources__where">
                  <span className="data-sources__used-on">Used on</span>
                  {s.where.replace(/^Used on /, "")}
                </p>
                <div className="data-sources__body">{s.body}</div>
              </div>
            </section>
          ))}
        </div>

        <nav className="page-index" aria-label="On this page">
          <span className="page-index__title">On this page</span>
          {SOURCES.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="page-index__link">
              <span className="page-index__dot" style={{ background: s.color }} aria-hidden="true" />
              {s.title}
            </a>
          ))}
        </nav>
      </div>

      <section className="cta-band">
        <p className="cta-band__text">
          Spotted something that looks wrong or out of date? We&apos;d rather fix it than leave it.
        </p>
        <Link href="/contact" className="btn-pill btn-pill--lima">
          Let us know →
        </Link>
      </section>
    </>
  );
}
