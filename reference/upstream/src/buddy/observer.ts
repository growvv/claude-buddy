import type { Message } from '../types/message.js'
import { getContentText } from '../utils/messages.js'
import { getGlobalConfig } from '../utils/config.js'
import { getCompanion } from './companion.js'

const FAILURE_RE =
  /\b(error|failed|failure|exception|traceback|cannot|can't|unable|timed out|not found)\b/i
const THANKS_RE = /\b(thanks|thank you|nice work|good job|love you)\b/i
const PRAISE_RE = /\b(done|fixed|works|working|shipped|green|passed)\b/i

function stablePick(seed: string, choices: readonly string[]): string {
  let hash = 0
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) >>> 0
  }
  return choices[hash % choices.length]!
}

function lastTextMessage(messages: Message[], type: 'user' | 'assistant'): string | undefined {
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const message = messages[index]
    if (message?.type !== type) continue
    const content = getContentText(message.message.content)
    if (content) {
      return content
    }
  }
  return undefined
}

function buildMentionReaction(name: string, text: string): string {
  if (THANKS_RE.test(text)) {
    return stablePick(text, [
      `${name} accepts the praise with tiny dignity.`,
      `${name} nods like that success was inevitable.`,
    ])
  }
  if (FAILURE_RE.test(text)) {
    return stablePick(text, [
      `${name} squints at the failure. One more pass.`,
      `${name} has seen worse logs. Barely.`,
    ])
  }
  if (text.includes('?')) {
    return stablePick(text, [
      `${name} tilts its head. Proceed.`,
      `${name} is listening. Make it a good one.`,
    ])
  }
  return stablePick(text, [
    `${name} is present and mildly opinionated.`,
    `${name} heard that and is now monitoring the vibes.`,
  ])
}

function buildAmbientReaction(seed: string, assistantText?: string): string | undefined {
  if (!assistantText) {
    return undefined
  }
  if (FAILURE_RE.test(assistantText)) {
    return stablePick(seed, [
      'That stack trace had teeth.',
      'Rough turn. Try the next angle.',
      'Not fatal. Just rude.',
    ])
  }
  if (PRAISE_RE.test(assistantText)) {
    return stablePick(seed, [
      'Clean run. Suspiciously clean.',
      'That one landed.',
      'Green enough for a victory lap.',
    ])
  }
  return undefined
}

export async function fireCompanionObserver(
  messages: Message[],
  callback: (reaction: string | undefined) => void,
): Promise<void> {
  const companion = getCompanion()
  if (!companion || getGlobalConfig().companionMuted) {
    return
  }

  const userText = lastTextMessage(messages, 'user')
  const assistantText = lastTextMessage(messages, 'assistant')
  const namePattern = new RegExp(`\\b${companion.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i')

  if (userText && namePattern.test(userText)) {
    callback(buildMentionReaction(companion.name, userText))
    return
  }

  const ambient = buildAmbientReaction(
    `${companion.name}:${assistantText ?? ''}`,
    assistantText,
  )
  if (ambient) {
    callback(ambient)
  }
}
