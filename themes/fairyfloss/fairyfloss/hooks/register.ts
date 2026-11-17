import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// fairyfloss, from the fairyfloss VS Code theme (nopjmp.fairyfloss, themes/fairyfloss-color-theme.json).
const { theme } = makeColors({
  id: 'fairyfloss',
  label: 'fairyfloss',
  only: 'dark',
  roles: {
    accent: '#c990a5',
    danger: '#f8f8f2',
    success: '#afecad',
    warning: '#cca700',
    pro: '#c586c0',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#343242',
        'surface-1': '#3d3a4d',
        'surface-2': '#3d3a4d',
        'surface-3': '#3d3a4d',
        'text-primary': '#f8f8f2',
        'text-secondary': '#f8f8f2',
        'text-muted': '#f8f8f2',
      },
    },
    git: {
      added: '#afecad',
      removed: '#f8f8f2',
      modified: '#cca700',
      merged: '#c586c0',
      closed: '#f8f8f2',
      conflicting: '#cca700',
      draft: '#f8f8f2',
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
