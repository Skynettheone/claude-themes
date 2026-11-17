import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Vitesse Black, from the Vitesse VS Code theme (antfu.theme-vitesse, themes/vitesse-black.json).
const { theme } = makeColors({
  id: 'vitesse-black',
  label: 'Vitesse Black',
  only: 'dark',
  roles: {
    accent: '#4d9375',
    danger: '#cb7676',
    success: {
      seed: '#4d9375',
      fillShade: '400',
    },
    warning: {
      seed: '#6394bf',
      fillShade: '400',
    },
    pro: '#d9739f',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#000000',
        'surface-1': '#000000',
        'surface-2': '#000000',
        'surface-3': '#0a0a0a',
        'text-primary': '#afaca2',
        'text-secondary': '#96948d',
        'text-muted': '#7d7c78',
      },
    },
    git: {
      added: '#4d9375',
      removed: '#cb7676',
      modified: '#6394bf',
      merged: '#d9739f',
      closed: '#cb7676',
      conflicting: '#d4976c',
      draft: '#464543',
    },
  },
  codeTheme: {
    dark: 'vitesse-black',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
