import Link from "next/link";
import { GAMES } from "./HomeGames";

// A simple hub so the "Games" nav dropdown has somewhere to send someone
// who wants to see every game at a glance instead of picking blind from
// the menu. Reuses the exact same GAMES list (and card/art components)
// as the homepage's "Test what you know" section — one source of truth
// for "what games exist" either way.
export default function GamesHub() {
  return (
    <div className="games-hub">
      <div className="app-hero">
        <span className="eyebrow">Games</span>
        <h1 className="app-hero__title">
          All our <span className="marker">games</span>
        </h1>
        <p className="app-hero__subtitle">
          Three ways to test what you know about the world. Pick one and start playing — no sign-up, no limits.
        </p>
      </div>
      <div className="games-hub__inner">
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
    </div>
  );
}
