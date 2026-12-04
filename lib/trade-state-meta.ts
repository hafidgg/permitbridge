/**
 * Trade hub (/hvac-technician/*, /plumber/*) meta description. Pure, with no "server-only" import,
 * so scripts/knowledge-base/tests.ts can check its length. Neutral on purpose: no pathway, fee or
 * exam claims (interim, until the Ohio pathway fix is merged and the text is enriched).
 */
const andList = (items: string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

export function tradeHubDescription(x: { article: string; noun: string; destination: string; origins: string[] }): string {
  return `Transferring ${x.article} ${x.noun} license into ${x.destination}: the routes for licenses from ${andList(x.origins)}, each read from the ${x.destination} licensing board.`;
}
