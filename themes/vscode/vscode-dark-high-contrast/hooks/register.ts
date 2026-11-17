import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Dark High Contrast, from the VS Code VS Code theme (vscode.builtin, themes/hc_black.json).
const { theme } = makeColors({
  id: 'vscode-dark-high-contrast',
  label: 'Dark High Contrast',
  only: 'dark',
  roles: {
    accent: '#3794ff',
    danger: '#f14c4c',
    success: '#73c991',
    warning: '#cca700',
    pro: '#c586c0',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#000000',
        'surface-1': '#000000',
        'surface-2': '#000000',
        'surface-3': '#0f0f0f',
        'text-primary': '#ffffff',
        'text-secondary': '#cccccc',
        'text-muted': '#999999',
      },
    },
    git: {
      added: '#73c991',
      removed: '#f14c4c',
      modified: '#cca700',
      merged: '#c586c0',
      closed: '#f14c4c',
      conflicting: '#cca700',
      draft: '#999999',
    },
  },
  contrast: 'more',
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
