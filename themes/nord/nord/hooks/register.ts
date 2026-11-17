import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Nord, from the Nord VS Code theme (arcticicestudio.nord-visual-studio-code, themes/nord-color-theme.json).
const { theme } = makeColors({
  id: 'nord',
  label: 'Nord',
  only: 'dark',
  roles: {
    accent: '#88c0d0',
    danger: '#bf616a',
    success: '#a3be8c',
    warning: '#ebcb8b',
    pro: '#b48ead',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#2e3440',
        'surface-1': '#2e3440',
        'surface-2': '#2e3440',
        'surface-3': '#343b49',
        'text-primary': '#d8dee9',
        'text-secondary': '#d0d6e0',
        'text-muted': '#c7cdd8',
      },
    },
    git: {
      added: '#a3be8c',
      removed: '#bf616a',
      modified: '#ebcb8b',
      merged: '#b48ead',
      closed: '#bf616a',
      conflicting: '#5e81ac',
      draft: '#727884',
    },
  },
  codeTheme: {
    dark: 'nord',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
