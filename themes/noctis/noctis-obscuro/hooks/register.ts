import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Noctis Obscuro, from the Noctis VS Code theme (liviuschera.noctis, themes/obscuro.json).
const { theme } = makeColors({
  id: 'noctis-obscuro',
  label: 'Noctis Obscuro',
  only: 'dark',
  roles: {
    accent: '#40d4e7',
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
        'surface-0': '#021012',
        'surface-1': '#031417',
        'surface-2': '#031417',
        'surface-3': '#062e32',
        'text-primary': '#b2cacd',
        'text-secondary': '#a2b4b6',
        'text-muted': '#929ea0',
      },
    },
    git: {
      added: '#16b673',
      removed: '#e34e1c',
      modified: '#49e9a6',
      merged: '#df769b',
      closed: '#e34e1c',
      conflicting: '#e4b781',
      draft: '#647e82',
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
