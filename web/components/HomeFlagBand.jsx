import Link from "next/link";
import { slugForIso3 } from "../lib/countryIndex";

// Simplified flat SVG flags (Duolingo-style) for the homepage band. Flags
// identify countries here, so this is a deliberate exception to the guide's
// "no flags as decoration" rule (see Decisiones de diseño v2).
const FLAGS = [
  { name: "Spain", iso3: "ESP", shapes: (
    <>
      <rect x="0" y="0" width="30" height="20" fill="#C8102E" /><rect x="0" y="5" width="30" height="10" fill="#FFC400" />
    </>
  ) },
  { name: "Mexico", iso3: "MEX", shapes: (
    <>
      <rect x="0" y="0" width="10" height="20" fill="#006847" /><rect x="10" y="0" width="10" height="20" fill="#FFFFFF" /><rect x="20" y="0" width="10" height="20" fill="#CE1126" /><circle cx="15" cy="10" r="2.6" fill="#8C5A2B" />
    </>
  ) },
  { name: "Argentina", iso3: "ARG", shapes: (
    <>
      <rect x="0" y="0" width="30" height="20" fill="#74ACDF" /><rect x="0" y="6.67" width="30" height="6.67" fill="#FFFFFF" /><circle cx="15" cy="10" r="2.2" fill="#F6B40E" />
    </>
  ) },
  { name: "Colombia", iso3: "COL", shapes: (
    <>
      <rect x="0" y="0" width="30" height="20" fill="#CE1126" /><rect x="0" y="0" width="30" height="10" fill="#FCD116" /><rect x="0" y="10" width="30" height="5" fill="#003893" />
    </>
  ) },
  { name: "Panama", iso3: "PAN", shapes: (
    <>
      <rect x="0" y="0" width="30" height="20" fill="#FFFFFF" /><rect x="15" y="0" width="15" height="10" fill="#DA121A" /><rect x="0" y="10" width="15" height="10" fill="#072357" /><polygon points="7.5,2.0 8.2,4.0 10.4,4.1 8.6,5.4 9.3,7.4 7.5,6.2 5.7,7.4 6.4,5.4 4.6,4.1 6.8,4.0" fill="#072357" /><polygon points="22.5,12.0 23.2,14.0 25.4,14.1 23.6,15.4 24.3,17.4 22.5,16.2 20.7,17.4 21.4,15.4 19.6,14.1 21.8,14.0" fill="#DA121A" />
    </>
  ) },
  { name: "Peru", iso3: "PER", shapes: (
    <>
      <rect x="0" y="0" width="10" height="20" fill="#D91023" /><rect x="10" y="0" width="10" height="20" fill="#FFFFFF" /><rect x="20" y="0" width="10" height="20" fill="#D91023" />
    </>
  ) },
  { name: "Chile", iso3: "CHL", shapes: (
    <>
      <rect x="0" y="0" width="30" height="20" fill="#FFFFFF" /><rect x="0" y="10" width="30" height="10" fill="#D52B1E" /><rect x="0" y="0" width="10" height="10" fill="#0039A6" /><polygon points="5.0,2.2 5.7,4.1 7.7,4.1 6.1,5.3 6.6,7.3 5.0,6.1 3.4,7.3 3.9,5.3 2.3,4.1 4.3,4.1" fill="#FFFFFF" />
    </>
  ) },
  { name: "Brazil", iso3: "BRA", shapes: (
    <>
      <rect x="0" y="0" width="30" height="20" fill="#009C3B" /><polygon points="15,2.5 27,10 15,17.5 3,10" fill="#FFDF00" /><circle cx="15" cy="10" r="4.4" fill="#002776" />
    </>
  ) },
  { name: "Japan", iso3: "JPN", shapes: (
    <>
      <rect x="0" y="0" width="30" height="20" fill="#FFFFFF" /><circle cx="15" cy="10" r="5.5" fill="#BC002D" />
    </>
  ) },
  { name: "Italy", iso3: "ITA", shapes: (
    <>
      <rect x="0" y="0" width="10" height="20" fill="#009246" /><rect x="10" y="0" width="10" height="20" fill="#FFFFFF" /><rect x="20" y="0" width="10" height="20" fill="#CE2B37" />
    </>
  ) },
  { name: "France", iso3: "FRA", shapes: (
    <>
      <rect x="0" y="0" width="10" height="20" fill="#002654" /><rect x="10" y="0" width="10" height="20" fill="#FFFFFF" /><rect x="20" y="0" width="10" height="20" fill="#ED2939" />
    </>
  ) },
  { name: "Germany", iso3: "DEU", shapes: (
    <>
      <rect x="0" y="0" width="30" height="20" fill="#000000" /><rect x="0" y="6.67" width="30" height="6.67" fill="#DD0000" /><rect x="0" y="13.33" width="30" height="6.67" fill="#FFCE00" />
    </>
  ) },
];

function FlagItem({ flag, hidden }) {
  const slug = slugForIso3(flag.iso3);
  return (
    <Link href={`/country/${slug}`} className="home-flags__item" tabIndex={hidden ? -1 : undefined}>
      <span className="home-flags__flag">
        <svg viewBox="0 0 30 20" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true">
          {flag.shapes}
        </svg>
      </span>
      <span className="home-flags__name">{flag.name.toUpperCase()}</span>
    </Link>
  );
}

// Auto-scrolling band of flags (40s marquee, pauses on hover, static with
// prefers-reduced-motion). The list is rendered twice so the loop is
// seamless; the second copy is hidden from assistive tech.
export default function HomeFlagBand() {
  return (
    <section className="home-flags" aria-label="Countries">
      <div className="home-flags__track">
        <div className="home-flags__set">
          {FLAGS.map((f) => (
            <FlagItem key={f.iso3} flag={f} />
          ))}
        </div>
        <div className="home-flags__set" aria-hidden="true">
          {FLAGS.map((f) => (
            <FlagItem key={f.iso3} flag={f} hidden />
          ))}
        </div>
      </div>
    </section>
  );
}
