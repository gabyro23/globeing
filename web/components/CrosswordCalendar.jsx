"use client";

import { useState } from "react";
import Link from "next/link";
import {
  getCrosswordNumber,
  getCrosswordNumberForDate,
  getCrosswordStatus,
  loadCrosswordStreak,
} from "../lib/crosswordEngine";

const WEEKDAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];
const MONTH_FORMATTER = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" });

// NOTE: fully open for now — anyone can browse any past day and see their
// streak. The plan (per the site owner) is to eventually require a
// subscription to see streaks here and to open any day other than
// today's, but there's no auth/subscription system in this codebase yet.
// When one exists, gate this component (or the page that renders it)
// behind that check rather than rebuilding the calendar itself.
export default function CrosswordCalendar() {
  const [today] = useState(() => new Date());
  const [todayNumber] = useState(() => getCrosswordNumber());
  const [streak] = useState(() => loadCrosswordStreak());
  const [cursor, setCursor] = useState(() => ({ year: today.getUTCFullYear(), month: today.getUTCMonth() }));

  const monthStart = new Date(Date.UTC(cursor.year, cursor.month, 1));
  const daysInMonth = new Date(Date.UTC(cursor.year, cursor.month + 1, 0)).getUTCDate();
  const leadingBlanks = monthStart.getUTCDay(); // 0 = Sunday

  const cells = [];
  for (let i = 0; i < leadingBlanks; i += 1) cells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) {
    const date = new Date(Date.UTC(cursor.year, cursor.month, d));
    cells.push({ day: d, number: getCrosswordNumberForDate(date) });
  }

  const isCurrentMonth = cursor.year === today.getUTCFullYear() && cursor.month === today.getUTCMonth();

  function goPrevMonth() {
    setCursor((c) => (c.month === 0 ? { year: c.year - 1, month: 11 } : { year: c.year, month: c.month - 1 }));
  }

  function goNextMonth() {
    setCursor((c) => (c.month === 11 ? { year: c.year + 1, month: 0 } : { year: c.year, month: c.month + 1 }));
  }

  return (
    <div className="puzzle-calendar">
      <div className="puzzle-calendar__stats">
        <div className="puzzle-calendar__stat">
          <div className="puzzle-calendar__stat-label">Current streak</div>
          <div className="puzzle-calendar__stat-value">🔥 {streak.streak}</div>
        </div>
        <div className="puzzle-calendar__stat">
          <div className="puzzle-calendar__stat-label">Best streak</div>
          <div className="puzzle-calendar__stat-value">{streak.maxStreak}</div>
        </div>
        <div className="puzzle-calendar__stat">
          <div className="puzzle-calendar__stat-label">Best score</div>
          <div className="puzzle-calendar__stat-value">{streak.bestScore}</div>
        </div>
      </div>

      <div className="puzzle-calendar__nav">
        <button type="button" className="puzzle-calendar__nav-btn" onClick={goPrevMonth} aria-label="Previous month">
          ←
        </button>
        <div className="puzzle-calendar__month">{MONTH_FORMATTER.format(monthStart)}</div>
        <button
          type="button"
          className="puzzle-calendar__nav-btn"
          onClick={goNextMonth}
          disabled={isCurrentMonth}
          aria-label="Next month"
        >
          →
        </button>
      </div>

      <div className="puzzle-calendar__weekdays">
        {WEEKDAY_LABELS.map((w, i) => (
          <div key={i} className="puzzle-calendar__weekday">
            {w}
          </div>
        ))}
      </div>

      <div className="puzzle-calendar__grid">
        {cells.map((cell, i) => {
          if (!cell) {
            return <div key={`blank-${i}`} className="puzzle-calendar__day puzzle-calendar__day--empty" />;
          }
          const { day, number } = cell;
          if (number === null || number > todayNumber) {
            return (
              <div key={day} className="puzzle-calendar__day puzzle-calendar__day--empty">
                <span>{day}</span>
              </div>
            );
          }
          const status = getCrosswordStatus(number);
          const isToday = number === todayNumber;
          return (
            <Link
              key={day}
              href={`/crosswords/${number}`}
              className={`puzzle-calendar__day puzzle-calendar__day--${status}${
                isToday ? " puzzle-calendar__day--today" : ""
              }`}
            >
              <span>{day}</span>
            </Link>
          );
        })}
      </div>

      <div className="puzzle-calendar__legend">
        <span className="puzzle-calendar__legend-item">
          <span className="puzzle-calendar__legend-dot puzzle-calendar__legend-dot--completed" /> Completed
        </span>
        <span className="puzzle-calendar__legend-item">
          <span className="puzzle-calendar__legend-dot puzzle-calendar__legend-dot--unplayed" /> Not played yet
        </span>
      </div>
    </div>
  );
}
