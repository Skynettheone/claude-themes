import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// GitHub's default light and dark palettes (Primer "light" and "dark") in one theme,
// so the app follows the system's light or dark setting the way github.com does.
const { theme, problems } = makeColors({
  id: 'github-auto',
  label: 'GitHub',
  codeTheme: { light: 'github-light', dark: 'github-dark' },
  light: {
    roles: {
      accent: '#0969da',
      danger: '#d1242f',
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
  dark: {
    roles: {
      accent: '#4493f8',
      danger: '#f85149',
      success: '#3fb950',
      warning: '#d29922',
      pro: '#ab7df8',
    },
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
