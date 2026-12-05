/**
 * Meta description for /transfer/[profession]/[from]/[to]. Pure, with no "server-only" import, so
 * scripts/knowledge-base/tests.ts can check lengths. Uses only the record's pathway label, exam flag,
 * fee and board name. Never the processing-day estimate (unsourced generator output) or
 * minimumYearsLicensed. Tries the longest wording first and keeps the first that fits 120-160 chars.
 */
import { inSentence } from "@/lib/utils";

/** Pairs whose facts match another pair's word for word, written by hand so the two do not repeat. */
const OVERRIDES: Record<string, string> = {
  "plumber/florida/texas":
    "Texas licenses only individual plumbers, and Florida's state plumbing license is a contractor certification, so there is no direct path. Exam required (TSBPE).",
};

const abbreviation = (board: string) => board.match(/\(([^)]+)\)/)?.[1] ?? board;

export function transferMetaDescription(x: {
  profession: string;
  professionShortName: string;
  fromSlug: string;
  toSlug: string;
  fromName: string;
  toName: string;
  pathwayLabel: string;
  examRequired: boolean;
  feeUsd: number | null;
  officialSourceName: string;
}): string {
  const override = OVERRIDES[`${x.profession}/${x.fromSlug}/${x.toSlug}`];
  if (override) return override;
  const [head = x.pathwayLabel, ...rest] = x.pathwayLabel.split(" — ");
  const tailFirst = (rest.join(" — ").split(/[,;]/)[0] ?? "").trim();
  const labels = [x.pathwayLabel, tailFirst ? `${head} — ${tailFirst}` : null, head].filter((l): l is string => !!l);
  const abbr = abbreviation(x.officialSourceName);
  const boards = [x.officialSourceName, `the ${x.toName} board (${abbr})`, abbr];
  const facts = `${x.examRequired ? "Exam required" : "No exam"}${x.feeUsd !== null ? `, $${x.feeUsd} fee` : ""}`;
  const variants = labels.flatMap((l) => boards.map((b) => `${x.fromName} to ${x.toName} ${inSentence(x.professionShortName)} license: ${l}. ${facts}, per ${b}.`));
  return variants.find((v) => v.length >= 120 && v.length <= 160) ?? variants.find((v) => v.length <= 160) ?? variants[variants.length - 1] ?? x.pathwayLabel;
}
