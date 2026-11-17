import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Winter is Coming Dark Black, from the Winter is Coming VS Code theme (johnpapa.winteriscoming, themes/WinterIsComing-dark-color-theme.json).
const { theme } = makeColors({
  id: 'winter-is-coming-dark-black',
  label: 'Winter is Coming Dark Black',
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
        'surface-0': '#282822',
        'surface-1': '#282822',
        'surface-2': '#282822',
        'surface-3': '#30332f',
        'text-primary': '#a7dbf7',
        'text-secondary': '#90bed8',
        'text-muted': '#79a0b9',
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
