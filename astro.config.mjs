import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';

export default defineConfig({
  site: isGitHubPages ? 'https://dev-pipo.github.io' : 'https://casa-grao.pages.dev',
  base: isGitHubPages ? '/casa-grao' : '/',
  vite: {
    plugins: [tailwindcss()],
  },
});
