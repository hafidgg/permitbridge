const BASE = "https://commerce.utah.gov/wp-content/uploads/2022/09/";
const ELECTRICAL = "https://commerce.utah.gov/dopl/electrical/";
const MASTER = "https://commerce.utah.gov/dopl/electrical/apply-for-a-license/master-electrician/";

const NONE = "Gray: no equivalent";

/** Colors and labels read by eye from page 1 of each PDF on 2026-12-15. Each column applies to its own license class only. */
const ROWS: { state: string; journeyman: string; master: string; residential: string }[] = [
  { state: "Arkansas", journeyman: "Green: Journeyman Electrician", master: "Green: Master Electrician", residential: "Green: Residential Master Electrician" },
  { state: "Colorado", journeyman: "Green: Journeyman Electrician", master: "Green: Master Electrician", residential: NONE },
  { state: "Iowa", journeyman: "Green: Journeyman Class A or B Electrician", master: "Green: Class A or B Master Electrician", residential: "Green: Residential Master Electrician" },
  { state: "Minnesota", journeyman: "Green: Journeyworker Class A Electrician", master: "Green: Class A Master Electrician", residential: "Orange: Class B Master Electrician" },
  { state: "Oregon", journeyman: "Green: General Journeyman Electrician", master: "Green: General Supervising Electrician", residential: NONE },
  { state: "Texas", journeyman: "Green: Journeyman Electrician", master: "Green: Master Electrician", residential: NONE },
  { state: "Virginia", journeyman: "Green: Journeyman Electrician", master: "Green: Master Electrician", residential: NONE },
  { state: "Wyoming", journeyman: "Green: Journeyman Electrician", master: "Green: Master Electrician", residential: NONE },
];

function Doc({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer nofollow" className="text-primary hover:underline">
      {children}
    </a>
  );
}

export function UtahEndorsementMaps() {
  return (
    <section className="mt-10 rounded-xl border border-border p-6">
      <h2 className="mb-3 text-2xl font-bold tracking-tight">Which licenses Utah&apos;s endorsement maps list</h2>
      <div className="space-y-3 text-sm leading-relaxed">
        <p>
          We read three maps, one per license class. Green means &ldquo;Equivalent to Utah License&rdquo;, orange means &ldquo;Additional Documentation
          Needed&rdquo;, and gray means &ldquo;No Equivalent State or Territory License to Utah&rdquo;. These are the eight other states we compared;
          the maps cover all states.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="py-2 pr-4">State</th>
                <th scope="col" className="py-2 pr-4">Journeyman map (7/1/2020)</th>
                <th scope="col" className="py-2 pr-4">Master map (7/27/2020)</th>
                <th scope="col" className="py-2">Residential Master map (7/27/2020)</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.state} className="border-b border-border align-top last:border-0">
                  <th scope="row" className="py-2 pr-4 font-medium">{r.state}</th>
                  <td className="py-2 pr-4">{r.journeyman}</td>
                  <td className="py-2 pr-4">{r.master}</td>
                  <td className="py-2">{r.residential}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>The Residential Master map applies only to Utah&apos;s Residential Master license. Its colors say nothing about the other two classes.</p>
        <p>
          <span className="font-medium">The maps are old.</span> Each one says it &ldquo;is subject to change at anytime, and is not a guarantee of
          meeting the requirements for licensure.&rdquo; Utah&apos;s electrical licensing page also says: &ldquo;IMPORTANT: Be aware that fees and
          application requirements may have changed for your profession. Please use the most current version of the application, from this website, to
          ensure you are submitting the correct information and fees needed to process your licensure request.&rdquo;{" "}
          <Doc href={ELECTRICAL}>Source: Utah DOPL, Electrical</Doc>
        </p>
        <p>
          <span className="font-medium">Open question: inactive licenses.</span> The 2020 maps say &ldquo;the license must be active and in good
          standing.&rdquo; Utah&apos;s current endorsement statute and rules may differ. If your license is not active, ask DOPL before you apply.
        </p>
        <p>
          <span className="font-medium">Open question: Oregon Master applicants.</span> Utah&apos;s Master page says &ldquo;All applicants will be
          required to pass the Utah Master Electrician Law and Rule examination.&rdquo; The Utah-Oregon agreement says &ldquo;without
          examination&rdquo;. If you hold an Oregon license, ask DOPL whether you must take it.{" "}
          <Doc href={MASTER}>Source: Utah DOPL, Master Electrician</Doc>
        </p>
        <p>
          <span className="font-medium">What the board does not say:</span> the Journeyman map does not say whether endorsement applicants must take a
          Utah exam.
        </p>
        <p>
          <span className="font-medium">Official verification.</span> Utah&apos;s verification form has a section for your original state to complete.
          It prints the agency&apos;s older name, &ldquo;Division of Occupational and Professional Licensing&rdquo;. The current name is
          &ldquo;Division of Professional Licensing&rdquo;.
        </p>
        <p>
          Utah PDFs: <Doc href={`${BASE}endorsement-to-utah-journeyman-electrician.pdf`}>Journeyman map</Doc>,{" "}
          <Doc href={`${BASE}endorsement-to-utah-master-electrician.pdf`}>Master map</Doc>,{" "}
          <Doc href={`${BASE}endorsement-to-utah-residential-master-electrician.pdf`}>Residential Master map</Doc>,{" "}
          <Doc href={`${BASE}licensure-by-endorsement-verification-form.pdf`}>verification form</Doc>
        </p>
      </div>
    </section>
  );
}
