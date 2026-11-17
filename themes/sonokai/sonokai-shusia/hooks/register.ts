import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Sonokai Shusia, from the Sonokai VS Code theme (sainnhe.sonokai, themes/sonokai-shusia.json).
const { theme } = makeColors({
  id: 'sonokai-shusia',
  label: 'Sonokai Shusia',
  only: 'dark',
  roles: {
    accent: '#9ecd6f',
    danger: '#f85e84',
    success: '#667c4f',
    warning: '#547b83',
    pro: '#ab9df2',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1a181a',
        'surface-1': '#2d2a2e',
        'surface-2': '#2d2a2e',
        'surface-3': '#383539',
        'text-primary': '#e3e1e4',
        'text-secondary': '#bdbac0',
        'text-muted': '#97939b',
      },
    },
    git: {
      added: '#667c4f',
      removed: '#a0475f',
      modified: '#547b83',
      merged: '#ab9df2',
      closed: '#a0475f',
      conflicting: '#746b9d',
      draft: '#49464e',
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
