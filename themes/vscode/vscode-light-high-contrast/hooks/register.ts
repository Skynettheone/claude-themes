import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Light High Contrast, from the VS Code VS Code theme (vscode.builtin, themes/hc_light.json).
const { theme } = makeColors({
  id: 'vscode-light-high-contrast',
  label: 'Light High Contrast',
  only: 'light',
  roles: {
    accent: '#3794ff',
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
        'text-primary': '#1f1f1f',
        'text-secondary': '#4c4c4c',
        'text-muted': '#797979',
      },
    },
    git: {
      added: '#73c991',
      removed: '#f14c4c',
      modified: '#cca700',
      merged: '#c586c0',
      closed: '#f14c4c',
      conflicting: '#cca700',
      draft: '#797979',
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
