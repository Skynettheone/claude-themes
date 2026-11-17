import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Aura Soft Dark, from the Aura VS Code theme (DaltonMenezes.aura-theme, themes/aura-soft-dark-color-theme.json).
const { theme } = makeColors({
  id: 'aura-soft-dark',
  label: 'Aura Soft Dark',
  only: 'dark',
  roles: {
    accent: '#3b3755',
    danger: '#ff6767',
    success: '#61ffca',
    warning: '#ffca85',
    pro: '#61ffca',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1c1b22',
        'surface-1': '#21202e',
        'surface-2': '#21202e',
        'surface-3': '#2d2c3a',
        'text-primary': '#edecee',
        'text-secondary': '#c4c3c5',
        'text-muted': '#9b9a9c',
      },
    },
    git: {
      added: '#61ffca',
      removed: '#ff6767',
      modified: '#ffca85',
      merged: '#61ffca',
      closed: '#ff6767',
      conflicting: '#a277ff',
      draft: '#4d4d4d',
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
