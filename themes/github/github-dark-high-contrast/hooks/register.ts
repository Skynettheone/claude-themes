import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub Dark High Contrast, from the GitHub VS Code theme (GitHub.github-vscode-theme, themes/dark-high-contrast.json).
const { theme } = makeColors({
  id: 'github-dark-high-contrast',
  label: 'GitHub Dark High Contrast',
  only: 'dark',
  roles: {
    accent: '#71b7ff',
    danger: '#ff6a69',
    success: '#26cd4d',
    warning: '#f0b72f',
    pro: '#cb9eff',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#010409',
        'surface-1': '#0a0c10',
        'surface-2': '#0a0c10',
        'surface-3': '#272b33',
        'text-primary': '#f0f3f6',
        'text-secondary': '#f0f3f6',
        'text-muted': '#f0f3f6',
      },
    },
    git: {
      added: '#26cd4d',
      removed: '#ff6a69',
      modified: '#f0b72f',
      merged: '#cb9eff',
      closed: '#ff6a69',
      conflicting: '#e7811d',
      draft: '#9ea7b3',
    },
  },
  codeTheme: {
    dark: 'github-dark-high-contrast',
  },
  contrast: 'more',
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
