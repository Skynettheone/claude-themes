import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Kimbie Dark, from the VS Code VS Code theme (vscode.builtin, themes/kimbie-dark-color-theme.json).
const { theme } = makeColors({
  id: 'vscode-kimbie-dark',
  label: 'Kimbie Dark',
  only: 'dark',
  roles: {
    accent: '#a57a4c',
    danger: '#f14c4c',
    success: '#73c991',
    warning: '#cca700',
    pro: '#c586c0',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#221a0f',
        'surface-1': '#221a0f',
        'surface-2': '#221a0f',
        'surface-3': '#3a2e1e',
        'text-primary': '#e2cab0',
        'text-secondary': '#c4aa8c',
        'text-muted': '#a58968',
      },
    },
    git: {
      added: '#73c991',
      removed: '#f14c4c',
      modified: '#cca700',
      merged: '#c586c0',
      closed: '#f14c4c',
      conflicting: '#cca700',
      draft: '#8c7356',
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
