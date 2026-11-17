import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Shades of Purple Super Dark, from the Shades of Purple VS Code theme (ahmadawais.shades-of-purple, themes/shades-of-purple-color-theme-super-dark.json).
const { theme } = makeColors({
  id: 'shades-of-purple-super-dark',
  label: 'Shades of Purple Super Dark',
  only: 'dark',
  roles: {
    accent: '#fad000',
    danger: '#e43937',
    success: '#3ad900',
    warning: '#fad000',
    pro: '#ff2c70',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#131327',
        'surface-1': '#191830',
        'surface-2': '#191830',
        'surface-3': '#27263c',
        'text-primary': '#ffffff',
        'text-secondary': '#d2ccf4',
        'text-muted': '#a599e9',
      },
    },
    git: {
      added: '#3ad900',
      removed: '#e43937',
      modified: '#fad000',
      merged: '#ff2c70',
      closed: '#e43937',
      conflicting: '#ff7200',
      draft: '#60598e',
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
