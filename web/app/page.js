import Link from "next/link";
import LandingMap from "../components/LandingMap";
import HomeHero from "../components/HomeHero";
import HomeFlagBand from "../components/HomeFlagBand";
import HomeGames from "../components/HomeGames";
import HomeFactBand from "../components/HomeFactBand";
import { getAccumulatedFacts } from "../lib/dailyFact";
import { getAllCountries } from "../lib/countryPageData";
import { getHeaderSearchCountries } from "../lib/headerSearchIndex";
import { formatNumber } from "../lib/format";
import { pageMetadata } from "../lib/seo";

// Regenerate at most hourly so "today's fact" rolls over to the next day
// without needing the whole page to be dynamically rendered on every request.
export const revalidate = 3600;

export const metadata = pageMetadata({
  absoluteTitle: "Globeing — Compare Countries Side by Side",
  description:
    "Compare up to three countries by population, GDP, area, and more, drawn at real, human scale so the numbers actually make sense.",
  path: "/",
});

// "Explore the world" cards (Guía v2 §05 tool card: white, radius 24,
// 72px color circle + flat Space Indigo pictogram).
function RankingsIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <rect x="3" y="18" width="8" height="14" rx="2" fill="#20243A" />
      <rect x="14" y="6" width="8" height="26" rx="2" fill="#20243A" />
      <rect x="25" y="12" width="8" height="20" rx="2" fill="#20243A" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="14" fill="none" stroke="#20243A" strokeWidth="3.5" />
      <path d="M4 18 h28 M18 4 c-8 8 -8 20 0 28 c8 -8 8 -20 0 -28" fill="none" stroke="#20243A" strokeWidth="3" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <path d="M18 3 l4.4 9.6 l10.4 1.2 l-7.8 7 l2.2 10.4 l-9.2 -5.4 l-9.2 5.4 l2.2 -10.4 l-7.8 -7 l10.4 -1.2z" fill="#20243A" />
    </svg>
  );
}

function TimelineIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <rect x="3" y="16" width="30" height="4" rx="2" fill="#20243A" />
      <circle cx="8" cy="18" r="5" fill="#20243A" />
      <circle cx="18" cy="18" r="5" fill="#78DEE4" stroke="#20243A" strokeWidth="3" />
      <circle cx="28" cy="18" r="5" fill="#20243A" />
    </svg>
  );
}

const EXPLORE = [
  { href: "/rankings", title: "Rankings", text: "Who's biggest, richest and most crowded.", Icon: RankingsIcon, color: "var(--aqua)" },
  { href: "/country", title: "Countries", text: "Every country, its shape and its numbers.", Icon: GlobeIcon, color: "var(--lima)" },
  { href: "/random-facts", title: "Random facts", text: "Little surprises from every corner of the map.", Icon: StarIcon, color: "var(--coral)" },
  { href: "/war-timeline", title: "War timeline", text: "The conflicts that drew today's borders.", Icon: TimelineIcon, color: "var(--aqua)" },
];

function formatPeopleShort(n) {
  if (!Number.isFinite(n)) return "—";
  if (n >= 1e9) return `${(n / 1e9).toFixed(1)} Billion`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)} Million`;
  return formatNumber(n);
}

// Spain vs Panama example, read from the same data the comparator uses.
// Falls back to Spain's known figures (and hides Panama's bar value) if the
// database is unreachable at build time, so the page still renders.
async function getExample() {
  try {
    const all = await getAllCountries();
    const esp = all.find((c) => c.iso3 === "ESP");
    const pan = all.find((c) => c.iso3 === "PAN");
    if (esp && pan) return [esp, pan];
  } catch {
    // ignore: fallback below
  }
  return null;
}

function ExampleBars({ label, a, b, format }) {
  const max = Math.max(a, b) || 1;
  return (
    <div className="home-example__metric">
      <span className="home-example__label">{label}</span>
      <div className="home-example__row">
        <div className="home-example__track">
          <div className="home-example__fill home-example__fill--a" style={{ width: `${(a / max) * 100}%` }} />
        </div>
        <span className="home-example__value">{format(a)}</span>
      </div>
      <div className="home-example__row">
        <div className="home-example__track">
          <div className="home-example__fill home-example__fill--b" style={{ width: `${Math.max((b / max) * 100, 1)}%` }} />
        </div>
        <span className="home-example__value">{format(b)}</span>
      </div>
    </div>
  );
}

export default async function Home() {
  const facts = getAccumulatedFacts();
  const example = await getExample();
  const searchCountries = getHeaderSearchCountries();

  return (
    <div className="home-page">
      <HomeHero countries={searchCountries}>
        <LandingMap />
      </HomeHero>

      <HomeFlagBand />

      <HomeGames />

      <HomeFactBand facts={facts} />

      <section className="home-section home-compare">
        <div className="home-section__inner home-compare__grid">
          <div className="home-compare__copy">
            <span className="eyebrow">Compare</span>
            <h2 className="section-title">
              Numbers you can actually{" "}
              <span className="wave-underline">
                feel.
                <svg viewBox="0 0 200 18" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    className="draw"
                    d="M4 10 q12 -9 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0"
                    stroke="#FF603B"
                    strokeWidth="5"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
            <p className="home-compare__lede">
              Surface, population, GDP and more, side by side. Every bar starts at zero and every map uses the same
              scale, so the difference finally makes sense.
            </p>
            <div>
              <Link href="/compare" className="btn-pill btn-pill--primary btn-pill--lg">
                Compare countries →
              </Link>
            </div>
          </div>
          {example && (
            <Link href="/compare?countries=ESP,PAN" className="home-example" aria-label="Open the Spain vs Panama comparison">
              <div className="home-example__chips">
                <span className="home-example__chip home-example__chip--a">Spain</span>
                <span className="home-example__vs">vs</span>
                <span className="home-example__chip home-example__chip--b">Panama</span>
              </div>
              <ExampleBars
                label="Surface"
                a={example[0].area_km2}
                b={example[1].area_km2}
                format={(v) => `${formatNumber(v)} km²`}
              />
              <ExampleBars
                label="Population"
                a={example[0].population}
                b={example[1].population}
                format={formatPeopleShort}
              />
            </Link>
          )}
        </div>
      </section>

      <section className="home-section home-explore">
        <div className="home-section__inner">
          <h2 className="section-title">Explore the world</h2>
          <div className="home-explore__grid">
            {EXPLORE.map(({ href, title, text, Icon, color }) => (
              <Link key={href} href={href} className="tool-card">
                <span className="tool-card__icon" style={{ background: color }}>
                  <Icon />
                </span>
                <span className="tool-card__title">{title}</span>
                <span className="tool-card__text">{text}</span>
              </Link>
            ))}
          </div>
          <span className="home-explore__note" aria-hidden="true">
            ↑ start anywhere
          </span>
        </div>
      </section>
    </div>
  );
}
