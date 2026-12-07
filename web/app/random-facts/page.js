import { getAccumulatedFacts } from "../../lib/dailyFact";
import { factCountryMeta } from "../../lib/randomFactMeta";
import { pageMetadata } from "../../lib/seo";
import FactArchive from "../../components/FactArchive";
import RandomFactHero from "../../components/RandomFactHero";

// Regenerate at most hourly so the archive picks up each new day's fact
// without needing the whole page to be dynamically rendered on every request.
export const revalidate = 3600;

export const metadata = pageMetadata({
  title: "Random Country Facts",
  description:
    "A new country fact every day, with a growing archive of past facts about population, geography, economies, and more.",
  path: "/random-facts",
});

// A new fact is added every day (see lib/randomFacts.js + lib/dailyFact.js)
// and past ones accumulate here, newest first. The interactive pieces
// (browsing the hero card, searching/filtering the archive) live in their
// own client components — see components/RandomFactHero.jsx and
// components/FactArchive.jsx — everything else here stays server-rendered.
//
// Guía v2: the shared .app-hero on Floral, then the ultramar fact card
// (with its aqua/coral deck behind it) beside the "This year" stats.
export default function RandomFactsPage() {
  const facts = getAccumulatedFacts();
  const [, ...archive] = facts;

  const countryCount = new Set(facts.map((f) => f.country)).size;
  const continentCount = new Set(facts.map((f) => factCountryMeta(f.country).region).filter(Boolean)).size;
  const categoryCount = new Set(facts.map((f) => f.category)).size;

  return (
    <>
      <div className="app-hero">
        <span className="eyebrow">Explore</span>
        <h1 className="app-hero__title">
          Random <span className="marker">Facts</span>
        </h1>
        <p className="app-hero__subtitle">
          A new fact about the world appears every day and builds into this archive. Flip through the
          deck to browse them, and open the one that catches your eye to see the country.
        </p>
      </div>

      <section className="rf-top">
        <RandomFactHero facts={facts} />

        <aside className="rf-stats">
          <span className="rf-stats__label">This year</span>
          <div className="rf-stats__headline">
            <span className="rf-stats__number">{facts.length}</span>
            <span className="rf-stats__unit">fact{facts.length === 1 ? "" : "s"} published</span>
          </div>
          <div className="rf-stats__row">
            {[
              [countryCount, "countries"],
              [continentCount, "continents"],
              [categoryCount, "categories"],
            ].map(([n, label]) => (
              <div className="rf-stats__item" key={label}>
                <span className="rf-stats__count">{n}</span>
                <span className="rf-stats__sub">{label}</span>
              </div>
            ))}
          </div>
        </aside>
      </section>

      {archive.length > 0 && <FactArchive archive={archive} />}
    </>
  );
}
