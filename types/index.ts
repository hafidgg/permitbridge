/**
 * Core domain types for PermitBridge.
 * These mirror the shape of the JSON files in /data so the data layer
 * can be swapped for a real database later without touching the UI.
 */

export type PathwayType = "reciprocity" | "endorsement" | "comity" | "compact" | "none";

export interface ProfessionSummary {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  icon: string;
  description: string;
  /** Meta description only (<title>/meta tags). Falls back to description. */
  metaDescription?: string;
}

export interface Profession extends ProfessionSummary {
  longDescription: string;
  /**
   * UNSOURCED generator output (scripts/generate-transfers.ts). Do not render
   * on any public surface; scripts/check-built-output.ts fails the build if it
   * appears.
   */
  averageTransferDays: [number, number];
  hasNationalCompact: boolean;
  compactName?: string;
  /**
   * UNSOURCED generator output (scripts/generate-transfers.ts). Do not render
   * on any public surface; scripts/check-built-output.ts fails the build if it
   * appears.
   */
  compactStates?: string[];
  commonExam?: string;
  commonExamAcceptedStates?: string[];
  faqs: FAQ[];
  relatedProfessions: string[];
  updatedAt: string;
  /** Optional pipeline provenance — see TransferRule for the same pattern. */
  sourceUrl?: string;
  verifiedAt?: string;
}

export interface StateSummary {
  slug: string;
  name: string;
  abbreviation: string;
  region: "West" | "Midwest" | "South" | "Northeast";
}

export interface State extends StateSummary {
  licensingAuthorityNote: string;
  isUlrState: boolean;
  ulrEnactedYear?: number;
  populationRank: number;
  faqs: FAQ[];
  updatedAt: string;
  /** Optional pipeline provenance — see TransferRule for the same pattern. */
  sourceUrl?: string;
  verifiedAt?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface TransferRule {
  profession: string;
  fromState: string;
  toState: string;
  pathway: PathwayType;
  pathwayLabel: string;
  examRequired: boolean;
  examName?: string;
  additionalHoursRequired: number;
  /**
   * The single state fee a source states for this route. null when no source states one figure (e.g. several
   * separately listed fees): never store or render a total we computed ourselves. Pages omit the fee when null.
   */
  feeUsd: number | null;
  /**
   * Registered source whose raw text states feeUsd, when it isn't the record's own sourceUrl (e.g. the board's fee
   * page while sourceUrl is its reciprocity page). Pages link the fee to it.
   */
  feeSourceUrl?: string;
  /**
   * Further registered sources the steps rely on (e.g. a fee schedule for amounts quoted in the steps), rendered
   * under the steps as "{supports}: {citation} ↗". Each must resolve to a registered source or it is not rendered.
   */
  supportingSources?: Array<{ sourceUrl: string; supports: string; citation: string }>;
  estimatedProcessingDays: [number, number];
  minimumYearsLicensed: number;
  /**
   * Years of qualifying work experience the destination requires (e.g. CSLB's four years of journey-level experience,
   * TDLR's 48 months), when that is the requirement rather than years of holding a license. Rendered as
   * "Minimum years of experience"; never put an experience requirement in minimumYearsLicensed.
   */
  minimumYearsExperience?: number;
  /**
   * When the route needs no prior license, a sourced description of what it needs instead (e.g. the apprentice
   * route's supervised hours). Rendered as "Prior license required: {label}" in place of a bare
   * "Minimum years licensed: None"; ignored when minimumYearsExperience is set.
   */
  priorLicenseLabel?: string;
  /**
   * UNSOURCED generator output (scripts/generate-transfers.ts). Do not render
   * on any public surface; scripts/check-built-output.ts fails the build if it
   * appears.
   */
  difficultyScore: number;
  /**
   * UNSOURCED generator output (scripts/generate-transfers.ts). Do not render
   * on any public surface; scripts/check-built-output.ts fails the build if it
   * appears.
   */
  portabilityScore: number;
  steps: string[];
  notes: string;
  officialSourceName: string;
  updatedAt: string;
  /**
   * Optional provenance metadata, populated only for fields that were
   * confirmed by the data pipeline against a live official source rather
   * than computed by the default rule engine. Entirely optional and never
   * read by any page/component — safe to ignore.
   */
  sourceUrl?: string;
  verifiedAt?: string;
  confidence?: number;
  /**
   * True only when estimatedProcessingDays is stated by the official source
   * itself. Absent/false = the generator's default range, which must never be
   * rendered as fact (render via formatProcessingTime()).
   */
  processingDaysSourced?: boolean;
  /**
   * Set to a written reason to pull a sourced page out of the index while its
   * content is being corrected. isTradeTransferPublishable() fails on it.
   */
  indexingHold?: string;
  /** Internal path of a page that covers this content more completely; rendered as a prominent link. */
  seeAlsoPath?: { path: string; label: string };
  /**
   * Set on an UNPUBLISHED pair that was researched but is blocked on a legal
   * question only the board can answer: which board, and the question. Lets
   * summaries say "pending an official answer" instead of "not yet researched".
   */
  pendingBoardAnswer?: { board: string; question: string };
  /**
   * A consolidated pair's row on its destination summary page: what applies to this origin, and any
   * origin-only fact or open question. Written from the record's own steps; replaces its origin-named
   * and needs_review steps there (the steps stay as the research record).
   */
  originRow?: { applies: string; note: string | null; /** The registered documents the row's text comes from. */ sourceUrls: string[] };
}

export interface GuideSummary {
  slug: string;
  title: string;
  /** <title> only (<=60 chars). H1, breadcrumbs, feed, llms.txt and search keep `title`. */
  metaTitle?: string;
  description: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  /** Extra search-index terms the title doesn't contain (e.g. "RN" for a nursing guide). */
  searchKeywords?: string[];
  /** Site paths that show a link to this guide (profession hubs, trade and electrician state pages). */
  linkedFrom?: string[];
}

export interface SearchDocument {
  type: "profession" | "state" | "transfer" | "guide";
  title: string;
  description: string;
  url: string;
  keywords: string[];
}
