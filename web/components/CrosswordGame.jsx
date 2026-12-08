"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { CROSSWORD_PUZZLES, CROSSWORD_CONFETTI_COLORS } from "../lib/crosswordPuzzles";
import {
  buildCrosswordGrid,
  cellsOfWord,
  isWordSolved,
  activeWordFor,
  defaultActiveWord,
  getTodaysCrossword,
  getCrosswordForNumber,
  dateForCrosswordNumber,
  loadCrosswordProgress,
  saveCrosswordProgress,
  loadCrosswordStreak,
  recordCrosswordResult,
} from "../lib/crosswordEngine";
import ShareButton from "./ShareButton";
import StreakBadge from "./StreakBadge";
import { formatPuzzleDate } from "../lib/format";

const LETTER_PATTERN = /[^A-ZÑÁÉÍÓÚ]/g;

// One fixed cell size for every board. This used to be computed per
// puzzle from the board width (600 / width, clamped 28–52px), which made
// some boards render at ~37px and others at ~52px — inconsistent from
// tab to tab. Locked to the smaller end of that range so every board
// reads the same.
const CROSSWORD_CELL_SIZE = 40;

// Score starts at a par value and loses points for mistakes and help,
// rather than building up from zero — the framing is "protect your
// score", same idea as golf or a driving test.
const CROSSWORD_START_SCORE = 1000;
const CROSSWORD_MISTAKE_PENALTY = 10;
const CROSSWORD_HINT_PENALTY = 25;
const CROSSWORD_CHECK_PENALTY = 5;

function initialPuzzleState(puzzle, number) {
  const saved = loadCrosswordProgress(number);
  const first = defaultActiveWord(puzzle.words);
  return {
    letters: (saved && saved.letters) || {},
    active: (saved && saved.active) || { r: first.row, c: first.col, dir: first.dir },
    checked: (saved && saved.checked) || false,
    seconds: (saved && saved.seconds) || 0,
    started: (saved && saved.started) || false,
    score: saved && typeof saved.score === "number" ? saved.score : CROSSWORD_START_SCORE,
    completed: (saved && saved.completed) || false,
  };
}

// One mixed-theme board a day (capitals, currencies, orgs, physical
// geography and country trivia all interlocking in the same grid),
// picked deterministically from CROSSWORD_PUZZLES by date — same board
// logic and playful "board game" feel (3D buttons, confetti burst,
// wobbly solved cells) as before, now rotating daily instead of being
// picked from tabs.
// `numberProp` optionally pins the board to a specific past puzzle
// number (used by the /crosswords/[number] archive route) instead of
// always showing today's — everything else (grid, persistence, score)
// works the same either way since it's all keyed by puzzle number.
export default function CrosswordGame({ number: numberProp } = {}) {
  const isArchive = Boolean(numberProp);
  const { number, rawPuzzle } = useMemo(() => {
    if (isArchive) {
      return { number: numberProp, rawPuzzle: getCrosswordForNumber(numberProp, CROSSWORD_PUZZLES) };
    }
    const today = getTodaysCrossword(CROSSWORD_PUZZLES);
    return { number: today.number, rawPuzzle: today.puzzle };
  }, [isArchive, numberProp]);
  const dateLabel = useMemo(
    () => formatPuzzleDate(isArchive ? dateForCrosswordNumber(numberProp) : new Date()),
    [isArchive, numberProp]
  );
  const puzzle = useMemo(() => ({ ...rawPuzzle, grid: buildCrosswordGrid(rawPuzzle.words) }), [rawPuzzle]);
  const [state, setState] = useState(() => initialPuzzleState(puzzle, number));
  const [streak, setStreak] = useState(() => loadCrosswordStreak());
  const [toast, setToast] = useState(null); // { id, text }
  const cellRefs = useRef({});
  const activeWord = activeWordFor(puzzle.grid, puzzle.words, state.active);
  const locked = !state.started;

  const solvedWords = useMemo(
    () => puzzle.words.filter((w) => isWordSolved(w, state.letters)),
    [puzzle, state.letters]
  );
  const solvedCount = solvedWords.length;

  const activeKeys = useMemo(() => {
    const keys = new Set();
    if (activeWord) cellsOfWord(activeWord).forEach((p) => keys.add(`${p.r}-${p.c}`));
    return keys;
  }, [activeWord]);

  const solvedKeys = useMemo(() => {
    const keys = new Set();
    solvedWords.forEach((w) => cellsOfWord(w).forEach((p) => keys.add(`${p.r}-${p.c}`)));
    return keys;
  }, [solvedWords]);

  // Keep the focused DOM cell in sync with "active" — simpler and less
  // error-prone than calling .focus() from inside every event handler.
  useEffect(() => {
    if (locked) return;
    const el = cellRefs.current[`${state.active.r}-${state.active.c}`];
    if (el && document.activeElement !== el) {
      el.focus();
      el.select?.();
    }
  }, [state.active.r, state.active.c, locked]);

  // One clock, ticking the board once the player presses Start.
  useEffect(() => {
    const id = setInterval(() => {
      setState((prev) => (prev.started ? { ...prev, seconds: prev.seconds + 1 } : prev));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // Auto-dismiss the celebration toast + confetti.
  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 1900);
    return () => clearTimeout(t);
  }, [toast]);

  // Keep today's progress so a reload (or coming back tomorrow to
  // finish) picks up where the player left off.
  useEffect(() => {
    saveCrosswordProgress(number, state);
  }, [number, state]);

  function updateCurrent(updater) {
    setState((prev) => updater(prev));
  }

  function handleStart() {
    updateCurrent((s) => ({ ...s, started: true }));
  }

  function select(r, c, dirPref, allowToggle) {
    if (locked) return;
    const cell = puzzle.grid[`${r}-${c}`];
    if (!cell) return;
    updateCurrent((s) => {
      let dir = dirPref || s.active.dir;
      if (!dirPref && allowToggle && s.active.r === r && s.active.c === c && cell.words.A && cell.words.D) {
        dir = s.active.dir === "A" ? "D" : "A";
      }
      if (!cell.words[dir]) dir = dir === "A" ? "D" : "A";
      return { ...s, active: { r, c, dir } };
    });
  }

  function selectWord(w) {
    if (locked) return;
    updateCurrent((s) => ({ ...s, active: { r: w.row, c: w.col, dir: w.dir } }));
  }

  function step(back) {
    updateCurrent((s) => {
      const dr = s.active.dir === "D" ? (back ? -1 : 1) : 0;
      const dc = s.active.dir === "A" ? (back ? -1 : 1) : 0;
      const nr = s.active.r + dr;
      const nc = s.active.c + dc;
      if (!puzzle.grid[`${nr}-${nc}`]) return s;
      return { ...s, active: { r: nr, c: nc, dir: s.active.dir } };
    });
  }

  function celebrate(word, letters) {
    const allDone = puzzle.words.every((w) => w === word || isWordSolved(w, letters));
    const text = allDone
      ? `Complete! ${puzzle.words.length} of ${puzzle.words.length}`
      : word.answer.charAt(0) + word.answer.slice(1).toLowerCase() + "!";
    setToast({ id: `${word.dir}-${word.n}-${Date.now()}`, text });
  }

  function write(r, c, ch) {
    if (locked) return;
    const key = `${r}-${c}`;
    const beforeSolved = new Set(puzzle.words.filter((w) => isWordSolved(w, state.letters)));
    const letters = { ...state.letters };
    if (ch) letters[key] = ch;
    else delete letters[key];

    // A wrong letter costs points — right away, not just on Check — so
    // careless typing has a cost even if the player never hits Check.
    const isMistake = Boolean(ch) && puzzle.grid[key] && ch !== puzzle.grid[key].answer;

    updateCurrent((s) => ({
      ...s,
      letters,
      checked: false,
      score: isMistake ? Math.max(0, s.score - CROSSWORD_MISTAKE_PENALTY) : s.score,
    }));

    if (ch) {
      const justSolved = puzzle.words.find((w) => !beforeSolved.has(w) && isWordSolved(w, letters));
      if (justSolved) celebrate(justSolved, letters);

      const wasComplete = puzzle.words.every((w) => beforeSolved.has(w));
      const nowComplete = puzzle.words.every((w) => isWordSolved(w, letters));
      if (!wasComplete && nowComplete) {
        updateCurrent((s) => ({ ...s, completed: true }));
        if (!isArchive) setStreak(recordCrosswordResult(number, state.score));
      }

      step(false);
    }
  }

  function hint() {
    if (locked || !activeWord) return;
    const pts = cellsOfWord(activeWord);
    for (let i = 0; i < pts.length; i++) {
      const k = `${pts[i].r}-${pts[i].c}`;
      if ((state.letters[k] || "") !== activeWord.answer[i]) {
        updateCurrent((s) => ({ ...s, score: Math.max(0, s.score - CROSSWORD_HINT_PENALTY) }));
        write(pts[i].r, pts[i].c, activeWord.answer[i]);
        return;
      }
    }
  }

  function handleCheck() {
    if (locked) return;
    updateCurrent((s) => ({ ...s, checked: true, score: Math.max(0, s.score - CROSSWORD_CHECK_PENALTY) }));
  }

  function handleClear() {
    const first = defaultActiveWord(puzzle.words);
    updateCurrent((s) => ({
      ...s,
      letters: {},
      checked: false,
      seconds: 0,
      started: false,
      score: CROSSWORD_START_SCORE,
      completed: false,
      active: { r: first.row, c: first.col, dir: first.dir },
    }));
  }

  const cellSize = CROSSWORD_CELL_SIZE;
  const progressCopy = locked
    ? "Press Start to reveal the clues"
    : solvedCount === 0
      ? "Tap a cell to get started"
      : solvedCount === puzzle.words.length
        ? "Board complete, nice work"
        : `${solvedCount} of ${puzzle.words.length} words — keep going`;
  const hintLine = !locked && activeWord
    ? `${activeWord.n} ${activeWord.dir === "A" ? "across" : "down"} · ${activeWord.clue} (${activeWord.answer.length} letters)`
    : "";
  const mm = String(Math.floor(state.seconds / 60)).padStart(2, "0");
  const ss = String(state.seconds % 60).padStart(2, "0");

  return (
    <div className="crossword-game">
      <div className="crossword-hero">
        <div className="crossword-hero__copy">
          <span className="eyebrow">Games</span>
          <h1 className="app-hero__title">
            Crosswords of the <span className="marker">world</span>
          </h1>
          <p className="app-hero__subtitle">A new mixed board every day — capitals, currencies, blocs and borders, all in one grid. Hit Start and start typing.</p>
          <p className="app-hero__stat">Puzzle #{number} · {dateLabel}</p>
          <StreakBadge
            count={streak.streak}
            isArchive={isArchive}
            archiveHref="/crosswords/archive"
            todayHref="/crosswords"
          />
        </div>
        <div className="crossword-stats">
          <div className="crossword-stat">
            <div className="crossword-stat__label">Solved</div>
            <div className="crossword-stat__value">
              {solvedCount}/{puzzle.words.length}
            </div>
          </div>
          <div className="crossword-stat">
            <div className="crossword-stat__label">Score</div>
            <div className="crossword-stat__value">{state.score}</div>
          </div>
          <div className="crossword-stat">
            <div className="crossword-stat__label">Time</div>
            <div className="crossword-stat__value">
              {mm}:{ss}
            </div>
          </div>
          <ShareButton
            path="/crosswords"
            title={`Crosswords of the world #${number} — ${puzzle.title}`}
            text={`I'm ${solvedCount}/${puzzle.words.length} words into today's "${puzzle.title}" crossword (#${number}) on Globeing. Dare your friends to beat your time!`}
            label="Dare your friends"
            className="share-button share-button--labeled crossword-share-btn"
          />
        </div>
      </div>

      <div className="crossword-board-area">
        <div className="crossword-panel crossword-board-panel">
          <div className="crossword-toolbar">
            <div>
              <div className="crossword-pills">
                {puzzle.words.map((_, i) => (
                  <div
                    key={i}
                    className={
                      "crossword-pill" + (i < solvedCount ? (i === solvedCount - 1 ? " is-last" : " is-done") : "")
                    }
                  />
                ))}
              </div>
              <div className="crossword-progress-copy">{progressCopy}</div>
            </div>
            <div className="crossword-btn-row">
              <button type="button" className="crossword-btn" onClick={hint} disabled={locked}>
                Hint
              </button>
              <button type="button" className="crossword-btn" onClick={handleCheck} disabled={locked}>
                Check
              </button>
              <button type="button" className="crossword-btn crossword-btn--primary" onClick={handleClear}>
                Clear
              </button>
            </div>
          </div>

          <div className="crossword-board-wrap">
            <div className="crossword-board-inner">
              <div
                className="crossword-board"
                style={{ gridTemplateColumns: `repeat(${puzzle.width}, ${cellSize}px)`, gap: "5px" }}
              >
                {Array.from({ length: puzzle.height }).map((_, r) =>
                  Array.from({ length: puzzle.width }).map((_, c) => {
                    const key = `${r}-${c}`;
                    const cell = puzzle.grid[key];
                    if (!cell) {
                      return (
                        <div key={key} className="crossword-cellwrap" style={{ width: cellSize, height: cellSize }} />
                      );
                    }

                    const isActive = state.active.r === r && state.active.c === c;
                    const value = state.letters[key] || "";
                    const wrong = state.checked && value && value !== cell.answer;
                    const solved = solvedKeys.has(key);
                    const inActiveWord = activeKeys.has(key);

                    // Guía v2 board: flat Floral cells with a 1.5px Space Indigo
                    // border; active word in lima; the cursor cell gets a 2.5px
                    // ultramar border. No 3D shadows, no tilt.
                    let bg = "var(--floral)";
                    let border = "var(--space-indigo)";
                    let color = "var(--ink)";
                    let shadow = "none";
                    let transform = "none";

                    if (solved) {
                      bg = "var(--surface)";
                      border = "var(--space-indigo)";
                      color = "var(--ultramar)";
                      // Solved words get their playful wobble back (plus the
                      // pop animation in v2.css .crossword-cellwrap.is-solved).
                      transform = `rotate(${(r + c) % 2 ? -1.5 : 1.5}deg)`;
                    }
                    if (wrong) {
                      bg = "var(--coral)";
                      border = "var(--space-indigo)";
                      color = "var(--space-indigo)";
                    }
                    if (inActiveWord && !solved && !wrong) {
                      bg = "var(--lima)";
                      border = "var(--space-indigo)";
                    }
                    if (isActive) {
                      border = "var(--ultramar)";
                      shadow = "inset 0 0 0 1px var(--ultramar)";
                      transform = "scale(1.07)";
                    }

                    return (
                      <div
                        key={key}
                        className={"crossword-cellwrap" + (solved ? " is-solved" : "")}
                        style={{ width: cellSize, height: cellSize, "--pop-delay": `${((r + c) % 6) * 40}ms` }}
                      >
                        {cell.num && <span className="crossword-cellnum">{cell.num}</span>}
                        <input
                          ref={(el) => {
                            if (el) cellRefs.current[key] = el;
                            else delete cellRefs.current[key];
                          }}
                          maxLength={1}
                          autoComplete="off"
                          disabled={locked}
                          aria-label={`Row ${r + 1}, column ${c + 1}`}
                          value={value}
                          style={{
                            fontSize: Math.round(cellSize * 0.46),
                            borderRadius: 8,
                            background: bg,
                            borderColor: border,
                            color,
                            boxShadow: shadow,
                            transform,
                          }}
                          onFocus={() => select(r, c, null, false)}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            select(r, c, null, true);
                          }}
                          onChange={(e) => {
                            const raw = (e.target.value || "").toUpperCase().replace(LETTER_PATTERN, "");
                            write(r, c, raw.slice(-1));
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Backspace") {
                              e.preventDefault();
                              if (state.letters[key]) write(r, c, "");
                              else step(true);
                            } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                              e.preventDefault();
                              const nc = c + (e.key === "ArrowRight" ? 1 : -1);
                              if (puzzle.grid[`${r}-${nc}`]) select(r, nc, "A");
                            } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                              e.preventDefault();
                              const nr = r + (e.key === "ArrowDown" ? 1 : -1);
                              if (puzzle.grid[`${nr}-${c}`]) select(nr, c, "D");
                            } else if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              select(r, c);
                            }
                          }}
                        />
                      </div>
                    );
                  })
                )}
              </div>

              {toast && (
                <>
                  <div className="crossword-toast">{toast.text}</div>
                  {CROSSWORD_CONFETTI_COLORS.map((col, i) => {
                    const dx = Math.round(Math.cos((i / 8) * 6.28) * 90);
                    const dy = Math.round(Math.sin((i / 8) * 6.28) * 60 - 30);
                    return (
                      <div
                        key={`${toast.id}-${i}`}
                        className="crossword-confetti-dot"
                        style={{ background: col, "--dx": `${dx}px`, "--dy": `${dy}px`, animationDelay: `${i * 30}ms` }}
                      />
                    );
                  })}
                </>
              )}
            </div>
          </div>
          <div className="crossword-hint-line">{hintLine}</div>
        </div>

        <div className={"crossword-panel crossword-clue-panel" + (locked ? " is-locked" : "")}>
          <div className="crossword-clue-title">Across</div>
          <div className="crossword-clue-group">
            {puzzle.words
              .filter((w) => w.dir === "A")
              .sort((a, b) => a.n - b.n)
              .map((w, i) => (
                <ClueButton
                  key={`A-${w.n}-${w.row}-${w.col}`}
                  word={w}
                  activeWord={activeWord}
                  letters={state.letters}
                  onSelect={selectWord}
                  locked={locked}
                  isPreview={i === 0}
                />
              ))}
          </div>
          <div className="crossword-clue-title">Down</div>
          <div className="crossword-clue-group">
            {puzzle.words
              .filter((w) => w.dir === "D")
              .sort((a, b) => a.n - b.n)
              .map((w) => (
                <ClueButton
                  key={`D-${w.n}-${w.row}-${w.col}`}
                  word={w}
                  activeWord={activeWord}
                  letters={state.letters}
                  onSelect={selectWord}
                  locked={locked}
                />
              ))}
          </div>

          {locked && (
            <div className="crossword-start-overlay">
              <button type="button" className="crossword-btn crossword-btn--primary crossword-start-btn" onClick={handleStart}>
                Start
              </button>
              <div className="crossword-start-copy">Reveal every clue &amp; start the clock</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ClueButton({ word, activeWord, letters, onSelect, locked, isPreview = false }) {
  const solved = isWordSolved(word, letters);
  const isActive = activeWord && activeWord.n === word.n && activeWord.dir === word.dir;
  const blurred = locked && !isPreview;
  return (
    <button
      type="button"
      className={"crossword-clue-btn" + (isActive ? " is-active" : "") + (blurred ? " is-blurred" : "")}
      onClick={() => onSelect(word)}
      disabled={locked}
      tabIndex={blurred ? -1 : 0}
    >
      <span className={"crossword-clue-num" + (solved ? " is-solved" : "")}>{word.n}</span>
      <span className={"crossword-clue-text" + (solved ? " is-solved" : "")}>
        {word.clue} <span className="crossword-clue-len">({word.answer.length})</span>
      </span>
      <span className={"crossword-clue-tick" + (solved ? " is-shown" : "")} aria-hidden="true">✓</span>
    </button>
  );
}
