import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Catppuccin Mocha, from the Catppuccin VS Code theme (catppuccin.catppuccin-vsc, themes/mocha.json).
const { theme } = makeColors({
  id: 'catppuccin-mocha',
  label: 'Catppuccin Mocha',
  only: 'dark',
  roles: {
    accent: '#89b4fa',
    danger: '#f38ba8',
    success: '#a6e3a1',
    warning: '#f9e2af',
    pro: '#f5c2e7',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#11111b',
        'surface-1': '#1e1e2e',
        'surface-2': '#1e1e2e',
        'surface-3': '#28293a',
        'text-primary': '#cdd6f4',
        'text-secondary': '#cdd6f4',
        'text-muted': '#cdd6f4',
      },
    },
    git: {
      added: '#a6e3a1',
      removed: '#f38ba8',
      modified: '#f9e2af',
      merged: '#f5c2e7',
      closed: '#f38ba8',
      conflicting: '#cba6f7',
      draft: '#6c7086',
    },
  },
  codeTheme: {
    dark: 'catppuccin-mocha',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
