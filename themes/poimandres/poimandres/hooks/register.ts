import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Poimandres, from the Poimandres VS Code theme (pmndrs.pmndrs, themes/poimandres-color-theme.json).
const { theme } = makeColors({
  id: 'poimandres',
  label: 'Poimandres',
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
        'surface-0': '#1b1e28',
        'surface-1': '#1b1e28',
        'surface-2': '#1b1e28',
        'surface-3': '#232732',
        'text-primary': '#a6accd',
        'text-secondary': '#9297b4',
        'text-muted': '#7d829c',
      },
    },
    git: {
      added: '#5fb3a1',
      removed: '#d0679d',
      modified: '#add7ff',
      merged: '#f087bd',
      closed: '#d0679d',
      conflicting: '#d0679d',
      draft: '#43475b',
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
