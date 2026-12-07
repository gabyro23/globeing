import CrosswordGame from "../../components/CrosswordGame";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "Geopolitics Crosswords",
  description:
    "A new mixed-theme crossword every day — capitals, currencies, international organizations, geography, and world trivia, all in one grid.",
  path: "/crosswords",
});

export default function CrosswordsPage() {
  return <CrosswordGame />;
}
