import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Gruvbox Dark Hard, from the Gruvbox VS Code theme (jdinhlife.gruvbox, themes/gruvbox-dark-hard.json).
const { theme } = makeColors({
  id: 'gruvbox-dark-hard',
  label: 'Gruvbox Dark Hard',
  only: 'dark',
  roles: {
    accent: '#83a598',
    danger: '#fb4934',
    success: '#98971a',
    warning: '#d79921',
    pro: '#b16286',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1d2021',
        'surface-1': '#1d2021',
        'surface-2': '#1d2021',
        'surface-3': '#292b2a',
        'text-primary': '#ebdbb2',
        'text-secondary': '#caba9b',
        'text-muted': '#a89984',
      },
    },
    git: {
      added: '#98971a',
      removed: '#cc241d',
      modified: '#d79921',
      merged: '#b16286',
      closed: '#cc241d',
      conflicting: '#b16286',
      draft: '#7c6f64',
    },
  },
  codeTheme: {
    dark: 'gruvbox-dark-hard',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
