import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Slack Dark Mode, from the Slack VS Code theme (felipe-mendes.slack-theme, themes/dark-mode.json).
const { theme } = makeColors({
  id: 'slack-dark-mode',
  label: 'Slack Dark Mode',
  only: 'dark',
  roles: {
    accent: '#0077b5',
    danger: '#f14c4c',
    success: '#ecb22e',
    warning: '#ecb22e',
    pro: '#c586c0',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#222222',
        'surface-1': '#222222',
        'surface-2': '#222222',
        'surface-3': '#252526',
        'text-primary': '#e6e6e6',
        'text-secondary': '#bfbfbf',
        'text-muted': '#989898',
      },
    },
    git: {
      added: '#ecb22e',
      removed: '#ffffff',
      modified: '#ecb22e',
      merged: '#c586c0',
      closed: '#ffffff',
      conflicting: '#ffffff',
      draft: '#877583',
    },
  },
  codeTheme: {
    dark: 'slack-dark',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
