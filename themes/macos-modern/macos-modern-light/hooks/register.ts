import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// macOS Modern Light, from the macOS Modern VS Code theme (davidbwaters.macos-modern-theme, themes/color/big-sur-light/xcode-default.json).
const { theme } = makeColors({
  id: 'macos-modern-light',
  label: 'macOS Modern Light',
  only: 'light',
  roles: {
    accent: '#ffffff',
    danger: '#ff0000',
    success: '#73c991',
    warning: '#cca700',
    pro: '#c586c0',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f8f8f7',
        'surface-1': '#ffffff',
        'surface-2': '#ffffff',
        'surface-3': '#ffffff',
        'text-primary': '#000000',
        'text-secondary': '#171717',
        'text-muted': '#2e2e2e',
      },
    },
    git: {
      added: '#73c991',
      removed: '#ff0000',
      modified: '#cca700',
      merged: '#c586c0',
      closed: '#ff0000',
      conflicting: '#cca700',
      draft: '#2e2e2e',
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
