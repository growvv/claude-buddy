# claude-buddy

`claude-buddy` is a cleaned-up repository for the Buddy/Companion work extracted from the RunCc codebase.

This repo keeps two layers side by side:

- a small standalone TypeScript package with deterministic companion generation, trigger detection, prompt text, ASCII sprite rendering, and audit helpers
- a raw upstream reference snapshot copied from the RunCc workspace so the real `/buddy` command, observer, UI sprite, and docs are preserved in source form

## Repository layout

- `src/`: standalone package code that can be built, tested, and reused
- `reference/upstream/`: copied RunCc source snapshot for Buddy-specific files
- `docs/`: audit notes, hidden settings, example cases, and the Buddy write-up
- `assets/post/`: rendered post images and source artwork used in the write-up
- `scripts/render-buddy-post-assets.mjs`: helper used to regenerate the post cards

## What is directly usable here

- deterministic buddy generation from a user ID
- rarity/species/stats data model
- teaser/live date window checks
- `/buddy` trigger detection
- companion intro prompt contract
- ASCII face and sprite rendering
- CLI examples and source audit output

## What is preserved as reference

- upstream `src/buddy/*` files from the local RunCc workspace
- upstream `src/commands/buddy/*` files
- the current Buddy post and rendered assets
- one upstream Buddy test file

The reference snapshot was copied from:

- upstream repo: `RunCc`
- upstream commit base: `b1c6249f03080bdcab25dd7ab07b274e491630cf`
- snapshot date: `2026-04-02`

## Install

```bash
npm install @rogn/claude-buddy
```

For CLI usage:

```bash
npx @rogn/claude-buddy audit
```

After a global install, the command name is:

```bash
claude-buddy
```

## Local development

```bash
cd /Users/rogn/Documents/code/buaa/VibeAnything/claude-buddy
npm install
npm test
```

## CLI

```bash
claude-buddy audit
claude-buddy profile --user-id demo-user --name Mochi
claude-buddy cases
```

## Library usage

```ts
import {
  createBuddyAuditReport,
  createCompanion,
  findBuddyTriggerPositions,
  renderSprite,
} from "@rogn/claude-buddy"

const report = createBuddyAuditReport()
const buddy = createCompanion("demo-user", {
  name: "Mochi",
  personality: "Dry wit, observant, likes short comments.",
  hatchedAt: Date.UTC(2026, 3, 1),
})

console.log(report.summary)
console.log(findBuddyTriggerPositions("hello /buddy world"))
console.log(renderSprite(buddy, 0))
```

## Docs

- [Audit notes](./docs/source-audit.md)
- [Hidden settings](./docs/hidden-settings.md)
- [Typical cases](./docs/cases.md)
- [Node validation](./docs/node-version-validation.md)
- [Buddy write-up](./docs/post.md)
- [Upstream integration notes](./docs/upstream-integration.md)

## Reference snapshot

See [reference/upstream/README.md](./reference/upstream/README.md) for the copied raw source inventory and host-app integration notes.
