import { defineConfig } from 'cypress';

export default defineConfig({
  video: false,
  fixturesFolder: 'cypress/fixtures',
  screenshotsFolder: 'cypress/screenshots',
  downloadsFolder: 'cypress/downloads',
  videosFolder: 'cypress/videos',
  viewportWidth: 1200,
  viewportHeight: 720,
  retries: 2,
  expose: {
    adminUsername: 'admin',
    adminPassword: 'admin',
    username: 'user',
    password: 'user',
  },
  e2e: {
    // We've imported your old cypress plugins here.
    // You may want to clean this up later by importing these.
    async setupNodeEvents(on, config) {
      if (config.env.API_HOST) {
        config.expose.API_HOST = config.env.API_HOST;
      }
      return (await import('./cypress/plugins/index')).default(on, config);
    },
    baseUrl: 'http://localhost:8100/',
    supportFile: 'cypress/support/index.ts',
  },
});
