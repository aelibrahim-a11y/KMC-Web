/**
 * Helpers for showing project-ledger entries on the service, case-study and
 * Arabic pages. All facts come from public/kmc_projects.csv (via the bundled
 * copy); nothing here adds information the ledger does not hold.
 */
import { BUNDLED_PROJECTS } from "@/src/data/projects";
import type { Project } from "@/src/utils/projectParser";
import type { PageLang } from "@/src/seo/routes";

export type LedgerFilter = "roof" | "below-ground" | "repair";

const FILTERS: Record<LedgerFilter, RegExp> = {
  roof: /ROOF/i,
  "below-ground": /UNDER ?GROUND|PARKING/i,
  repair: /REPAIR|MAINTENANCE/i,
};

export const ledgerMatches = (filter: LedgerFilter) => BUNDLED_PROJECTS.filter((p) => FILTERS[filter].test(p.scope_raw));

/** Ledger entries that have their own case-study page. */
export const CASE_STUDY_SLUGS: [RegExp, string][] = [
  [/^AUBMC$/i, "/projects/aubmc"],
  [/^Palais De Justice$/i, "/projects/palais-de-justice"],
  [/^(New )?Starco BLG$/i, "/projects/starco"],
  [/^Regie Lebanon$/i, "/projects/regie-liban"],
];
export const caseStudyFor = (p: Project) => CASE_STUDY_SLUGS.find(([re]) => re.test(p.name))?.[1];

/**
 * Private homes are listed in the ledger under their owners' names. Those names
 * stay on the full ledger page, but marketing pages show the kind of property.
 */
export function displayName(p: Project, lang: PageLang): string {
  if (/^Apartment\b/i.test(p.name)) return lang === "ar" ? "شقّة خاصة" : "Private apartment";
  if (/^Villa\b/i.test(p.name)) return lang === "ar" ? "فيلا خاصة" : "Private villa";
  return p.name.replace(/\bBLG\b/, "Building").replace(/^Regie Lebanon$/, "Régie Liban").replace(/^Palais De Justice$/, "Palais de Justice");
}

/** Arabic names for the places in the ledger. Places without a sure Arabic form stay in Latin script. */
const PLACES_AR: Record<string, string> = {
  Achrafieh: "الأشرفية",
  "Achrafieh 5223": "الأشرفية",
  "Achrafieh Sioufi": "الأشرفية، السيوفي",
  Aintoura: "عينطورة",
  "Al Kentary": "القنطاري",
  "Al Masaref Street": "شارع المصارف",
  "Al Ouzai": "الأوزاعي",
  Aramoun: "عرمون",
  Baabdah: "بعبدا",
  Bachoura: "الباشورة",
  "Bashir Kassar Street Beirut": "شارع بشير القصار، بيروت",
  Baskinta: "بسكنتا",
  Batroun: "البترون",
  Beirut: "بيروت",
  "Bir Hassan": "بئر حسن",
  "Bliss St": "شارع بلس",
  "Bourj Hammoud": "برج حمود",
  "Brazilia Hazmieh": "برازيليا، الحازمية",
  "Bristol Beirut": "البريستول، بيروت",
  Bsaba: "بصبا",
  Bsous: "بسوس",
  Chamlan: "شملان",
  Chouaifat: "الشويفات",
  "Cornich El Nahr": "كورنيش النهر",
  "Cornich Mazraa": "كورنيش المزرعة",
  Dbayeh: "ضبيّة",
  Downtown: "وسط بيروت",
  "Foch Street": "شارع فوش",
  Halat: "حالات",
  Ghazieh: "الغازية",
  Hadath: "الحدث",
  Hamra: "الحمرا",
  Hazmieh: "الحازمية",
  "Jisr Al Watih": "جسر الواطي",
  Kaskas: "قصقص",
  Koraytem: "قريطم",
  Manara: "المنارة",
  "Mar Mikhael": "مار مخايل",
  "Mar Takla": "مار تقلا",
  Rabieh: "الرابية",
  Raouche: "الروشة",
  "Ras Beirut": "رأس بيروت",
  Shoueir: "ضهور الشوير",
  "Solidaire Beirut": "سوليدير، بيروت",
  Tripoli: "طرابلس",
  "Tripoli / Ghazieh / Hadath": "طرابلس، الغازية، الحدث",
  Verdun: "فردان",
  Zahleh: "زحلة",
};

export const placeName = (location: string, lang: PageLang) => (lang === "ar" ? PLACES_AR[location] ?? location : location);

/** Largest entries first, one row per project name and place. */
export function topByArea(list: Project[], limit: number): Project[] {
  const seen = new Set<string>();
  return [...list]
    .sort((a, b) => (b.area_m2 ?? 0) - (a.area_m2 ?? 0) || Number(a.year) - Number(b.year))
    .filter((p) => {
      const key = `${p.name}|${p.location}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, limit);
}

/** Most recent entries first. */
export const mostRecent = (list: Project[], limit: number) =>
  [...list].sort((a, b) => Number(b.year) - Number(a.year)).slice(0, limit);

export function ledgerFacts(list: Project[]) {
  const years = list.map((p) => Number(p.year)).filter((y) => y > 1900);
  return {
    count: list.length,
    area: list.reduce((sum, p) => sum + (p.area_m2 ?? 0), 0),
    since: years.length ? Math.min(...years) : null,
  };
}
