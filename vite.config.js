import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

const basePath = '/Portfolio-/';

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    {
      name: 'dev-html-entry-redirect',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          const url = req.url?.split('?')[0];
          if (url === '/' || url === '/Portfolio-' || url === '/Portfolio-/') {
            req.url = `${basePath}dev.html`;
          }
          next();
        });
      },
    },
  ],
  build: {
    outDir: 'docs',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'dev.html'),
      },
    },
  },
  server: {
    port: 3000,
    open: false,
  },
});
