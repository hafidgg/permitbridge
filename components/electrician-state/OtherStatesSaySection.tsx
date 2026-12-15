type Statement = { state: string; quote: string; url: string; title: string };

/**
 * What other states' boards say about reciprocity with this state. Shown apart from the tier sections because it is the
 * other state's text, not this state's. Every quote was read in raw text on 2026-12-15.
 */
const SECTIONS: Record<string, { heading: string; intro: string; statements: Statement[]; closing: string }> = {
  arkansas: {
    heading: "Arkansas and Iowa disagree about Master licenses",
    intro:
      "The two boards describe Master reciprocity differently:",
    statements: [
      {
        state: "Arkansas",
        quote:
          "A Master license from the list above can only be reciprocated with a Journeyman's license except for Oregon and North Dakota which Arkansas has a Master License reciprocal Agreement.",
        url: "https://labor.arkansas.gov/labor/code-enforcement/electrical-inspection-and-licensing/",
        title: "Arkansas Department of Labor and Licensing, Electrical Inspection and Licensing",
      },
      {
        state: "Iowa",
        quote: "an Iowa Master Class A license may reciprocate to an Arkansas Master license.",
        url: "https://dial.iowa.gov/media/7486/download?inline=",
        title: "Iowa Electrical Examining Board, Reciprocal Licensing Agreements with Other States (PDF)",
      },
    ],
    closing: "We have not resolved this. If you hold an Iowa Master license, ask the Arkansas board which license you would receive.",
  },
  utah: {
    heading: "What Colorado and Wyoming say about Utah",
    intro: "Two other boards list Utah for journeyman electricians moving to their states:",
    statements: [
      {
        state: "Colorado",
        quote:
          "Colorado has journeyman electrician reciprocal licensing agreements with the following states: Alaska, Arkansas, Idaho, Iowa, Minnesota, Montana, Nebraska, New Hampshire, New Mexico, North Dakota, Oklahoma, South Dakota, Utah, and Wyoming.",
        url: "https://dpo.colorado.gov/Electrical/Applications",
        title: "Colorado State Electrical Board, Applications and Forms",
      },
      {
        state: "Wyoming",
        quote:
          "The State of Wyoming has a reciprocal Journeyman Electrician license agreement with the following states: Alaska, Arkansas, Colorado, Idaho, Maine, Minnesota, Montana, Nebraska, New Hampshire, New Mexico, North Dakota, Oklahoma, Oregon, South Dakota, Texas, Iowa and Utah.",
        url: "https://wsfm.wyo.gov/electrical-safety/licensing",
        title: "Wyoming State Fire Marshal's Office, Licensing",
      },
    ],
    closing:
      "That is their side. It does not show that Utah accepts a Colorado or Wyoming license. We could not open Utah's licensing pages on December 15, 2026, so ask Utah's licensing division.",
  },
};

export function OtherStatesSaySection({ state }: { state: string }) {
  const section = SECTIONS[state];
  if (!section) return null;
  return (
    <section className="mt-10 rounded-xl border border-border p-6">
      <h2 className="mb-3 text-2xl font-bold tracking-tight">{section.heading}</h2>
      <div className="space-y-3 text-sm leading-relaxed">
        <p>{section.intro}</p>
        {section.statements.map((s) => (
          <p key={s.url}>
            <span className="font-medium">{s.state}:</span> &ldquo;{s.quote}&rdquo;{" "}
            <a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="text-primary hover:underline">
              Source: {s.title}
            </a>
          </p>
        ))}
        <p>{section.closing}</p>
      </div>
    </section>
  );
}
