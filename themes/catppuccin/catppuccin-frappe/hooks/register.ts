import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Catppuccin Frappé, from the Catppuccin VS Code theme (catppuccin.catppuccin-vsc, themes/frappe.json).
const { theme } = makeColors({
  id: 'catppuccin-frappe',
  label: 'Catppuccin Frappé',
  only: 'dark',
  roles: {
    accent: '#8caaee',
    danger: '#e78284',
    success: {
      seed: '#a6d189',
      fillShade: '400',
    },
    warning: {
      seed: '#e5c890',
      fillShade: '400',
    },
    pro: '#f4b8e4',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#232634',
        'surface-1': '#303446',
        'surface-2': '#303446',
        'surface-3': '#393d50',
        'text-primary': '#c6d0f5',
        'text-secondary': '#c6d0f5',
        'text-muted': '#c6d0f5',
      },
    },
    git: {
      added: '#a6d189',
      removed: '#e78284',
      modified: '#e5c890',
      merged: '#f4b8e4',
      closed: '#e78284',
      conflicting: '#ca9ee6',
      draft: '#737994',
    },
  },
  codeTheme: {
    dark: 'catppuccin-frappe',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
