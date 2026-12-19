import {defineConfig} from 'cf/config';

export default defineConfig({
  worker: {
    name: 'y7-labs-research',
    compatibilityDate: '2026-12-19',
    domains: ['research.y7labs.studio'],
    assets: {
      htmlHandling: 'auto-trailing-slash',
      notFoundHandling: '404-page',
    },
  },
});
