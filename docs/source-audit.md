# Source Audit

This package was extracted from:

- repo: `RunCc`
- source version: `2.1.888`
- source commit: `b1c6249f03080bdcab25dd7ab07b274e491630cf`
- verified date: `2026-04-01`

## Verified usable version

Buddy is not usable in the default external build because the external entrypoint polyfills `feature()` to always return `false`.

The verified usable builds are the feature variants that explicitly enable `BUDDY`:

- `feature-buddy`
- `suite-ui-hidden`

The `suite-ui-hidden` variant was smoke-tested with:

- `bun dist/cli.js --version`
- `bun dist/cli.js --help`
- runtime feature probe showing `BUDDY: true`
- buddy harness covering dates, trigger detection, seed-based generation, intro attachment and sprite rendering

## What was verified

- `isBuddyTeaserWindow()` opens on `2026-04-01`
- `isBuddyLive()` opens on `2026-04-01`
- `/buddy` trigger detection matches `/buddy\\b`
- companion bones are deterministically derived from user ID plus salt `friend-2026-401`
- intro attachment is injected once per companion and suppressed when muted
- wide terminals reserve columns for sprite/bubble; narrow terminals do not
- sprite face and frame rendering are functional

## What was not found in open source

- a real `src/commands/buddy/index.ts` implementation
- any open implementation of `fireCompanionObserver(...)`
- any open path that writes `config.companion`
- any open path that updates `companionPetAt`

That is why this package documents buddy as a partial but real feature set, not a full restoration claim.
