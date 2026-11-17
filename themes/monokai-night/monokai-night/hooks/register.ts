import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Monokai Night, from the Monokai Night VS Code theme (fabiospampinato.vscode-monokai-night, themes/default.json).
const { theme } = makeColors({
  id: 'monokai-night',
  label: 'Monokai Night',
  only: 'dark',
  roles: {
    accent: '#007acc',
    danger: '#dddddd',
    success: '#007acc',
    warning: '#b3b42b',
    pro: '#8c6bc8',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0f0f0f',
        'surface-1': '#1f1f1f',
        'surface-2': '#1f1f1f',
        'surface-3': '#363636',
        'text-primary': '#dddddd',
        'text-secondary': '#dddddd',
        'text-muted': '#dddddd',
      },
    },
    git: {
      added: '#007acc',
      removed: '#c4265e',
      modified: '#b3b42b',
      merged: '#8c6bc8',
      closed: '#c4265e',
      conflicting: '#fe413f',
      draft: '#777777',
    },
  },
  codeTheme: {
    dark: 'monokai',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
