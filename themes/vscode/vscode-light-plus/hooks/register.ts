import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Light+, from the VS Code VS Code theme (vscode.builtin, themes/light_plus.json).
const { theme } = makeColors({
  id: 'vscode-light-plus',
  label: 'Light+',
  only: 'light',
  roles: {
    accent: '#007acc',
    danger: '#f14c4c',
    success: '#73c991',
    warning: '#cca700',
    pro: '#c586c0',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#ffffff',
        'surface-1': '#ffffff',
        'surface-2': '#ffffff',
        'surface-3': '#ffffff',
        'text-primary': '#000000',
        'text-secondary': '#303030',
        'text-muted': '#616161',
      },
    },
    git: {
      added: '#73c991',
      removed: '#f14c4c',
      modified: '#cca700',
      merged: '#c586c0',
      closed: '#f14c4c',
      conflicting: '#cca700',
      draft: '#616161',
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
