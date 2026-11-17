import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Solarized Dark, from the VS Code VS Code theme (vscode.builtin, themes/solarized-dark-color-theme.json).
const { theme } = makeColors({
  id: 'vscode-solarized-dark',
  label: 'Solarized Dark',
  only: 'dark',
  roles: {
    accent: '#197271',
    danger: '#ffeaea',
    success: '#859900',
    warning: '#b58900',
    pro: '#d33682',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#00212b',
        'surface-1': '#002b36',
        'surface-2': '#002b36',
        'surface-3': '#08313c',
        'text-primary': '#c0c7c7',
        'text-secondary': '#a2aeae',
        'text-muted': '#839496',
      },
    },
    git: {
      added: '#859900',
      removed: '#ffeaea',
      modified: '#b58900',
      merged: '#d33682',
      closed: '#ffeaea',
      conflicting: '#b58900',
      draft: '#839496',
    },
  },
  codeTheme: {
    dark: 'solarized-dark',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
