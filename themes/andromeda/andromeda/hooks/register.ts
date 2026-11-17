import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Andromeda, from the Andromeda VS Code theme (EliverLara.andromeda, themes/Andromeda-color-theme.json).
const { theme } = makeColors({
  id: 'andromeda',
  label: 'Andromeda',
  only: 'dark',
  roles: {
    accent: '#746f77',
    danger: '#fc644d',
    success: '#96e072',
    warning: '#ff9f2e',
    pro: '#ff00aa',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#23262e',
        'surface-1': '#23262e',
        'surface-2': '#23262e',
        'surface-3': '#2b303b',
        'text-primary': '#d5ced9',
        'text-secondary': '#b6b0ba',
        'text-muted': '#97919b',
      },
    },
    git: {
      added: '#96e072',
      removed: '#fc644d',
      modified: '#ff9f2e',
      merged: '#ff00aa',
      closed: '#fc644d',
      conflicting: '#ff9f2e',
      draft: '#555555',
    },
  },
  codeTheme: {
    dark: 'andromeeda',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
