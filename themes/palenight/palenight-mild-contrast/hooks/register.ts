import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Palenight Mild Contrast, from the Palenight VS Code theme (whizkydee.material-palenight-theme, themes/palenight-mild-contrast.json).
const { theme } = makeColors({
  id: 'palenight-mild-contrast',
  label: 'Palenight Mild Contrast',
  only: 'dark',
  roles: {
    accent: '#2c2f40',
    danger: '#ef5350',
    success: {
      seed: '#a9c77d',
      fillShade: '400',
    },
    warning: {
      seed: '#d0b285',
      fillShade: '400',
    },
    pro: '#c792ea',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#242839',
        'surface-1': '#292d3e',
        'surface-2': '#292d3e',
        'surface-3': '#31364a',
        'text-primary': '#bfc7d5',
        'text-secondary': '#a8b0cf',
        'text-muted': '#929ac9',
      },
    },
    git: {
      added: '#a9c77d',
      removed: '#994248',
      modified: '#d0b285',
      merged: '#c792ea',
      closed: '#994248',
      conflicting: '#d4c584',
      draft: '#4d5371',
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
