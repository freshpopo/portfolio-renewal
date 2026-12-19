import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  // Compile project MDX files before React processes JSX.
  plugins: [mdx(), react()],
})
