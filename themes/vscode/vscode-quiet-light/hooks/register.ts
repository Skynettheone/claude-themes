import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Quiet Light, from the VS Code VS Code theme (vscode.builtin, themes/quietlight-color-theme.json).
const { theme } = makeColors({
  id: 'vscode-quiet-light',
  label: 'Quiet Light',
  only: 'light',
  roles: {
    accent: '#9769dc',
    danger: '#f1897f',
    success: '#73c991',
    warning: '#cca700',
    pro: '#c586c0',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f2f2f2',
        'surface-1': '#f5f5f5',
        'surface-2': '#f5f5f5',
        'surface-3': '#f5f5f5',
        'text-primary': '#333333',
        'text-secondary': '#443e3f',
        'text-muted': '#54494b',
      },
    },
    git: {
      added: '#73c991',
      removed: '#f1897f',
      modified: '#cca700',
      merged: '#c586c0',
      closed: '#f1897f',
      conflicting: '#cca700',
      draft: '#54494b',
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
