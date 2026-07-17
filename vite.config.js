import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Project files use the .js extension for React components (per docs/JAVASCRIPT_GUIDE.md),
// so oxc (Vite 8's default transformer) needs to be told to parse JSX inside .js files.
export default defineConfig({
  plugins: [react()],
  oxc: {
    include: /\.(m?ts|[jt]sx|js)$/,
    exclude: [],
    lang: 'jsx',
  },
  // The dependency pre-bundling scanner uses its own rolldown build pass and
  // does not read the `oxc` transform config above, so it needs to be told
  // separately that .js files may contain JSX.
  optimizeDeps: {
    rolldownOptions: {
      moduleTypes: { '.js': 'jsx' },
    },
  },
})
