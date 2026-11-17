import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Atom Material, from the Atom Material VS Code theme (tobiasalthoff.atom-material-theme, themes/Atom Material Theme-color-theme.json).
const { theme } = makeColors({
  id: 'atom-material',
  label: 'Atom Material',
  only: 'dark',
  roles: {
    accent: '#2c383d',
    danger: '#ff5d4e',
    success: '#cddc39',
    warning: '#ffca28',
    pro: '#e23673',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#20292e',
        'surface-1': '#263238',
        'surface-2': '#263238',
        'surface-3': '#303c41',
        'text-primary': '#d4d4d4',
        'text-secondary': '#bac2c3',
        'text-muted': '#a1b0b2',
      },
    },
    git: {
      added: '#cddc39',
      removed: '#ef5350',
      modified: '#ffca28',
      merged: '#e23673',
      closed: '#ef5350',
      conflicting: '#f69864',
      draft: '#6a777a',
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
