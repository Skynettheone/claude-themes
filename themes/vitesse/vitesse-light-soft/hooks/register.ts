import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Vitesse Light Soft, from the Vitesse VS Code theme (antfu.theme-vitesse, themes/vitesse-light-soft.json).
const { theme } = makeColors({
  id: 'vitesse-light-soft',
  label: 'Vitesse Light Soft',
  only: 'light',
  roles: {
    accent: '#1c6b48',
    danger: '#ab5959',
    success: '#1e754f',
    warning: '#296aa3',
    pro: '#a13865',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f1f0e9',
        'surface-1': '#f1f0e9',
        'surface-2': '#f1f0e9',
        'surface-3': '#f1f0e9',
        'text-primary': '#393a34',
        'text-secondary': '#595a54',
        'text-muted': '#797973',
      },
    },
    git: {
      added: '#1e754f',
      removed: '#ab5959',
      modified: '#296aa3',
      merged: '#a13865',
      closed: '#ab5959',
      conflicting: '#a65e2b',
      draft: '#b7b7b0',
    },
  },
  codeTheme: {
    light: 'vitesse-light',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
