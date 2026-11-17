import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Night Owl, from the Night Owl VS Code theme (sdras.night-owl, themes/Night Owl-color-theme.json).
const { theme } = makeColors({
  id: 'night-owl',
  label: 'Night Owl',
  only: 'dark',
  roles: {
    accent: '#122d42',
    danger: '#ef5350',
    success: '#22da6e',
    warning: '#a2bffc',
    pro: '#c792ea',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#011627',
        'surface-1': '#011627',
        'surface-2': '#011627',
        'surface-3': '#0e2233',
        'text-primary': '#d6deeb',
        'text-secondary': '#a6b8ca',
        'text-muted': '#7791a8',
      },
    },
    git: {
      added: '#22da6e',
      removed: '#87383e',
      modified: '#a2bffc',
      merged: '#c792ea',
      closed: '#87383e',
      conflicting: '#ccc07f',
      draft: '#395a75',
    },
  },
  codeTheme: {
    dark: 'night-owl',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
