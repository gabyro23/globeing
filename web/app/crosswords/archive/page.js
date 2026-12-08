import CrosswordCalendar from "../../../components/CrosswordCalendar";
import { pageMetadata } from "../../../lib/seo";

// NOTE: fully open for now. The plan (per the site owner) is to
// eventually require a subscription to see your streak and to open any
// day other than today's — there's no auth/subscription system in this
// codebase yet, so this stays ungated until one exists. See the matching
// note in components/CrosswordCalendar.jsx.
export const metadata = pageMetadata({
  title: "Crossword Streak Calendar",
  description: "Your Globeing crossword streak, day by day — replay any past puzzle since launch.",
  path: "/crosswords/archive",
});

export default function CrosswordArchivePage() {
  return (
    <div className="puzzle-archive">
      <div className="app-hero">
        <span className="eyebrow">Games</span>
        <h1 className="app-hero__title">
          Crossword <span className="marker">streaks</span>
        </h1>
        <p className="app-hero__subtitle">
          Every day since launch, colored by whether you completed it or haven&apos;t played it yet. Click any day to
          play (or replay) it — your progress is saved separately per day and won&apos;t affect your current streak.
        </p>
      </div>
      <div className="puzzle-archive__inner">
        <CrosswordCalendar />
      </div>
    </div>
  );
}
