/**
 * Guide summaries (content/guides/*.md holds the bodies). Plain data with no
 * "server-only" import, so scripts outside the react-server condition
 * (scripts/guide-links.ts, run by postbuild) can read it. lib/data.ts re-exports it.
 */
import type { GuideSummary } from "@/types";

export function getAllGuides(): GuideSummary[] {
  return [
    {
      slug: "reciprocity-vs-endorsement-vs-comity",
      title: "Reciprocity vs. Endorsement vs. Comity: What's the Real Difference?",
      description:
        "The three pathways regulators use to recognize an out-of-state license are not interchangeable. Here's what actually differs and why it matters for your application.",
      category: "Fundamentals",
      publishedAt: "2026-04-02",
      updatedAt: "2026-10-23",
      readingMinutes: 3,
    },
    {
      slug: "how-to-request-license-verification",
      title: "How to Request License Verification From Your Home State",
      description:
        "Nearly every interstate license transfer starts with a verification request. A step-by-step walkthrough of how to request one without delays.",
      category: "How-To",
      publishedAt: "2026-05-18",
      updatedAt: "2026-10-22",
      readingMinutes: 2,
    },
    {
      slug: NURSE_TRANSFER_GUIDE_SLUG,
      title: "How to Transfer a Nursing License to Another State",
      description:
        "Compact or endorsement? How RN license transfers actually work between US states — the NLC 60-day rule, Nursys verification, and where state rules genuinely differ.",
      category: "How-To",
      publishedAt: "2026-10-01",
      updatedAt: "2026-11-20",
      readingMinutes: 4,
      searchKeywords: ["nurse", "registered nurse", "RN", "Nurse Licensure Compact", "NLC", "Nursys", "endorsement"],
    },
    {
      slug: "california-plumbing-license-c36",
      title: "California Plumbing License (C-36): Experience, Exams, Fees and Reciprocity",
      metaTitle: "California C-36 Plumbing License: Experience, Exams & Fees",
      description:
        "CSLB C-36 plumbing contractor license: four years within the last ten, trade and/or business and law exams, $450 application fee, $200 sole owner initial fee.",
      category: "State Guide",
      publishedAt: "2026-10-30",
      updatedAt: "2026-12-28",
      readingMinutes: 7,
      searchKeywords: ["plumber", "plumbing", "California", "CSLB", "C-36", "contractor license", "reciprocity"],
      linkedFrom: ["/profession/plumber", "/plumber/california", "/state/california"],
    },
    {
      slug: "texas-plumbing-license-tsbpe",
      title: "Texas Plumbing Licenses (TSBPE): License Types and Applying From Another State",
      metaTitle: "Texas Plumbing License (TSBPE): Out-of-State Exam & Types",
      description:
        "TSBPE out-of-state exam: license held two years, $40 for Journeyman or $25 for Master, fingerprints, Pearson VUE, license types and the Louisiana agreement.",
      category: "State Guide",
      publishedAt: "2026-10-30",
      updatedAt: "2026-10-30",
      readingMinutes: 5,
      searchKeywords: ["plumber", "plumbing", "Texas", "TSBPE", "journeyman", "master plumber", "out-of-state"],
      linkedFrom: ["/profession/plumber", "/plumber/texas"],
    },
    {
      slug: "journeyman-electrician-license-reciprocity",
      title: "Electrician License Reciprocity by State: 8 States Compared",
      metaTitle: "Electrician License Reciprocity by State: Journeyman, Master",
      description:
        "Which out-of-state journeyman and master electrician licenses CO, VA, TX, AR, MN, UT, WY and IA accept, with exam, experience, form and fee details by state.",
      category: "Fundamentals",
      publishedAt: "2026-10-30",
      updatedAt: "2026-12-20",
      readingMinutes: 10,
      searchKeywords: [
        "electrician",
        "journeyman",
        "journeyworker",
        "master electrician",
        "reciprocity",
        "endorsement",
        "Colorado",
        "Virginia",
        "Texas",
        "Arkansas",
        "Minnesota",
        "Utah",
        "Wyoming",
        "Iowa",
      ],
      linkedFrom: [
        "/profession/electrician",
        "/electrician/colorado",
        "/electrician/virginia",
        "/electrician/texas",
        "/electrician/arkansas",
        "/electrician/minnesota",
        "/electrician/utah",
        "/electrician/wyoming",
        "/electrician/iowa",
      ],
    },
    {
      slug: "hvac-license-reciprocity-by-state",
      title: "HVAC License Reciprocity by State: TX, CA, FL, OH Compared",
      description:
        "Texas ACR reciprocity names Georgia and South Carolina, CSLB maps Arizona and Nevada classes to C-20, Florida has CILB 10 endorsement, and seven Ohio forms.",
      category: "Fundamentals",
      publishedAt: "2026-10-30",
      updatedAt: "2026-12-05",
      readingMinutes: 9,
      searchKeywords: ["HVAC", "air conditioning", "ACR", "C-20", "reciprocity", "CILB", "endorsement"],
      linkedFrom: [
        "/profession/hvac-technician",
        "/hvac-technician/california",
        "/hvac-technician/florida",
        "/hvac-technician/ohio",
        "/hvac-technician/texas",
      ],
    },
    {
      slug: "ohio-ocilb-reciprocity-agreements",
      title: "Ohio OCILB Reciprocity Agreements: What Each State's Form Says",
      description:
        "What OCILB's reciprocity applications for nine states say: who can apply, which trades each form lists, the $500,000 insurance rule and the $25 per-trade fee.",
      category: "State Guide",
      publishedAt: "2026-11-20",
      updatedAt: "2026-11-20",
      readingMinutes: 5,
      searchKeywords: ["Ohio", "OCILB", "reciprocity", "electrical", "HVAC", "plumbing", "hydronics", "refrigeration"],
      linkedFrom: ["/profession/hvac-technician", "/profession/plumber", "/profession/electrician", "/hvac-technician/ohio", "/plumber/ohio"],
    },
    {
      slug: "texas-rn-license-by-endorsement",
      title: "Texas RN License by Endorsement: Steps, Fees and Compact",
      description:
        "How to get a Texas RN license from another state: endorsement, the 60-day compact rule, Nursys verification, fingerprints, the jurisprudence exam and fees.",
      category: "State Guide",
      publishedAt: "2026-11-20",
      updatedAt: "2026-12-17",
      readingMinutes: 10,
      searchKeywords: ["nurse", "registered nurse", "RN", "Texas", "BON", "endorsement", "NJE", "Nursys", "compact", "multistate", "fingerprints", "temporary license"],
      linkedFrom: ["/profession/nurse", "/state/texas", "/registered-nurse/texas-to-california", "/registered-nurse/texas-to-florida"],
    },
    {
      slug: "florida-rn-endorsement-vs-multistate-upgrade",
      title: "Florida RN License: MOBILE Endorsement vs. Multi-state Upgrade",
      description:
        "Florida Board of Nursing's two applications compared: MOBILE Endorsement for nurses licensed elsewhere and the Multi-state Upgrade for current Florida licensees.",
      category: "State Guide",
      publishedAt: "2026-11-20",
      updatedAt: "2026-11-20",
      readingMinutes: 4,
      searchKeywords: ["nurse", "registered nurse", "RN", "Florida", "endorsement", "MOBILE", "multistate", "compact"],
      linkedFrom: ["/profession/nurse", "/registered-nurse/california-to-florida", "/registered-nurse/texas-to-florida"],
    },
    {
      slug: "iowa-electrical-license-out-of-state",
      title: "Iowa Electrical License for Out-of-State Electricians: Agreements, Rules and Fees",
      metaTitle: "Iowa Electrical License for Out-of-State Electricians",
      description:
        "Iowa Electrical Examining Board: 13 reciprocal agreements, rule 481—401 conditions including 16,000 hours or apprenticeship, the testing route and fees.",
      category: "State Guide",
      publishedAt: "2026-11-20",
      updatedAt: "2026-11-20",
      readingMinutes: 5,
      searchKeywords: ["electrician", "Iowa", "DIAL", "journeyman", "master", "reciprocity", "Electrical Examining Board"],
      linkedFrom: ["/profession/electrician", "/electrician/iowa"],
    },
    {
      slug: "illinois-rn-license-by-endorsement",
      title: "Illinois RN License by Endorsement: What IDFPR's Application Requires",
      description:
        "IDFPR endorsement for RNs licensed elsewhere: $50 fee, six-month temporary permit, Nursys verification, 60-day fingerprint window, three-year application limit.",
      category: "State Guide",
      publishedAt: "2026-11-20",
      updatedAt: "2026-11-20",
      readingMinutes: 4,
      searchKeywords: ["nurse", "registered nurse", "RN", "Illinois", "IDFPR", "endorsement", "temporary permit", "Nursys"],
      linkedFrom: ["/profession/nurse", "/registered-nurse/georgia-to-illinois"],
    },
    {
      slug: "california-rn-license-by-endorsement",
      title: "California RN License by Endorsement: What the BRN's Application Requires",
      metaTitle: "California RN License by Endorsement: BRN Fees and Steps",
      description:
        "California BRN endorsement for RNs licensed in another state: $350 fee, $100 six-month temporary license, Live Scan or FD-258 fingerprints and Nursys.",
      category: "State Guide",
      publishedAt: "2026-12-09",
      updatedAt: "2026-12-09",
      readingMinutes: 5,
      searchKeywords: ["nurse", "registered nurse", "RN", "California", "BRN", "endorsement", "temporary license", "Nursys", "1410.5"],
      linkedFrom: [
        "/profession/nurse",
        "/registered-nurse/texas-to-california",
        "/registered-nurse/new-york-to-california",
        "/registered-nurse/california-to-new-york",
        "/registered-nurse/california-to-florida",
      ],
    },
    {
      slug: "new-york-rn-license-by-endorsement",
      title: "New York RN License by Endorsement: Forms, Fees and Steps",
      description:
        "How to get a New York RN license from another state: NYSED Forms 1 to 3, the $143 fee, Nursys verification, and infection control and child abuse coursework.",
      category: "State Guide",
      publishedAt: "2026-12-22",
      updatedAt: "2026-12-22",
      readingMinutes: 8,
      searchKeywords: ["nurse", "registered nurse", "RN", "New York", "NYSED", "Office of the Professions", "endorsement", "Nursys", "infection control", "child abuse reporting", "BSN in 10"],
      linkedFrom: ["/profession/nurse", "/state/new-york", "/registered-nurse/california-to-new-york", "/registered-nurse/new-york-to-california"],
    },
    {
      slug: "pennsylvania-rn-license-by-endorsement",
      title: "Pennsylvania RN License by Endorsement: Steps and Fees",
      description:
        "How to get a Pennsylvania RN license by endorsement: who can apply, what to send, fees, FBI fingerprints, child abuse training and the 60-day rule for movers.",
      category: "State Guide",
      publishedAt: "2026-12-24",
      updatedAt: "2026-12-24",
      readingMinutes: 12,
      searchKeywords: ["nurse", "registered nurse", "RN", "Pennsylvania", "State Board of Nursing", "PALS", "endorsement", "Nurse Licensure Compact", "NLC", "Nursys", "IdentoGO", "temporary practice permit", "Act 31", "Act 41"],
      linkedFrom: ["/profession/nurse"],
    },
    {
      slug: "plumbing-license-reciprocity-by-state",
      title: "Plumbing License Reciprocity by State: CA, TX, FL, OH",
      description:
        "What CSLB, TSBPE, Florida's CILB and Ohio's OCILB publish for out-of-state plumbers: Arizona classes mapped to C-36, Louisiana, Option C, five Ohio forms.",
      category: "Fundamentals",
      publishedAt: "2026-12-05",
      updatedAt: "2026-12-05",
      readingMinutes: 9,
      searchKeywords: ["plumber", "plumbing", "reciprocity", "transfer", "CSLB", "C-36", "TSBPE", "Louisiana", "CILB", "OCILB", "out-of-state"],
      linkedFrom: ["/profession/plumber", "/plumber/california", "/plumber/florida", "/plumber/ohio", "/plumber/texas"],
    },
    {
      slug: "florida-cilb-option-c-10-year-endorsement",
      title: "Florida Plumbing & HVAC Reciprocity: CILB Option C",
      description:
        "Florida's CILB 32 reciprocity form has no plumbing or air-conditioning category. CILB 10 Option C: a license held 10 years, active within 2, and a $350 fee.",
      category: "State Guide",
      publishedAt: "2026-12-05",
      updatedAt: "2026-12-05",
      readingMinutes: 6,
      searchKeywords: ["Florida", "CILB", "endorsement", "Option C", "10 years", "HVAC", "air conditioning", "plumbing", "reciprocity"],
      linkedFrom: ["/hvac-technician/florida", "/plumber/florida"],
    },
  ];
}

export const NURSE_TRANSFER_GUIDE_SLUG = "how-to-transfer-a-nursing-license-to-another-state";

export function getGuideBySlug(slug: string): GuideSummary | undefined {
  return getAllGuides().find((g) => g.slug === slug);
}

/** Guides that list `pagePath` (e.g. "/plumber/texas") in their linkedFrom. */
export function getGuidesLinkedFrom(pagePath: string): GuideSummary[] {
  return getAllGuides().filter((g) => g.linkedFrom?.includes(pagePath));
}
