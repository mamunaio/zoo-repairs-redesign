import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.zoorepairs.com.au',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
