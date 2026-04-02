import {
  EYES,
  HATS,
  RARITIES,
  RARITY_WEIGHTS,
  SPECIES,
  STAT_NAMES,
  type Companion,
  type CompanionBones,
  type Rarity,
  type StatName,
  type StoredCompanion,
} from "./types.js"

export const BUDDY_SALT = "friend-2026-401"

export type Roll = {
  bones: CompanionBones
  inspirationSeed: number
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return function next() {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hashString(input: string): number {
  let h = 2166136261
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function pick<T>(rng: () => number, arr: readonly T[]): T {
  return arr[Math.floor(rng() * arr.length)] as T
}

function rollRarity(rng: () => number): Rarity {
  const total = Object.values(RARITY_WEIGHTS).reduce((a, b) => a + b, 0)
  let score = rng() * total
  for (const rarity of RARITIES) {
    score -= RARITY_WEIGHTS[rarity]
    if (score < 0) {
      return rarity
    }
  }
  return "common"
}

const RARITY_FLOOR: Record<Rarity, number> = {
  common: 5,
  uncommon: 15,
  rare: 25,
  epic: 35,
  legendary: 50,
}

function rollStats(
  rng: () => number,
  rarity: Rarity,
): Record<StatName, number> {
  const floor = RARITY_FLOOR[rarity]
  const peak = pick(rng, STAT_NAMES)
  let dump = pick(rng, STAT_NAMES)
  while (dump === peak) {
    dump = pick(rng, STAT_NAMES)
  }

  const stats = {} as Record<StatName, number>
  for (const name of STAT_NAMES) {
    if (name === peak) {
      stats[name] = Math.min(100, floor + 50 + Math.floor(rng() * 30))
      continue
    }
    if (name === dump) {
      stats[name] = Math.max(1, floor - 10 + Math.floor(rng() * 15))
      continue
    }
    stats[name] = floor + Math.floor(rng() * 40)
  }
  return stats
}

function rollFrom(rng: () => number): Roll {
  const rarity = rollRarity(rng)
  const bones: CompanionBones = {
    rarity,
    species: pick(rng, SPECIES),
    eye: pick(rng, EYES),
    hat: rarity === "common" ? "none" : pick(rng, HATS),
    shiny: rng() < 0.01,
    stats: rollStats(rng, rarity),
  }
  return {
    bones,
    inspirationSeed: Math.floor(rng() * 1e9),
  }
}

export function rollCompanion(userId: string): Roll {
  return rollFrom(mulberry32(hashString(userId + BUDDY_SALT)))
}

export function rollCompanionWithSeed(seed: string): Roll {
  return rollFrom(mulberry32(hashString(seed)))
}

export function createCompanion(
  userId: string,
  stored: StoredCompanion,
): Companion {
  const { bones } = rollCompanion(userId)
  return {
    ...stored,
    ...bones,
  }
}
