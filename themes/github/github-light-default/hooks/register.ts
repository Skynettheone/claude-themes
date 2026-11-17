import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub Light Default, from GitHub's VS Code theme (primer/github-vscode-theme 6.3.5, themes/light-default.json).
const { theme, problems } = makeColors({
  id: 'github-light-default',
  label: 'GitHub Light Default',
  only: 'light',
  codeTheme: { light: 'github-light-default' },
  roles: {
    accent: '#0969da',
    danger: '#cf222e',
    success: '#1a7f37',
    warning: '#9a6700',
    pro: '#8250df',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f6f8fa',
        'surface-1': '#ffffff',
        'surface-2': '#ffffff',
        'surface-3': '#ffffff',
        'text-primary': '#1f2328',
        'text-secondary': '#42484f',
        'text-muted': '#656d76',
      },
    },
    git: {
      added: '#1a7f37',
      removed: '#cf222e',
      modified: '#9a6700',
      merged: '#8250df',
      closed: '#cf222e',
      conflicting: '#bc4c00',
      draft: '#6e7781',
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
