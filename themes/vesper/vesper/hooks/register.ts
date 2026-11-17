import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Vesper, from the Vesper VS Code theme (raunofreiberg.vesper, themes/Vesper-dark-color-theme.json).
const { theme } = makeColors({
  id: 'vesper',
  label: 'Vesper',
  only: 'dark',
  roles: {
    accent: '#ffc799',
    danger: '#ff8080',
    success: '#73c991',
    warning: '#ffc799',
    pro: '#c586c0',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#101010',
        'surface-1': '#101010',
        'surface-2': '#101010',
        'surface-3': '#1e1e1e',
        'text-primary': '#ffffff',
        'text-secondary': '#cfcfcf',
        'text-muted': '#9f9f9f',
      },
    },
    git: {
      added: '#73c991',
      removed: '#ff8080',
      modified: '#ffc799',
      merged: '#c586c0',
      closed: '#ff8080',
      conflicting: '#ffc799',
      draft: '#9f9f9f',
    },
  },
  codeTheme: {
    dark: 'vesper',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
