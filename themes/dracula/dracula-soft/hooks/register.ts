import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Dracula Soft, from the Dracula VS Code theme (dracula-theme.theme-dracula, theme/dracula-soft.json).
const { theme } = makeColors({
  id: 'dracula-soft',
  label: 'Dracula Soft',
  only: 'dark',
  roles: {
    accent: '#7b7f8b',
    danger: '#ee6666',
    success: '#62e884',
    warning: '#97e1f1',
    pro: '#f286c4',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#262626',
        'surface-1': '#282a36',
        'surface-2': '#282a36',
        'surface-3': '#343746',
        'text-primary': '#f6f6f4',
        'text-secondary': '#cfd0d2',
        'text-muted': '#a8aab1',
      },
    },
    git: {
      added: '#62e884',
      removed: '#ee6666',
      modified: '#97e1f1',
      merged: '#f286c4',
      closed: '#ee6666',
      conflicting: '#ffb86c',
      draft: '#7b7f8b',
    },
  },
  codeTheme: {
    dark: 'dracula-soft',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
