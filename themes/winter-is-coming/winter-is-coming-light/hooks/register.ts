import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Winter is Coming Light, from the Winter is Coming VS Code theme (johnpapa.winteriscoming, themes/WinterIsComing-light-color-theme.json).
const { theme } = makeColors({
  id: 'winter-is-coming-light',
  label: 'Winter is Coming Light',
  only: 'light',
  roles: {
    accent: '#236ebf',
    danger: '#ef5350',
    success: '#08916a',
    warning: '#1857a4',
    pro: '#7c4dff',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f3f3f3',
        'surface-1': '#ffffff',
        'surface-2': '#ffffff',
        'surface-3': '#ffffff',
        'text-primary': '#236ebf',
        'text-secondary': '#4176ab',
        'text-muted': '#5f7e97',
      },
    },
    git: {
      added: '#08916a',
      removed: '#ef5350',
      modified: '#1857a4',
      merged: '#7c4dff',
      closed: '#ef5350',
      conflicting: '#1857a4',
      draft: '#5f7e97',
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
