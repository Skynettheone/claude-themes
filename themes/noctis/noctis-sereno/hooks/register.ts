import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Noctis Sereno, from the Noctis VS Code theme (liviuschera.noctis, themes/sereno.json).
const { theme } = makeColors({
  id: 'noctis-sereno',
  label: 'Noctis Sereno',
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
        'surface-0': '#052629',
        'surface-1': '#062e32',
        'surface-2': '#062e32',
        'surface-3': '#083f44',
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
