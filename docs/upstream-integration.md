# Upstream Integration Notes

This repository deliberately separates the standalone reusable package from the raw upstream RunCc source snapshot.

## Included upstream Buddy files

- `reference/upstream/src/buddy/CompanionSprite.tsx`
- `reference/upstream/src/buddy/companion.ts`
- `reference/upstream/src/buddy/gate.ts`
- `reference/upstream/src/buddy/observer.ts`
- `reference/upstream/src/buddy/prompt.ts`
- `reference/upstream/src/buddy/sprites.ts`
- `reference/upstream/src/buddy/types.ts`
- `reference/upstream/src/buddy/useBuddyNotification.tsx`
- `reference/upstream/src/commands/buddy/index.ts`
- `reference/upstream/src/commands/buddy/buddy.ts`
- `reference/upstream/tests/buddy-companion.test.ts`

## Host-side files not copied here

The Buddy feature in RunCc also touches larger host files that are intentionally not vendored into this repository because they are mostly application shell code:

- `src/commands.ts`
- `src/components/PromptInput/PromptInput.tsx`
- `src/screens/REPL.tsx`
- `src/utils/attachments.ts`
- `src/utils/config.ts`

Those files provide:

- command registration
- footer and prompt-input interactions
- REPL layout mounting
- attachment injection
- global config storage

## How to use the reference snapshot

Use the standalone `src/` package if you want a reusable Buddy toolkit.

Use `reference/upstream/` if you need:

- the exact upstream command implementation
- the actual observer wording and sprite UI code
- source material for porting Buddy into another terminal app
- auditability against the original RunCc workspace snapshot
