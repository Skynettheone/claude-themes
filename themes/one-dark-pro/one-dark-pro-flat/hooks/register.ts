import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// One Dark Pro Flat, from the One Dark Pro VS Code theme (zhuangtongfa.material-theme, themes/OneDark-Pro-flat.json).
const { theme } = makeColors({
  id: 'one-dark-pro-flat',
  label: 'One Dark Pro Flat',
  only: 'dark',
  roles: {
    accent: '#f0f0f0',
    danger: '#c24038',
    success: {
      seed: '#8cc265',
      fillShade: '400',
    },
    warning: {
      seed: '#d19a66',
      fillShade: '400',
    },
    pro: '#c162de',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#282c34',
        'surface-1': '#282c34',
        'surface-2': '#282c34',
        'surface-3': '#30343c',
        'text-primary': '#abb2bf',
        'text-secondary': '#abb2bf',
        'text-muted': '#abb2bf',
      },
    },
    git: {
      added: '#8cc265',
      removed: '#c24038',
      modified: '#d19a66',
      merged: '#c162de',
      closed: '#c24038',
      conflicting: '#d19a66',
      draft: '#636b78',
    },
  },
  codeTheme: {
    dark: 'one-dark-pro',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
