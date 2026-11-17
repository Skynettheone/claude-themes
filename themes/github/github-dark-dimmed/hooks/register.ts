import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub Dark Dimmed, from GitHub's VS Code theme (primer/github-vscode-theme 6.3.5, themes/dark-dimmed.json).
const { theme, problems } = makeColors({
  id: 'github-dark-dimmed',
  label: 'GitHub Dark Dimmed',
  only: 'dark',
  codeTheme: { dark: 'github-dark-dimmed' },
  roles: {
    accent: '#539bf5',
    danger: '#e5534b',
    success: '#57ab5a',
    warning: '#c69026',
    pro: '#b083f0',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#22272e',
        'surface-1': '#2d333b',
        'surface-2': '#2d333b',
        'surface-3': '#2d333b',
        'text-primary': '#cdd9e5',
        'text-secondary': '#aebbc8',
        'text-muted': '#909dab',
      },
    },
    git: {
      added: '#57ab5a',
      removed: '#e5534b',
      modified: '#c69026',
      merged: '#b083f0',
      closed: '#e5534b',
      conflicting: '#cc6b2c',
      draft: '#636e7b',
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
