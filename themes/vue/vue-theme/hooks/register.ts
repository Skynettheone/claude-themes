import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Vue Theme, from the Vue Theme VS Code theme (mariorodeghiero.vue-theme, themes/vue-theme-color-theme.json).
const { theme } = makeColors({
  id: 'vue-theme',
  label: 'Vue Theme',
  only: 'dark',
  roles: {
    accent: '#009aaf',
    danger: '#f14c4c',
    success: '#73c991',
    warning: '#cca700',
    pro: '#c586c0',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#002b36',
        'surface-1': '#002b36',
        'surface-2': '#002b36',
        'surface-3': '#0e3641',
        'text-primary': '#e6e6e6',
        'text-secondary': '#c0c1c1',
        'text-muted': '#9b9c9c',
      },
    },
    git: {
      added: '#73c991',
      removed: '#f14c4c',
      modified: '#cca700',
      merged: '#c586c0',
      closed: '#f14c4c',
      conflicting: '#cca700',
      draft: '#717272',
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
