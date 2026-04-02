import type { Command } from '../../commands.js'

const buddy = {
  type: 'local',
  name: 'buddy',
  description: 'Hatch, pet, and manage your companion buddy',
  argumentHint: '[status|pet|rename <name>|mute|unmute|help]',
  supportsNonInteractive: true,
  immediate: true,
  load: () => import('./buddy.js'),
} satisfies Command

export default buddy
