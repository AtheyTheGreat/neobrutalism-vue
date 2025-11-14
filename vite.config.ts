import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: resolve(__dirname, 'index.ts'),
      name: 'neobrutalismVue',
      fileName: (format) => {
        if (format === 'es') {
          return 'index.mjs'
        }
        return `index.${format}.js`
      },
    },
    rollupOptions: {
      external: ['vue', 'reka-ui', 'clsx', 'tailwind-merge', 'class-variance-authority'],
      output: {
        globals: {
          vue: 'Vue',
          'reka-ui': 'rekaUi',
          clsx: 'clsx',
          'tailwind-merge': 'tailwindMerge',
          'class-variance-authority': 'classVarianceAuthority'
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
})