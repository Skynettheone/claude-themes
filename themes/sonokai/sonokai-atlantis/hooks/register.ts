import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Sonokai Atlantis, from the Sonokai VS Code theme (sainnhe.sonokai, themes/sonokai-atlantis.json).
const { theme } = makeColors({
  id: 'sonokai-atlantis',
  label: 'Sonokai Atlantis',
  only: 'dark',
  roles: {
    accent: '#9dd274',
    danger: '#ff6578',
    success: '#648156',
    warning: '#4e7e90',
    pro: '#ba9cf3',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#181a1c',
        'surface-1': '#2a2f38',
        'surface-2': '#2a2f38',
        'surface-3': '#353a42',
        'text-primary': '#e1e3e4',
        'text-secondary': '#bbc0c6',
        'text-muted': '#959ca9',
      },
    },
    git: {
      added: '#648156',
      removed: '#a24d5c',
      modified: '#4e7e90',
      merged: '#ba9cf3',
      closed: '#a24d5c',
      conflicting: '#7b6da2',
      draft: '#424b5b',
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
