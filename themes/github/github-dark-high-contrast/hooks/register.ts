import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub Dark High Contrast, from GitHub's VS Code theme (primer/github-vscode-theme 6.3.5, themes/dark-high-contrast.json).
const { theme, problems } = makeColors({
  id: 'github-dark-high-contrast',
  label: 'GitHub Dark High Contrast',
  only: 'dark',
  codeTheme: { dark: 'github-dark-high-contrast' },
  contrast: 'more',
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
        'surface-0': '#0a0c10',
        'surface-1': '#272b33',
        'surface-2': '#272b33',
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
