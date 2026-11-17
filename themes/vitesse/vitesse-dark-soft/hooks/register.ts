import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Vitesse Dark Soft, from the Vitesse VS Code theme (antfu.theme-vitesse, themes/vitesse-dark-soft.json).
const { theme } = makeColors({
  id: 'vitesse-dark-soft',
  label: 'Vitesse Dark Soft',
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
        'surface-0': '#222222',
        'surface-1': '#222222',
        'surface-2': '#222222',
        'surface-3': '#2c2c2b',
        'text-primary': '#cfcbbf',
        'text-secondary': '#aeaba3',
        'text-muted': '#8c8b87',
      },
    },
    git: {
      added: '#4d9375',
      removed: '#cb7676',
      modified: '#6394bf',
      merged: '#d9739f',
      closed: '#cb7676',
      conflicting: '#d4976c',
      draft: '#5d5c5a',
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
