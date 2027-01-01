import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, OPERATOR_NAME, SITE_NAME } from "@/lib/constants";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Disclaimer",
  description: `${SITE_NAME} is not official government information or legal or professional advice. Always verify directly with the licensing board; no guarantee of accuracy.`,
  path: "/disclaimer",
});

const LAST_UPDATED = "2027-01-01";

export default function DisclaimerPage() {
  return (
    <div>
      <Breadcrumbs items={[{ name: "Disclaimer", url: "/disclaimer" }]} />
      <article className="container max-w-3xl pb-16">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Disclaimer</h1>
        <p className="mt-2 text-xs text-muted-foreground">Last updated {formatDate(LAST_UPDATED)}</p>

        <div className="prose-permitbridge mt-8">
          <h2>Not Official Government Information</h2>
          <p>
            {SITE_NAME} is an independent reference site operated by {OPERATOR_NAME}. We are not a government agency, a
            state licensing board, or affiliated with any licensing authority mentioned on the Site.
          </p>

          <h2>Not Legal or Professional Advice</h2>
          <p>
            Nothing on this Site constitutes legal, regulatory, or professional licensing advice, and no figure on
            the Site is a guarantee of any outcome, cost, or timeline.
          </p>

          <h2>Always Verify Directly</h2>
          <p>
            Licensing requirements change, sometimes with little public notice. Before making any decision — applying
            for a license, paying a fee, scheduling an exam, or relocating for work — verify current requirements
            directly with the official licensing board of the state in question.
          </p>

          <h2>No Guarantee of Accuracy</h2>
          <p>
            Guide, transfer, state and profession pages show the date their information was last researched or
            updated. While we make a good-faith effort to keep every page accurate and current, we make no warranty,
            express or implied, regarding the completeness or accuracy of any information on the Site.
          </p>

          <h2>Official Sources</h2>
          <p>
            Transfer, state, profession and guide pages link to the official source each requirement was taken
            from. Use that link to confirm the current rule; if the board&apos;s page and ours disagree, the board is
            right. See our <Link href="/methodology">methodology</Link> for how rules are sourced and checked.
          </p>

          <h2>Advertising</h2>
          <p>
            The Site does not currently show advertising. If advertising is added in the future, it will be clearly
            labeled and will not influence what is published or how a board&apos;s requirements are described.
            See our <Link href="/privacy">Privacy Policy</Link> for how advertising cookies would be used.
          </p>

          <h2>Contact</h2>
          <p>
            To report an error, email <a href={`mailto:${CONTACT_EMAIL}?subject=Correction`}>{CONTACT_EMAIL}</a>.
          </p>
        </div>
      </article>
    </div>
  );
}
