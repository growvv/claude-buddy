#!/usr/bin/env node
import {
  TYPICAL_BUDDY_CASES,
  companionIntroText,
  createBuddyAuditReport,
  createCompanion,
  renderFace,
  renderSprite,
} from "./index.js"

function getArg(flag: string): string | undefined {
  const index = process.argv.indexOf(flag)
  if (index === -1) {
    return undefined
  }
  return process.argv[index + 1]
}

function printHelp(): void {
  process.stdout.write(
    [
      "claude-buddy",
      "",
      "Commands:",
      "  audit",
      "  profile --user-id <id> [--name <name>] [--personality <text>]",
      "  cases",
      "",
    ].join("\n"),
  )
}

function run(): void {
  const command = process.argv[2]
  if (!command || command === "--help" || command === "-h") {
    printHelp()
    return
  }

  if (command === "audit") {
    process.stdout.write(`${JSON.stringify(createBuddyAuditReport(), null, 2)}\n`)
    return
  }

  if (command === "cases") {
    process.stdout.write(`${JSON.stringify(TYPICAL_BUDDY_CASES, null, 2)}\n`)
    return
  }

  if (command === "profile") {
    const userId = getArg("--user-id") ?? "demo-user"
    const name = getArg("--name") ?? "Mochi"
    const personality =
      getArg("--personality") ?? "Dry wit, observant, likes short comments."
    const companion = createCompanion(userId, {
      name,
      personality,
      hatchedAt: Date.UTC(2026, 3, 1),
    })
    process.stdout.write(
      `${JSON.stringify(
        {
          companion,
          face: renderFace(companion),
          sprite: renderSprite(companion, 0),
          intro: companionIntroText(companion.name, companion.species),
        },
        null,
        2,
      )}\n`,
    )
    return
  }

  printHelp()
  process.exitCode = 1
}

run()
