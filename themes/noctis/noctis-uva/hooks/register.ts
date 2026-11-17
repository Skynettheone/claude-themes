import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Noctis Uva, from the Noctis VS Code theme (liviuschera.noctis, themes/uva.json).
const { theme } = makeColors({
  id: 'noctis-uva',
  label: 'Noctis Uva',
  only: 'dark',
  roles: {
    accent: '#998ef1',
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
        'surface-0': '#232136',
        'surface-1': '#292640',
        'surface-2': '#292640',
        'surface-3': '#2f2c49',
        'text-primary': '#c5c2d6',
        'text-secondary': '#ada8d0',
        'text-muted': '#958dc9',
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
