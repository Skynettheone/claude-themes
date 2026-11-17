import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Sonokai Espresso, from the Sonokai VS Code theme (sainnhe.sonokai, themes/sonokai-espresso.json).
const { theme } = makeColors({
  id: 'sonokai-espresso',
  label: 'Sonokai Espresso',
  only: 'dark',
  roles: {
    accent: '#a6cd77',
    danger: '#f86882',
    success: '#6c7d51',
    warning: '#597e7a',
    pro: '#9fa0e1',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1f1e1c',
        'surface-1': '#312c2b',
        'surface-2': '#312c2b',
        'surface-3': '#3c3736',
        'text-primary': '#e4e3e1',
        'text-secondary': '#c2bcb8',
        'text-muted': '#a1958f',
      },
    },
    git: {
      added: '#6c7d51',
      removed: '#a14e5c',
      modified: '#597e7a',
      merged: '#9fa0e1',
      closed: '#a14e5c',
      conflicting: '#6f6e92',
      draft: '#4e433f',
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
