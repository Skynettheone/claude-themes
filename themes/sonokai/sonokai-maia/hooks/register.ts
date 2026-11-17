import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Sonokai Maia, from the Sonokai VS Code theme (sainnhe.sonokai, themes/sonokai-maia.json).
const { theme } = makeColors({
  id: 'sonokai-maia',
  label: 'Sonokai Maia',
  only: 'dark',
  roles: {
    accent: '#9cd57b',
    danger: '#f76c7c',
    success: '#628359',
    warning: '#508090',
    pro: '#baa0f8',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1c1e1f',
        'surface-1': '#273136',
        'surface-2': '#273136',
        'surface-3': '#323c40',
        'text-primary': '#e1e2e3',
        'text-secondary': '#c2c5c7',
        'text-muted': '#a4a8ab',
      },
    },
    git: {
      added: '#628359',
      removed: '#9c525e',
      modified: '#508090',
      merged: '#baa0f8',
      closed: '#9c525e',
      conflicting: '#7a70a4',
      draft: '#414b53',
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
