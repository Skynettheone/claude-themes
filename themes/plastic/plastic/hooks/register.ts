import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Plastic, from the Plastic VS Code theme (will-stone.plastic, themes/main.json).
const { theme } = makeColors({
  id: 'plastic',
  label: 'Plastic',
  only: 'dark',
  roles: {
    accent: '#1085ff',
    danger: '#d74e42',
    success: {
      seed: '#98c379',
      fillShade: '400',
    },
    warning: {
      seed: '#d19a66',
      fillShade: '400',
    },
    pro: '#b57edc',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#181a1f',
        'surface-1': '#21252b',
        'surface-2': '#21252b',
        'surface-3': '#292d34',
        'text-primary': '#a9b2c3',
        'text-secondary': '#969eae',
        'text-muted': '#838b99',
      },
    },
    git: {
      added: '#98c379',
      removed: '#e06c75',
      modified: '#d19a66',
      merged: '#b57edc',
      closed: '#e06c75',
      conflicting: '#d19a66',
      draft: '#5f6672',
    },
  },
  codeTheme: {
    dark: 'plastic',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
