import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Atom One Light, from the Atom One VS Code theme (akamud.vscode-theme-onelight, themes/OneLight.json).
const { theme } = makeColors({
  id: 'atom-one-light',
  label: 'Atom One Light',
  only: 'light',
  roles: {
    accent: '#526fff',
    danger: '#f14c4c',
    success: '#73c991',
    warning: '#cca700',
    pro: '#c586c0',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#eaeaeb',
        'surface-1': '#fafafa',
        'surface-2': '#fafafa',
        'surface-3': '#fafafa',
        'text-primary': '#383a42',
        'text-secondary': '#575960',
        'text-muted': '#76787d',
      },
    },
    git: {
      added: '#73c991',
      removed: '#f14c4c',
      modified: '#cca700',
      merged: '#c586c0',
      closed: '#f14c4c',
      conflicting: '#cca700',
      draft: '#86878c',
    },
  },
  codeTheme: {
    light: 'one-light',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
