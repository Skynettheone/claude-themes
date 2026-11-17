import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub's default dark palette (Primer "dark"): canvas #0d1117, overlays #161b22,
// text #f0f6fc / #c9d1d9 / #9198a1, and Primer's dark-mode role colors.
const { theme, problems } = makeColors({
  id: 'github-dark',
  label: 'GitHub Dark',
  only: 'dark',
  codeTheme: { dark: 'github-dark' },
  roles: {
    accent: '#4493f8',
    danger: '#f85149',
    success: '#3fb950',
    warning: '#d29922',
    pro: '#ab7df8',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0d1117',
        'surface-1': '#151b23',
        'surface-2': '#161b22',
        'surface-3': '#1c2128',
        'text-primary': '#f0f6fc',
        'text-secondary': '#c9d1d9',
        'text-muted': '#9198a1',
      },
    },
    git: {
      added: '#3fb950',
      removed: '#f85149',
      modified: '#d29922',
      merged: '#ab7df8',
      closed: '#f85149',
      conflicting: '#db6d28',
      draft: '#9198a1',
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
