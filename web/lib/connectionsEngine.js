// Game logic for the "Connections" geography game — pure functions, no
// React, so they're easy to unit-reason-about and reuse from the
// component. Mirrors the "start full, lose points/lives for mistakes"
// and "one board per day" shape already used by Crosswords and Guess
// the country (see lib/dailyFact.js for the date-seeding pattern this
// borrows from).

import { PUZZLES, COUNTRIES } from "./connectionsPuzzles";

export const MAX_MISTAKES = 4;

export const TIER_ORDER = ["yellow", "green", "blue", "purple"];

export const TIER_EMOJI = {
  yellow: "🟨",
  green: "🟩",
  blue: "🟦",
  purple: "🟪",
};

export const TIER_LABEL = {
  yellow: "Easiest",
  green: "Easy",
  blue: "Tricky",
  purple: "Hardest",
};

// Puzzle #1 is the board from launch day. Every day after that bumps the
// number by one (UTC), and the bank is cycled through with modulo so the
// numbering keeps climbing forever even though content currently repeats
// every 8 days — same idea as a crossword's repeating board rotation.
const LAUNCH_DATE_UTC = Date.UTC(2026, 11, 7); // 2026-12-07
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

export function getPuzzleNumber(date = new Date()) {
  const todayUtc = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  const diff = Math.round((todayUtc - LAUNCH_DATE_UTC) / ONE_DAY_MS);
  return Math.max(1, diff + 1);
}

// Like getPuzzleNumber, but returns null for a date before launch instead
// of clamping to #1 — the streak calendar needs to tell "before launch,
// nothing to show" apart from "day #1" when it renders a whole month.
export function getPuzzleNumberForDate(date) {
  const dayUtc = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  if (dayUtc < LAUNCH_DATE_UTC) return null;
  return Math.round((dayUtc - LAUNCH_DATE_UTC) / ONE_DAY_MS) + 1;
}

export function getPuzzleForNumber(number) {
  const index = ((number - 1) % PUZZLES.length + PUZZLES.length) % PUZZLES.length;
  return PUZZLES[index];
}

export function getTodaysPuzzle(date = new Date()) {
  const number = getPuzzleNumber(date);
  return { number, puzzle: getPuzzleForNumber(number) };
}

// Inverse of getPuzzleNumber: the calendar day a given puzzle number
// shipped on. What the archive uses to show "#12 — December 18, 2026"
// for an old puzzle.
export function dateForPuzzleNumber(number) {
  return new Date(LAUNCH_DATE_UTC + (number - 1) * ONE_DAY_MS);
}

// Every puzzle day from #1 through `throughNumber` (inclusive), oldest
// first — what the /geo-connections/archive page lists. Content still
// only cycles through PUZZLES.length distinct boards, so high numbers
// repeat earlier ones; the archive is honest about that (same board,
// new date).
export function listPuzzleArchive(throughNumber) {
  const list = [];
  for (let number = 1; number <= throughNumber; number += 1) {
    list.push({ number, date: dateForPuzzleNumber(number), puzzle: getPuzzleForNumber(number) });
  }
  return list;
}

export function countryInfo(iso3) {
  return COUNTRIES[iso3] || { name: iso3, fact: "" };
}

// Flat list of the 16 tiles for a puzzle, each tagged with which
// category (by tier) it truly belongs to. Not shuffled — callers decide
// when/how to randomize display order.
export function buildTiles(puzzle) {
  const tiles = [];
  puzzle.categories.forEach((cat) => {
    cat.members.forEach((iso3) => {
      tiles.push({ iso3, difficulty: cat.difficulty, name: countryInfo(iso3).name });
    });
  });
  return tiles;
}

export function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Does the current selection exactly match one of the still-unsolved
// categories? Returns that category (with its index) or null.
export function matchCategory(selectedIso3s, puzzle, solvedDifficulties) {
  const selected = new Set(selectedIso3s);
  if (selected.size !== 4) return null;
  for (let i = 0; i < puzzle.categories.length; i += 1) {
    const cat = puzzle.categories[i];
    if (solvedDifficulties.has(cat.difficulty)) continue;
    const members = new Set(cat.members);
    if (members.size === selected.size && [...members].every((m) => selected.has(m))) {
      return { ...cat, index: i };
    }
  }
  return null;
}

// "One away" detection: true when the selection shares exactly 3 of 4
// countries with some still-unsolved category (the classic Connections
// near-miss nudge).
export function isOneAway(selectedIso3s, puzzle, solvedDifficulties) {
  const selected = new Set(selectedIso3s);
  if (selected.size !== 4) return false;
  for (const cat of puzzle.categories) {
    if (solvedDifficulties.has(cat.difficulty)) continue;
    const overlap = cat.members.filter((m) => selected.has(m)).length;
    if (overlap === 3) return true;
  }
  return false;
}

// Builds the Wordle/Connections-style emoji share grid: one row per
// guess attempt, each row made of the 4 emoji for whichever category
// each of those 4 tiles truly belongs to.
export function buildShareText({ number, attempts, won }) {
  const lines = attempts.map((row) => row.map((difficulty) => TIER_EMOJI[difficulty]).join(""));
  const header = `Globeing Geo Connections #${number}${won ? "" : " (not quite)"}`;
  return [header, ...lines].join("\n");
}

const STREAK_KEY = "globeing-connections-streak";
const PROGRESS_KEY_PREFIX = "globeing-connections-progress-";

export function loadStreak() {
  if (typeof window === "undefined") return { streak: 0, lastWonNumber: null, maxStreak: 0 };
  try {
    const raw = window.localStorage.getItem(STREAK_KEY);
    if (!raw) return { streak: 0, lastWonNumber: null, maxStreak: 0 };
    const parsed = JSON.parse(raw);
    return {
      streak: parsed.streak || 0,
      lastWonNumber: parsed.lastWonNumber ?? null,
      maxStreak: parsed.maxStreak || 0,
    };
  } catch {
    return { streak: 0, lastWonNumber: null, maxStreak: 0 };
  }
}

// Called once when a puzzle ends (win or loss). Keeps the streak only if
// the player won and the previous win was yesterday's puzzle number (or
// this is their first ever win). maxStreak is the best streak ever
// reached — shown on the streak calendar alongside the current one.
export function recordResult(number, won) {
  if (typeof window === "undefined") return { streak: 0, lastWonNumber: null, maxStreak: 0 };
  const prev = loadStreak();
  let next = prev;
  if (won) {
    const continues = prev.lastWonNumber === number - 1 || prev.lastWonNumber === null;
    const streak = continues ? prev.streak + 1 : 1;
    next = { streak, lastWonNumber: number, maxStreak: Math.max(prev.maxStreak || 0, streak) };
  } else {
    next = { streak: 0, lastWonNumber: prev.lastWonNumber, maxStreak: prev.maxStreak || 0 };
  }
  try {
    window.localStorage.setItem(STREAK_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors (private mode, quota, etc.)
  }
  return next;
}

export function loadProgress(number) {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY_PREFIX + number);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveProgress(number, progress) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROGRESS_KEY_PREFIX + number, JSON.stringify(progress));
  } catch {
    // ignore storage errors
  }
}

// "won" / "lost" / "unplayed" for one day — what the streak calendar
// colors each cell by. A day is only "lost" once it's actually finished
// (ran out of mistakes or gave up), not just because it hasn't been
// played yet.
export function getPuzzleStatus(number) {
  const saved = loadProgress(number);
  if (!saved || !saved.finished) return "unplayed";
  return saved.won ? "won" : "lost";
}
