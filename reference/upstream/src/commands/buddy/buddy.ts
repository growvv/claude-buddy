import type { LocalCommandCall, LocalCommandResult } from '../../types/command.js'
import {
  createStoredCompanion,
  getCompanion,
  getCompanionCheats,
} from '../../buddy/companion.js'
import {
  RARITIES,
  RARITY_STARS,
  SPECIES,
  type Companion,
  type CompanionCheats,
} from '../../buddy/types.js'
import { getGlobalConfig, saveGlobalConfig } from '../../utils/config.js'

const HELP_TEXT = `Buddy commands:
/buddy                Hatch or pet your companion
/buddy status         Show buddy details
/buddy rename <name>  Rename your buddy
/buddy cheat status   Show local species/rarity cheats
/buddy cheat species <species>
/buddy cheat rarity <rarity>
/buddy cheat clear    Disable local buddy cheats
/buddy mute           Hide buddy reactions
/buddy unmute         Show buddy reactions again`

function withReaction(
  context: Parameters<LocalCommandCall>[1],
  reaction: string | undefined,
  pet = false,
): void {
  const petAt = pet ? Date.now() : undefined
  context.setAppState(prev => {
    const next = {
      ...prev,
      companionReaction: reaction,
    }
    if (petAt !== undefined) {
      next.companionPetAt = petAt
    }
    return next
  })
}

function hatchResult(companion: Companion): LocalCommandResult {
  return {
    type: 'text',
    value: `Buddy hatched: ${companion.name} the ${companion.species} (${RARITY_STARS[companion.rarity]} ${companion.rarity}).`,
  }
}

function formatCompanionCheats(cheats: CompanionCheats | undefined): string {
  if (!cheats) return 'off'
  return [
    cheats.species ? `species=${cheats.species}` : undefined,
    cheats.rarity ? `rarity=${cheats.rarity}` : undefined,
  ]
    .filter(Boolean)
    .join(', ')
}

function statusText(companion: Companion): string {
  const stats = Object.entries(companion.stats)
    .map(([name, value]) => `${name} ${value}`)
    .join(', ')
  const muted = getGlobalConfig().companionMuted ? 'yes' : 'no'
  return [
    `Buddy: ${companion.name}`,
    `Species: ${companion.species}`,
    `Rarity: ${RARITY_STARS[companion.rarity]} ${companion.rarity}`,
    `Hat: ${companion.hat}`,
    `Shiny: ${companion.shiny ? 'yes' : 'no'}`,
    `Muted: ${muted}`,
    `Cheat: ${formatCompanionCheats(getCompanionCheats())}`,
    `Personality: ${companion.personality}`,
    `Stats: ${stats}`,
    `Hatched: ${new Date(companion.hatchedAt).toISOString()}`,
  ].join('\n')
}

function ensureCompanion(): Companion {
  let companion = getCompanion()
  if (companion) {
    return companion
  }

  const stored = createStoredCompanion()
  saveGlobalConfig(current => ({
    ...current,
    companion: stored,
    companionMuted: false,
  }))
  companion = getCompanion()
  if (!companion) {
    throw new Error('failed to hatch buddy companion')
  }
  return companion
}

export const call: LocalCommandCall = async (args, context) => {
  const trimmed = args.trim()
  const [subcommand, ...rest] = trimmed.length > 0 ? trimmed.split(/\s+/) : []
  const action = (subcommand ?? 'pet').toLowerCase()

  if (action === 'help') {
    return { type: 'text', value: HELP_TEXT }
  }

  if (action === 'status') {
    const companion = getCompanion()
    if (!companion) {
      return {
        type: 'text',
        value: 'No buddy hatched yet. Run /buddy to hatch one.',
      }
    }
    return { type: 'text', value: statusText(companion) }
  }

  if (action === 'mute') {
    if (!getCompanion()) {
      return {
        type: 'text',
        value: 'No buddy hatched yet. Run /buddy to hatch one.',
      }
    }
    saveGlobalConfig(current => ({
      ...current,
      companionMuted: true,
    }))
    withReaction(context, undefined)
    return { type: 'text', value: 'Buddy muted.' }
  }

  if (action === 'unmute') {
    const companion = ensureCompanion()
    saveGlobalConfig(current => ({
      ...current,
      companionMuted: false,
    }))
    withReaction(context, `${companion.name} perks up. Back on bubble duty.`)
    return { type: 'text', value: `Buddy unmuted: ${companion.name}.` }
  }

  if (action === 'rename') {
    const nextName = rest.join(' ').trim()
    if (!nextName) {
      return {
        type: 'text',
        value: 'Usage: /buddy rename <name>',
      }
    }
    if (nextName.length > 32) {
      return {
        type: 'text',
        value: 'Buddy name must be 32 characters or fewer.',
      }
    }
    const companion = ensureCompanion()
    saveGlobalConfig(current => ({
      ...current,
      companion: current.companion
        ? { ...current.companion, name: nextName }
        : { ...createStoredCompanion(), name: nextName },
      companionMuted: false,
    }))
    withReaction(context, `${nextName} accepts the rename with suspicious pride.`)
    return {
      type: 'text',
      value: `Buddy renamed from ${companion.name} to ${nextName}.`,
    }
  }

  if (action === 'cheat') {
    const target = rest[0]?.toLowerCase()
    const value = rest.slice(1).join(' ').trim().toLowerCase()
    const usage =
      'Usage: /buddy cheat status | clear | species <species> | rarity <rarity>'

    if (!target || target === 'help') {
      return { type: 'text', value: usage }
    }

    if (target === 'status') {
      return {
        type: 'text',
        value: `Buddy cheat: ${formatCompanionCheats(getCompanionCheats())}.`,
      }
    }

    if (target === 'clear') {
      const currentCheats = getCompanionCheats()
      if (!currentCheats) {
        return { type: 'text', value: 'Buddy cheat already off.' }
      }
      saveGlobalConfig(current => {
        const { companionCheats: _companionCheats, ...restCurrent } = current
        return restCurrent
      })
      const companion = getCompanion()
      if (companion) {
        withReaction(context, `${companion.name} returns to honest bones.`)
      }
      return { type: 'text', value: 'Buddy cheat disabled.' }
    }

    if (target === 'species') {
      if (!SPECIES.includes(value as (typeof SPECIES)[number])) {
        return {
          type: 'text',
          value: `Unknown species. Choose one of: ${SPECIES.join(', ')}`,
        }
      }
      saveGlobalConfig(current => ({
        ...current,
        companionCheats: {
          ...current.companionCheats,
          species: value as (typeof SPECIES)[number],
        },
        companionMuted: false,
      }))
      const companion = ensureCompanion()
      withReaction(
        context,
        `${companion.name} accepts the cheat code. Species pinned to ${value}.`,
      )
      return { type: 'text', value: `Buddy cheat enabled: species=${value}.` }
    }

    if (target === 'rarity') {
      if (!RARITIES.includes(value as (typeof RARITIES)[number])) {
        return {
          type: 'text',
          value: `Unknown rarity. Choose one of: ${RARITIES.join(', ')}`,
        }
      }
      saveGlobalConfig(current => ({
        ...current,
        companionCheats: {
          ...current.companionCheats,
          rarity: value as (typeof RARITIES)[number],
        },
        companionMuted: false,
      }))
      const companion = ensureCompanion()
      withReaction(
        context,
        `${companion.name} accepts the cheat code. Rarity pinned to ${value}.`,
      )
      return { type: 'text', value: `Buddy cheat enabled: rarity=${value}.` }
    }

    return { type: 'text', value: usage }
  }

  if (action !== 'pet') {
    return { type: 'text', value: HELP_TEXT }
  }

  const existing = getCompanion()
  if (!existing) {
    const companion = ensureCompanion()
    withReaction(
      context,
      `${companion.name} hatched. Tiny, alert, and already judging your diffs.`,
      true,
    )
    return hatchResult(companion)
  }

  const wasMuted = getGlobalConfig().companionMuted === true
  if (wasMuted) {
    saveGlobalConfig(current => ({
      ...current,
      companionMuted: false,
    }))
  }
  withReaction(
    context,
    wasMuted
      ? `${existing.name} returns from silent mode and pretends that was intentional.`
      : `${existing.name} leans into the pet and approves your current terminal energy.`,
    true,
  )
  return {
    type: 'text',
    value: wasMuted
      ? `Buddy unmuted: ${existing.name}.`
      : `Buddy purrs: ${existing.name}.`,
  }
}
