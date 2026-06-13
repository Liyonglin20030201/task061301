import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue(), dts({ rollupTypes: true, tsconfigPath: './tsconfig.build.json' })],
  css: {
    modules: {
      localsConvention: 'camelCaseOnly',
      generateScopedName: 'pl-[name]__[local]__[hash:base64:5]',
    },
  },
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      formats: ['es', 'cjs'],
      fileName: (format) => `index.${format === 'es' ? 'mjs' : 'cjs'}`,
    },
    rollupOptions: {
      external: ['vue', '@platform/shared', '@platform/themes'],
      output: {
        globals: { vue: 'Vue' },
      },
    },
  },
})
