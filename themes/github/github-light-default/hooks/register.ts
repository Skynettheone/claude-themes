import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub Light Default, from the GitHub VS Code theme (GitHub.github-vscode-theme, themes/light-default.json).
const { theme } = makeColors({
  id: 'github-light-default',
  label: 'GitHub Light Default',
  only: 'light',
  roles: {
    accent: '#0969da',
    danger: '#cf222e',
    success: '#1a7f37',
    warning: '#9a6700',
    pro: '#8250df',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f6f8fa',
        'surface-1': '#ffffff',
        'surface-2': '#ffffff',
        'surface-3': '#ffffff',
        'text-primary': '#1f2328',
        'text-secondary': '#42484f',
        'text-muted': '#656d76',
      },
    },
    git: {
      added: '#1a7f37',
      removed: '#cf222e',
      modified: '#9a6700',
      merged: '#8250df',
      closed: '#cf222e',
      conflicting: '#bc4c00',
      draft: '#6e7781',
    },
  },
  codeTheme: {
    light: 'github-light-default',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
