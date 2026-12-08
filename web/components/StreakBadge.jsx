import Link from "next/link";

// A playful pill pairing the player's current streak with the archive
// link, so "how am I doing" and "go see past puzzles" live in one place
// instead of being split between the stats row and a plain text link.
export default function StreakBadge({ count, isArchive, archiveHref, todayHref }) {
  return (
    <div className="streak-badge">
      <span className="streak-badge__flame" aria-hidden="true">
        🔥
      </span>
      <span className="streak-badge__count">{count}</span>
      <span className="streak-badge__label">day streak</span>
      <Link href={isArchive ? todayHref : archiveHref} className="streak-badge__link">
        {isArchive ? "Today's puzzle" : "Browse past puzzles"}
      </Link>
    </div>
  );
}
