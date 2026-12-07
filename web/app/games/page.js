import GamesHub from "../../components/GamesHub";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "Games",
  description:
    "Play Globeing's geography games: a daily mixed-theme crossword, Geo Connections, Guess the Country, and Fill the Country.",
  path: "/games",
});

export default function GamesPage() {
  return <GamesHub />;
}
