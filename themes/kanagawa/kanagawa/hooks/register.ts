import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Kanagawa, from the Kanagawa VS Code theme (qufiwefefwoyn.kanagawa, themes/kanagawa-color-theme.json).
const { theme } = makeColors({
  id: 'kanagawa',
  label: 'Kanagawa',
  only: 'dark',
  roles: {
    accent: '#6a9589',
    danger: '#e82424',
    success: '#76946a',
    warning: '#ff9e3b',
    pro: '#957fb8',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1f1f28',
        'surface-1': '#1f1f28',
        'surface-2': '#1f1f28',
        'surface-3': '#2a2a31',
        'text-primary': '#dcd7ba',
        'text-secondary': '#dcd7ba',
        'text-muted': '#dcd7ba',
      },
    },
    git: {
      added: '#76946a',
      removed: '#e82424',
      modified: '#ff9e3b',
      merged: '#957fb8',
      closed: '#e82424',
      conflicting: '#ff9e3b',
      draft: '#727169',
    },
  },
  codeTheme: {
    dark: 'kanagawa-wave',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
