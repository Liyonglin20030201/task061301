import { defineWorkspace } from 'vitest/config'

export default defineWorkspace([
  {
    test: {
      name: 'components',
      root: './packages/components',
      environment: 'jsdom',
      globals: true,
    },
  },
  {
    test: {
      name: 'themes',
      root: './packages/themes',
      environment: 'node',
    },
  },
  {
    test: {
      name: 'shared',
      root: './packages/shared',
      environment: 'node',
    },
  },
])
