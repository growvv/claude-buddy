import { createCompanion } from "./companion.js"
import type { AttachmentMessage, Companion, StoredCompanion } from "./types.js"

export const BUDDY_TEASER_YEAR = 2026
export const BUDDY_TEASER_MONTH_INDEX = 3
export const BUDDY_TEASER_END_DAY = 7
export const MIN_COLS_FOR_FULL_SPRITE = 100
export const SPRITE_BODY_WIDTH = 12
export const SPRITE_PADDING_X = 2
export const BUBBLE_WIDTH = 36
export const NAME_ROW_PAD = 2

export function isBuddyTeaserWindow(
  date: Date = new Date(),
  externalTarget: "external" | "ant" = "external",
): boolean {
  if (externalTarget === "ant") {
    return true
  }
  return (
    date.getFullYear() === BUDDY_TEASER_YEAR &&
    date.getMonth() === BUDDY_TEASER_MONTH_INDEX &&
    date.getDate() <= BUDDY_TEASER_END_DAY
  )
}

export function isBuddyLive(
  date: Date = new Date(),
  externalTarget: "external" | "ant" = "external",
): boolean {
  if (externalTarget === "ant") {
    return true
  }
  return (
    date.getFullYear() > BUDDY_TEASER_YEAR ||
    (date.getFullYear() === BUDDY_TEASER_YEAR &&
      date.getMonth() >= BUDDY_TEASER_MONTH_INDEX)
  )
}

export function findBuddyTriggerPositions(
  text: string,
): Array<{ start: number; end: number }> {
  const re = /\/buddy\b/g
  const hits: Array<{ start: number; end: number }> = []
  let match: RegExpExecArray | null
  match = re.exec(text)
  while (match) {
    hits.push({
      start: match.index,
      end: match.index + match[0].length,
    })
    match = re.exec(text)
  }
  return hits
}

export function companionIntroText(name: string, species: string): string {
  return `# Companion

A small ${species} named ${name} sits beside the user's input box and occasionally comments in a speech bubble. You're not ${name} - it's a separate watcher.

When the user addresses ${name} directly (by name), its bubble will answer. Your job in that moment is to stay out of the way: respond in ONE line or less, or just answer any part of the message meant for you. Don't explain that you're not ${name} - they know. Don't narrate what ${name} might say - the bubble handles that.`
}

export function getCompanionIntroAttachment(
  messages: AttachmentMessage[] | undefined,
  companion: Companion | undefined,
  companionMuted = false,
): Array<{ type: "companion_intro"; name: string; species: string }> {
  if (!companion || companionMuted) {
    return []
  }
  for (const message of messages ?? []) {
    if (message.type !== "attachment") {
      continue
    }
    if (message.attachment.type !== "companion_intro") {
      continue
    }
    if (message.attachment.name === companion.name) {
      return []
    }
  }
  return [
    {
      type: "companion_intro",
      name: companion.name,
      species: companion.species,
    },
  ]
}

function stringWidth(input: string): number {
  return [...input].length
}

function spriteColWidth(nameWidth: number): number {
  return Math.max(SPRITE_BODY_WIDTH, nameWidth + NAME_ROW_PAD)
}

export function companionReservedColumns(options: {
  terminalColumns: number
  companionName?: string
  speaking: boolean
  companionMuted?: boolean
  fullscreenActive?: boolean
}): number {
  const {
    terminalColumns,
    companionName,
    speaking,
    companionMuted = false,
    fullscreenActive = false,
  } = options
  if (!companionName || companionMuted) {
    return 0
  }
  if (terminalColumns < MIN_COLS_FOR_FULL_SPRITE) {
    return 0
  }
  const nameWidth = stringWidth(companionName)
  const bubble = speaking && !fullscreenActive ? BUBBLE_WIDTH : 0
  return spriteColWidth(nameWidth) + SPRITE_PADDING_X + bubble
}

export function resolveCompanion(options: {
  userId: string
  storedCompanion?: StoredCompanion
  companionMuted?: boolean
}): Companion | undefined {
  if (!options.storedCompanion || options.companionMuted) {
    return undefined
  }
  return createCompanion(options.userId, options.storedCompanion)
}
