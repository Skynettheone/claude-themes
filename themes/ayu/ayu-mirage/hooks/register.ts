import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Ayu Mirage, from the Ayu VS Code theme (teabyii.ayu, ayu-mirage.json).
const { theme } = makeColors({
  id: 'ayu-mirage',
  label: 'Ayu Mirage',
  only: 'dark',
  roles: {
    accent: '#ffcc66',
    danger: '#ff6666',
    success: '#87d96c',
    warning: '#80bfff',
    pro: '#ddbbff',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1f2430',
        'surface-1': '#242936',
        'surface-2': '#242936',
        'surface-3': '#282e3b',
        'text-primary': '#cccac2',
        'text-secondary': '#a8abae',
        'text-muted': '#858c99',
      },
    },
    git: {
      added: '#87d96c',
      removed: '#f27983',
      modified: '#80bfff',
      merged: '#ddbbff',
      closed: '#f27983',
      conflicting: '#ff6666',
      draft: '#4c5363',
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
