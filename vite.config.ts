import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'https://m1yolxez2e.execute-api.us-east-1.amazonaws.com/dev/contactFormHandler',
        changeOrigin: true,
        secure: false,
        rewrite: () => '',
      },
    },
  },
});
