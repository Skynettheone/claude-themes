import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Poimandres Storm, from the Poimandres VS Code theme (pmndrs.pmndrs, themes/poimandres-color-theme-storm.json).
const { theme } = makeColors({
  id: 'poimandres-storm',
  label: 'Poimandres Storm',
  only: 'dark',
  roles: {
    accent: '#add7ff',
    danger: '#d0679d',
    success: {
      seed: '#5fb3a1',
      fillShade: '400',
    },
    warning: {
      seed: '#add7ff',
      fillShade: '400',
    },
    pro: '#f087bd',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#252b37',
        'surface-1': '#252b37',
        'surface-2': '#252b37',
        'surface-3': '#2d3340',
        'text-primary': '#a6accd',
        'text-secondary': '#979dbb',
        'text-muted': '#888ea9',
      },
    },
    git: {
      added: '#5fb3a1',
      removed: '#d0679d',
      modified: '#add7ff',
      merged: '#f087bd',
      closed: '#d0679d',
      conflicting: '#d0679d',
      draft: '#50566b',
    },
  },
  codeTheme: {
    dark: 'poimandres',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
