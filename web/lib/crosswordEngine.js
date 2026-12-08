// Pure helpers shared by the crossword board: turning a puzzle's word list
// into a lookup grid, walking a word's cells, and checking solved state.
// Kept side-effect free so CrosswordGame.jsx can call them straight from
// render without needing to worry about stale state.

// Precomputes { [row-col]: { r, c, words: {A?, D?}, answer, num? } } for a
// puzzle so the board can be drawn cell-by-cell in a single pass.
export function buildCrosswordGrid(words) {
  const grid = {};
  words.forEach((w) => {
    for (let i = 0; i < w.answer.length; i++) {
      const r = w.dir === "A" ? w.row : w.row + i;
      const c = w.dir === "A" ? w.col + i : w.col;
      const key = `${r}-${c}`;
      grid[key] = grid[key] || { r, c, words: {} };
      grid[key].words[w.dir] = w;
      grid[key].answer = w.answer[i];
    }
  });
  words.forEach((w) => {
    const key = `${w.row}-${w.col}`;
    if (!grid[key].num) grid[key].num = w.n;
  });
  return grid;
}

// The list of {r, c} cells a word occupies, in order.
export function cellsOfWord(word) {
  const cells = [];
  for (let i = 0; i < word.answer.length; i++) {
    cells.push(word.dir === "A" ? { r: word.row, c: word.col + i } : { r: word.row + i, c: word.col });
  }
  return cells;
}

export function isWordSolved(word, letters) {
  return cellsOfWord(word).every((p, i) => (letters[`${p.r}-${p.c}`] || "") === word.answer[i]);
}

// Which word the currently-active cell belongs to, preferring the active
// direction and falling back to whichever direction the cell actually has.
export function activeWordFor(grid, words, active) {
  const cell = grid[`${active.r}-${active.c}`];
  if (!cell) return words[0];
  return cell.words[active.dir] || cell.words[active.dir === "A" ? "D" : "A"];
}

// The word a fresh board opens on. Always prefers the lowest-numbered
// Down clue — so every puzzle starts at "1 Down", top of the grid —
// falling back to the lowest-numbered clue overall for the rare puzzle
// whose first clue happens to be Across.
export function defaultActiveWord(words) {
  const downs = words.filter((w) => w.dir === "D");
  const pool = downs.length ? downs : words;
  return pool.reduce((best, w) => (w.n < best.n ? w : best), pool[0]);
}


// Date-seeded "one board a day" selection — same idea as
// lib/connectionsEngine.js and lib/dailyFact.js's getDayOfYear: the
// crossword number only ever climbs, cycling through whatever boards
// exist so new ones can be added later without breaking old numbering.
const CROSSWORD_LAUNCH_DATE_UTC = Date.UTC(2026, 11, 7); // 2026-12-07
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

export function getCrosswordNumber(date = new Date()) {
  const todayUtc = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  const diff = Math.round((todayUtc - CROSSWORD_LAUNCH_DATE_UTC) / ONE_DAY_MS);
  return Math.max(1, diff + 1);
}

// Like getCrosswordNumber, but returns null for a date before launch
// instead of clamping to #1 — the streak calendar needs to tell "before
// launch, nothing to show" apart from "day #1" when it renders a whole
// month.
export function getCrosswordNumberForDate(date) {
  const dayUtc = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  if (dayUtc < CROSSWORD_LAUNCH_DATE_UTC) return null;
  return Math.round((dayUtc - CROSSWORD_LAUNCH_DATE_UTC) / ONE_DAY_MS) + 1;
}

export function getCrosswordForNumber(number, puzzles) {
  const index = (((number - 1) % puzzles.length) + puzzles.length) % puzzles.length;
  return puzzles[index];
}

export function getTodaysCrossword(puzzles, date = new Date()) {
  const number = getCrosswordNumber(date);
  return { number, puzzle: getCrosswordForNumber(number, puzzles) };
}

// Inverse of getCrosswordNumber: the calendar day a given puzzle number
// shipped on (launch day + however many days after that it is). What the
// archive uses to show "#12 — December 18, 2026" for an old puzzle.
export function dateForCrosswordNumber(number) {
  return new Date(CROSSWORD_LAUNCH_DATE_UTC + (number - 1) * ONE_DAY_MS);
}

// Every puzzle day from #1 through `throughNumber` (inclusive), oldest
// first — what the /crosswords/archive page lists. Content still only
// cycles through `puzzles.length` distinct boards, so high numbers repeat
// earlier ones; the archive is honest about that (same board, new date).
export function listCrosswordArchive(puzzles, throughNumber) {
  const list = [];
  for (let number = 1; number <= throughNumber; number += 1) {
    list.push({ number, date: dateForCrosswordNumber(number), puzzle: getCrosswordForNumber(number, puzzles) });
  }
  return list;
}

const CROSSWORD_PROGRESS_PREFIX = "globeing-crossword-progress-";

export function loadCrosswordProgress(number) {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CROSSWORD_PROGRESS_PREFIX + number);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveCrosswordProgress(number, progress) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CROSSWORD_PROGRESS_PREFIX + number, JSON.stringify(progress));
  } catch {
    // ignore storage errors
  }
}

const CROSSWORD_STREAK_KEY = "globeing-crossword-streak";

// Crosswords have no win/loss (no mistake limit ends the game — you can
// always keep going), but they do have a score, and "every cell filled
// in correctly" is an unambiguous per-day signal, so a streak still
// works the same way as Connections': a day counts once the whole
// board is solved, however it got there (hints, checks, retries).
export function loadCrosswordStreak() {
  if (typeof window === "undefined") return { streak: 0, lastCompletedNumber: null, maxStreak: 0, bestScore: 0 };
  try {
    const raw = window.localStorage.getItem(CROSSWORD_STREAK_KEY);
    if (!raw) return { streak: 0, lastCompletedNumber: null, maxStreak: 0, bestScore: 0 };
    const parsed = JSON.parse(raw);
    return {
      streak: parsed.streak || 0,
      lastCompletedNumber: parsed.lastCompletedNumber ?? null,
      maxStreak: parsed.maxStreak || 0,
      bestScore: parsed.bestScore || 0,
    };
  } catch {
    return { streak: 0, lastCompletedNumber: null, maxStreak: 0, bestScore: 0 };
  }
}

// Called once, the moment a day's board goes from "not fully solved" to
// every cell correct. Safe to call again for the same number (e.g. a
// re-render, or revisiting an already-completed day) — it only ever
// advances the streak the first time that day is completed.
export function recordCrosswordResult(number, score) {
  if (typeof window === "undefined") return { streak: 0, lastCompletedNumber: null, maxStreak: 0, bestScore: 0 };
  const prev = loadCrosswordStreak();
  if (prev.lastCompletedNumber === number) {
    return { ...prev, bestScore: Math.max(prev.bestScore || 0, score) };
  }
  const continues = prev.lastCompletedNumber === number - 1 || prev.lastCompletedNumber === null;
  const streak = continues ? prev.streak + 1 : 1;
  const next = {
    streak,
    lastCompletedNumber: number,
    maxStreak: Math.max(prev.maxStreak || 0, streak),
    bestScore: Math.max(prev.bestScore || 0, score),
  };
  try {
    window.localStorage.setItem(CROSSWORD_STREAK_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors (private mode, quota, etc.)
  }
  return next;
}

// "completed" / "unplayed" for one day — what the streak calendar
// colors each cell by. No "lost" status here, since a crossword never
// ends the game on you.
export function getCrosswordStatus(number) {
  const saved = loadCrosswordProgress(number);
  if (!saved || !saved.completed) return "unplayed";
  return "completed";
}
