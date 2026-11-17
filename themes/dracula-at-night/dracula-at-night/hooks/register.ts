import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Dracula At Night, from the Dracula At Night VS Code theme (bceskavich.theme-dracula-at-night, theme/dracula-at-night.json).
const { theme } = makeColors({
  id: 'dracula-at-night',
  label: 'Dracula At Night',
  only: 'dark',
  roles: {
    accent: '#6272a4',
    danger: '#ff5555',
    success: '#2fd651',
    warning: '#ffb86c',
    pro: '#de559c',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0e1419',
        'surface-1': '#0e1419',
        'surface-2': '#0e1419',
        'surface-3': '#253340',
        'text-primary': '#f8f8f2',
        'text-secondary': '#c8cdd9',
        'text-muted': '#98a2c0',
      },
    },
    git: {
      added: '#2fd651',
      removed: '#ff5555',
      modified: '#ffb86c',
      merged: '#de559c',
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
