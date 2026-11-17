import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Cobalt2, from the Cobalt2 VS Code theme (wesbos.theme-cobalt2, theme/cobalt2.json).
const { theme } = makeColors({
  id: 'cobalt2',
  label: 'Cobalt2',
  only: 'dark',
  roles: {
    accent: '#0088ff',
    danger: '#a22929',
    success: '#3ad900',
    warning: '#ffc600',
    pro: '#fb94ff',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#15232d',
        'surface-1': '#193549',
        'surface-2': '#193549',
        'surface-3': '#274154',
        'text-primary': '#ffffff',
        'text-secondary': '#d4d4d4',
        'text-muted': '#aaaaaa',
      },
    },
    git: {
      added: '#3ad900',
      removed: '#ff628c',
      modified: '#ffc600',
      merged: '#fb94ff',
      closed: '#ff628c',
      conflicting: '#ff7200',
      draft: '#808080',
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
