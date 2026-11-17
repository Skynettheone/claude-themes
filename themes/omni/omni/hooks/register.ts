import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Omni, from the Omni VS Code theme (Rocketseat.theme-omni, theme/omni.json).
const { theme } = makeColors({
  id: 'omni',
  label: 'Omni',
  only: 'dark',
  roles: {
    accent: '#5a4b81',
    danger: '#e96379',
    success: '#67e480',
    warning: '#988bc7',
    pro: '#988bc7',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#13111b',
        'surface-1': '#191622',
        'surface-2': '#191622',
        'surface-3': '#201b2d',
        'text-primary': '#e1e1e6',
        'text-secondary': '#b6b1c6',
        'text-muted': '#8b81a5',
      },
    },
    git: {
      added: '#67e480',
      removed: '#e96379',
      modified: '#988bc7',
      merged: '#988bc7',
      closed: '#e96379',
      conflicting: '#e89e64',
      draft: '#5a4b81',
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
