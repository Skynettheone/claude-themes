import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Slack Ochin, from the Slack VS Code theme (felipe-mendes.slack-theme, themes/ochin.json).
const { theme } = makeColors({
  id: 'slack-ochin',
  label: 'Slack Ochin',
  only: 'light',
  roles: {
    accent: '#161f26',
    danger: '#e53935',
    success: '#ecb22e',
    warning: '#ecb22e',
    pro: '#7c4dff',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f5f5f5',
        'surface-1': '#ffffff',
        'surface-2': '#ffffff',
        'surface-3': '#ffffff',
        'text-primary': '#000000',
        'text-secondary': '#343434',
        'text-muted': '#686868',
      },
    },
    git: {
      added: '#ecb22e',
      removed: '#ffffff',
      modified: '#ecb22e',
      merged: '#7c4dff',
      closed: '#ffffff',
      conflicting: '#ffffff',
      draft: '#877583',
    },
  },
  codeTheme: {
    light: 'slack-ochin',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
