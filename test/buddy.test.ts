import assert from "node:assert/strict"
import {
  companionIntroText,
  companionReservedColumns,
  createBuddyAuditReport,
  createCompanion,
  findBuddyTriggerPositions,
  getCompanionIntroAttachment,
  isBuddyLive,
  isBuddyTeaserWindow,
  renderFace,
  renderSprite,
  rollCompanion,
} from "../src/index.js"

let passed = 0

function run(name: string, fn: () => void): void {
  fn()
  passed += 1
  console.log(`ok - ${name}`)
}

run("teaser/live dates match the verified source window", () => {
  assert.equal(isBuddyTeaserWindow(new Date("2026-04-01T12:00:00")), true)
  assert.equal(isBuddyTeaserWindow(new Date("2026-04-08T12:00:00")), false)
  assert.equal(isBuddyLive(new Date("2026-04-01T12:00:00")), true)
  assert.equal(isBuddyLive(new Date("2026-03-31T12:00:00")), false)
})

run("finds only /buddy trigger boundaries", () => {
  assert.deepEqual(findBuddyTriggerPositions("hello /buddy world"), [
    { start: 6, end: 12 },
  ])
  assert.deepEqual(findBuddyTriggerPositions("/buddyish /bud"), [])
})

run("rolls deterministic bones from user id", () => {
  assert.deepEqual(rollCompanion("demo-user"), rollCompanion("demo-user"))
})

run("creates merged companion and renders it", () => {
  const companion = createCompanion("demo-user", {
    name: "Mochi",
    personality: "dry",
    hatchedAt: 1,
  })
  assert.equal(companion.name, "Mochi")
  assert.ok(companion.species)
  assert.equal(typeof renderFace(companion), "string")
  assert.ok(renderSprite(companion, 0).length > 0)
})

run("deduplicates companion intro attachment and respects mute", () => {
  const companion = createCompanion("demo-user", {
    name: "Mochi",
    personality: "dry",
    hatchedAt: 1,
  })
  const first = getCompanionIntroAttachment([], companion, false)
  assert.equal(first.length, 1)
  const second = getCompanionIntroAttachment(
    [{ type: "attachment", attachment: first[0] }],
    companion,
    false,
  )
  assert.deepEqual(second, [])
  assert.deepEqual(getCompanionIntroAttachment([], companion, true), [])
})

run("computes reserved columns like the source layout", () => {
  assert.ok(
    companionReservedColumns({
      terminalColumns: 120,
      companionName: "Mochi",
      speaking: true,
    }) > 0,
  )
  assert.equal(
    companionReservedColumns({
      terminalColumns: 80,
      companionName: "Mochi",
      speaking: true,
    }),
    0,
  )
})

run("keeps the intro contract intact", () => {
  assert.match(
    companionIntroText("Mochi", "penguin"),
    /respond in ONE line or less/,
  )
})

run("reports bundled standalone core and upstream reference snapshot", () => {
  const report = createBuddyAuditReport()
  assert.equal(report.summary.defaultExternalBuildHasBuddy, false)
  assert.equal(report.summary.rawReferenceSnapshotIncluded, true)
  assert.ok(
    report.verifiedWorkingPieces.includes(
      "Reference snapshot of upstream /buddy command, observer, and sprite UI",
    ),
  )
})

console.log(`passed ${passed} checks`)
