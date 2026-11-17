import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Rosé Pine, from the Rosé Pine VS Code theme (mvllow.rose-pine, themes/rose-pine-color-theme.json).
const { theme } = makeColors({
  id: 'rose-pine',
  label: 'Rosé Pine',
  only: 'dark',
  roles: {
    accent: '#c4a7e7',
    danger: '#eb6f92',
    success: '#9ccfd8',
    warning: '#ebbcba',
    pro: '#c4a7e7',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#191724',
        'surface-1': '#191724',
        'surface-2': '#191724',
        'surface-3': '#1f1d2e',
        'text-primary': '#e0def4',
        'text-secondary': '#b8b5cf',
        'text-muted': '#908caa',
      },
    },
    git: {
      added: '#9ccfd8',
      removed: '#908caa',
      modified: '#ebbcba',
      merged: '#c4a7e7',
      closed: '#908caa',
      conflicting: '#eb6f92',
      draft: '#6e6a86',
    },
  },
  codeTheme: {
    dark: 'rose-pine',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
