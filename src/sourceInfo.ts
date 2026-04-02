export const RUNCC_BUDDY_SOURCE = {
  upstreamRepo: "RunCc",
  sourceVersion: "2.1.888",
  sourceCommit: "b1c6249f03080bdcab25dd7ab07b274e491630cf",
  sourceCommitShort: "b1c6249",
  usableVariants: ["feature-buddy", "suite-ui-hidden"] as const,
  defaultExternalBuildHasBuddy: false,
  verifiedOnDate: "2026-04-02",
  rawReferenceSnapshotIncluded: true,
  rawReferenceSnapshotPath: "reference/upstream",
} as const

export type SourceVariant = (typeof RUNCC_BUDDY_SOURCE.usableVariants)[number]
