import Link from "next/link";
import { pageMetadata } from "../../../lib/seo";
import { CROSSWORD_PUZZLES } from "../../../lib/crosswordPuzzles";
import { getCrosswordNumber, listCrosswordArchive } from "../../../lib/crosswordEngine";

// Rendered per request so "today" (and therefore the newest entry) is
// always accurate without needing a new deploy every day.
export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Crossword Archive",
  description: "Every daily Globeing crossword since launch — pick a day and play it.",
  path: "/crosswords/archive",
});

export default function CrosswordArchivePage() {
  const todayNumber = getCrosswordNumber();
  const entries = listCrosswordArchive(CROSSWORD_PUZZLES, todayNumber).reverse();

  return (
    <div className="puzzle-archive">
      <div className="app-hero">
        <span className="eyebrow">Games</span>
        <h1 className="app-hero__title">
          Crossword <span className="marker">archive</span>
        </h1>
        <p className="app-hero__subtitle">
          Every daily crossword since launch, oldest to newest. Pick a day and play it — your progress on each one
          is saved separately.
        </p>
      </div>
      <div className="puzzle-archive__inner">
        <ul className="puzzle-archive__list">
          {entries.map(({ number, date, puzzle }) => (
            <li key={number}>
              <Link href={`/crosswords/${number}`} className="puzzle-archive__row">
                <span className="puzzle-archive__num">#{number}</span>
                <span className="puzzle-archive__title">{puzzle.title}</span>
                <span className="puzzle-archive__date">
                  {date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
