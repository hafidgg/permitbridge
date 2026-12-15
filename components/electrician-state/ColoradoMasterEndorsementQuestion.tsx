const RULE = "https://www.sos.state.co.us/CCR/GenerateRulePdf.do?ruleVersionId=12714&fileName=3+CCR+710-1";
const PREVIEW = "https://docs.google.com/document/d/1eRmcYaXLa1-eSYUDIEX7REbPQStHR6W7HMtnIad1FN4/edit";

function Source({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer nofollow" className="text-primary hover:underline">
      Source: {children}
    </a>
  );
}

/**
 * Endorsement is a separate route from reciprocity, and the official texts differ on its conditions, so this is an open
 * question and endorsementRules stays Unknown. Both documents were read in raw text on 2026-12-15.
 */
export function ColoradoMasterEndorsementQuestion() {
  return (
    <section className="mt-10 rounded-xl border border-border p-6">
      <h2 className="mb-3 text-2xl font-bold tracking-tight">Open question: Colorado Master license by endorsement</h2>
      <div className="space-y-3 text-sm leading-relaxed">
        <p>
          Endorsement is a separate route from reciprocity. Colorado&apos;s rules include one, but two official texts differ on which exam and
          license qualify.
        </p>
        <p>
          <span className="font-medium">The current rule</span> asks for &ldquo;An active&rdquo; license in another state, respective to the one you
          apply for, and &ldquo;a comparable written state electrical examination based on the current edition of the National Electrical Code in
          effect at the time the application is submitted to the Board.&rdquo; It adopts the code&apos;s &ldquo;2026 Edition&rdquo; and says:
          &ldquo;The effective date shall be August 1, 2026.&rdquo; Other conditions also apply. <Source href={RULE}>3 CCR 710-1, Rules 1.5(A) and 1.7(E)</Source>
        </p>
        <p>
          <span className="font-medium">The board&apos;s Master application preview</span> says &ldquo;Hold or have held an active, state-issued
          license as a Master Electrician or equivalent in another state issued by an examination on the current National Electric Code (NEC) in use
          in Colorado at the time of application.&rdquo; It then says: &ldquo;The current NEC code in use in Colorado is the 2023 NEC.&rdquo;{" "}
          <Source href={PREVIEW}>Master Electrician Initial Application Preview</Source>
        </p>
        <p>Ask the Colorado board which NEC edition your exam must be based on before you apply.</p>
      </div>
    </section>
  );
}
