import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Noctis Azureus, from the Noctis VS Code theme (liviuschera.noctis, themes/azureus.json).
const { theme } = makeColors({
  id: 'noctis-azureus',
  label: 'Noctis Azureus',
  only: 'dark',
  roles: {
    accent: '#49ace9',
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
        'surface-0': '#062132',
        'surface-1': '#07273b',
        'surface-2': '#07273b',
        'surface-3': '#09334e',
        'text-primary': '#becfda',
        'text-secondary': '#90bad6',
        'text-muted': '#61a6d1',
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
