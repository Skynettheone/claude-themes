import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub's default light palette (Primer "light"): canvas #ffffff on a #f6f8fa page,
// text #1f2328 / #424a53 / #59636e, and Primer's light-mode role colors.
const { theme, problems } = makeColors({
  id: 'github-light',
  label: 'GitHub Light',
  only: 'light',
  codeTheme: { light: 'github-light' },
  roles: {
    accent: '#0969da',
    danger: '#d1242f',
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
        'text-secondary': '#424a53',
        'text-muted': '#59636e',
      },
    },
    git: {
      added: '#1a7f37',
      removed: '#d1242f',
      modified: '#9a6700',
      merged: '#8250df',
      closed: '#d1242f',
      conflicting: '#bc4c00',
      draft: '#59636e',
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
