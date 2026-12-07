import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const isPages = mode === 'pages';
  return {
    base: isPages ? './' : '/',
    plugins: [react(), tailwindcss()],
    define: {
      'import.meta.env.VITE_STATIC_DEMO': JSON.stringify(isPages ? '1' : '0'),
    },
    server: {
      host: '127.0.0.1',
      port: 5173,
      proxy: {
        '/api': 'http://127.0.0.1:18720',
        '/ws': {
          target: 'ws://127.0.0.1:18720',
          ws: true,
        },
      },
    },
    build: {
      outDir: isPages ? '../docs' : 'dist',
      emptyOutDir: !isPages,
    },
  };
});
