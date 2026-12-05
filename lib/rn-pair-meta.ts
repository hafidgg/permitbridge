/**
 * Meta descriptions for the public /registered-nurse/* pair pages, one per pair (the pairs share
 * destination boards and fees, so a template repeats itself). Pure data with no "server-only"
 * import: scripts/knowledge-base/tests.ts checks every claim below against the stored, officially
 * sourced fields:
 *   - feeUsd       = the pair's applicationFeeUsd value, from an official source
 *   - processing   = a phrase found in the pair's processingTime value, from an official source
 *   - nlc          = each named state's compactMembership in data/knowledge-base/facts/registered-nurse,
 *                    from an official source
 */
export interface RnPairMeta {
  description: string;
  feeUsd?: number;
  processing?: string;
  nlc: Record<string, boolean>;
}

export const RN_PAIR_META: Record<string, RnPairMeta> = {
  "california-to-florida": {
    description:
      "California to Florida RN license: Licensure by Endorsement, $110 application fee, up to 10 business days for initial review. California is not an NLC state.",
    feeUsd: 110,
    processing: "up to 10 business days for initial review",
    nlc: { california: false },
  },
  "california-to-new-york": {
    description:
      "California to New York RN license: Licensure by Endorsement and a $143 application fee. Neither state participates in the Nurse Licensure Compact.",
    feeUsd: 143,
    nlc: { california: false, "new-york": false },
  },
  "georgia-to-illinois": {
    description:
      "Georgia to Illinois RN license: Licensure by Endorsement, $50 application fee. Illinois is not an NLC member, so Georgia's compact membership gives no shortcut.",
    feeUsd: 50,
    nlc: { georgia: true, illinois: false },
  },
  "new-york-to-california": {
    description:
      "New York to California RN license by endorsement: $350 application fee. Neither California nor New York is an NLC member, so standard endorsement applies.",
    feeUsd: 350,
    nlc: { california: false, "new-york": false },
  },
  "texas-to-california": {
    description:
      "California does not participate in the NLC, so a Texas RN applies by endorsement: $350 application fee, per the California Board of Registered Nursing.",
    feeUsd: 350,
    nlc: { california: false },
  },
  "texas-to-florida": {
    description:
      "Texas to Florida RN license: Texas and Florida are both Nurse Licensure Compact members, so the route is a Nurse Licensure Compact Privilege.",
    nlc: { texas: true, florida: true },
  },
};
