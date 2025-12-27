
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Removed manual process.env definition as it shadows environment variables like API_KEY
});
