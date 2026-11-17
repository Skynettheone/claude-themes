import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Light Modern, from the VS Code VS Code theme (vscode.builtin, themes/light_modern.json).
const { theme } = makeColors({
  id: 'vscode-light-modern',
  label: 'Light Modern',
  only: 'light',
  roles: {
    accent: '#005fb8',
    danger: '#f85149',
    success: '#73c991',
    warning: '#cca700',
    pro: '#c586c0',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f8f8f8',
        'surface-1': '#ffffff',
        'surface-2': '#ffffff',
        'surface-3': '#ffffff',
        'text-primary': '#3b3b3b',
        'text-secondary': '#3b3b3b',
        'text-muted': '#3b3b3b',
      },
    },
    git: {
      added: '#73c991',
      removed: '#f85149',
      modified: '#cca700',
      merged: '#c586c0',
      closed: '#f85149',
      conflicting: '#cca700',
      draft: '#3b3b3b',
    },
  },
  codeTheme: {
    light: 'light-plus',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
