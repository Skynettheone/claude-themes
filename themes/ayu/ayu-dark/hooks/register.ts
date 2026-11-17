import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Ayu Dark, from the Ayu VS Code theme (teabyii.ayu, ayu-dark.json).
const { theme } = makeColors({
  id: 'ayu-dark',
  label: 'Ayu Dark',
  only: 'dark',
  roles: {
    accent: '#e6b450',
    danger: '#d95757',
    success: '#70bf56',
    warning: '#73b8ff',
    pro: '#d0a1ff',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0d1017',
        'surface-1': '#10141c',
        'surface-2': '#10141c',
        'surface-3': '#141821',
        'text-primary': '#bfbdb6',
        'text-secondary': '#989a9e',
        'text-muted': '#707787',
      },
    },
    git: {
      added: '#70bf56',
      removed: '#f26d78',
      modified: '#73b8ff',
      merged: '#d0a1ff',
      closed: '#f26d78',
      conflicting: '#d95757',
      draft: '#363d4c',
    },
  },
  codeTheme: {
    dark: 'ayu-dark',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
