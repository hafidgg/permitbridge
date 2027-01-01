import Link from "next/link";
import { ReportErrorLink } from "@/components/content/ReportErrorLink";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { getSourceByUrl } from "@/lib/knowledge-base/transfer-rule-data";
import { formatDate, formatUsd } from "@/lib/utils";
import type { ProfessionStateFacts, VerifiedField } from "@/types/knowledge-base";

/**
 * Phase 2D.4.2 (Colorado) / Phase 2D.6.3 (generalized for Virginia) —
 * content for a single-state, tier-aware profession page. Deliberately
 * a standalone component (not a branch inside the main
 * [profession]/[transfer]/page.tsx JSX) so the RN pairwise page's own
 * markup is never touched by this addition.
 *
 * Journeyman and Master are rendered as two visually and structurally
 * SEPARATE sections — never a single merged "reciprocity" statement —
 * per the explicit Phase 2D.4.2 requirement that the two tiers must
 * stay clearly distinct on the page itself, not just in the underlying
 * data files.
 *
 * Phase 2D.6.3: the file/export name stays ColoradoElectricianContent
 * for backward compatibility (only one caller, the page component, and
 * changing it would be a needless extra diff), but the component itself
 * is now state-name-parameterized. The Colorado-specific hardcoded
 * "Qualifying States" badge list was removed rather than generalized:
 * Virginia's real, researched rule is rank-AND-state-specific (Kentucky
 * + West Virginia for both tiers, Maryland for Master only) and does not
 * fit a single flat badge list the way Colorado's uniform 14-state NERA
 * list did. The full, precise, tier-specific breakdown already lives in
 * each tier's reciprocityRules text (rendered via FieldRow below) —
 * removing the redundant, Colorado-only badge section keeps the
 * component honestly generic instead of silently wrong for Virginia.
 */

/** Shown only with a registered source; a secondary one only where allowed, and labelled (see /methodology). */
function isPublished(field: VerifiedField<unknown>, boardOnly = false): boolean {
  if (field.value === "Unknown") return false;
  const source = field.sourceUrl ? getSourceByUrl(field.sourceUrl) : undefined;
  if (!source) return false;
  // Figures that only a board source may support; a secondary source for one counts as not published.
  return !(boardOnly && source.authorityLevel === "supplementary");
}

type Row = { label: string; field: VerifiedField<unknown>; boardOnly?: boolean; usd?: boolean; note?: string };

function FieldRow({ label, field, boardOnly, usd, note }: Row) {
  // Unpublished fields are listed once per tier ("Not found on the board's pages: ..."), not as rows.
  if (!isPublished(field, boardOnly)) return null;
  const source = getSourceByUrl(field.sourceUrl!)!;
  const displayValue =
    usd && typeof field.value === "number"
      ? formatUsd(field.value)
      : typeof field.value === "boolean"
        ? (field.value ? "Yes" : "No")
        : typeof field.value === "object"
          ? JSON.stringify(field.value)
          : String(field.value);
  return (
    <div className="flex flex-col gap-1 border-b border-border py-3 last:border-0">
      <div className="flex items-start justify-between gap-4">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-right text-sm">{displayValue}</span>
      </div>
      {note && <p className="text-xs text-muted-foreground">&ldquo;{note}&rdquo;</p>}
      <a href={field.sourceUrl!} target="_blank" rel="noopener noreferrer nofollow" className="self-end text-xs text-primary hover:underline">
        Source: {source.agencyName} ↗{source.authorityLevel === "supplementary" ? " (Secondary Source)" : ""}
      </a>
    </div>
  );
}

/** Badge text for a tier whose reciprocityRules is needs_review, where the board's own list can be named. */
const UNRESOLVED_BADGES: Record<string, string> = {
  "arkansas-master": "Board lists Iowa, Oregon, Texas; its note is unresolved",
};

/** Utah decides by endorsement map; the agreement with Oregon is a separate arrangement, so both are named. */
const ENDORSEMENT_STATES: Record<string, { badge: string; agreementLabel: string }> = {
  utah: { badge: "Endorsement by map; separate Oregon agreement", agreementLabel: "Agreement with Oregon" },
};

function TierSection({ tier, facts }: { tier: string; facts: ProfessionStateFacts }) {
  const tierLabel = tier === "journeyman" ? "Journeyman Electrician" : "Master Electrician";
  const reciprocityAllowed = facts.reciprocityRules.value !== "Unknown" && !String(facts.reciprocityRules.value).toLowerCase().includes("may not be granted by reciprocity");
  const badgeVariant: "success" | "destructive" = reciprocityAllowed ? "success" : "destructive";
  const endorsement = ENDORSEMENT_STATES[facts.state];
  const rows: Row[] = [
    ...(endorsement ? [{ label: "Endorsement", field: facts.endorsementRules }] : []),
    { label: endorsement?.agreementLabel ?? "Reciprocity Rules", field: facts.reciprocityRules },
    { label: "Licensing Board", field: facts.licensingBoard },
    { label: "Exam Requirement", field: facts.requiredExams, boardOnly: true },
    { label: "Experience Requirement", field: facts.requiredExperience, boardOnly: true },
    {
      label: facts.endorsementFeeLabel ?? "Application Fee",
      field: facts.endorsementFeeUsd,
      boardOnly: true,
      usd: true,
      note: facts.endorsementFeeNote,
    },
    { label: "Processing Time", field: facts.processingTime, boardOnly: true },
  ];
  // ULR is omitted entirely when Unknown (it reads as if it might apply), so it's not in the unpublished list either.
  if (facts.universalLicenseRecognitionStatus.value !== "Unknown") {
    rows.push({ label: "Universal License Recognition", field: facts.universalLicenseRecognitionStatus });
  }
  const heldKeys = new Set(facts.heldFields ?? []);
  const isHeld = (field: VerifiedField<unknown>) => Object.entries(facts).some(([k, v]) => v === field && heldKeys.has(k));
  const unpublished = rows.filter((r) => !isPublished(r.field, r.boardOnly) && !isHeld(r.field)).map((r) => r.label);
  const heldLabels = rows.filter((r) => isHeld(r.field)).map((r) => r.label);

  return (
    <section className="mt-10">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-2xl font-bold tracking-tight">{tierLabel}</h2>
        {/* No badge when the reciprocity field isn't shown (unknown or held): "NOT Available" would be a claim we can't make. */}
        {facts.reciprocityRules.value !== "Unknown" && (
          facts.reciprocityRules.status === "needs_review" ? (
            <Badge variant="outline">{UNRESOLVED_BADGES[`${facts.state}-${tier}`] ?? "Board lists reciprocity; its note is unresolved"}</Badge>
          ) : (
            <Badge variant={badgeVariant}>{endorsement?.badge ?? (reciprocityAllowed ? "Reciprocity Available" : "Reciprocity NOT Available")}</Badge>
          )
        )}
      </div>
      <div className="mt-4 rounded-xl border border-border px-6">
        {rows.map((r) => (
          <FieldRow key={r.label} {...r} />
        ))}
      </div>
      {unpublished.length > 0 && <p className="mt-3 text-sm text-muted-foreground">Not found on the board's pages: {unpublished.join(", ")}.</p>}
      {heldLabels.length > 0 && (
        <p className="mt-2 text-sm text-muted-foreground">Not shown until we can re-check them against the board&apos;s own page: {heldLabels.join(", ")}.</p>
      )}
    </section>
  );
}

function toTitleCase(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function ColoradoElectricianContent({
  state,
  tiers,
  otherStates,
  children,
}: {
  state: string;
  tiers: Array<{ tier: string; facts: ProfessionStateFacts }>;
  otherStates: Array<{ profession: string; slug: string }>;
  /** State-specific sections rendered after the tier sections. */
  children?: ReactNode;
}) {
  const stateName = toTitleCase(state);
  const journeyman = tiers.find((t) => t.tier === "journeyman")!;
  const master = tiers.find((t) => t.tier === "master")!;
  const latestVerifiedAt = tiers
    .flatMap((t) => Object.values(t.facts).filter((v): v is VerifiedField<unknown> => !!v && typeof v === "object" && "verifiedAt" in v))
    .map((f) => f.verifiedAt)
    .filter((d): d is string => !!d)
    .sort()
    .at(-1);
  const boardUrl = journeyman.facts.reciprocityRules?.sourceUrl ?? master.facts.reciprocityRules?.sourceUrl;
  const board = boardUrl ? getSourceByUrl(boardUrl) : undefined;

  return (
    <div className="container max-w-4xl pb-16">
      <div className="mt-4">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{stateName} Electrician License Reciprocity</h1>
        <p className="mt-1 text-lg text-muted-foreground">By License Tier — Journeyman and Master are genuinely different</p>
        {latestVerifiedAt && <p className="mt-4 text-xs text-muted-foreground">Last researched {formatDate(latestVerifiedAt)}</p>}
        <ReportErrorLink title={`${stateName} Electrician License Reciprocity`} path={`/electrician/${state}`} />
      </div>

      <div className="mt-6 rounded-lg border border-border bg-muted/30 p-4 text-sm">
        <p className="font-semibold">{stateName} treats these two license tiers differently — read each section below carefully.</p>
        <p className="mt-1 text-muted-foreground">
          The reciprocity rules for Journeyman and Master electricians are separately sourced and may cover different qualifying states. See each
          section below for the full, separately-sourced details.
        </p>
        {board && (
          <p className="mt-2 text-muted-foreground">
            Independent reference, not legal advice. Confirm with the{" "}
            <a href={board.website} target="_blank" rel="noopener noreferrer nofollow" className="text-primary hover:underline">
              {board.agencyName}
            </a>{" "}
            before applying.
          </p>
        )}
      </div>

      <TierSection tier="journeyman" facts={journeyman.facts} />
      <TierSection tier="master" facts={master.facts} />
      {children}

      <section className="mt-10">
        <h2 className="mb-4 text-lg font-bold">Explore Further</h2>
        <div className="flex flex-wrap gap-3 text-sm">
          <Link href="/profession/electrician" className="rounded-full border border-border px-4 py-2 hover:bg-muted">
            All Electrician Info
          </Link>
        </div>
        {otherStates.length > 0 && (
          <div className="mt-4">
            <p className="mb-2 text-sm font-medium text-muted-foreground">Other electrician reciprocity states:</p>
            <div className="flex flex-wrap gap-3 text-sm">
              {otherStates.map((s) => (
                <Link key={s.slug} href={`/${s.profession}/${s.slug}`} className="text-primary hover:underline">
                  {toTitleCase(s.slug)}
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
