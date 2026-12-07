import { notFound } from "next/navigation";
import CrosswordGame from "../../../components/CrosswordGame";
import { pageMetadata } from "../../../lib/seo";
import { CROSSWORD_PUZZLES } from "../../../lib/crosswordPuzzles";
import { getCrosswordNumber, getCrosswordForNumber, dateForCrosswordNumber } from "../../../lib/crosswordEngine";

// Rendered per request (not statically generated): "today's number" keeps
// climbing every day without a new deploy, so the valid range here has to
// be checked against the real current date at request time rather than a
// frozen list of params.
export const dynamic = "force-dynamic";

function parseNumber(raw) {
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : null;
}

export async function generateMetadata({ params }) {
  const { number: raw } = await params;
  const number = parseNumber(raw);
  if (!number || number > getCrosswordNumber()) return {};
  const puzzle = getCrosswordForNumber(number, CROSSWORD_PUZZLES);
  const date = dateForCrosswordNumber(number).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  return pageMetadata({
    title: `Crossword #${number}`,
    description: `Play Globeing's crossword #${number} — "${puzzle.title}" — originally published ${date}.`,
    path: `/crosswords/${number}`,
  });
}

export default async function ArchivedCrosswordPage({ params }) {
  const { number: raw } = await params;
  const number = parseNumber(raw);
  if (!number || number > getCrosswordNumber()) notFound();

  return <CrosswordGame number={number} />;
}
