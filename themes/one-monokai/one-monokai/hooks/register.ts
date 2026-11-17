import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// One Monokai, from the One Monokai VS Code theme (azemoh.one-monokai, themes/OneMonokai-color-theme.json).
const { theme } = makeColors({
  id: 'one-monokai',
  label: 'One Monokai',
  only: 'dark',
  roles: {
    accent: '#528bff',
    danger: '#c24038',
    success: '#98c379',
    warning: '#e5c07b',
    pro: '#c678dd',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#21252b',
        'surface-1': '#282c34',
        'surface-2': '#282c34',
        'surface-3': '#32363e',
        'text-primary': '#d4d4d4',
        'text-secondary': '#b8b9ba',
        'text-muted': '#9d9ea1',
      },
    },
    git: {
      added: '#98c379',
      removed: '#c24038',
      modified: '#e5c07b',
      merged: '#c678dd',
      closed: '#c24038',
      conflicting: '#e5c07b',
      draft: '#8f9194',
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
