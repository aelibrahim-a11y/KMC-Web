import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      // The project ledger is inlined at build time so it is present in the
      // prerendered HTML. public/kmc_projects.csv stays the single source.
      __KMC_PROJECTS_CSV__: JSON.stringify(
        fs.readFileSync(path.resolve(__dirname, 'public/kmc_projects.csv'), 'utf8'),
      ),
    },
    build: {
      // Read by scripts/prerender.mjs to preload each page's own JavaScript chunk.
      manifest: true,
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
