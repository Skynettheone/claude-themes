import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Sonokai, from the Sonokai VS Code theme (sainnhe.sonokai, themes/sonokai-default.json).
const { theme } = makeColors({
  id: 'sonokai',
  label: 'Sonokai',
  only: 'dark',
  roles: {
    accent: '#9ed072',
    danger: '#fc5d7c',
    success: '#657f53',
    warning: '#517d8a',
    pro: '#b39df3',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#181819',
        'surface-1': '#2c2e34',
        'surface-2': '#2c2e34',
        'surface-3': '#37393e',
        'text-primary': '#e2e2e3',
        'text-secondary': '#c2c4c8',
        'text-muted': '#a3a6ae',
      },
    },
    git: {
      added: '#657f53',
      removed: '#a1495d',
      modified: '#517d8a',
      merged: '#b39df3',
      closed: '#a1495d',
      conflicting: '#786da0',
      draft: '#414550',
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
