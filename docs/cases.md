# Typical Cases

## 1. Direct address

Setup:

- companion exists
- buddy intro attachment has already informed the assistant about the separation of roles

Transcript:

- User: `Mochi, are you awake?`
- Buddy bubble: `always. say the cursed thing and i will judge your regex.`
- Assistant: `Here if you want the regex fixed.`

Why this is typical:

- the surviving intro prompt explicitly tells the assistant to stay out of the way
- the assistant should answer in one line or only answer the non-buddy part

## 2. Teaser discovery

Setup:

- no stored companion
- date is in `2026-04-01` to `2026-04-07`
- `BUDDY` is enabled

Transcript:

- UI: rainbow `/buddy` teaser appears on startup
- User types `hello /buddy world`
- UI: `/buddy` gets rainbow-highlighted in the prompt

Why this is typical:

- both the startup teaser and the regex-based trigger path are fully present and source-verifiable

## 3. Muted or narrow mode

Setup:

- companion exists
- `companionMuted=true` or terminal width `< 100`

Transcript:

- Wide + muted: companion disappears entirely
- Narrow + speaking: buddy falls back to a one-line face and short label
- Scroll: speech bubble is dismissed

Why this is typical:

- these are the most complete UI behaviors still left in the public tree
