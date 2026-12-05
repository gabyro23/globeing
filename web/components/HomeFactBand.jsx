"use client";

import { useState } from "react";
import Link from "next/link";
import ShareButton from "./ShareButton";
import { flagForCountryName } from "../lib/randomFactFlags";

// Flat scene for the fact of the day (Guía v2 §06: one-color scene, radius
// 28px, max 4 colors; the golden star is the "fact of the day" mark).
function FactScene() {
  return (
    <svg className="home-fact__scene" viewBox="0 0 560 400" role="img" aria-label="A golden star over a little globe">
      <rect x="0" y="0" width="560" height="400" rx="28" fill="#82C5FF" />
      <path
        d="M0 300 C 90 274, 180 292, 270 280 C 360 268, 460 286, 560 274 L 560 372 A28 28 0 0 1 532 400 L 28 400 A28 28 0 0 1 0 372 Z"
        fill="#78DEE4"
      />
      <circle cx="210" cy="228" r="92" fill="#FFF9F2" />
      <path
        d="M150 190 C 176 168, 214 176, 222 204 C 230 232, 196 240, 186 262 C 176 284, 142 270, 136 244 C 132 222, 136 202, 150 190 Z"
        fill="#78DEE4"
      />
      <path d="M244 186 C 262 180, 286 196, 284 222 C 282 246, 262 262, 248 256 C 236 250, 240 226, 236 210 C 232 196, 236 190, 244 186 Z" fill="#78DEE4" />
      <circle cx="210" cy="228" r="92" fill="none" stroke="#20243A" strokeWidth="5" />
      <g transform="translate(400 120)">
        <polygon
          points="0,-58 16,-20 58,-18 25,8 36,50 0,27 -36,50 -25,8 -58,-18 -16,-20"
          fill="#20243A"
          transform="translate(6 6)"
        />
        <polygon points="0,-58 16,-20 58,-18 25,8 36,50 0,27 -36,50 -25,8 -58,-18 -16,-20" fill="#E9D20D" />
      </g>
      <path className="draw" d="M330 210 C 320 240, 300 250, 300 250" stroke="#20243A" strokeWidth="4" fill="none" strokeLinecap="round" />
      <text x="356" y="250" fontSize="40" fill="#20243A" style={{ fontFamily: "var(--font-hand)" }} transform="rotate(-6 380 244)">
        did you know?
      </text>
    </svg>
  );
}

// The homepage's "Random fact of the day" band. `facts` is the accumulated,
// already-revealed list from getAccumulatedFacts() (today first). Today's
// fact is shown by default; "Another fact" picks a different one from that
// same already-revealed set — it never reaches ahead to a future day.
// Math.random is only touched inside the click handler (after mount), never
// during render, so there's no server/client hydration mismatch.
export default function HomeFactBand({ facts }) {
  const [index, setIndex] = useState(0);
  const fact = facts[index] || facts[0];

  function handleAnother() {
    if (facts.length <= 1) return;
    let next = index;
    while (next === index) {
      next = Math.floor(Math.random() * facts.length);
    }
    setIndex(next);
  }

  if (!fact) return null;

  return (
    <section className="home-fact">
      <div className="home-fact__inner">
        <FactScene />

        <div className="home-fact__body">
          <div className="home-fact__top">
            <span className="home-fact__eyebrow">Random fact of the day</span>
            <ShareButton
              path="/random-facts"
              title={`Random fact — ${fact.country}`}
              text={`Did you know? ${fact.fact} — ${flagForCountryName(fact.country)} ${fact.country}`}
              className="share-button share-button--icon home-fact__share"
            />
          </div>
          <p className="home-fact__text">{fact.fact}</p>
          <span className="home-fact__meta">
            {flagForCountryName(fact.country)} {fact.country} · Source:{" "}
            <a className="home-fact__source" href={fact.source.url} target="_blank" rel="noreferrer">
              {fact.source.name}
            </a>
          </span>
          <div className="home-fact__actions">
            <button type="button" className="btn-pill btn-pill--lima" onClick={handleAnother}>
              Another fact
            </button>
            <Link href="/random-facts" className="home-fact__archive-link">
              See all random facts →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
