import { notFound } from "next/navigation";
import ConnectionsGame from "../../../components/ConnectionsGame";
import { pageMetadata } from "../../../lib/seo";
import { getPuzzleNumber, getPuzzleForNumber, dateForPuzzleNumber } from "../../../lib/connectionsEngine";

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
  if (!number || number > getPuzzleNumber()) return {};
  const date = dateForPuzzleNumber(number).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  return pageMetadata({
    title: `Geo Connections #${number}`,
    description: `Play Globeing's Geo Connections #${number}, originally published ${date}.`,
    path: `/geo-connections/${number}`,
  });
}

export default async function ArchivedConnectionsPage({ params }) {
  const { number: raw } = await params;
  const number = parseNumber(raw);
  if (!number || number > getPuzzleNumber()) notFound();

  return <ConnectionsGame number={number} />;
}
