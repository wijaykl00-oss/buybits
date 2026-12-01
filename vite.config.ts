import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, Plugin } from 'vite';

function apiServerPlugin(): Plugin {
  const mountApi = async (middlewares: any, label: string) => {
    try {
      const { app } = await import('./server/index.js');
      middlewares.use(app);
      console.log(`[Vite] Backend API routes successfully mounted on ${label} (/api)`);
    } catch (err) {
      console.error(`[Vite] Failed to mount API server middleware on ${label}:`, err);
    }
  };

  return {
    name: 'api-server',
    async configureServer(server) {
      await mountApi(server.middlewares, 'dev server');
    },
    async configurePreviewServer(server) {
      await mountApi(server.middlewares, 'preview server');
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), apiServerPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
