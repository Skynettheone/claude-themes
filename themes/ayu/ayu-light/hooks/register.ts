import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Ayu Light, from the Ayu VS Code theme (teabyii.ayu, ayu-light.json).
const { theme } = makeColors({
  id: 'ayu-light',
  label: 'Ayu Light',
  only: 'light',
  roles: {
    accent: '#f29718',
    danger: '#e65050',
    success: '#6cbf43',
    warning: '#478acc',
    pro: '#a176cb',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f8f9fa',
        'surface-1': '#fcfcfc',
        'surface-2': '#fcfcfc',
        'surface-3': '#fcfcfc',
        'text-primary': '#5c6166',
        'text-secondary': '#6c747d',
        'text-muted': '#7c8794',
      },
    },
    git: {
      added: '#6cbf43',
      removed: '#ff7383',
      modified: '#478acc',
      merged: '#a176cb',
      closed: '#ff7383',
      conflicting: '#e65050',
      draft: '#c0c6ce',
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
