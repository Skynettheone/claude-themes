import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Vitesse Dark, from the Vitesse VS Code theme (antfu.theme-vitesse, themes/vitesse-dark.json).
const { theme } = makeColors({
  id: 'vitesse-dark',
  label: 'Vitesse Dark',
  only: 'dark',
  roles: {
    accent: '#4d9375',
    danger: '#cb7676',
    success: '#4d9375',
    warning: '#6394bf',
    pro: '#d9739f',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#121212',
        'surface-1': '#121212',
        'surface-2': '#121212',
        'surface-3': '#1d1d1c',
        'text-primary': '#cecabe',
        'text-secondary': '#aaa79f',
        'text-muted': '#858480',
      },
    },
    git: {
      added: '#4d9375',
      removed: '#cb7676',
      modified: '#6394bf',
      merged: '#d9739f',
      closed: '#cb7676',
      conflicting: '#d4976c',
      draft: '#52514f',
    },
  },
  codeTheme: {
    dark: 'vitesse-dark',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
