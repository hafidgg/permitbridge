import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, OPERATOR_NAME, SITE_NAME } from "@/lib/constants";
import { Mail, Flag, Handshake } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description: `Contact ${SITE_NAME} to report an error on a licensing page, ask about partnerships or send a general question. Tell us which page and what changed.`,
  path: "/contact",
});

const CONTACT_CHANNELS = [
  {
    icon: Flag,
    title: "Report an Error",
    description: "Spot outdated or incorrect licensing information? Tell us which page and what changed.",
    subject: "Correction",
  },
  {
    icon: Handshake,
    title: "Partnerships",
    description: "Continuing-education providers, exam prep companies, and relocation services can reach us here.",
    subject: "Partnership inquiry",
  },
  {
    icon: Mail,
    title: "General Inquiries",
    description: "Anything else — press, feedback, or questions about how PermitBridge works.",
    subject: "General inquiry",
  },
];

export default function ContactPage() {
  return (
    <div>
      <Breadcrumbs items={[{ name: "Contact", url: "/contact" }]} />
      <div className="container max-w-3xl pb-16">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Contact Us</h1>
        <p className="mt-3 text-muted-foreground">
          We read every message, especially corrections — accuracy is the entire point of {SITE_NAME}. {SITE_NAME} is operated by {OPERATOR_NAME}, and all messages go to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-primary hover:underline">
            {CONTACT_EMAIL}
          </a>
          ; the links below just pre-fill the subject line.
        </p>

        <div className="mt-10 space-y-6">
          {CONTACT_CHANNELS.map((channel) => (
            <div key={channel.title} className="flex gap-4 rounded-lg border border-border p-6">
              <channel.icon className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h2 className="font-semibold">{channel.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{channel.description}</p>
                <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(channel.subject)}`} className="mt-2 inline-block text-sm font-medium text-primary hover:underline">
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
