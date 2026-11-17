import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Sonokai Andromeda, from the Sonokai VS Code theme (sainnhe.sonokai, themes/sonokai-andromeda.json).
const { theme } = makeColors({
  id: 'sonokai-andromeda',
  label: 'Sonokai Andromeda',
  only: 'dark',
  roles: {
    accent: '#9ed06c',
    danger: '#fb617e',
    success: '#657f53',
    warning: '#4c7c91',
    pro: '#bb97ee',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#181a1c',
        'surface-1': '#2b2d3a',
        'surface-2': '#2b2d3a',
        'surface-3': '#363844',
        'text-primary': '#e1e3e4',
        'text-secondary': '#c2c4ca',
        'text-muted': '#a2a5b1',
      },
    },
    git: {
      added: '#657f53',
      removed: '#a04a60',
      modified: '#4c7c91',
      merged: '#bb97ee',
      closed: '#a04a60',
      conflicting: '#7c69a0',
      draft: '#3f445b',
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
