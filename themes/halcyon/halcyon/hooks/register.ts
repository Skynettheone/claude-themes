import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Halcyon, from the Halcyon VS Code theme (brittanychiang.halcyon-vscode, themes/halcyon-color-theme.json).
const { theme } = makeColors({
  id: 'halcyon',
  label: 'Halcyon',
  only: 'dark',
  roles: {
    accent: '#ffcc66',
    danger: '#ef6b73',
    success: '#bae67e',
    warning: '#5ccfe6',
    pro: '#c3a6ff',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#171c28',
        'surface-1': '#1d2433',
        'surface-2': '#1d2433',
        'surface-3': '#252c3b',
        'text-primary': '#d7dce2',
        'text-secondary': '#bcc3cf',
        'text-muted': '#a2aabc',
      },
    },
    git: {
      added: '#bae67e',
      removed: '#ef6b73',
      modified: '#5ccfe6',
      merged: '#c3a6ff',
      closed: '#ef6b73',
      conflicting: '#ef6b73',
      draft: '#4d5870',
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
