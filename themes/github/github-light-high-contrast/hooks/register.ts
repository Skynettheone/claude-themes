import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub Light High Contrast, from GitHub's VS Code theme (primer/github-vscode-theme 6.3.5, themes/light-high-contrast.json).
const { theme, problems } = makeColors({
  id: 'github-light-high-contrast',
  label: 'GitHub Light High Contrast',
  only: 'light',
  codeTheme: { light: 'github-light-high-contrast' },
  contrast: 'more',
  roles: {
    accent: '#0349b4',
    danger: '#a0111f',
    success: '#055d20',
    warning: '#744500',
    pro: '#622cbc',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#ffffff',
        'surface-1': '#ffffff',
        'surface-2': '#ffffff',
        'surface-3': '#ffffff',
        'text-primary': '#0e1116',
        'text-secondary': '#0e1116',
        'text-muted': '#0e1116',
      },
    },
    git: {
      added: '#055d20',
      removed: '#a0111f',
      modified: '#744500',
      merged: '#622cbc',
      closed: '#a0111f',
      conflicting: '#873800',
      draft: '#66707b',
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
