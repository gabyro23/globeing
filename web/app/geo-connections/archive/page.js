import ConnectionsCalendar from "../../../components/ConnectionsCalendar";
import { pageMetadata } from "../../../lib/seo";

// NOTE: fully open for now. The plan (per the site owner) is to
// eventually require a subscription to see your streak and to open any
// day other than today's — there's no auth/subscription system in this
// codebase yet, so this stays ungated until one exists. See the matching
// note in components/ConnectionsCalendar.jsx.
export const metadata = pageMetadata({
  title: "Geo Connections Streak Calendar",
  description: "Your Geo Connections streak, day by day — replay any past puzzle since launch.",
  path: "/geo-connections/archive",
});

export default function ConnectionsArchivePage() {
  return (
    <div className="puzzle-archive">
      <div className="app-hero">
        <span className="eyebrow">Games</span>
        <h1 className="app-hero__title">
          Geo Connections <span className="marker">streaks</span>
        </h1>
        <p className="app-hero__subtitle">
          Every day since launch, colored by whether you won, lost, or haven&apos;t played it yet. Click any day to
          play (or replay) it — your progress is saved separately per day and won&apos;t affect your current streak.
        </p>
      </div>
      <div className="puzzle-archive__inner">
        <ConnectionsCalendar />
      </div>
    </div>
  );
}
