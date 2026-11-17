import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Dark Modern, from the VS Code VS Code theme (vscode.builtin, themes/dark_modern.json).
const { theme } = makeColors({
  id: 'vscode-dark-modern',
  label: 'Dark Modern',
  only: 'dark',
  roles: {
    accent: '#4daafc',
    danger: '#f85149',
    success: '#73c991',
    warning: '#cca700',
    pro: '#c586c0',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#181818',
        'surface-1': '#1f1f1f',
        'surface-2': '#1f1f1f',
        'surface-3': '#313131',
        'text-primary': '#cccccc',
        'text-secondary': '#b4b4b4',
        'text-muted': '#9d9d9d',
      },
    },
    git: {
      added: '#73c991',
      removed: '#f85149',
      modified: '#cca700',
      merged: '#c586c0',
      closed: '#f85149',
      conflicting: '#cca700',
      draft: '#9d9d9d',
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
