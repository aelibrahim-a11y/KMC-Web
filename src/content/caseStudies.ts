/**
 * Case studies built from the project ledger (public/kmc_projects.csv).
 *
 * Facts (client, places, years, areas, scope, system) are copied from the ledger
 * rows named in `ledgerNames`. The "why it matters" sections explain the kind of
 * building in general engineering terms; they make no claim about the project
 * that the ledger does not record. Add photographs and project detail here when
 * KMC supplies them.
 */
export interface CaseStudy {
  path: string;
  name: string;
  subtitle: string;
  sector: string;
  ledgerNames: RegExp;
  intro: string;
  facts: { label: string; value: string }[];
  sections: { heading: string; paragraphs: string[] }[];
  /** Ledger sector used for "more work in this sector". */
  relatedSector: string;
}

export const CASE_STUDIES: Record<string, CaseStudy> = {
  "/projects/aubmc": {
    path: "/projects/aubmc",
    name: "AUBMC",
    subtitle: "Roof waterproofing at the American University of Beirut Medical Center, 1986",
    sector: "Healthcare and education",
    ledgerNames: /^(AUBMC|American University Of Beirut - Faculty Of Medicine & Nursing)$/i,
    intro:
      "KMC's project ledger records roof waterproofing at AUBMC, the American University of Beirut Medical Center on Bliss Street, in 1986. The university returned in 1999 for the roofs of its Faculty of Medicine and Nursing on the same street.",
    facts: [
      { label: "Client", value: "American University of Beirut Medical Center" },
      { label: "Location", value: "Bliss Street, Beirut" },
      { label: "Year", value: "1986" },
      { label: "Scope", value: "Roof waterproofing" },
      { label: "System recorded", value: "Sika liquid-applied system with a Steiger curtain system" },
    ],
    sections: [
      {
        heading: "Why hospital roofs are different",
        paragraphs: [
          "A hospital cannot close while its roof is repaired. A leak over a ward, an operating theatre or an equipment room is not an inconvenience but a clinical risk, and the work has to be planned around the patients, staff and equipment below.",
          "That is why KMC treats healthcare roofs as specification work: the system, the order of the work and the protection of the floors below are decided before anything starts.",
        ],
      },
      {
        heading: "What the ledger records",
        paragraphs: [
          "The 1986 entry records a Sika liquid-applied roof system with a Steiger curtain system. In 1999 the ledger records the roofs of AUB's Faculty of Medicine and Nursing, using a liquid-applied system, a bituminous membrane and a curtain system.",
          "Eng. Kassem Mansour later served as lead specification architect for the AUBMC Halim and Aida Daniel Academic and Clinical Center.",
        ],
      },
    ],
    relatedSector: "Education",
  },

  "/projects/palais-de-justice": {
    path: "/projects/palais-de-justice",
    name: "Palais de Justice",
    subtitle: "Roof waterproofing at three courthouses: Beirut, Tripoli and Zahleh, 1998",
    sector: "Government",
    ledgerNames: /^Palais De Justice$/i,
    intro:
      "In 1998 the Ministry of Public Works commissioned roof waterproofing at the Palais de Justice in three cities. KMC's ledger records 2,000 m² in Beirut, 4,000 m² in Tripoli and 800 m² in Zahleh: 6,800 m² in all.",
    facts: [
      { label: "Client", value: "Ministry of Public Works" },
      { label: "Locations", value: "Beirut, Tripoli and Zahleh" },
      { label: "Year", value: "1998" },
      { label: "Area recorded", value: "6,800 m² (Beirut 2,000 · Tripoli 4,000 · Zahleh 800)" },
      { label: "Scope", value: "Roof waterproofing" },
      { label: "System recorded", value: "Sika liquid-applied system" },
    ],
    sections: [
      {
        heading: "One specification, three buildings",
        paragraphs: [
          "Working for a public client across three sites means the specification has to travel: the same system, the same standard of preparation and the same checks in each city, with different crews and different site conditions.",
          "A coastal city and an inland one also put different loads on the same roof system, which is why preparation and detailing are specified rather than left to each site.",
        ],
      },
      {
        heading: "Public buildings",
        paragraphs: [
          "Government buildings are meant to serve for generations, and their roofs are hard to close for repairs. The ledger records government work from Régie Liban in 1972 to the Palais de Justice.",
        ],
      },
    ],
    relatedSector: "Government",
  },

  "/projects/starco": {
    path: "/projects/starco",
    name: "Starco",
    subtitle: "Roofs and joints of the Starco building, Beirut, 1984, and New Starco, 1988",
    sector: "Commercial",
    ledgerNames: /^(New )?Starco BLG$/i,
    intro:
      "KMC's ledger records 10,000 m² of roof and joint waterproofing at the Starco building in Beirut in 1984, for the building's owners, and the same scope again at New Starco in 1988.",
    facts: [
      { label: "Client", value: "The buildings' owners" },
      { label: "Location", value: "Beirut" },
      { label: "Years", value: "1984 (Starco) · 1988 (New Starco)" },
      { label: "Area recorded", value: "20,000 m² (10,000 m² each)" },
      { label: "Scope", value: "Roofs and joints" },
      { label: "System recorded", value: "Sika liquid-applied system" },
    ],
    sections: [
      {
        heading: "Why joints matter on large roofs",
        paragraphs: [
          "A roof of 10,000 m² moves. Heat, cold and the building's own movement open and close its joints every day, and a joint that cannot move with the building cracks and lets water in.",
          "On a roof that size, the joints are often where the waterproofing succeeds or fails, which is why the ledger records them as part of the scope.",
        ],
      },
      {
        heading: "The same owners, four years later",
        paragraphs: [
          "Four years after the first Starco roof, the same owners brought KMC back for New Starco, with the same scope.",
        ],
      },
    ],
    relatedSector: "Commercial",
  },

  "/projects/regie-liban": {
    path: "/projects/regie-liban",
    name: "Régie Liban",
    subtitle: "Roof waterproofing in Batroun, 1972, and at Tripoli, Ghazieh and Hadath, 1981",
    sector: "Government",
    ledgerNames: /^Regie Lebanon$/i,
    intro:
      "The first entry in KMC's project ledger is also its largest: 24,000 m² of roof waterproofing for Régie Liban in Batroun in 1972. In 1981 the ledger records further roof work at Régie's Tripoli, Ghazieh and Hadath sites.",
    facts: [
      { label: "Client", value: "Régie Liban" },
      { label: "Locations", value: "Batroun (1972) · Tripoli, Ghazieh and Hadath (1981)" },
      { label: "Years", value: "1972 · 1981" },
      { label: "Area recorded", value: "24,000 m² in Batroun" },
      { label: "Scope", value: "Roof waterproofing" },
      { label: "System recorded", value: "Sika liquid-applied system" },
    ],
    sections: [
      {
        heading: "Large roofs over working buildings",
        paragraphs: [
          "Large industrial and storage roofs combine wide flat areas with vents, drains and equipment, and the buildings below usually have to keep working. On roofs this size, preparation and drainage decide how long the waterproofing lasts.",
        ],
      },
      {
        heading: "Where the ledger begins",
        paragraphs: [
          "Régie Liban opens a ledger that goes on to record work for hospitals, universities, banks, government buildings, offices and homes.",
        ],
      },
    ],
    relatedSector: "Government",
  },
};
