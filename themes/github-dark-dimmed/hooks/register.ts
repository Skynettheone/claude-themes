import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub's dark dimmed palette (Primer "dark_dimmed"): a softer slate canvas #212830,
// overlays #262c36, text #d1d7e0 / #b7bdc8 / #9198a1, and Primer's dimmed foreground role colors.
const { theme, problems } = makeColors({
  id: 'github-dark-dimmed',
  label: 'GitHub Dark Dimmed',
  only: 'dark',
  codeTheme: { dark: 'github-dark-dimmed' },
  roles: {
    accent: '#539bf5',
    danger: '#f47067',
    success: '#6bc46d',
    warning: '#daaa3f',
    pro: '#b083f0',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#212830',
        'surface-1': '#262c36',
        'surface-2': '#262c36',
        'surface-3': '#262c36',
        'text-primary': '#d1d7e0',
        'text-secondary': '#b7bdc8',
        'text-muted': '#9198a1',
      },
    },
    git: {
      added: '#6bc46d',
      removed: '#f47067',
      modified: '#daaa3f',
      merged: '#b083f0',
      closed: '#f47067',
      conflicting: '#e0823d',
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
