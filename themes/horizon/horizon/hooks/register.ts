import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Horizon, from the Horizon VS Code theme (jolaleye.horizon-theme-vscode, themes/horizon.json).
const { theme } = makeColors({
  id: 'horizon',
  label: 'Horizon',
  only: 'dark',
  roles: {
    accent: '#e95378',
    danger: '#f43e5c',
    success: '#24a075',
    warning: '#fab38e',
    pro: '#ee64ac',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1c1e26',
        'surface-1': '#1c1e26',
        'surface-2': '#1c1e26',
        'surface-3': '#232530',
        'text-primary': '#d5d8da',
        'text-secondary': '#b0b3b6',
        'text-muted': '#8b8e92',
      },
    },
    git: {
      added: '#24a075',
      removed: '#f43e5c',
      modified: '#fab38e',
      merged: '#ee64ac',
      closed: '#f43e5c',
      conflicting: '#fab38e',
      draft: '#54565c',
    },
  },
  codeTheme: {
    dark: 'horizon',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
