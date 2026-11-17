import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Radical, from the Radical VS Code theme (dhedgecock.radical-vscode, dist/Radical.json).
const { theme } = makeColors({
  id: 'radical',
  label: 'Radical',
  only: 'dark',
  roles: {
    accent: '#a8ffef',
    danger: '#ff1767',
    success: '#a3ff57',
    warning: '#ffb000',
    pro: '#fa61b8',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#100f1a',
        'surface-1': '#141322',
        'surface-2': '#141322',
        'surface-3': '#242947',
        'text-primary': '#93e0e3',
        'text-secondary': '#94cad4',
        'text-muted': '#94b4c4',
      },
    },
    git: {
      added: '#a3ff57',
      removed: '#ff427b',
      modified: '#ffb000',
      merged: '#fa61b8',
      closed: '#ff427b',
      conflicting: '#ff428a',
      draft: '#415e6c',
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
