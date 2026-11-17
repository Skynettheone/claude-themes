import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Noctis Lilac, from the Noctis VS Code theme (liviuschera.noctis, themes/lilac.json).
const { theme } = makeColors({
  id: 'noctis-lilac',
  label: 'Noctis Lilac',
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
        'surface-0': '#edecf8',
        'surface-1': '#f2f1f8',
        'surface-2': '#f2f1f8',
        'surface-3': '#f2f1f8',
        'text-primary': '#0c006b',
        'text-secondary': '#413982',
        'text-muted': '#767299',
      },
    },
    git: {
      added: '#009456',
      removed: '#ff4000',
      modified: '#14b832',
      merged: '#ff5792',
      closed: '#ff4000',
      conflicting: '#e9a149',
      draft: '#c1bcb2',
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
