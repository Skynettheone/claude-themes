import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Noctis Viola, from the Noctis VS Code theme (liviuschera.noctis, themes/viola.json).
const { theme } = makeColors({
  id: 'noctis-viola',
  label: 'Noctis Viola',
  only: 'dark',
  roles: {
    accent: '#bf8ef1',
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
        'surface-0': '#2b2136',
        'surface-1': '#30243d',
        'surface-2': '#30243d',
        'surface-3': '#3d2e4d',
        'text-primary': '#ccbfd9',
        'text-secondary': '#bca4d4',
        'text-muted': '#ab89ce',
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
