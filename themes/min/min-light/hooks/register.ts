import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Min Light, from the Min VS Code theme (miguelsolorio.min-theme, themes/min-light.json).
const { theme } = makeColors({
  id: 'min-light',
  label: 'Min Light',
  only: 'light',
  roles: {
    accent: '#000000',
    danger: '#d32f2f',
    success: '#77cc00',
    warning: '#f29718',
    pro: '#9966cc',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f6f6f6',
        'surface-1': '#ffffff',
        'surface-2': '#ffffff',
        'surface-3': '#ffffff',
        'text-primary': '#212121',
        'text-secondary': '#535353',
        'text-muted': '#858585',
      },
    },
    git: {
      added: '#77cc00',
      removed: '#d32f2f',
      modified: '#f29718',
      merged: '#9966cc',
      closed: '#d32f2f',
      conflicting: '#f29718',
      draft: '#aaaaaa',
    },
  },
  codeTheme: {
    light: 'min-light',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
