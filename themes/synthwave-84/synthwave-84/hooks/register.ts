import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// SynthWave '84, from the SynthWave '84 VS Code theme (RobbOwen.synthwave-vscode, themes/synthwave-color-theme.json).
const { theme } = makeColors({
  id: 'synthwave-84',
  label: 'SynthWave \'84',
  only: 'dark',
  roles: {
    accent: '#f97e72',
    danger: '#fe4450',
    success: '#63c89e',
    warning: '#ae8cc4',
    pro: '#ff7edb',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#171520',
        'surface-1': '#262335',
        'surface-2': '#262335',
        'surface-3': '#333041',
        'text-primary': '#ffffff',
        'text-secondary': '#d4d3d6',
        'text-muted': '#a8a7ae',
      },
    },
    git: {
      added: '#63c89e',
      removed: '#fe4450',
      modified: '#ae8cc4',
      merged: '#ff7edb',
      closed: '#fe4450',
      conflicting: '#ae8cc4',
      draft: '#72707c',
    },
  },
  codeTheme: {
    dark: 'synthwave-84',
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)

    return next(e)
  })
}
