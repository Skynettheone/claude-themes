import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Slack Aubergine Dark, from the Slack VS Code theme (felipe-mendes.slack-theme, themes/aubergine-dark.json).
const { theme } = makeColors({
  id: 'slack-aubergine-dark',
  label: 'Slack Aubergine Dark',
  only: 'dark',
  roles: {
    accent: '#3e9689',
    danger: '#e53935',
    success: '#ecb22e',
    warning: '#ecb22e',
    pro: '#7c4dff',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#261c25',
        'surface-1': '#3e313c',
        'surface-2': '#3e313c',
        'surface-3': '#463443',
        'text-primary': '#f6f6f4',
        'text-secondary': '#d8d8d6',
        'text-muted': '#b9b9b9',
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
