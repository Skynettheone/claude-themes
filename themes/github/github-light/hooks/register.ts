import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub Light, from GitHub's VS Code theme (primer/github-vscode-theme 6.3.5, themes/light.json).
const { theme, problems } = makeColors({
  id: 'github-light',
  label: 'GitHub Light',
  only: 'light',
  codeTheme: { light: 'github-light' },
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
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
