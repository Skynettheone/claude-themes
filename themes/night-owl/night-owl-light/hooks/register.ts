import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Night Owl Light, from the Night Owl VS Code theme (sdras.night-owl, themes/Night Owl-Light-color-theme.json).
const { theme } = makeColors({
  id: 'night-owl-light',
  label: 'Night Owl Light',
  only: 'light',
  roles: {
    accent: '#93a1a1',
    danger: '#403f53',
    success: '#08916a',
    warning: '#daaa01',
    pro: '#d6438a',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f0f0f0',
        'surface-1': '#fbfbfb',
        'surface-2': '#fbfbfb',
        'surface-3': '#fbfbfb',
        'text-primary': '#403f53',
        'text-secondary': '#403f53',
        'text-muted': '#403f53',
      },
    },
    git: {
      added: '#08916a',
      removed: '#403f53',
      modified: '#daaa01',
      merged: '#d6438a',
      closed: '#403f53',
      conflicting: '#daaa01',
      draft: '#403f53',
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
