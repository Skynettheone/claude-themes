import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Atom One Dark, from the Atom One VS Code theme (akamud.vscode-theme-onedark, themes/OneDark.json).
const { theme } = makeColors({
  id: 'atom-one-dark',
  label: 'Atom One Dark',
  only: 'dark',
  roles: {
    accent: '#528bff',
    danger: '#f14c4c',
    success: {
      seed: '#73c991',
      fillShade: '400',
    },
    warning: {
      seed: '#cca700',
      fillShade: '400',
    },
    pro: '#c586c0',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#21252b',
        'surface-1': '#282c34',
        'surface-2': '#282c34',
        'surface-3': '#353b45',
        'text-primary': '#abb2bf',
        'text-secondary': '#9ea4b0',
        'text-muted': '#9097a2',
      },
    },
    git: {
      added: '#73c991',
      removed: '#f14c4c',
      modified: '#cca700',
      merged: '#c586c0',
      closed: '#f14c4c',
      conflicting: '#cca700',
      draft: '#777c87',
    },
  },
  codeTheme: {
    dark: 'one-dark-pro',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
