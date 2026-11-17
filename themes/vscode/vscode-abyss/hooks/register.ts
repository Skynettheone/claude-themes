import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Abyss, from the VS Code VS Code theme (vscode.builtin, themes/abyss-color-theme.json).
const { theme } = makeColors({
  id: 'vscode-abyss',
  label: 'Abyss',
  only: 'dark',
  roles: {
    accent: '#596f99',
    danger: '#ff9da4',
    success: '#d1f1a9',
    warning: '#ffeead',
    pro: '#ebbbff',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#060621',
        'surface-1': '#000c18',
        'surface-2': '#000c18',
        'surface-3': '#0a1222',
        'text-primary': '#a4bae1',
        'text-secondary': '#7a94c4',
        'text-muted': '#516ea7',
      },
    },
    git: {
      added: '#d1f1a9',
      removed: '#ff9da4',
      modified: '#ffeead',
      merged: '#ebbbff',
      closed: '#ff9da4',
      conflicting: '#ffeead',
      draft: '#3d5684',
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
