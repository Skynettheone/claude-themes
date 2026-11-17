import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Min Dark, from the Min VS Code theme (miguelsolorio.min-theme, themes/min-dark.json).
const { theme } = makeColors({
  id: 'min-dark',
  label: 'Min Dark',
  only: 'dark',
  roles: {
    accent: '#cccccc',
    danger: '#f14c4c',
    success: '#73c991',
    warning: '#cca700',
    pro: '#c586c0',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1a1a1a',
        'surface-1': '#1f1f1f',
        'surface-2': '#1f1f1f',
        'surface-3': '#252525',
        'text-primary': '#c7c7c7',
        'text-secondary': '#a4a4a4',
        'text-muted': '#818181',
      },
    },
    git: {
      added: '#73c991',
      removed: '#f14c4c',
      modified: '#cca700',
      merged: '#c586c0',
      closed: '#f14c4c',
      conflicting: '#cca700',
      draft: '#444444',
    },
  },
  codeTheme: {
    dark: 'min-dark',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
