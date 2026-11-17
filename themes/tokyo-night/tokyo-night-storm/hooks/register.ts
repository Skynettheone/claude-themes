import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Tokyo Night Storm, from the Tokyo Night VS Code theme (enkia.tokyo-night, themes/tokyo-night-storm-color-theme.json).
const { theme } = makeColors({
  id: 'tokyo-night-storm',
  label: 'Tokyo Night Storm',
  only: 'dark',
  roles: {
    accent: '#668ac4',
    danger: '#5a607d',
    success: {
      seed: '#449dab',
      fillShade: '400',
    },
    warning: {
      seed: '#6183bb',
      fillShade: '400',
    },
    pro: '#bb9af7',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1f2335',
        'surface-1': '#24283b',
        'surface-2': '#24283b',
        'surface-3': '#24283c',
        'text-primary': '#a9b1d6',
        'text-secondary': '#949cc0',
        'text-muted': '#7e86a9',
      },
    },
    git: {
      added: '#449dab',
      removed: '#914c54',
      modified: '#6183bb',
      merged: '#bb9af7',
      closed: '#914c54',
      conflicting: '#ba945f',
      draft: '#545c7e',
    },
  },
  codeTheme: {
    dark: 'tokyo-night',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
