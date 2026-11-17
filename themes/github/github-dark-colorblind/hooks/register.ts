import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub Dark Colorblind, from GitHub's VS Code theme (primer/github-vscode-theme 6.3.5, themes/dark-colorblind.json).
const { theme, problems } = makeColors({
  id: 'github-dark-colorblind',
  label: 'GitHub Dark Colorblind',
  only: 'dark',
  codeTheme: { dark: 'github-dark-colorblind' },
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
        'surface-0': '#0d1117',
        'surface-1': '#161b22',
        'surface-2': '#161b22',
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
