import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub Dark Colorblind, from the GitHub VS Code theme (GitHub.github-vscode-theme, themes/dark-colorblind.json).
const { theme } = makeColors({
  id: 'github-dark-colorblind',
  label: 'GitHub Dark Colorblind',
  only: 'dark',
  roles: {
    accent: '#58a6ff',
    danger: '#d47616',
    success: '#58a6ff',
    warning: '#d29922',
    pro: '#bc8cff',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#010409',
        'surface-1': '#0d1117',
        'surface-2': '#0d1117',
        'surface-3': '#161b22',
        'text-primary': '#c9d1d9',
        'text-secondary': '#aab2bc',
        'text-muted': '#8b949e',
      },
    },
    git: {
      added: '#58a6ff',
      removed: '#d47616',
      modified: '#d29922',
      merged: '#bc8cff',
      closed: '#d47616',
      conflicting: '#d47616',
      draft: '#6e7681',
    },
  },
  codeTheme: {
    dark: 'github-dark-colorblind',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
