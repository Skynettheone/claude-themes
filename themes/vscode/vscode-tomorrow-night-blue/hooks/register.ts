import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Tomorrow Night Blue, from the VS Code VS Code theme (vscode.builtin, themes/tomorrow-night-blue-color-theme.json).
const { theme } = makeColors({
  id: 'vscode-tomorrow-night-blue',
  label: 'Tomorrow Night Blue',
  only: 'dark',
  roles: {
    accent: '#bbdaff',
    danger: '#a92049',
    success: '#d1f1a9',
    warning: '#ffeead',
    pro: '#ebbbff',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#001733',
        'surface-1': '#002451',
        'surface-2': '#002451',
        'surface-3': '#0f315b',
        'text-primary': '#ffffff',
        'text-secondary': '#ccd3dc',
        'text-muted': '#99a7b9',
      },
    },
    git: {
      added: '#d1f1a9',
      removed: '#a92049',
      modified: '#ffeead',
      merged: '#ebbbff',
      closed: '#a92049',
      conflicting: '#ffeead',
      draft: '#99a7b9',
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
