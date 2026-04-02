import { RUNCC_BUDDY_SOURCE } from "./sourceInfo.js"
import { TYPICAL_BUDDY_CASES } from "./cases.js"

export type HiddenSetting = {
  key: string
  scope: "build" | "config" | "runtime-state" | "time-window"
  status: "usable" | "partial" | "dead" | "internal-only"
  description: string
}

export function getHiddenSettings(): HiddenSetting[] {
  return [
    {
      key: "BUDDY",
      scope: "build",
      status: "usable",
      description:
        "Primary feature flag. The standalone toolkit does not need it, while the upstream RunCc snapshot uses it to gate UI and command wiring.",
    },
    {
      key: "companion",
      scope: "config",
      status: "usable",
      description:
        "Stored companion soul in global config. The upstream reference snapshot includes hatch/write paths and the standalone package models the same soul shape.",
    },
    {
      key: "companionMuted",
      scope: "config",
      status: "usable",
      description:
        "Suppresses sprite, prompt attachment and reserved layout columns even when a companion exists.",
    },
    {
      key: "companionReaction",
      scope: "runtime-state",
      status: "partial",
      description:
        "Bubble text from the observer. The upstream snapshot includes observer logic, but host app state wiring still lives outside this extracted package.",
    },
    {
      key: "companionPetAt",
      scope: "runtime-state",
      status: "partial",
      description:
        "Timestamp for heart animation after /buddy petting. The upstream snapshot includes command-side updates; host rendering state remains app-specific.",
    },
    {
      key: "2026-04-01..2026-04-07 teaser window",
      scope: "time-window",
      status: "usable",
      description:
        "Controls the rainbow /buddy teaser on startup when no companion has hatched yet.",
    },
    {
      key: "external === ant override",
      scope: "build",
      status: "internal-only",
      description:
        "Anthropic internal target forces teaser/live checks true. Preserved here for reference because it is part of the surviving upstream source.",
    },
    {
      key: "personality",
      scope: "config",
      status: "usable",
      description:
        "Persisted on StoredCompanion. The standalone package and upstream snapshot both keep personality as part of the companion soul.",
    },
  ]
}

export function createBuddyAuditReport() {
  return {
    summary: {
      usableVersion: `${RUNCC_BUDDY_SOURCE.sourceVersion} with ${RUNCC_BUDDY_SOURCE.usableVariants.join(" / ")}`,
      defaultExternalBuildHasBuddy:
        RUNCC_BUDDY_SOURCE.defaultExternalBuildHasBuddy,
      sourceCommit: RUNCC_BUDDY_SOURCE.sourceCommitShort,
      rawReferenceSnapshotIncluded:
        RUNCC_BUDDY_SOURCE.rawReferenceSnapshotIncluded,
    },
    verifiedWorkingPieces: [
      "Standalone deterministic companion generation from user ID",
      "Teaser/live date windows",
      "ASCII face and sprite rendering",
      "Companion intro attachment and prompt text",
      "Muted-state suppression",
      "Layout reservation for wide terminals",
      "Reference snapshot of upstream /buddy command, observer, and sprite UI",
      "Reference docs and rendered post assets copied from the RunCc workspace",
    ],
    missingOrInternalPieces: [
      "PromptInput footer integration from the full RunCc host app",
      "REPL mount/wide-vs-narrow layout integration from the full RunCc host app",
      "Global config plumbing from the full RunCc host app",
      "Attachment wiring from the full RunCc host app",
    ],
    hiddenSettings: getHiddenSettings(),
    cases: TYPICAL_BUDDY_CASES,
  }
}
