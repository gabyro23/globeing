"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ShareButton from "./ShareButton";
import { slugForIso3, isCountryIndexed } from "../lib/countryIndex";
import { countryInfo } from "../lib/connectionsEngine";
import { formatPuzzleDate } from "../lib/format";
import {
  MAX_MISTAKES,
  getTodaysPuzzle,
  getPuzzleForNumber,
  dateForPuzzleNumber,
  buildTiles,
  shuffleArray,
  matchCategory,
  isOneAway,
  buildShareText,
  loadStreak,
  recordResult,
  loadProgress,
  saveProgress,
} from "../lib/connectionsEngine";

// Builds the band + fact card shown for one solved (or revealed-on-loss)
// category. Picks the first member's fact as the "did you know" beat —
// matches the brief: solving a group surfaces one fact with a link into
// the country's own page, the bridge to the site's SEO content.
function CategoryBand({ category, revealed }) {
  const lead = countryInfo(category.members[0]);
  const slug = slugForIso3(category.members[0]);
  const linkable = isCountryIndexed(category.members[0]) && slug;
  const memberNames = category.members.map((iso3) => countryInfo(iso3).name).join(" · ");

  return (
    <div className={`connections-band connections-band--${category.difficulty}${revealed ? " is-revealed" : ""}`}>
      <div className="connections-band__head">
        <div className="connections-band__title">{category.title}</div>
        <div className="connections-band__members">{memberNames}</div>
      </div>
      {lead.fact && (
        <div className="connections-band__fact">
          <span className="connections-band__fact-label">Did you know?</span> {lead.fact}{" "}
          {linkable && (
            <Link href={`/country/${slug}`} className="connections-band__fact-link">
              Learn more about {lead.name} →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

function initialState(puzzle, number) {
  const saved = loadProgress(number);
  const solvedDifficulties = new Set(saved?.solvedOrder || []);
  const tiles = shuffleArray(buildTiles(puzzle)).filter((t) => !solvedDifficulties.has(t.difficulty));
  return {
    tiles,
    selected: [],
    solvedOrder: saved?.solvedOrder || [], // array of difficulty strings, in the order solved
    revealedOnLoss: saved?.revealedOnLoss || [], // difficulties shown only because mistakes ran out
    hinted: saved?.hinted || [], // iso3 codes whose true category color has been revealed
    mistakesLeft: saved?.mistakesLeft ?? MAX_MISTAKES,
    attempts: saved?.attempts || [],
    message: "",
    finished: saved?.finished || false,
    won: saved?.won || false,
    shake: false,
  };
}

// `numberProp` optionally pins the board to a specific past puzzle
// number (used by the /geo-connections/[number] archive route)
// instead of always showing today's. Archive plays don't touch the
// daily streak — only today's puzzle can extend or break it.
export default function ConnectionsGame({ number: numberProp } = {}) {
  const isArchive = Boolean(numberProp);
  const { number, puzzle } = useMemo(() => {
    if (isArchive) return { number: numberProp, puzzle: getPuzzleForNumber(numberProp) };
    return getTodaysPuzzle();
  }, [isArchive, numberProp]);
  const dateLabel = useMemo(
    () => formatPuzzleDate(isArchive ? dateForPuzzleNumber(numberProp) : new Date()),
    [isArchive, numberProp]
  );
  const [state, setState] = useState(() => initialState(puzzle, number));
  const [streak, setStreak] = useState(() => loadStreak());

  useEffect(() => {
    saveProgress(number, {
      solvedOrder: state.solvedOrder,
      revealedOnLoss: state.revealedOnLoss,
      hinted: state.hinted,
      mistakesLeft: state.mistakesLeft,
      attempts: state.attempts,
      finished: state.finished,
      won: state.won,
    });
  }, [
    number,
    state.solvedOrder,
    state.revealedOnLoss,
    state.hinted,
    state.mistakesLeft,
    state.attempts,
    state.finished,
    state.won,
  ]);

  useEffect(() => {
    if (!state.shake) return undefined;
    const t = setTimeout(() => setState((s) => ({ ...s, shake: false })), 420);
    return () => clearTimeout(t);
  }, [state.shake]);

  useEffect(() => {
    if (!state.message) return undefined;
    const t = setTimeout(() => setState((s) => ({ ...s, message: "" })), 2200);
    return () => clearTimeout(t);
  }, [state.message]);

  const solvedDifficulties = new Set(state.solvedOrder);
  const solvedCategories = state.solvedOrder.map((d) => puzzle.categories.find((c) => c.difficulty === d));

  function toggleTile(iso3) {
    if (state.finished) return;
    setState((s) => {
      if (s.selected.includes(iso3)) {
        return { ...s, selected: s.selected.filter((x) => x !== iso3) };
      }
      if (s.selected.length >= 4) return s;
      return { ...s, selected: [...s.selected, iso3] };
    });
  }

  function shuffleTiles() {
    setState((s) => ({ ...s, tiles: shuffleArray(s.tiles) }));
  }

  function deselectAll() {
    setState((s) => ({ ...s, selected: [] }));
  }

  // A hint reveals one more tile's true category color (not the category
  // name itself) so players can start sorting by color, same "spend a
  // resource for help" trade the other games use — here it costs a
  // mistake, since mistakes are this board's only resource.
  function revealHint() {
    if (state.finished || state.mistakesLeft <= 0) return;
    const candidates = state.tiles.filter((t) => !state.hinted.includes(t.iso3));
    if (candidates.length === 0) return;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    setState((s) => {
      const mistakesLeft = s.mistakesLeft - 1;
      const base = {
        ...s,
        hinted: [...s.hinted, pick.iso3],
        mistakesLeft,
        message: "Hint used — look for others in the same color.",
      };
      return mistakesLeft <= 0 ? finishLosing(base) : base;
    });
  }

  function finishLosing(baseState) {
    const remaining = puzzle.categories.filter((c) => !new Set(baseState.solvedOrder).has(c.difficulty));
    const remainingDifficulties = remaining.map((c) => c.difficulty);
    if (!isArchive) setStreak(recordResult(number, false));
    return {
      ...baseState,
      solvedOrder: [...baseState.solvedOrder, ...remainingDifficulties],
      revealedOnLoss: remainingDifficulties,
      tiles: [],
      finished: true,
      won: false,
    };
  }

  function submit() {
    if (state.selected.length !== 4 || state.finished) return;
    const selectedSet = new Set(state.selected);
    const attemptRow = state.tiles.filter((t) => selectedSet.has(t.iso3)).map((t) => t.difficulty);

    const match = matchCategory(state.selected, puzzle, solvedDifficulties);

    if (match) {
      setState((s) => {
        const nextSolvedOrder = [...s.solvedOrder, match.difficulty];
        const nextTiles = s.tiles.filter((t) => t.difficulty !== match.difficulty);
        const won = nextSolvedOrder.length === 4;
        let next = {
          ...s,
          tiles: nextTiles,
          selected: [],
          solvedOrder: nextSolvedOrder,
          attempts: [...s.attempts, attemptRow],
          message: "",
        };
        if (won) {
          if (!isArchive) setStreak(recordResult(number, true));
          next = { ...next, finished: true, won: true };
        }
        return next;
      });
      return;
    }

    const oneAway = isOneAway(state.selected, puzzle, solvedDifficulties);
    setState((s) => {
      const mistakesLeft = s.mistakesLeft - 1;
      const base = {
        ...s,
        mistakesLeft,
        attempts: [...s.attempts, attemptRow],
        message: oneAway ? "One away…" : "Not quite — try again",
        shake: true,
        selected: [],
      };
      return mistakesLeft <= 0 ? finishLosing(base) : base;
    });
  }

  const solvedCount = state.solvedOrder.length;

  return (
    <div className="connections-game">
      <div className="crossword-hero">
        <div className="crossword-hero__copy">
          <span className="eyebrow">Games</span>
          <h1 className="app-hero__title">
            Geo <span className="marker">Connections</span>
          </h1>
          <p className="app-hero__subtitle">
            Find four groups of four. Easy as 🟨, tricky as 🟪 — and watch for countries that fit more than one
            group.
          </p>
          <p className="app-hero__stat">
            Puzzle #{number} · {dateLabel}
            {" · "}
            {isArchive ? (
              <Link href="/geo-connections">Today&apos;s puzzle</Link>
            ) : (
              <Link href="/geo-connections/archive">Browse past puzzles</Link>
            )}
          </p>
        </div>
        <div className="crossword-stats">
          <div className="crossword-stat">
            <div className="crossword-stat__label">Solved</div>
            <div className="crossword-stat__value">{solvedCount}/4</div>
          </div>
          <div className="crossword-stat">
            <div className="crossword-stat__label">Mistakes left</div>
            <div className="crossword-stat__value">{state.mistakesLeft}</div>
          </div>
          <div className="crossword-stat">
            <div className="crossword-stat__label">Streak</div>
            <div className="crossword-stat__value">{streak.streak}</div>
          </div>
          <ShareButton
            path="/geo-connections"
            title={`Globeing Geo Connections #${number}`}
            text={buildShareText({ number, attempts: state.attempts, won: state.won })}
            label="Dare your friends"
            className="share-button share-button--labeled crossword-share-btn"
          />
        </div>
      </div>

      <div className="connections-board">
        <div className="connections-bands">
          {solvedCategories.map((cat) => (
            <CategoryBand
              key={cat.difficulty}
              category={cat}
              revealed={state.revealedOnLoss.includes(cat.difficulty)}
            />
          ))}
        </div>

        {!state.finished && (
          <>
            <div className={"connections-grid" + (state.shake ? " is-shaking" : "")}>
              {state.tiles.map((tile) => (
                <button
                  key={tile.iso3}
                  type="button"
                  className={"connections-tile" + (state.selected.includes(tile.iso3) ? " is-selected" : "")}
                  onClick={() => toggleTile(tile.iso3)}
                  aria-pressed={state.selected.includes(tile.iso3)}
                >
                  {state.hinted.includes(tile.iso3) && (
                    <span
                      className={`connections-tile__hint-dot connections-tile__hint-dot--${tile.difficulty}`}
                      aria-hidden="true"
                    />
                  )}
                  {tile.name}
                </button>
              ))}
            </div>

            <div className="connections-message" role="status">
              {state.message || " "}
            </div>

            <div className="connections-controls">
              <button
                type="button"
                className="btn-pill btn-pill--secondary"
                onClick={revealHint}
                disabled={state.mistakesLeft <= 0 || state.tiles.every((t) => state.hinted.includes(t.iso3))}
              >
                Hint (−1 mistake)
              </button>
              <button type="button" className="btn-pill btn-pill--secondary" onClick={shuffleTiles}>
                Shuffle
              </button>
              <button
                type="button"
                className="btn-pill btn-pill--secondary"
                onClick={deselectAll}
                disabled={state.selected.length === 0}
              >
                Deselect all
              </button>
              <button
                type="button"
                className="btn-pill btn-pill--primary"
                onClick={submit}
                disabled={state.selected.length !== 4}
              >
                Submit
              </button>
            </div>
          </>
        )}

        {state.finished && (
          <div className="connections-end">
            <div className="connections-end__headline">
              {state.won ? "Nailed it — all four groups!" : "Out of mistakes — here's the rest of the board"}
            </div>
            <p className="connections-end__copy">
              {state.won
                ? "Come back tomorrow for a new board."
                : "No worries — every board has at least one trap. Come back tomorrow for a new one."}
            </p>
            <div className="connections-end__actions">
              <ShareButton
                path="/geo-connections"
                title={`Globeing Geo Connections #${number}`}
                text={buildShareText({ number, attempts: state.attempts, won: state.won })}
                label="Share result"
                className="btn-pill btn-pill--primary"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
