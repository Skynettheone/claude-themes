import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Vue Theme High Contrast, from the Vue Theme VS Code theme (mariorodeghiero.vue-theme, themes/vue-theme-color-theme-high-contrast.json).
const { theme } = makeColors({
  id: 'vue-theme-high-contrast',
  label: 'Vue Theme High Contrast',
  only: 'dark',
  roles: {
    accent: '#00b7ff',
    danger: '#f14c4c',
    success: '#73c991',
    warning: '#cca700',
    pro: '#c586c0',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#002933',
        'surface-1': '#002933',
        'surface-2': '#002933',
        'surface-3': '#0e343e',
        'text-primary': '#e6e6e6',
        'text-secondary': '#c2c2c2',
        'text-muted': '#9e9e9e',
      },
    },
    git: {
      added: '#73c991',
      removed: '#f14c4c',
      modified: '#cca700',
      merged: '#c586c0',
      closed: '#f14c4c',
      conflicting: '#cca700',
      draft: '#9e9e9e',
    },
  },
  contrast: 'more',
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
