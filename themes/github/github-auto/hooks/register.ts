import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub Light Default and GitHub Dark Default, from GitHub's VS Code theme
// (primer/github-vscode-theme 6.3.5), following the system's light or dark setting.
const { theme, problems } = makeColors({
  id: 'github-auto',
  label: 'GitHub Auto',
  codeTheme: { light: 'github-light-default', dark: 'github-dark-default' },
  light: {
    roles: {
      accent: '#0969da',
      danger: '#cf222e',
      success: '#1a7f37',
      warning: '#9a6700',
      pro: '#8250df',
    },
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
  dark: {
    roles: {
      accent: '#2f81f7',
      danger: '#f85149',
      success: '#3fb950',
      warning: '#d29922',
      pro: '#bc8cff',
    },
    gray: {
      anchors: {
        'surface-0': '#0d1117',
        'surface-1': '#161b22',
        'surface-2': '#161b22',
        'surface-3': '#161b22',
        'text-primary': '#e6edf3',
        'text-secondary': '#b2b9c2',
        'text-muted': '#7d8590',
      },
    },
    git: {
      added: '#3fb950',
      removed: '#f85149',
      modified: '#d29922',
      merged: '#bc8cff',
      closed: '#f85149',
      conflicting: '#db6d28',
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
