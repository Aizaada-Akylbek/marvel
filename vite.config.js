import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: '/marvel/',
  build: {
    target: 'es2022',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        login: resolve(__dirname, 'login.html'),
        register: resolve(__dirname, 'register.html'),
      },
    },
    assetsDir: 'assets', // Ensures assets are placed in 'assets' directory
  },
  server: {
    hmr: {
      overlay: true, // Set to false to disable the overlay if needed
    },
    open: true,
    port: 3000,
  },
});
