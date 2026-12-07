"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { NAV_GROUPS, activeNavHref } from "../lib/siteNav";
import SearchIcon from "./SearchIcon";
import { GuessCountryIcon, CrosswordGameIcon, GeoConnectionsIcon } from "./GameIcons";

// Each game's single shared icon (see components/GameIcons.jsx), shown
// small (20px) in this menu — the same marks used at full size on the
// homepage/games-hub cards, so each game reads as one visual mark
// everywhere instead of a different icon per place.
const ICONS = { crossword: CrosswordGameIcon, guess: GuessCountryIcon, connections: GeoConnectionsIcon };

function Chevron() {
  return (
    <svg className="site-header__chevron" viewBox="0 0 12 8" width="10" height="7" aria-hidden="true">
      <path d="M1 1.5 L6 6.5 L11 1.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// The dropdowns open on hover/focus with pure CSS (see .site-header__group
// in globals.css), and every link is in the HTML from the first render so
// Google can crawl them. After a click, drop focus so the panel closes
// instead of staying open on the next page.
function blurActive() {
  if (typeof document !== "undefined") document.activeElement?.blur?.();
}

function MenuLink({ item, current, onNavigate }) {
  const Icon = item.icon ? ICONS[item.icon] : null;
  const active = current === item.href;
  return (
    <Link
      href={item.href}
      className={`site-header__menu-link${active ? " is-active" : ""}`}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
    >
      {Icon && (
        <span className={`playmenu-icon playmenu-icon--${item.icon}`}>
          <Icon size={20} />
        </span>
      )}
      <span className="site-header__menu-text">
        <span className="site-header__menu-label">{item.label}</span>
        <span className="site-header__menu-desc">{item.description}</span>
      </span>
    </Link>
  );
}

function normalize(s) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

// Country search: type → up to 8 matches (names starting with the query
// first), arrows to move, Enter to open the country page, Esc to close.
function HeaderSearch({ countries, onNavigate, autoFocus = false }) {
  const router = useRouter();
  const listId = useId();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const results = useMemo(() => {
    const q = normalize(query.trim());
    if (!q) return [];
    const starts = [];
    const contains = [];
    for (const c of countries) {
      const n = normalize(c.name);
      if (n.startsWith(q)) starts.push(c);
      else if (n.includes(q)) contains.push(c);
    }
    return [...starts, ...contains].slice(0, 8);
  }, [countries, query]);

  const open = focused && query.trim().length > 0;

  function go(country) {
    setQuery("");
    setActiveIndex(0);
    blurActive();
    onNavigate?.();
    router.push(`/country/${country.slug}`);
  }

  function handleKeyDown(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[activeIndex]) go(results[activeIndex]);
    } else if (e.key === "Escape") {
      setQuery("");
      e.currentTarget.blur();
    }
  }

  return (
    <div
      className="site-header__search"
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <span className="site-header__search-icon" aria-hidden="true">
        <SearchIcon />
      </span>
      <input
        type="search"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-label="Search a country"
        placeholder="Search a country…"
        autoComplete="off"
        autoFocus={autoFocus}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActiveIndex(0);
        }}
        onKeyDown={handleKeyDown}
      />
      {open && (
        <ul className="site-header__search-results" id={listId} role="listbox">
          {results.length === 0 ? (
            <li className="site-header__search-empty">No country matches &ldquo;{query.trim()}&rdquo;</li>
          ) : (
            results.map((c, i) => (
              <li key={c.slug} role="option" aria-selected={i === activeIndex}>
                <Link
                  href={`/country/${c.slug}`}
                  className={`site-header__search-result${i === activeIndex ? " is-active" : ""}`}
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => {
                    setQuery("");
                    blurActive();
                    onNavigate?.();
                  }}
                >
                  <span aria-hidden="true">{c.flag}</span>
                  {c.name}
                </Link>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}

// EN/ES switch. Only English exists for now, so ES is shown (per the v2
// design) but disabled until the Spanish routes ship.
function LangSwitch({ className = "" }) {
  return (
    <div className={`lang-switch ${className}`} role="group" aria-label="Language">
      <span className="lang-switch__opt is-active" aria-current="true" lang="en">
        EN
      </span>
      <button type="button" className="lang-switch__opt" lang="es" disabled title="Español — muy pronto">
        ES
      </button>
    </div>
  );
}

// Site header: wordmark, three dropdown groups (Explore / Compare / Play,
// defined in lib/siteNav.js) and a country search. Below 960px the groups
// and search collapse into a ☰ panel.
// Guía v2 logo: "globe" stays Floral, "ing" takes another palette color.
// Picked from the path (not Math.random) so server and client agree and
// each section keeps a stable color.
const ING_COLORS = ["var(--lima)", "var(--coral)", "var(--aqua)", "var(--maya)", "var(--tomate)", "var(--dorado)"];

function ingColorFor(pathname) {
  const section = pathname.split("/")[1] || "";
  let h = 0;
  for (const ch of section) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return section === "" ? ING_COLORS[0] : ING_COLORS[h % ING_COLORS.length];
}

export default function SiteHeader({ searchCountries = [] }) {
  const pathname = usePathname() || "/";
  const current = activeNavHref(pathname);
  // The mobile panel remembers which path it was opened on, so navigating
  // anywhere closes it without needing an effect.
  const [openOnPath, setOpenOnPath] = useState(null);
  const mobileOpen = openOnPath === pathname;
  const closeMobile = () => setOpenOnPath(null);

  return (
    <header
      className={`site-header${mobileOpen ? " is-menu-open" : ""}`}
      style={{ "--logo-ing": ingColorFor(pathname) }}
    >
      <div className="site-header__inner">
      <Link className="site-header__brand" href="/" aria-label="Globeing — home">
        <span className="logo-wordmark">
          <span className="logo-wordmark__globe">globe</span>
          <span className="logo-wordmark__ing">ing</span>
        </span>
      </Link>

      <nav className="site-header__nav" aria-label="Main navigation">
        {NAV_GROUPS.map((group) => {
          const groupActive = group.items.some((i) => i.href === current) || group.headerHref === current;
          return (
            <div className="site-header__group" key={group.id}>
              {group.headerHref ? (
                <Link
                  href={group.headerHref}
                  className={`site-header__trigger${groupActive ? " is-active" : ""}`}
                  aria-haspopup="true"
                  onClick={blurActive}
                >
                  {group.headerLabel ?? group.label}
                  <Chevron />
                </Link>
              ) : (
                <button
                  type="button"
                  className={`site-header__trigger${groupActive ? " is-active" : ""}`}
                  aria-haspopup="true"
                >
                  {group.headerLabel ?? group.label}
                  <Chevron />
                </button>
              )}
              <div className="site-header__dropdown">
                <div className="site-header__dropdown-panel">
                  {group.items.map((item) => (
                    <MenuLink key={item.href} item={item} current={current} onNavigate={blurActive} />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </nav>

      <div className="site-header__search-desktop">
        <HeaderSearch countries={searchCountries} />
      </div>

      <LangSwitch className="lang-switch--desktop" />

      <button
        type="button"
        className="site-header__burger"
        aria-expanded={mobileOpen}
        aria-controls="site-header-mobile"
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
        onClick={() => setOpenOnPath(mobileOpen ? null : pathname)}
      >
        <span aria-hidden="true">{mobileOpen ? "✕" : "☰"}</span>
      </button>
      </div>

      {mobileOpen && (
        <div className="site-header__mobile" id="site-header-mobile">
          <HeaderSearch countries={searchCountries} onNavigate={closeMobile} />
          <LangSwitch className="lang-switch--mobile" />
          {NAV_GROUPS.map((group) => (
            <div className="site-header__mobile-group" key={group.id}>
              {group.headerHref ? (
                <Link
                  href={group.headerHref}
                  className="site-header__mobile-title site-header__mobile-title--link"
                  onClick={closeMobile}
                >
                  {group.headerLabel ?? group.label}
                </Link>
              ) : (
                <span className="site-header__mobile-title">{group.headerLabel ?? group.label}</span>
              )}
              {group.items.map((item) => (
                <MenuLink key={item.href} item={item} current={current} onNavigate={closeMobile} />
              ))}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
