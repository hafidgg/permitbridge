import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, OPERATOR_NAME, SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description: `Every fee, exam and processing-time requirement on ${SITE_NAME} comes from an official source linked on the page. What this site is not, and corrections.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <div>
      <Breadcrumbs items={[{ name: "About", url: "/about" }]} />
      <article className="container max-w-3xl pb-16">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">About {SITE_NAME}</h1>

        <div className="prose-permitbridge mt-8">
          <p>
            {SITE_NAME} is an independent guide to transferring professional licenses between U.S. states (nursing,
            electrician, HVAC, plumbing and contractor licenses).
          </p>
          <p>
            It is written and maintained by {OPERATOR_NAME}, an independent researcher based in Morocco, who is not a
            lawyer or a licensed professional in the United States. {SITE_NAME} is not a law firm, a
            licensing board, or a government agency, and it is not affiliated with any licensing authority mentioned on
            the site. No licensing board has reviewed or endorsed these pages.
          </p>
          <p>
            I started {SITE_NAME} because the rules for transferring a professional license between U.S. states are
            spread across multiple licensing boards, presented in different formats, and often difficult to interpret. I
            review each board&apos;s official forms, rules, and guidance, quote the relevant sources, and identify what
            remains unanswered. My goal is to help professionals considering a move understand their options and know
            which questions to ask the licensing board before applying.
          </p>
          <h2>How I Work</h2>
          <ul>
            <li>
              Every fee, exam, experience or processing-time requirement comes from an official source linked on the page:
              a state licensing board or agency, its forms and rules, or for nursing the Nurse Licensure Compact and Nursys.
            </li>
            <li>
              I take each rule from the board&apos;s own published wording and quote the exact wording where it matters, so
              you can check each requirement yourself.
            </li>
            <li>
              I use AI tools, including Claude, to help research, organize and draft the pages. Transfer, state, profession
              and guide pages link to the official sources they rely on, and I review and publish every page.
            </li>
            <li>
              If I can&apos;t confirm a detail in an official source, I leave it off the page. When I cannot find
              something on the board&apos;s pages, such as a processing time, the page says so. When a question can only be answered by the board
              itself, the page says it is pending an official answer instead of guessing.
            </li>
            <li>
              Pages show the date their information was last researched or updated. The full process is on the{" "}
              <Link href="/methodology">Methodology</Link> page.
            </li>
          </ul>
          <h2>What This Site Is Not</h2>
          <p>
            {SITE_NAME} does not issue licenses, process applications, or give legal advice. Rules change, so always confirm
            with the licensing board before you apply.
          </p>
          <p>
            The Site does not currently show advertising. If advertising is added in the future, it will be clearly labeled
            and will not influence what I publish or how I describe a board&apos;s requirements.
          </p>
          <h2>Corrections</h2>
          <p>
            Guide pages, transfer pages, and the electrician, plumber and HVAC state pages have a &quot;Report an error on
            this page&quot; link next to their date. It opens
            an email to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> (also listed on the{" "}
            <Link href="/contact">Contact</Link> page) with the page address filled in. Tell me what is wrong and, if you
            have it, which official source says otherwise. I re-check the rule against the board and update the page and
            its date, as described under Corrections on the <Link href="/methodology">Methodology</Link> page.
          </p>
        </div>
      </article>
    </div>
  );
}
