import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub Light Colorblind, from GitHub's VS Code theme (primer/github-vscode-theme 6.3.5, themes/light-colorblind.json).
const { theme, problems } = makeColors({
  id: 'github-light-colorblind',
  label: 'GitHub Light Colorblind',
  only: 'light',
  codeTheme: { light: 'github-light-colorblind' },
  roles: {
    accent: '#0969da',
    danger: '#b35900',
    success: '#0969da',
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
        'text-primary': '#24292f',
        'text-secondary': '#3e444c',
        'text-muted': '#57606a',
      },
    },
    git: {
      added: '#0969da',
      removed: '#b35900',
      modified: '#9a6700',
      merged: '#8250df',
      closed: '#b35900',
      conflicting: '#b35900',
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
