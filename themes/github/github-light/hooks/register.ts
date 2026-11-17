import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub Light, from the GitHub VS Code theme (GitHub.github-vscode-theme, themes/light.json).
const { theme } = makeColors({
  id: 'github-light',
  label: 'GitHub Light',
  only: 'light',
  roles: {
    accent: '#0366d6',
    danger: '#cb2431',
    success: '#28a745',
    warning: '#f9c513',
    pro: '#5a32a3',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f6f8fa',
        'surface-1': '#ffffff',
        'surface-2': '#ffffff',
        'surface-3': '#ffffff',
        'text-primary': '#24292e',
        'text-secondary': '#474e56',
        'text-muted': '#6a737d',
      },
    },
    git: {
      added: '#28a745',
      removed: '#d73a49',
      modified: '#005cc5',
      merged: '#5a32a3',
      closed: '#d73a49',
      conflicting: '#e36209',
      draft: '#959da5',
    },
  },
  codeTheme: {
    light: 'github-light',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
