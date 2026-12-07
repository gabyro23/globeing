// Single source of truth for the site's navigation — the header dropdowns
// (components/SiteHeader.jsx) and the footer columns
// (components/SiteFooter.jsx) both render from this, so a new page only
// needs adding here once. Only list pages that actually exist.
export const NAV_GROUPS = [
  {
    id: "explore",
    label: "Explore",
    items: [
      { href: "/country", label: "Countries", description: "Facts and data for every country" },
      { href: "/rankings", label: "Rankings", description: "Top and bottom 10 by GDP, population & more" },
      { href: "/war-timeline", label: "War Timeline", description: "Every war since 1946 on one timeline" },
      { href: "/random-facts", label: "Random Facts", description: "A new country fact every day" },
    ],
  },
  {
    id: "compare",
    label: "Compare",
    items: [
      { href: "/compare", label: "Compare countries", description: "Any two countries, side by side" },
      {
        href: "/compare/fill-the-country",
        label: "Fill a country",
        description: "How many times one country fits in another",
      },
    ],
  },
  {
    id: "play",
    label: "Play",
    // The header calls this group "Games" (Guía v2); the footer keeps "Play".
    headerLabel: "Games",
    // Clicking the "Games" trigger itself (not just hovering it open)
    // goes to /games, a hub listing every game — not in this dropdown,
    // since it's reached from the trigger, not from inside the menu.
    headerHref: "/games",
    // Same order the games appear in on the homepage / /games hub
    // (components/HomeGames.jsx's GAMES array).
    items: [
      {
        href: "/guess-the-country",
        label: "Guess the country",
        description: "Name the country from its silhouette",
        icon: "guess",
      },
      { href: "/crosswords", label: "Crosswords", description: "A new mixed-theme board every day", icon: "crossword" },
      {
        href: "/geo-connections",
        label: "Geo Connections",
        description: "Group 16 countries into four hidden categories",
        icon: "connections",
      },
    ],
  },
];

const ALL_HREFS = NAV_GROUPS.flatMap((g) => [g.headerHref, ...g.items.map((i) => i.href)].filter(Boolean));

// Longest nav href that matches the current path, so /compare/fill-the-country
// highlights "Fill a country" and not "Compare countries" too, and
// /country/japan still highlights "Countries".
export function activeNavHref(pathname) {
  return ALL_HREFS.filter((href) => pathname === href || pathname.startsWith(href + "/")).sort(
    (a, b) => b.length - a.length
  )[0];
}
