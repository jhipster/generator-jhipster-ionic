import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    server: {
      deps: {
        // @ionic/angular imports the @ionic/core/components directory, which Node can't resolve on its own.
        inline: [/@ionic\/(angular|core)/],
      },
    },
  },
});
