import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Slack Hoth, from the Slack VS Code theme (felipe-mendes.slack-theme, themes/hoth.json).
const { theme } = makeColors({
  id: 'slack-hoth',
  label: 'Slack Hoth',
  only: 'light',
  roles: {
    accent: '#dcdce4',
    danger: '#e53935',
    success: '#ecb22e',
    warning: '#ecb22e',
    pro: '#7c4dff',
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f8f8fa',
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
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
