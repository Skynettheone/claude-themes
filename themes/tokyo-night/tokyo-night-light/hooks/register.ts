import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Tokyo Night Light, from the Tokyo Night VS Code theme (enkia.tokyo-night, themes/tokyo-night-light-color-theme.json).
const { theme } = makeColors({
  id: 'tokyo-night-light',
  label: 'Tokyo Night Light',
  only: 'light',
  roles: {
    accent: '#2959aa',
    danger: '#5a607d',
    success: '#166775',
    warning: '#2959aa',
    pro: '#7b43ba',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#d6d8df',
        'surface-1': '#e6e7ed',
        'surface-2': '#e6e7ed',
        'surface-3': '#e6e7ed',
        'text-primary': '#343b59',
        'text-secondary': '#52566c',
        'text-muted': '#707280',
      },
    },
    git: {
      added: '#166775',
      removed: '#914c54',
      modified: '#2959aa',
      merged: '#7b43ba',
      closed: '#914c54',
      conflicting: '#8f5e15',
      draft: '#707280',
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
