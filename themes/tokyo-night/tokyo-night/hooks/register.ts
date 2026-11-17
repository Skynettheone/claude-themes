import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Tokyo Night, from the Tokyo Night VS Code theme (enkia.tokyo-night, themes/tokyo-night-color-theme.json).
const { theme } = makeColors({
  id: 'tokyo-night',
  label: 'Tokyo Night',
  only: 'dark',
  roles: {
    accent: '#6183bb',
    danger: '#515670',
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
        'surface-0': '#16161e',
        'surface-1': '#1a1b26',
        'surface-2': '#1a1b26',
        'surface-3': '#1e202c',
        'text-primary': '#a9b1d6',
        'text-secondary': '#929abc',
        'text-muted': '#7c83a1',
      },
    },
    git: {
      added: '#449dab',
      removed: '#914c54',
      modified: '#6183bb',
      merged: '#bb9af7',
      closed: '#914c54',
      conflicting: '#b8915b',
      draft: '#515670',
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
