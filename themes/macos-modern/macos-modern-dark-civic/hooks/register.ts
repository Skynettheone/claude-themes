import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// macOS Modern Dark Civic, from the macOS Modern VS Code theme (davidbwaters.macos-modern-theme, themes/color/big-sur-dark/xcode-civic.json).
const { theme } = makeColors({
  id: 'macos-modern-dark-civic',
  label: 'macOS Modern Dark Civic',
  only: 'dark',
  roles: {
    accent: '#3675a2',
    danger: '#e21515',
    success: '#73c991',
    warning: '#ffc501',
    pro: '#c586c0',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#232222',
        'surface-1': '#232222',
        'surface-2': '#232222',
        'surface-3': '#403e3e',
        'text-primary': '#dddddd',
        'text-secondary': '#c2c2c2',
        'text-muted': '#a8a8a8',
      },
    },
    git: {
      added: '#73c991',
      removed: '#e21515',
      modified: '#ffc501',
      merged: '#c586c0',
      closed: '#e21515',
      conflicting: '#ffc501',
      draft: '#777777',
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
