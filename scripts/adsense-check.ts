/**
 * scripts/adsense-check.ts
 *
 * The AdSense rule for built pages, used by check-built-output.ts (postbuild) and npm test:
 *   - allowed, and required exactly once per page: the ownership meta tag set in app/(site)/layout.tsx
 *   - never allowed: AdSense scripts. The site shows no ads.
 */
export const ADSENSE_ACCOUNT = "ca-pub-8931032812638210";

const AD_SCRIPT = /adsbygoogle|pagead2\.googlesyndication\.com/i;

/** For any built file (HTML, RSC payload, ...): the AdSense script reference it contains, if any. */
export function adScriptProblem(text: string): string | null {
  const m = text.match(AD_SCRIPT);
  return m ? `AdSense script reference ("${m[0]}")` : null;
}

/** For a built HTML page: what is wrong with its ownership meta tag, if anything. */
export function ownershipTagProblem(html: string): string | null {
  const tags = html.match(/<meta\b[^>]*\bname="google-adsense-account"[^>]*>/gi) ?? [];
  if (tags.length !== 1) return `expected exactly one google-adsense-account meta tag, found ${tags.length}`;
  return tags[0]!.includes(`content="${ADSENSE_ACCOUNT}"`) ? null : `wrong AdSense publisher ID (${tags[0]})`;
}
