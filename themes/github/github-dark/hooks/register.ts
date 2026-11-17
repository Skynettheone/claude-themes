import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub Dark, from GitHub's VS Code theme (primer/github-vscode-theme 6.3.5, themes/dark.json).
const { theme, problems } = makeColors({
  id: 'github-dark',
  label: 'GitHub Dark',
  only: 'dark',
  codeTheme: { dark: 'github-dark' },
  roles: {
    accent: '#79b8ff',
    danger: '#f97583',
    success: '#34d058',
    warning: '#ffea7f',
    pro: '#b392f0',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#24292e',
        'surface-1': '#2f363d',
        'surface-2': '#2f363d',
        'surface-3': '#2f363d',
        'text-primary': '#e1e4e8',
        'text-secondary': '#bbc0c6',
        'text-muted': '#959da5',
      },
    },
    git: {
      added: '#34d058',
      removed: '#ea4a5a',
      modified: '#79b8ff',
      merged: '#b392f0',
      closed: '#ea4a5a',
      conflicting: '#ffab70',
      draft: '#6a737d',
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
