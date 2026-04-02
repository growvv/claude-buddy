import { describe, expect, test } from 'bun:test'
import { rollWithSeed } from '../src/buddy/companion.js'

describe('buddy companion rolls', () => {
  test('species and rarity cheats override deterministic bones coherently', () => {
    const base = rollWithSeed('buddy-seed')
    const cheated = rollWithSeed('buddy-seed', {
      species: 'robot',
      rarity: 'legendary',
    })

    expect(base.bones.eye).toBe(cheated.bones.eye)
    expect(base.bones.shiny).toBe(cheated.bones.shiny)
    expect(cheated.bones.species).toBe('robot')
    expect(cheated.bones.rarity).toBe('legendary')
    expect(cheated.bones.hat).not.toBe('none')
  })
})
