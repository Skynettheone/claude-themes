import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Vitesse Light, from the Vitesse VS Code theme (antfu.theme-vitesse, themes/vitesse-light.json).
const { theme } = makeColors({
  id: 'vitesse-light',
  label: 'Vitesse Light',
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
        'surface-0': '#ffffff',
        'surface-1': '#ffffff',
        'surface-2': '#ffffff',
        'surface-3': '#ffffff',
        'text-primary': '#393a34',
        'text-secondary': '#5c5c57',
        'text-muted': '#7e7f7a',
      },
    },
    git: {
      added: '#1e754f',
      removed: '#ab5959',
      modified: '#296aa3',
      merged: '#a13865',
      closed: '#ab5959',
      conflicting: '#a65e2b',
      draft: '#c1c1bf',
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
