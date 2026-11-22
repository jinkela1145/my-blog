import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://amaoto.me',
  markdown: {
    shikiConfig: {
      themes: {
        light: 'rose-pine-dawn',
        dark: 'catppuccin-mocha',
      },
    },
  },
});
