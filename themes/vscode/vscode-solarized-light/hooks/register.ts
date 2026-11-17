import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Solarized Light, from the VS Code VS Code theme (vscode.builtin, themes/solarized-light-color-theme.json).
const { theme } = makeColors({
  id: 'vscode-solarized-light',
  label: 'Solarized Light',
  only: 'light',
  roles: {
    accent: '#b49471',
    danger: '#dc322f',
    success: '#859900',
    warning: '#b58900',
    pro: '#d33682',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#eee8d5',
        'surface-1': '#fdf6e3',
        'surface-2': '#fdf6e3',
        'surface-3': '#fdf6e3',
        'text-primary': '#586e75',
        'text-secondary': '#5e747c',
        'text-muted': '#657b83',
      },
    },
    git: {
      added: '#859900',
      removed: '#dc322f',
      modified: '#b58900',
      merged: '#d33682',
      closed: '#dc322f',
      conflicting: '#b58900',
      draft: '#657b83',
    },
  },
  codeTheme: {
    light: 'solarized-light',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
