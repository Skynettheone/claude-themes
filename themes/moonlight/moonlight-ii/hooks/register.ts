import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Moonlight II, from the Moonlight VS Code theme (atomiks.moonlight, themes/moonlight-ii.json).
const { theme } = makeColors({
  id: 'moonlight-ii',
  label: 'Moonlight II',
  only: 'dark',
  roles: {
    accent: '#60bdff',
    danger: '#ff5370',
    success: '#c3e88d',
    warning: '#76a6f2',
    pro: '#fca7ea',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1e2030',
        'surface-1': '#222436',
        'surface-2': '#222436',
        'surface-3': '#2f334d',
        'text-primary': '#c8d3f5',
        'text-secondary': '#acb6dc',
        'text-muted': '#9099c4',
      },
    },
    git: {
      added: '#c3e88d',
      removed: '#e24d68',
      modified: '#76a6f2',
      merged: '#fca7ea',
      closed: '#e24d68',
      conflicting: '#d3a66a',
      draft: '#5b6184',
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
