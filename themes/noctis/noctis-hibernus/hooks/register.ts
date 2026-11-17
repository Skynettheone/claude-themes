import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Noctis Hibernus, from the Noctis VS Code theme (liviuschera.noctis, themes/hibernus.json).
const { theme } = makeColors({
  id: 'noctis-hibernus',
  label: 'Noctis Hibernus',
  only: 'light',
  roles: {
    accent: '#00c6e0',
    danger: '#ff4000',
    success: '#009456',
    warning: '#14b832',
    pro: '#ff5792',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e7f2f3',
        'surface-1': '#f4f6f6',
        'surface-2': '#f4f6f6',
        'surface-3': '#f4f6f6',
        'text-primary': '#005661',
        'text-secondary': '#2f6d75',
        'text-muted': '#5e8489',
      },
    },
    git: {
      added: '#009456',
      removed: '#ff4000',
      modified: '#14b832',
      merged: '#ff5792',
      closed: '#ff4000',
      conflicting: '#e9a149',
      draft: '#c1beb1',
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
