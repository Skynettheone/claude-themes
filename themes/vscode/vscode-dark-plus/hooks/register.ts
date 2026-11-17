import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Dark+, from the VS Code VS Code theme (vscode.builtin, themes/dark_plus.json).
const { theme } = makeColors({
  id: 'vscode-dark-plus',
  label: 'Dark+',
  only: 'dark',
  roles: {
    accent: '#007acc',
    danger: '#f14c4c',
    success: '#73c991',
    warning: '#cca700',
    pro: '#c586c0',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1e1e1e',
        'surface-1': '#1e1e1e',
        'surface-2': '#1e1e1e',
        'surface-3': '#252526',
        'text-primary': '#d4d4d4',
        'text-secondary': '#bdbdbd',
        'text-muted': '#a6a6a6',
      },
    },
    git: {
      added: '#73c991',
      removed: '#f14c4c',
      modified: '#cca700',
      merged: '#c586c0',
      closed: '#f14c4c',
      conflicting: '#cca700',
      draft: '#a6a6a6',
    },
  },
  codeTheme: {
    dark: 'dark-plus',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
