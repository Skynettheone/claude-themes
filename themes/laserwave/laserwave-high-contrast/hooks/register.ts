import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// LaserWave High Contrast, from the LaserWave VS Code theme (jaredkent.laserwave, themes/LaserWave-high-contrast-color-theme.json).
const { theme } = makeColors({
  id: 'laserwave-high-contrast',
  label: 'LaserWave High Contrast',
  only: 'dark',
  roles: {
    accent: '#eb64b9',
    danger: '#ff3e7b',
    success: '#74dfc4',
    warning: '#3feabf',
    pro: '#b381c5',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#27212e',
        'surface-1': '#27212e',
        'surface-2': '#27212e',
        'surface-3': '#342e3b',
        'text-primary': '#ffffff',
        'text-secondary': '#d4d2d5',
        'text-muted': '#a9a6ab',
      },
    },
    git: {
      added: '#74dfc4',
      removed: '#d887f5',
      modified: '#3feabf',
      merged: '#b381c5',
      closed: '#d887f5',
      conflicting: '#ff52bf',
      draft: '#92889d',
    },
  },
  codeTheme: {
    dark: 'laserwave',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
