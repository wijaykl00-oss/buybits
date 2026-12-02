import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, Plugin } from 'vite';

function apiServerPlugin(): Plugin {
  const mountApi = async (middlewares: any, label: string) => {
    try {
      process.env.VITE_API_MIDDLEWARE = '1';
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
    build: {
      target: 'es2020',
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom'],
            'vendor-icons': ['lucide-react'],
            'vendor-qr': ['qrcode.react'],
          },
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
