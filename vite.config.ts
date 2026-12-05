import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // './' makes every file path relative, so the built site works at any address:
  // username.github.io/nisha-portfolio/ on GitHub Pages, or your own domain on Vercel.
  base: './',
})
