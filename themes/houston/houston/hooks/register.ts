import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Houston, from the Houston VS Code theme (astro-build.houston, themes/houston.json).
const { theme } = makeColors({
  id: 'houston',
  label: 'Houston',
  only: 'dark',
  roles: {
    accent: '#54b9ff',
    danger: '#f4587e',
    success: '#4bf3c8',
    warning: '#ffd493',
    pro: '#ad5dca',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#17191e',
        'surface-1': '#17191e',
        'surface-2': '#17191e',
        'surface-3': '#343841',
        'text-primary': '#eef0f9',
        'text-secondary': '#c4c8d2',
        'text-muted': '#9a9fab',
      },
    },
    git: {
      added: '#4bf3c8',
      removed: '#f4587e',
      modified: '#ffd493',
      merged: '#ad5dca',
      closed: '#f4587e',
      conflicting: '#00daef',
      draft: '#858b98',
    },
  },
  codeTheme: {
    dark: 'houston',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
