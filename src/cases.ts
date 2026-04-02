export type BuddyCase = {
  id: string
  title: string
  setup: string
  transcript: string[]
  takeaway: string
}

export const TYPICAL_BUDDY_CASES: BuddyCase[] = [
  {
    id: "direct-address",
    title: "User directly addresses the companion by name",
    setup:
      "Companion exists in config, BUDDY flag is enabled, companion intro attachment has already been injected.",
    transcript: [
      "User: Mochi, are you awake?",
      "Buddy bubble: always. say the cursed thing and i will judge your regex.",
      "Assistant: Here if you want the regex fixed.",
      "User: Mochi, quick verdict on this naming?",
      "Buddy bubble: short, sharp, slightly smug. acceptable.",
      "Assistant: Rename if you want clarity over tone.",
    ],
    takeaway:
      "This matches the intro prompt: the buddy answers in the bubble, while the assistant stays to one line or only handles the assistant-directed part.",
  },
  {
    id: "teaser-trigger",
    title: "Startup teaser and /buddy trigger discovery",
    setup:
      "No companion stored yet, date is within 2026-04-01 through 2026-04-07, BUDDY flag is enabled.",
    transcript: [
      "System UI: rainbow /buddy teaser appears for 15s.",
      "User types: hello /buddy world",
      "Prompt UI: /buddy substring is rainbow highlighted.",
      "User presses enter on the companion footer item later.",
      "UI action: submits /buddy.",
    ],
    takeaway:
      "The code proves teaser timing and trigger highlighting, but the OSS tree still lacks the real /buddy command implementation that should hatch or pet the companion.",
  },
  {
    id: "muted-layout",
    title: "Muted or narrow-screen fallback",
    setup:
      "Companion is stored, but either companionMuted is true or the terminal width is below 100 columns.",
    transcript: [
      "Wide + muted: no sprite, no reserved columns, no intro attachment.",
      "Narrow + speaking: render only one-line face + label instead of the full sprite block.",
      "Scroll event while speaking: bubble gets dismissed.",
    ],
    takeaway:
      "The hidden config and layout logic are complete enough to test, even though the missing observer prevents real autonomous reactions in the open-source build.",
  },
]
