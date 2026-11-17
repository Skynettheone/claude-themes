import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Aura Dark, from the Aura VS Code theme (DaltonMenezes.aura-theme, themes/aura-dark-color-theme.json).
const { theme } = makeColors({
  id: 'aura-dark',
  label: 'Aura Dark',
  only: 'dark',
  roles: {
    accent: '#312e46',
    danger: '#ff6767',
    success: '#61ffca',
    warning: '#ffca85',
    pro: '#61ffca',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#110f18',
        'surface-1': '#15141b',
        'surface-2': '#15141b',
        'surface-3': '#222128',
        'text-primary': '#edecee',
        'text-secondary': '#bab9ba',
        'text-muted': '#878687',
      },
    },
    git: {
      added: '#61ffca',
      removed: '#ff6767',
      modified: '#ffca85',
      merged: '#61ffca',
      closed: '#ff6767',
      conflicting: '#a277ff',
      draft: '#4d4d4d',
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
