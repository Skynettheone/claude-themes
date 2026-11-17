import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Rosé Pine Moon, from the Rosé Pine VS Code theme (mvllow.rose-pine, themes/rose-pine-moon-color-theme.json).
const { theme } = makeColors({
  id: 'rose-pine-moon',
  label: 'Rosé Pine Moon',
  only: 'dark',
  roles: {
    accent: '#c4a7e7',
    danger: '#eb6f92',
    success: '#9ccfd8',
    warning: '#ea9a97',
    pro: '#c4a7e7',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#232136',
        'surface-1': '#232136',
        'surface-2': '#232136',
        'surface-3': '#2a273f',
        'text-primary': '#e0def4',
        'text-secondary': '#b8b5cf',
        'text-muted': '#908caa',
      },
    },
    git: {
      added: '#9ccfd8',
      removed: '#908caa',
      modified: '#ea9a97',
      merged: '#c4a7e7',
      closed: '#908caa',
      conflicting: '#eb6f92',
      draft: '#6e6a86',
    },
  },
  codeTheme: {
    dark: 'rose-pine-moon',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
