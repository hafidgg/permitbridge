/**
 * scripts/check-built-output.ts
 *
 * Fails (exit 1) if unsourced generator data reaches the built site (.next).
 * Runs in `postbuild`. Checks every prerendered page, RSC payload, sitemap and
 * llms.txt for:
 *   - each profession's averageTransferDays range ("14–60 days" etc.) and the
 *     old "Typical transfer" badge
 *   - the nurse compactStates list (any 10 consecutive names; shorter runs match
 *     ordinary alphabetical state lists, e.g. an electrician reciprocity list)
 *   - difficulty ratings and the Portability Score
 * These values are template defaults with no source (see types/index.ts).
 *
 * It also checks the visible text of every prerendered .html page (scripts
 * and styles stripped, so data keys in the RSC payload don't count) for
 * internal tokens that leaked into prose: "see endorsementRules"-style field
 * references, camelCase field names, snake_case enum values
 * ("compact_privilege"), raw true/false field values and unrendered markdown
 * ("**", "## ").
 *
 * The same visible text, plus <title> and meta descriptions, must not
 * lowercase a proper name mid-sentence (a state name, a CSLB code like
 * "c-36") or start a sentence in lowercase: both come from a title-case label
 * being lowercased into a template sentence.
 *
 * AdSense (see scripts/adsense-check.ts): the ownership meta tag is allowed and
 * must be on every page exactly once; AdSense scripts are not allowed anywhere.
 */
import fs from "node:fs";
import path from "node:path";
import { adScriptProblem, ownershipTagProblem } from "./adsense-check";
import { MIN_TRADE_SUMMARY_URLS } from "./sitemap-floor";

const APP = path.join(process.cwd(), ".next", "server", "app");
const professions = fs
  .readdirSync(path.join(process.cwd(), "data", "professions"))
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(fs.readFileSync(path.join(process.cwd(), "data", "professions", f), "utf-8")));

const forbidden: { label: string; re: RegExp }[] = [
  { label: "Typical transfer badge", re: /Typical transfer/ },
  { label: "difficulty rating", re: /Difficulty|difficultyScore|\b\d{1,2}\/10\b/ },
  { label: "Portability Score", re: /[Pp]ortability/ },
];
for (const p of professions) {
  const [a, b] = p.averageTransferDays as [number, number];
  forbidden.push({ label: `${p.slug} averageTransferDays`, re: new RegExp(`\\b${a}\\s?[–-]\\s?${b}\\s+days`) });
  const states: string[] = p.compactStates ?? [];
  for (let i = 0; i + 9 < states.length; i++) {
    const run = states.slice(i, i + 10).map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(",\\s*");
    forbidden.push({ label: `${p.slug} compactStates list`, re: new RegExp(run) });
  }
}

const visibleForbidden: { label: string; re: RegExp }[] = [
  { label: "field reference", re: /\bsee [a-z]+[A-Z]\w+/ },
  { label: "camelCase field name", re: /\b[a-z]+(?:[A-Z][a-z]+)+\b/ },
  { label: "snake_case enum", re: /\b[a-z]+(?:_[a-z]+)+\b/ },
  { label: "unrendered markdown", re: /\*\*|(?:^|\s)#{2,6} / },
  { label: "raw boolean value", re: /\b(?:Recognition|Membership|Status) (?:true|false)\b/ },
];

// All 50 states and DC, not just the ones in data/states: knowledge-base pages name others (2026-10-22: "georgia → illinois").
const stateNames: string[] = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "District of Columbia", "Florida",
  "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts",
  "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico",
  "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina",
  "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming",
];
visibleForbidden.push(
  // Leaked values from a broken template or cross-reference (2026-10-22: "((see undefined and the exam requirements))").
  { label: "leaked undefined/null value", re: /\bundefined\b|\[object Object\]|\bNaN\b/ },
  // A markdown table the guide renderer doesn't support shows as raw pipes.
  { label: "unrendered markdown table", re: /\|\s*-{3,}\s*\|/ },
  // Claims removed after a raw-text audit found them in no registered source (2026-10-22). They must not come back.
  {
    label: "claim removed as unsourced",
    re: /§\s?7065\.1|form 13A-1|\$25,000 (?:contractor'?s )?bond|some or all of the Texas requirements|unless TDLR waives|evaluated case by case|ORC 4740\.08|4796\.01 defines|Class A is unrestricted|about 10 business days|precondition to issuance of any class of individual electrical license/i,
  },
  // 2027-01: no board page we read names a "simplified compact application", and we can only say a fact was not found, not that it is unpublished.
  { label: "overclaim replaced 2027-01", re: /simplified compact application|not published by the board/i },
  // Research-process wording that belongs in notes, not on a page (file names, "this pass", "read here as", ...).
  {
    label: "research-process wording",
    re: /\b[a-z]+-(?:journeyman|master|to-[a-z-]+)\.json\b|\bread here as\b|could not be independently confirmed|\bthis (?:pass|session)\b|\bPhase \d[A-Z]?(?:\.\d+)*\b|flagged as an open question rather than/i,
  },
  // Not inside a slug, path or domain ("new-york", "/texas", "tsbpe.texas.gov").
  { label: "lowercase state name", re: new RegExp(String.raw`(?<![./\w-])(?:${stateNames.map((n) => n.toLowerCase()).join("|")})\b(?![-/\w]|\.\w)`) },
  { label: "lowercase license code", re: /\b[a-z]-\d{1,2}\b/ },
  // A sentence starting lowercase. Abbreviations that end in a period are not sentence ends; an email address is not a word.
  { label: "sentence starting lowercase", re: /(?<!\b(?:e\.g|i\.e|vs|etc|approx|No|Sec|Rev|Stat|Ann|Code|Admin|seq|U\.S|al|Inc|Co))[.!?] +(?!\S*@)[a-z]/ }
);

/** <title> and meta description text, which the tag-stripping below would drop. */
function headText(html: string): string {
  const parts = [...html.matchAll(/<title[^>]*>([\s\S]*?)<\/title>|<meta (?:name|property)="(?:description|og:description|og:title)" content="([^"]*)"/g)];
  return parts.map((m) => m[1] ?? m[2] ?? "").join(" . ");
}

function visibleText(html: string): string {
  return headText(html) + " " + html
    .replace(/<(script|style|template)[^>]*>[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z]+;|&#\d+;/g, " ")
    .replace(/https?:\/\/\S+/g, " ");
}

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return walk(full);
    return /\.(html|rsc|body|xml|txt)$/.test(e.name) ? [full] : [];
  });
}

if (!fs.existsSync(APP)) {
  console.error(`${APP} not found: run \`next build\` first.`);
  process.exit(1);
}
const failures: string[] = [];
for (const file of walk(APP)) {
  const text = fs.readFileSync(file, "utf-8");
  for (const { label, re } of forbidden) {
    const m = text.match(re);
    if (m) failures.push(`${path.relative(APP, file)}: ${label} ("${m[0]}")`);
  }
  if (!file.endsWith(".html")) continue;
  // 2026-12 meta cleanup: no page emits a meta keywords tag.
  if (/<meta name="keywords"/.test(text)) failures.push(`${path.relative(APP, file)}: meta keywords tag`);
  const visible = visibleText(text);
  for (const { label, re } of visibleForbidden) {
    const m = visible.match(re);
    if (m) failures.push(`${path.relative(APP, file)}: ${label} in visible text ("${m[0]}")`);
  }
}
// Every indexable trade state page (/hvac-technician/{state}, /plumber/{state}) must show a visible
// "Last researched <date>" line in its main content (2026-11-20 audit: the date was only in JSON-LD).
const DATE_LINE = /Last researched\s+(?:January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, 20\d\d/;
for (const [profession, min] of Object.entries(MIN_TRADE_SUMMARY_URLS)) {
  const dir = path.join(APP, profession);
  const pages = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".html")) : [];
  let indexable = 0;
  for (const f of pages) {
    const html = fs.readFileSync(path.join(dir, f), "utf-8");
    if (/<meta name="robots" content="[^"]*noindex/.test(html)) continue;
    indexable++;
    const main = html.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1] ?? "";
    if (!DATE_LINE.test(visibleText(main))) failures.push(`${profession}/${f}: no visible "Last researched <date>" in main content`);
  }
  if (indexable < min) failures.push(`${profession}: only ${indexable} indexable built trade state page(s) checked for a date (floor ${min})`);
}

// Guides, /transfer pages, trade hubs and /[profession]/[transfer] pages show a "Report an error on this page"
// mailto link in their main content (2026-12 report-error link).
const REPORT_LINK = /<a href="mailto:contact@getpermitbridge\.com\?subject=Error%20report%3A%20[^"]+&amp;body=Page%3A%20[^"]+"[^>]*>Report an error on this page<\/a>/;
const walkHtml = (dir: string): string[] =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walkHtml(path.join(dir, e.name)) : e.name.endsWith(".html") ? [path.join(dir, e.name)] : []))
    : [];
const reportLinkGroups: Record<string, string[]> = {
  guide: walkHtml(path.join(APP, "guides")).filter((f) => path.dirname(f) !== APP),
  transfer: walkHtml(path.join(APP, "transfer")),
  "trade hub": [...walkHtml(path.join(APP, "plumber")), ...walkHtml(path.join(APP, "hvac-technician"))],
  "electrician state": walkHtml(path.join(APP, "electrician")),
  "nurse pair": walkHtml(path.join(APP, "registered-nurse")),
};
for (const [group, files] of Object.entries(reportLinkGroups)) {
  const live = files.filter((f) => {
    const html = fs.readFileSync(f, "utf-8");
    return !/<meta name="robots" content="[^"]*noindex/.test(html) && /<main[^>]*>/.test(html);
  });
  if (live.length === 0) failures.push(`report-error link: no indexable built ${group} page found to check`);
  console.log(`  report-error link: ${live.length} indexable ${group} page(s) checked`);
  for (const f of live) {
    const main = fs.readFileSync(f, "utf-8").match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1] ?? "";
    if (!REPORT_LINK.test(main)) failures.push(`${path.relative(APP, f)}: no "Report an error on this page" mailto link in main content`);
  }
}

// AdSense: no scripts in any built file, and the ownership meta tag exactly once on every HTML page.
// Next's own bare error pages don't use app/(site)/layout.tsx, so they have no tag; they are still scanned for scripts.
const SERVER = path.dirname(APP);
const NEXT_ERROR_PAGES = new Set(["app/_not-found.html", "pages/404.html", "pages/500.html"]);
let taggedPages = 0;
for (const file of [APP, path.join(SERVER, "pages")].filter((d) => fs.existsSync(d)).flatMap(walk)) {
  const rel = path.relative(SERVER, file).replace(/\\/g, "/");
  const text = fs.readFileSync(file, "utf-8");
  const script = adScriptProblem(text);
  if (script) failures.push(`${rel}: ${script}`);
  if (!file.endsWith(".html") || NEXT_ERROR_PAGES.has(rel)) continue;
  const tag = ownershipTagProblem(text);
  if (tag) failures.push(`${rel}: ${tag}`);
  else taggedPages++;
}
if (taggedPages === 0) failures.push("AdSense ownership tag: no built HTML page found to check");
console.log(`  AdSense: ${taggedPages} page(s) with exactly one ownership meta tag`);

// Records with a priorLicenseLabel must render it, never a bare "Minimum years licensed: None".
for (const prof of fs.readdirSync(path.join(process.cwd(), "data", "transfers"))) {
  for (const f of fs.readdirSync(path.join(process.cwd(), "data", "transfers", prof))) {
    if (!f.endsWith(".json")) continue;
    const rule = JSON.parse(fs.readFileSync(path.join(process.cwd(), "data", "transfers", prof, f), "utf-8"));
    if (!rule.priorLicenseLabel || rule.minimumYearsExperience) continue;
    const [from, to] = f.replace(/\.json$/, "").split("--");
    if (!from || !to) continue;
    const file = path.join(APP, "transfer", prof, from, `${to}.html`);
    if (!fs.existsSync(file)) continue;
    const text = visibleText(fs.readFileSync(file, "utf-8"));
    const rel = path.relative(APP, file);
    if (!text.includes("Prior license required") || !text.includes(rule.priorLicenseLabel)) failures.push(`${rel}: priorLicenseLabel not rendered`);
    if (/Minimum years licensed\s*None/.test(text)) failures.push(`${rel}: bare "Minimum years licensed: None"`);
  }
}

console.log("Built-output check — unsourced generator data, leaked internal tokens, trade-page dates, AdSense");
if (failures.length) {
  for (const f of failures.slice(0, 50)) console.error(`  ✖ ${f}`);
  console.error(`✖ ${failures.length} hit(s). Remove the render, don't edit the data to dodge the match.`);
  process.exit(1);
}
console.log("✔ None found.");
