import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Rosé Pine Dawn, from the Rosé Pine VS Code theme (mvllow.rose-pine, themes/rose-pine-dawn-color-theme.json).
const { theme } = makeColors({
  id: 'rose-pine-dawn',
  label: 'Rosé Pine Dawn',
  only: 'light',
  roles: {
    accent: '#907aa9',
    danger: '#b4637a',
    success: '#56949f',
    warning: '#d7827e',
    pro: '#907aa9',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#faf4ed',
        'surface-1': '#faf4ed',
        'surface-2': '#faf4ed',
        'surface-3': '#faf4ed',
        'text-primary': '#575279',
        'text-secondary': '#686486',
        'text-muted': '#797593',
      },
    },
    git: {
      added: '#56949f',
      removed: '#797593',
      modified: '#d7827e',
      merged: '#907aa9',
      closed: '#797593',
      conflicting: '#b4637a',
      draft: '#9893a5',
    },
  },
  codeTheme: {
    light: 'rose-pine-dawn',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
