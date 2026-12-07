import react from '@astrojs/react';
import { defineConfig } from 'astro/config';

// Opt-in only: keep the current production URL until domain ownership and DNS are verified.
const customDomain = process.env.PORTFOLIO_CUSTOM_DOMAIN === '1';

export default defineConfig({
  site: customDomain ? 'https://rominacaubarrere.com' : 'https://romicaubarrere.github.io',
  base: customDomain ? '/' : '/personal',
  output: 'static',
  build: {
    format: 'file',
    inlineStylesheets: 'never'
  },
  integrations: [react()]
});
