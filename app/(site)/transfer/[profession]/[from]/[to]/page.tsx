import Link from "next/link";
import { isTradeTransferPublishable } from "@/lib/knowledge-base/trade-transfer-gate";
import { getSourceByUrl } from "@/lib/knowledge-base/transfer-rule-data";
import { getTransferPageRules } from "@/lib/publishable-transfers";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isKnownTransfer } from "@/lib/route-params";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FAQSection } from "@/components/home/FAQ";
import { TransferFactsCard } from "@/components/transfer/TransferFactsCard";
import { StepsList } from "@/components/transfer/StepsList";
import { OtherStatesTable } from "@/components/transfer/OtherStatesTable";
import { Badge } from "@/components/ui/badge";
import { article, formatDate, inSentence } from "@/lib/utils";
import {
  getAllStates,
  getAllTransferRules,
  getProfessionBySlug,
  getStateBySlug,
  getTransferRule,
  getTransferRulesForProfession,
} from "@/lib/data";
import { buildMetadata, articleJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ReportErrorLink } from "@/components/content/ReportErrorLink";
import { PairNotesSection } from "@/components/content/PairNotesSection";
import { getPairNotes } from "@/lib/pair-notes";
import { transferMetaDescription } from "@/lib/transfer-meta";

interface TransferParams {
  profession: string;
  from: string;
  to: string;
}

// Only publishable pairs. Unpublishable ones return 410 from middleware.ts
// (list generated from the same gate by scripts/generate-gone-paths.ts);
// consolidated ones 308 to their summary page (next.config.mjs).
export function generateStaticParams(): TransferParams[] {
  return getTransferPageRules().map((r) => ({ profession: r.profession, from: r.fromState, to: r.toState }));
}

function loadPageData(params: TransferParams) {
  const profession = getProfessionBySlug(params.profession);
  const from = getStateBySlug(params.from);
  const to = getStateBySlug(params.to);
  if (!profession || !from || !to) return null;
  const rule = getTransferRule(params.profession, params.from, params.to);
  if (!rule) return null;
  return { profession, from, to, rule };
}

export async function generateMetadata({ params }: { params: Promise<TransferParams> }): Promise<Metadata> {
  const resolvedParams = await params;
  // Unknown params: no data/ lookup (it reads from disk at request time); the not-found page sets its own metadata.
  if (!isKnownTransfer(resolvedParams.profession, resolvedParams.from, resolvedParams.to)) return {};
  const data = loadPageData(resolvedParams);
  if (!data) return {};
  const { profession, from, to, rule } = data;
  return buildMetadata({
    title: `${profession.shortName} License: Transfer From ${from.name} to ${to.name}`,
    description: transferMetaDescription({
      profession: profession.slug,
      professionShortName: profession.shortName,
      fromSlug: from.slug,
      toSlug: to.slug,
      fromName: from.name,
      toName: to.name,
      pathwayLabel: rule.pathwayLabel,
      examRequired: rule.examRequired,
      feeUsd: rule.feeUsd,
      officialSourceName: rule.officialSourceName,
    }),
    path: `/transfer/${profession.slug}/${from.slug}/${to.slug}`,
    // Content-trust hardening: only pages whose sourceUrl is a registered,
    // authoritative, jurisdiction-matched SourceRecord are indexable — see
    // isTradeTransferPublishable(). Others stay reachable via direct
    // link/navigation but aren't presented to search as an authoritative
    // answer. Mirrors the sitemap's own filter (app/sitemap.ts).
    noIndex: !isTradeTransferPublishable(rule, getSourceByUrl).publishable,
  });
}

export default async function TransferPage({ params }: { params: Promise<TransferParams> }) {
  const resolvedParams = await params;
  if (!isKnownTransfer(resolvedParams.profession, resolvedParams.from, resolvedParams.to)) notFound();
  const data = loadPageData(resolvedParams);
  if (!data) notFound();
  const { profession, from, to, rule } = data;

  const professionRules = getTransferRulesForProfession(profession.slug);
  const otherDestinations = getAllStates()
    .filter((s) => s.slug !== from.slug && s.slug !== to.slug)
    .map((s) => ({ state: s, rule: professionRules.find((r) => r.fromState === from.slug && r.toState === s.slug)! }))
    // Only pairs that pass the publish gate: an unsourced pair's generator
    // pathway/exam/score must not appear as fact on another page.
    .filter((row) => row.rule && isTradeTransferPublishable(row.rule, getSourceByUrl).publishable);

  const pairNotes = getPairNotes(profession.slug, from.slug, to.slug);
  // Unregistered sources never render.
  const supportingSources = (rule.supportingSources ?? []).filter((s) => getSourceByUrl(s.sourceUrl));
  const pageFaqs = [
    {
      question: `Can I transfer my ${inSentence(profession.shortName)} license from ${from.name} to ${to.name}?`,
      // The pathway label is a title-case label, not a sentence fragment: quote it whole, never lowercased.
      answer: `The ${to.name} board's route for a ${from.name} license: ${rule.pathwayLabel}. ${rule.examRequired ? `You will need to pass ${rule.examName ?? "a state exam"}.` : "No exam is required on this route."} ${rule.processingDaysSourced ? `Processing typically takes ${rule.estimatedProcessingDays[0]}-${rule.estimatedProcessingDays[1]} days.` : "The licensing board does not publish a processing time."}`,
    },
    // No single sourced figure (feeUsd null): no cost FAQ, rather than a total we computed.
    ...(rule.feeUsd !== null
      ? [
          {
            question: `How much does it cost to transfer ${article(profession.shortName)} ${inSentence(profession.shortName)} license to ${to.name}?`,
            answer: `$${rule.feeUsd} in ${to.name} state fees is recorded for this route.`,
          },
        ]
      : []),
    ...profession.faqs.slice(0, 1),
  ];

  return (
    <div>
      <Breadcrumbs
        items={[
          { name: "Professions", url: "/professions" },
          { name: profession.shortName, url: `/profession/${profession.slug}` },
          { name: `${from.abbreviation} → ${to.abbreviation}`, url: `/transfer/${profession.slug}/${from.slug}/${to.slug}` },
        ]}
      />
      <JsonLd
        data={articleJsonLd({
          title: `${profession.shortName} License: Transfer From ${from.name} to ${to.name}`,
          // rule.notes is the internal research record (correction history, extraction notes), not public copy.
          description: `What it takes for a licensed ${inSentence(profession.shortName)} in ${from.name} to become licensed in ${to.name}. Route: ${rule.pathwayLabel}.`,
          path: `/transfer/${profession.slug}/${from.slug}/${to.slug}`,
          publishedAt: rule.updatedAt,
          updatedAt: rule.updatedAt,
        })}
      />

      <div className="container pb-16">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          {profession.shortName} License: {from.name} → {to.name}
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          A step-by-step breakdown of what it takes for a licensed {inSentence(profession.shortName)} in {from.name} to become licensed in{" "}
          {to.name}, based on the current rules of the {to.name} board.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge variant="outline">{rule.pathwayLabel}</Badge>
          {rule.sourceUrl ? (
            <a href={rule.sourceUrl} target="_blank" rel="noopener noreferrer nofollow">
              <Badge variant="outline" className="hover:bg-muted">
                Source: {rule.officialSourceName} ↗
              </Badge>
            </a>
          ) : (
            <Badge variant="outline" className="border-amber-500/50 text-amber-700 dark:text-amber-400">
              Estimated — pending official source verification
            </Badge>
          )}
          <Badge variant="outline">Updated {formatDate(rule.updatedAt)}</Badge>
        </div>
        <ReportErrorLink
          title={`${profession.shortName} License: Transfer From ${from.name} to ${to.name}`}
          path={`/transfer/${profession.slug}/${from.slug}/${to.slug}`}
          className="mt-3"
        />
        {!rule.sourceUrl && (
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
            The figures on this page are current best estimates and have not yet been individually confirmed against an
            official {to.name} licensing source. Always verify exact fees, exam requirements, and processing times directly
            with {to.name}&apos;s licensing authority before relying on them.
          </p>
        )}

        {rule.seeAlsoPath && (
          <p className="mt-8 rounded-lg border border-border bg-muted/30 p-4 text-sm">
            <strong>Start here instead:</strong>{" "}
            <Link href={rule.seeAlsoPath.path} className="font-medium underline underline-offset-4">
              {rule.seeAlsoPath.label}
            </Link>
          </p>
        )}

        <div className="mt-8">
          <TransferFactsCard rule={rule} feeSource={rule.feeSourceUrl ? getSourceByUrl(rule.feeSourceUrl) : undefined} />
          {rule.sourceUrl && (
            <p className="mt-3 text-sm text-muted-foreground">
              Independent reference, not legal advice. Confirm with the{" "}
              <a href={rule.sourceUrl} target="_blank" rel="noopener noreferrer nofollow" className="text-primary hover:underline">
                {getSourceByUrl(rule.sourceUrl)?.agencyName ?? rule.officialSourceName}
              </a>{" "}
              before applying.
            </p>
          )}
        </div>

        <section className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="mb-6 text-2xl font-bold tracking-tight">Step-by-Step Process</h2>
            <StepsList steps={rule.steps} />
            {supportingSources.length > 0 && (
              <ul className="mt-6 space-y-1 text-sm text-muted-foreground">
                {supportingSources.map(({ supports, citation, sourceUrl }) => (
                  <li key={sourceUrl}>
                    {supports}:{" "}
                    <a href={sourceUrl} target="_blank" rel="noopener noreferrer nofollow" className="text-primary hover:underline">
                      {citation} ↗
                    </a>
                  </li>
                ))}
              </ul>
            )}

          </div>

          <aside className="rounded-lg border border-border p-6">
            <h3 className="mb-4 font-semibold">Quick Facts</h3>
            <dl className="space-y-3 text-sm">
              {rule.minimumYearsExperience ? (
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Minimum years of experience</dt>
                  <dd className="font-medium">{rule.minimumYearsExperience}</dd>
                </div>
              ) : rule.priorLicenseLabel ? (
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Prior license required</dt>
                  <dd className="text-right font-medium">{rule.priorLicenseLabel}</dd>
                </div>
              ) : (
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Minimum years licensed</dt>
                  <dd className="font-medium">{rule.minimumYearsLicensed || "None"}</dd>
                </div>
              )}
              {rule.pathway !== "none" && (
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Pathway type</dt>
                  <dd className="font-medium capitalize">{rule.pathway}</dd>
                </div>
              )}
            </dl>
          </aside>
        </section>

        {pairNotes && <PairNotesSection notes={pairNotes} />}

        {otherDestinations.length > 0 && (
          <section className="mt-16">
            <h2 className="mb-6 text-2xl font-bold tracking-tight">
              {profession.shortName} Transfers From {from.name} to Other States
            </h2>
            <OtherStatesTable rows={otherDestinations} professionSlug={profession.slug} originSlug={from.slug} direction="from" />
          </section>
        )}
      </div>

      <FAQSection faqs={pageFaqs} title="Frequently Asked Questions About This Transfer" />
    </div>
  );
}
