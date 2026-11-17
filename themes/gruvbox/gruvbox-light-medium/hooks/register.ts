import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Gruvbox Light Medium, from the Gruvbox VS Code theme (jdinhlife.gruvbox, themes/gruvbox-light-medium.json).
const { theme } = makeColors({
  id: 'gruvbox-light-medium',
  label: 'Gruvbox Light Medium',
  only: 'light',
  roles: {
    accent: '#076678',
    danger: '#9d0006',
    success: '#98971a',
    warning: '#d79921',
    pro: '#b16286',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#fbf1c7',
        'surface-1': '#fbf1c7',
        'surface-2': '#fbf1c7',
        'surface-3': '#fbf1c7',
        'text-primary': '#3c3836',
        'text-secondary': '#5c544d',
        'text-muted': '#7c6f64',
      },
    },
    git: {
      added: '#98971a',
      removed: '#cc241d',
      modified: '#d79921',
      merged: '#b16286',
      closed: '#cc241d',
      conflicting: '#b16286',
      draft: '#a89984',
    },
  },
  codeTheme: {
    light: 'gruvbox-light-medium',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
