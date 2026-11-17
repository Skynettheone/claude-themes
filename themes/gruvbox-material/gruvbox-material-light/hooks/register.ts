import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Gruvbox Material Light, from the Gruvbox Material VS Code theme (sainnhe.gruvbox-material, themes/gruvbox-material-light.json).
const { theme } = makeColors({
  id: 'gruvbox-material-light',
  label: 'Gruvbox Material Light',
  only: 'light',
  roles: {
    accent: '#6c782e',
    danger: '#c14a4a',
    success: '#a1a567',
    warning: '#89a097',
    pro: '#945e80',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#fbf1c7',
        'surface-1': '#fbf1c7',
        'surface-2': '#fbf1c7',
        'surface-3': '#fbf1c7',
        'text-primary': '#654735',
        'text-secondary': '#7c6554',
        'text-muted': '#928374',
      },
    },
    git: {
      added: '#a1a567',
      removed: '#d78879',
      modified: '#89a097',
      merged: '#945e80',
      closed: '#d78879',
      conflicting: '#ba959a',
      draft: '#c9b99a',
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
