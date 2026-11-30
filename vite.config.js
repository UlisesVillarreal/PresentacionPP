import { defineConfig } from 'vite';

// Puerto propio y solo accesible desde esta computadora.
// strictPort: si el puerto está ocupado, avisa en vez de usar otro.
const server = { host: 'localhost', port: 4387, strictPort: true };

export default defineConfig({
  base: './',
  server,
  preview: server,
});
