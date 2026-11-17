import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Darcula, from the Darcula VS Code theme (rokoroku.vscode-theme-darcula, themes/darcula.json).
const { theme } = makeColors({
  id: 'darcula',
  label: 'Darcula',
  only: 'dark',
  roles: {
    accent: '#007acc',
    danger: '#f14c4c',
    success: '#73c991',
    warning: '#cca700',
    pro: '#c586c0',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#242424',
        'surface-1': '#242424',
        'surface-2': '#242424',
        'surface-3': '#2e2e2e',
        'text-primary': '#cccccc',
        'text-secondary': '#aaaaaa',
        'text-muted': '#898989',
      },
    },
    git: {
      added: '#73c991',
      removed: '#f14c4c',
      modified: '#cca700',
      merged: '#c586c0',
      closed: '#f14c4c',
      conflicting: '#cca700',
      draft: '#898989',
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
