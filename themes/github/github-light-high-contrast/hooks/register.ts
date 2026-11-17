import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub Light High Contrast, from the GitHub VS Code theme (GitHub.github-vscode-theme, themes/light-high-contrast.json).
const { theme } = makeColors({
  id: 'github-light-high-contrast',
  label: 'GitHub Light High Contrast',
  only: 'light',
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
  codeTheme: {
    light: 'github-light-high-contrast',
  },
  contrast: 'more',
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
