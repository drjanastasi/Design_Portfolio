import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';

export default defineConfig({
  integrations: [react()],
  // Actions (the contact form's server function) run on demand; pages stay static.
  adapter: vercel(),
  devToolbar: { enabled: false },
});
