import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Winter is Coming Dark Blue, from the Winter is Coming VS Code theme (johnpapa.winteriscoming, themes/WinterIsComing-dark-blue-color-theme.json).
const { theme } = makeColors({
  id: 'winter-is-coming-dark-blue',
  label: 'Winter is Coming Dark Blue',
  only: 'dark',
  roles: {
    accent: '#219fd5',
    danger: '#ef5350',
    success: '#22da6e',
    warning: '#219fd5',
    pro: '#c792ea',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#011627',
        'surface-1': '#011627',
        'surface-2': '#011627',
        'surface-3': '#0b2942',
        'text-primary': '#a7dbf7',
        'text-secondary': '#8ab6d0',
        'text-muted': '#6d91aa',
      },
    },
    git: {
      added: '#22da6e',
      removed: '#ef5350',
      modified: '#219fd5',
      merged: '#c792ea',
      closed: '#ef5350',
      conflicting: '#219fd5',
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
