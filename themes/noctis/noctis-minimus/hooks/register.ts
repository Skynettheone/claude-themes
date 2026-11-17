import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Noctis Minimus, from the Noctis VS Code theme (liviuschera.noctis, themes/minimus.json).
const { theme } = makeColors({
  id: 'noctis-minimus',
  label: 'Noctis Minimus',
  only: 'dark',
  roles: {
    accent: '#5998c0',
    danger: '#b96346',
    success: '#3f8d6c',
    warning: '#72c09f',
    pro: '#c28097',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#17232b',
        'surface-1': '#1b2932',
        'surface-2': '#1b2932',
        'surface-3': '#202e37',
        'text-primary': '#c5cdd3',
        'text-secondary': '#94b2c4',
        'text-muted': '#6496b4',
      },
    },
    git: {
      added: '#3f8d6c',
      removed: '#b96346',
      modified: '#72c09f',
      merged: '#c28097',
      closed: '#b96346',
      conflicting: '#dfc09f',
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
