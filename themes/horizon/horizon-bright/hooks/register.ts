import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Horizon Bright, from the Horizon VS Code theme (jolaleye.horizon-theme-vscode, themes/horizon-bright.json).
const { theme } = makeColors({
  id: 'horizon-bright',
  label: 'Horizon Bright',
  only: 'light',
  roles: {
    accent: '#e84a72',
    danger: '#f43e5c',
    success: '#60c9a0',
    warning: '#af5427',
    pro: '#ee64ac',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#fdf0ed',
        'surface-1': '#fdf0ed',
        'surface-2': '#fdf0ed',
        'surface-3': '#fdf0ed',
        'text-primary': '#06060c',
        'text-secondary': '#383539',
        'text-muted': '#696466',
      },
    },
    git: {
      added: '#60c9a0',
      removed: '#f43e5c',
      modified: '#af5427',
      merged: '#ee64ac',
      closed: '#f43e5c',
      conflicting: '#af5427',
      draft: '#b2a9a9',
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
