import type { Source } from "../types";

/**
 * Sources shared by several study pages. `checked` is the day a session actually
 * read the page through the editor's own browser; never fill it from memory.
 */
export const S = {
  cg184: {
    id: "nice-cg184",
    title: "Gastro-oesophageal reflux disease and dyspepsia in adults: investigation and management (CG184)",
    issuer: "National Institute for Health and Care Excellence (NICE)",
    url: "https://www.nice.org.uk/guidance/cg184/chapter/Recommendations",
    version: "Published 3 September 2014, last updated 18 October 2019",
    checked: "2026-12-16",
    status: "read",
    note: "Recommendations chapter read in full. Adults aged 18 and over.",
  },
  ng12: {
    id: "nice-ng12",
    title: "Suspected cancer: recognition and referral (NG12)",
    issuer: "National Institute for Health and Care Excellence (NICE)",
    url: "https://www.nice.org.uk/guidance/ng12/chapter/Recommendations-organised-by-site-of-cancer",
    version: "Published 23 June 2015, last updated 15 April 2026",
    checked: "2026-12-16",
    status: "read",
    note: "Sections 1.2 (upper GI) and 1.3 (lower GI) read. 'Suspected cancer pathway referral' is NICE's current wording.",
  },
  ng83: {
    id: "nice-ng83",
    title: "Oesophago-gastric cancer: assessment and management in adults (NG83)",
    issuer: "National Institute for Health and Care Excellence (NICE)",
    url: "https://www.nice.org.uk/guidance/ng83/chapter/Recommendations",
    version: "Published 24 January 2018, last updated 4 July 2023",
    checked: "2026-12-16",
    status: "read",
    note: "Recommendations chapter read in full. Individual cancer medicines are covered by linked technology appraisals, not repeated here.",
  },
  cg141: {
    id: "nice-cg141",
    title: "Acute upper gastrointestinal bleeding in over 16s: management (CG141)",
    issuer: "National Institute for Health and Care Excellence (NICE)",
    url: "https://www.nice.org.uk/guidance/cg141/chapter/Recommendations",
    version: "Published 13 June 2012, last updated 25 August 2016",
    checked: "2026-12-16",
    status: "read",
    note: "Recommendations chapter read in full. Terlipressin duration is off-label beyond the product licence; NICE notes this.",
  },
  ng50: {
    id: "nice-ng50",
    title: "Cirrhosis in over 16s: assessment and management (NG50)",
    issuer: "National Institute for Health and Care Excellence (NICE)",
    url: "https://www.nice.org.uk/guidance/ng50",
    version: "Published 6 July 2016, last updated 8 September 2023",
    checked: "2026-12-16",
    status: "read",
    note: "Diagnosis, Monitoring and Managing complications chapters read in full. Carvedilol and propranolol uses were off-label in September 2023.",
  },
  textbook: {
    id: "physiology-text",
    title: "Physiology and pathology textbook (edition to be chosen by the editor)",
    issuer: "To be confirmed",
    url: "",
    status: "textbook-verification-pending",
    note: "Mechanism steps are standard teaching that has not yet been checked against a named source. Treat as unverified.",
  },
} satisfies Record<string, Source>;
