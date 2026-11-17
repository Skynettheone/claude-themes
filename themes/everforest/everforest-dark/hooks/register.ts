import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Everforest Dark, from the Everforest VS Code theme (sainnhe.everforest, themes/everforest-dark.json).
const { theme } = makeColors({
  id: 'everforest-dark',
  label: 'Everforest Dark',
  only: 'dark',
  roles: {
    accent: '#a7c080',
    danger: '#e67e80',
    success: {
      seed: '#7a8c66',
      fillShade: '400',
    },
    warning: {
      seed: '#608986',
      fillShade: '400',
    },
    pro: '#d699b6',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#2d353b',
        'surface-1': '#2d353b',
        'surface-2': '#2d353b',
        'surface-3': '#373e42',
        'text-primary': '#d3c6aa',
        'text-secondary': '#b4b19d',
        'text-muted': '#959c90',
      },
    },
    git: {
      added: '#7a8c66',
      removed: '#a16366',
      modified: '#608986',
      merged: '#d699b6',
      closed: '#a16366',
      conflicting: '#977488',
      draft: '#4f585e',
    },
  },
  codeTheme: {
    dark: 'everforest-dark',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
