# Hidden Settings

## Build-time

- `BUDDY`
  - enables the buddy code paths
  - default external build keeps it off
  - verified usable in `feature-buddy` and `suite-ui-hidden`

- `external === ant`
  - internal target override
  - forces teaser/live checks to return `true`
  - likely where the missing internal observer path exists

## Config

- `companion`
  - shape: `{ name, personality, hatchedAt }`
  - bones are regenerated from user ID and are not stored
  - enables the companion footer item, intro attachment and sprite rendering
  - status: partial, because the open-source tree does not expose the hatching writer

- `companionMuted`
  - hides sprite and intro prompt attachment
  - also collapses reserved layout columns back to zero
  - status: usable

- `personality`
  - stored in `companion`, but currently unused by the remaining open-source code paths
  - status: dead field in OSS

## Runtime state

- `companionReaction`
  - current speech bubble text
  - render path exists
  - producer is missing in OSS because `fireCompanionObserver(...)` is only declared, not implemented

- `companionPetAt`
  - drives heart animation after petting
  - render path exists
  - no open-source writer was found

## Time window

- teaser window: `2026-04-01` through `2026-04-07` in local time
- live window: from `2026-04-01` onward
