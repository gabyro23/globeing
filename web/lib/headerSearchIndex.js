// Tiny list of { name, slug, flag } for the header's country search —
// built on the server (app/layout.js) and passed to the client header as
// a prop, so the browser never downloads the full countryTopoIds.json.
// Only countries with their own /country/[slug] page are searchable here.
import topoIds from "./countryTopoIds.json";
import { INDEXED_COUNTRY_ISO3, slugForIso3 } from "./countryIndex";
import { alpha2ToFlagEmoji } from "./countryMeta";

const topoByAlpha3 = new Map(topoIds.map((c) => [c.alpha3, c]));

export function getHeaderSearchCountries() {
  return INDEXED_COUNTRY_ISO3.map((iso3) => {
    const meta = topoByAlpha3.get(iso3);
    const slug = slugForIso3(iso3);
    if (!meta || !slug) return null;
    return { name: meta.name, slug, iso3, flag: alpha2ToFlagEmoji(meta.alpha2) };
  })
    .filter(Boolean)
    .sort((a, b) => a.name.localeCompare(b.name));
}
