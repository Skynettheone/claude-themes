import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Cobalt Next, from the Cobalt Next VS Code theme (dline.CobaltNext, themes/CobaltNext.json).
const { theme } = makeColors({
  id: 'cobalt-next',
  label: 'Cobalt Next',
  only: 'dark',
  roles: {
    accent: '#5a9bcf',
    danger: '#ed6f7d',
    success: '#99c794',
    warning: '#fac863',
    pro: '#c5a5c5',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0f1c23',
        'surface-1': '#1b2b34',
        'surface-2': '#1b2b34',
        'surface-3': '#293840',
        'text-primary': '#ffffff',
        'text-secondary': '#eceef4',
        'text-muted': '#d8dee9',
      },
    },
    git: {
      added: '#99c794',
      removed: '#ed6f7d',
      modified: '#fac863',
      merged: '#c5a5c5',
      closed: '#ed6f7d',
      conflicting: '#c5a5c5',
      draft: '#4f5b66',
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
