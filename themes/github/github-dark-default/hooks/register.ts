import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub Dark Default, from the GitHub VS Code theme (GitHub.github-vscode-theme, themes/dark-default.json).
const { theme } = makeColors({
  id: 'github-dark-default',
  label: 'GitHub Dark Default',
  only: 'dark',
  roles: {
    accent: '#2f81f7',
    danger: '#f85149',
    success: '#3fb950',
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
        'text-primary': '#e6edf3',
        'text-secondary': '#b2b9c2',
        'text-muted': '#7d8590',
      },
    },
    git: {
      added: '#3fb950',
      removed: '#f85149',
      modified: '#d29922',
      merged: '#bc8cff',
      closed: '#f85149',
      conflicting: '#db6d28',
      draft: '#6e7681',
    },
  },
  codeTheme: {
    dark: 'github-dark-default',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
