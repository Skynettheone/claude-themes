import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Shades of Purple, from the Shades of Purple VS Code theme (ahmadawais.shades-of-purple, themes/shades-of-purple-color-theme.json).
const { theme } = makeColors({
  id: 'shades-of-purple',
  label: 'Shades of Purple',
  only: 'dark',
  roles: {
    accent: '#b362ff',
    danger: '#e53938',
    success: '#3ad900',
    warning: '#fad000',
    pro: '#ff2c70',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#222244',
        'surface-1': '#2d2b55',
        'surface-2': '#2d2b55',
        'surface-3': '#3a385f',
        'text-primary': '#ffffff',
        'text-secondary': '#d2ccf4',
        'text-muted': '#a599e9',
      },
    },
    git: {
      added: '#3ad900',
      removed: '#e53938',
      modified: '#fad000',
      merged: '#ff2c70',
      closed: '#e53938',
      conflicting: '#ff7200',
      draft: '#6a63a0',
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
