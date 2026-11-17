import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub Dark Dimmed, from the GitHub VS Code theme (GitHub.github-vscode-theme, themes/dark-dimmed.json).
const { theme } = makeColors({
  id: 'github-dark-dimmed',
  label: 'GitHub Dark Dimmed',
  only: 'dark',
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
        'surface-0': '#1c2128',
        'surface-1': '#22272e',
        'surface-2': '#22272e',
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
  codeTheme: {
    dark: 'github-dark-dimmed',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
