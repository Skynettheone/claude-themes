import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Gruvbox Material Dark, from the Gruvbox Material VS Code theme (sainnhe.gruvbox-material, themes/gruvbox-material-dark.json).
const { theme } = makeColors({
  id: 'gruvbox-material-dark',
  label: 'Gruvbox Material Dark',
  only: 'dark',
  roles: {
    accent: '#a9b665',
    danger: '#ea6962',
    success: {
      seed: '#79814e',
      fillShade: '400',
    },
    warning: {
      seed: '#5e7c75',
      fillShade: '400',
    },
    pro: '#d3869b',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#292828',
        'surface-1': '#292828',
        'surface-2': '#292828',
        'surface-3': '#33312f',
        'text-primary': '#d4be98',
        'text-secondary': '#baa68a',
        'text-muted': '#9f8f7b',
      },
    },
    git: {
      added: '#79814e',
      removed: '#a2514c',
      modified: '#5e7c75',
      merged: '#d3869b',
      closed: '#a2514c',
      conflicting: '#946370',
      draft: '#5a524c',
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
