import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Dracula, from the Dracula VS Code theme (dracula-theme.theme-dracula, theme/dracula.json).
const { theme } = makeColors({
  id: 'dracula',
  label: 'Dracula',
  only: 'dark',
  roles: {
    accent: '#6272a4',
    danger: '#ff5555',
    success: '#50fa7b',
    warning: '#8be9fd',
    pro: '#ff79c6',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#21222c',
        'surface-1': '#282a36',
        'surface-2': '#282a36',
        'surface-3': '#343746',
        'text-primary': '#f8f8f2',
        'text-secondary': '#c8cdd9',
        'text-muted': '#98a2c0',
      },
    },
    git: {
      added: '#50fa7b',
      removed: '#ff5555',
      modified: '#8be9fd',
      merged: '#ff79c6',
      closed: '#ff5555',
      conflicting: '#ffb86c',
      draft: '#6272a4',
    },
  },
  codeTheme: {
    dark: 'dracula',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
