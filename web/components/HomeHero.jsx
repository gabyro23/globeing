"use client";

import { useEffect, useId, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import SearchIcon from "./SearchIcon";
import { MAX_COMPARE } from "../lib/constants";

// Country in "How big is ___?" rotates every 2.2s. Starts on Spain on both
// server and client (no hydration mismatch) and stays put for visitors who
// prefer reduced motion.
const ROTATING = ["Spain", "Brazil", "Japan", "Panama", "Canada", "Kenya", "Australia"];

const EXAMPLES = [
  { label: "Spain vs Panama", codes: ["ESP", "PAN"] },
  { label: "Brazil vs Argentina vs Chile", codes: ["BRA", "ARG", "CHL"] },
  { label: "Japan vs Italy", codes: ["JPN", "ITA"] },
];

function normalize(s) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function compareHref(codes) {
  return codes.length ? `/compare?countries=${codes.join(",")}` : "/compare";
}

function RotatingCountry() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = setInterval(() => setI((n) => (n + 1) % ROTATING.length), 2200);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="marker" aria-live="polite">
      {ROTATING[i]}
    </span>
  );
}

// "Search up to 3 countries": pick countries as chips, then go straight to
// /compare with them preselected (same deep link the country pages use).
function HeroSearch({ countries }) {
  const router = useRouter();
  const listId = useId();
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState([]);
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(0);

  const results = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return [];
    const taken = new Set(picked.map((c) => c.iso3));
    const starts = [];
    const contains = [];
    for (const c of countries) {
      if (taken.has(c.iso3)) continue;
      const n = normalize(c.name);
      if (n.startsWith(q)) starts.push(c);
      else if (n.includes(q)) contains.push(c);
    }
    return [...starts, ...contains].slice(0, 6);
  }, [countries, query, picked]);

  const full = picked.length >= MAX_COMPARE;
  const open = focused && query.trim().length > 0 && !full;

  function pick(c) {
    setPicked((p) => (p.length >= MAX_COMPARE ? p : [...p, c]));
    setQuery("");
    setActive(0);
  }

  function onKeyDown(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[active]) pick(results[active]);
      else if (!query.trim() && picked.length) router.push(compareHref(picked.map((c) => c.iso3)));
    } else if (e.key === "Backspace" && !query && picked.length) {
      setPicked((p) => p.slice(0, -1));
    } else if (e.key === "Escape") {
      setQuery("");
    }
  }

  return (
    <form
      className="home-hero__search"
      onSubmit={(e) => {
        e.preventDefault();
        router.push(compareHref(picked.map((c) => c.iso3)));
      }}
    >
      <div
        className="home-hero__field"
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
        }}
      >
        <span className="home-hero__field-icon" aria-hidden="true">
          <SearchIcon />
        </span>
        {picked.map((c) => (
          <button
            type="button"
            key={c.iso3}
            className="home-hero__picked"
            onClick={() => setPicked((p) => p.filter((x) => x.iso3 !== c.iso3))}
            aria-label={`Remove ${c.name}`}
          >
            <span aria-hidden="true">{c.flag}</span> {c.name} <span aria-hidden="true">×</span>
          </button>
        ))}
        <label htmlFor="home-hero-search" className="sr-only">
          Search up to 3 countries
        </label>
        <input
          id="home-hero-search"
          type="search"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          autoComplete="off"
          placeholder={full ? "Ready to compare" : picked.length ? "Add another country" : "Search up to 3 countries"}
          value={query}
          disabled={full}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
        />
        {open && (
          <ul className="home-hero__results" id={listId} role="listbox">
            {results.length === 0 ? (
              <li className="home-hero__empty">No country matches &ldquo;{query.trim()}&rdquo;</li>
            ) : (
              results.map((c, i) => (
                <li key={c.iso3} role="option" aria-selected={i === active}>
                  <button
                    type="button"
                    className={`home-hero__result${i === active ? " is-active" : ""}`}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => pick(c)}
                  >
                    <span aria-hidden="true">{c.flag}</span>
                    {c.name}
                  </button>
                </li>
              ))
            )}
          </ul>
        )}
      </div>
      <button type="submit" className="btn-pill btn-pill--primary">
        Start comparing →
      </button>
    </form>
  );
}

export default function HomeHero({ countries, children }) {
  return (
    <section className="home-hero">
      <div className="home-hero__inner">
        <div className="home-hero__copy">
          <h1 className="home-hero__title">
            How big is
            <br />
            <RotatingCountry />?
          </h1>
          <p className="home-hero__lede">Track, compare and analyze worldwide indexes and demographic indicators.</p>
          <HeroSearch countries={countries} />
          <div className="home-hero__try">
            <span>Try:</span>
            {EXAMPLES.map((ex) => (
              <Link key={ex.label} href={compareHref(ex.codes)} className="chip">
                {ex.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="home-hero__map">{children}</div>
      </div>
    </section>
  );
}
