"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { factDateLabel } from "../lib/dailyFact";
import { flagForCountryName } from "../lib/randomFactFlags";
import { factCountryMeta } from "../lib/randomFactMeta";
import ShareButton from "./ShareButton";
import { categoryColor, categoryInk } from "../lib/factCategoryColors";

// The "today's fact" hero card: browse day by day with the arrows, jump to
// a random one, or open the full country page. `facts` is the whole
// accumulated list (today first) from getAccumulatedFacts() — index 0
// always matches what the server rendered, so there's no hydration
// mismatch on first paint (same trick as HomeFactBand).
export default function RandomFactHero({ facts }) {
  const [index, setIndex] = useState(0);
  const fact = facts[index] || facts[0];
  const meta = useMemo(() => factCountryMeta(fact.country), [fact.country]);
  const isToday = index === 0;
  const flag = flagForCountryName(fact.country);

  function goPrev() {
    setIndex((i) => Math.max(0, i - 1));
  }
  function goNext() {
    setIndex((i) => Math.min(facts.length - 1, i + 1));
  }
  function goRandom() {
    if (facts.length <= 1) return;
    let next = index;
    while (next === index) next = Math.floor(Math.random() * facts.length);
    setIndex(next);
  }

  const shortDate = new Date(new Date().getFullYear(), 0, fact.day).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  return (
    <div className="rf-hero">
      <div className="rf-deck">
        <div className="rf-deck__layer rf-deck__layer--back" aria-hidden="true" />
        <div className="rf-deck__layer rf-deck__layer--mid" aria-hidden="true" />
        <article className="rf-card">
          <div className="rf-card__top">
            <span
              className="rf-card__tag"
              style={{ background: categoryColor(fact.category), color: categoryInk(fact.category) }}
            >
              {fact.category}
            </span>
            <span className="rf-card__date">
              {isToday ? `Today · ${shortDate}` : factDateLabel(fact.day)}
            </span>
          </div>

          <div className="rf-card__body">
            <p className="rf-card__text">{fact.fact}</p>
            {flag && (
              <span className="rf-card__flag" aria-hidden="true">
                {flag}
              </span>
            )}
          </div>

          <div className="rf-card__meta">
            <span className="rf-card__country">{fact.country}</span>
            {meta.region && <span>{meta.region}</span>}
            <span>
              Source:{" "}
              <a href={fact.source.url} target="_blank" rel="noreferrer">
                {fact.source.name}
              </a>
            </span>
          </div>

          <div className="rf-card__actions">
            {meta.href && (
              <Link href={meta.href} className="rf-btn rf-btn--lima">
                View {fact.country} →
              </Link>
            )}
            {meta.compareHref && (
              <Link href={meta.compareHref} className="rf-btn rf-btn--outline">
                Compare {fact.country}
              </Link>
            )}
            <button type="button" className="rf-btn rf-btn--text" onClick={goRandom}>
              ↺ Another random one
            </button>
            <ShareButton
              path="/random-facts"
              title={`Random fact — ${fact.country}`}
              text={`Did you know? ${fact.fact} — ${flag} ${fact.country}`}
              className="share-button share-button--icon rf-card__share"
            />
          </div>
        </article>
      </div>

      <div className="rf-nav">
        <button type="button" className="rf-nav__arrow" onClick={goPrev} disabled={index === 0} aria-label="Newer fact">
          ←
        </button>
        <span className="rf-nav__pos">
          {index + 1} / {facts.length}
        </span>
        <button
          type="button"
          className="rf-nav__arrow"
          onClick={goNext}
          disabled={index === facts.length - 1}
          aria-label="Older fact"
        >
          →
        </button>
        <span className="rf-nav__hint">use the arrows to browse the archive</span>
      </div>
    </div>
  );
}
