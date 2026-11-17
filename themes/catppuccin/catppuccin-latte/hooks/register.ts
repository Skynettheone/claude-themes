import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Catppuccin Latte, from the Catppuccin VS Code theme (catppuccin.catppuccin-vsc, themes/latte.json).
const { theme } = makeColors({
  id: 'catppuccin-latte',
  label: 'Catppuccin Latte',
  only: 'light',
  roles: {
    accent: '#1e66f5',
    danger: '#d20f39',
    success: '#40a02b',
    warning: '#df8e1d',
    pro: '#ea76cb',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e6e9ef',
        'surface-1': '#eff1f5',
        'surface-2': '#eff1f5',
        'surface-3': '#eff1f5',
        'text-primary': '#4c4f69',
        'text-secondary': '#4c4f69',
        'text-muted': '#4c4f69',
      },
    },
    git: {
      added: '#40a02b',
      removed: '#d20f39',
      modified: '#df8e1d',
      merged: '#ea76cb',
      closed: '#d20f39',
      conflicting: '#8839ef',
      draft: '#9ca0b0',
    },
  },
  codeTheme: {
    light: 'catppuccin-latte',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
