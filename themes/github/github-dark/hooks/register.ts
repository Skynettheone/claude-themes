import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub Dark, from the GitHub VS Code theme (GitHub.github-vscode-theme, themes/dark.json).
const { theme } = makeColors({
  id: 'github-dark',
  label: 'GitHub Dark',
  only: 'dark',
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
        'surface-0': '#1f2428',
        'surface-1': '#24292e',
        'surface-2': '#24292e',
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
  codeTheme: {
    dark: 'github-dark',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
