import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Catppuccin Macchiato, from the Catppuccin VS Code theme (catppuccin.catppuccin-vsc, themes/macchiato.json).
const { theme } = makeColors({
  id: 'catppuccin-macchiato',
  label: 'Catppuccin Macchiato',
  only: 'dark',
  roles: {
    accent: '#8aadf4',
    danger: '#ed8796',
    success: '#a6da95',
    warning: '#eed49f',
    pro: '#f5bde6',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#181926',
        'surface-1': '#24273a',
        'surface-2': '#24273a',
        'surface-3': '#2e3145',
        'text-primary': '#cad3f5',
        'text-secondary': '#cad3f5',
        'text-muted': '#cad3f5',
      },
    },
    git: {
      added: '#a6da95',
      removed: '#ed8796',
      modified: '#eed49f',
      merged: '#f5bde6',
      closed: '#ed8796',
      conflicting: '#c6a0f6',
      draft: '#6e738d',
    },
  },
  codeTheme: {
    dark: 'catppuccin-macchiato',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
