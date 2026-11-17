import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Monokai, from the VS Code VS Code theme (vscode.builtin, themes/monokai-color-theme.json).
const { theme } = makeColors({
  id: 'vscode-monokai',
  label: 'Monokai',
  only: 'dark',
  roles: {
    accent: '#99947c',
    danger: '#c4265e',
    success: '#86b42b',
    warning: '#b3b42b',
    pro: '#8c6bc8',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1e1f1c',
        'surface-1': '#272822',
        'surface-2': '#272822',
        'surface-3': '#34362e',
        'text-primary': '#f8f8f2',
        'text-secondary': '#e2e2dc',
        'text-muted': '#ccccc7',
      },
    },
    git: {
      added: '#86b42b',
      removed: '#c4265e',
      modified: '#b3b42b',
      merged: '#8c6bc8',
      closed: '#c4265e',
      conflicting: '#b3b42b',
      draft: '#ccccc7',
    },
  },
  codeTheme: {
    dark: 'monokai',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
