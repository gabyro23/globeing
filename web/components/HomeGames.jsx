import Link from "next/link";
import { GuessCountryIcon, CrosswordGameIcon, GeoConnectionsIcon } from "./GameIcons";

// Thin wrappers so GAMES below can keep using `<Art />` (no props) while
// each game's single shared icon (see components/GameIcons.jsx) renders
// at the same fixed size here, so every badge in the grid is the same
// size regardless of the icon's own natural proportions.
const CARD_ICON_SIZE = 150;

function GuessArt() {
  return <GuessCountryIcon size={CARD_ICON_SIZE} />;
}

function CrosswordArt() {
  return <CrosswordGameIcon size={CARD_ICON_SIZE} />;
}

function ConnectionsArt() {
  return <GeoConnectionsIcon size={CARD_ICON_SIZE} />;
}

// `badge` matches the key used for this game's circle color in the
// header's Games menu (.playmenu-icon--<badge> in globals.css) — same
// aqua/coral/maya here behind the icon, so the color identity carries
// over from the menu onto these cards.
export const GAMES = [
  { href: "/guess-the-country", eyebrow: "Guess the country", title: "Which country is this?", Art: GuessArt, badge: "guess" },
  { href: "/crosswords", eyebrow: "Crosswords", title: "Countries, capitals, crossed", Art: CrosswordArt, badge: "crossword" },
  {
    href: "/geo-connections",
    eyebrow: "Geo Connections",
    title: "Group 16 countries into four",
    Art: ConnectionsArt,
    badge: "connections",
  },
];

export default function HomeGames() {
  return (
    <section className="home-section home-games">
      <div className="home-section__inner">
        <div className="home-section__head">
          <div className="home-section__titles">
            <span className="eyebrow">Games</span>
            <h2 className="section-title">Test what you know</h2>
          </div>
        </div>
        <div className="home-games__grid">
          {GAMES.map(({ href, eyebrow, title, Art, badge }) => (
            <Link key={href} href={href} className="home-game-card">
              <span className={`home-game-card__art home-game-card__art--badge home-game-card__art--${badge}`}>
                <Art />
              </span>
              <span className="home-game-card__eyebrow">{eyebrow}</span>
              <span className="home-game-card__title">{title}</span>
              <span className="home-game-card__cta">Play →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
