import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Everforest Light, from the Everforest VS Code theme (sainnhe.everforest, themes/everforest-light.json).
const { theme } = makeColors({
  id: 'everforest-light',
  label: 'Everforest Light',
  only: 'light',
  roles: {
    accent: '#8da101',
    danger: '#f85552',
    success: '#b7c155',
    warning: '#83b9d0',
    pro: '#df69ba',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#fdf6e3',
        'surface-1': '#fdf6e3',
        'surface-2': '#fdf6e3',
        'surface-3': '#fdf6e3',
        'text-primary': '#5c6a72',
        'text-secondary': '#6e7b7c',
        'text-muted': '#7f8c86',
      },
    },
    git: {
      added: '#b7c155',
      removed: '#fa9188',
      modified: '#83b9d0',
      merged: '#df69ba',
      closed: '#fa9188',
      conflicting: '#ea9ec9',
      draft: '#e0dcc7',
    },
  },
  codeTheme: {
    light: 'everforest-light',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
