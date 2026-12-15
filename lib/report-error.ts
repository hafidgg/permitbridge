import { CONTACT_EMAIL } from "./constants";
import { SITE_URL } from "./utils";

export const REPORT_ERROR_QUESTION = "What is wrong, and which official source says otherwise?";

/**
 * mailto: href for the "Report an error on this page" link. Plain mailto (RFC 6068): no form, no
 * script, no tracking. Line breaks are CRLF, percent-encoded, as RFC 6068 asks.
 */
export function reportErrorHref(pageTitle: string, path: string): string {
  const subject = `Error report: ${pageTitle}`;
  const body = `Page: ${SITE_URL}${path}\r\n\r\n${REPORT_ERROR_QUESTION}\r\n`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
