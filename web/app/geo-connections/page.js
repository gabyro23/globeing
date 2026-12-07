import ConnectionsGame from "../../components/ConnectionsGame";
import { pageMetadata } from "../../lib/seo";

export const metadata = pageMetadata({
  title: "Geo Connections",
  description:
    "A daily geography puzzle: group 16 countries into four hidden categories, easiest to hardest — watch out for the traps.",
  path: "/geo-connections",
});

export default function GeoConnectionsPage() {
  return <ConnectionsGame />;
}
