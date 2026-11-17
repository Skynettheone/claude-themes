import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Noctis Bordo, from the Noctis VS Code theme (liviuschera.noctis, themes/bordo.json).
const { theme } = makeColors({
  id: 'noctis-bordo',
  label: 'Noctis Bordo',
  only: 'dark',
  roles: {
    accent: '#f18eb0',
    danger: '#e34e1c',
    success: {
      seed: '#16b673',
      fillShade: '400',
    },
    warning: {
      seed: '#49e9a6',
      fillShade: '400',
    },
    pro: '#df769b',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#2c2528',
        'surface-1': '#322a2d',
        'surface-2': '#322a2d',
        'surface-3': '#413036',
        'text-primary': '#cbbec2',
        'text-secondary': '#c4a2ae',
        'text-muted': '#be8599',
      },
    },
    git: {
      added: '#16b673',
      removed: '#e34e1c',
      modified: '#49e9a6',
      merged: '#df769b',
      closed: '#e34e1c',
      conflicting: '#ffc180',
      draft: '#5b788b',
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
