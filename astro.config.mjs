// @ts-check
import { defineConfig } from 'astro/config';
// @ts-ignore
import { fileURLToPath } from 'url';
// @ts-ignore
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://astro.build/config
export default defineConfig({
  vite: {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src')
      }
    }
  }
});
