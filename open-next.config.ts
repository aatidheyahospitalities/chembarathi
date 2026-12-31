import { defineCloudflareConfig } from '@opennextjs/cloudflare';

export default {
  ...defineCloudflareConfig(),
  // `npm run build` runs OpenNext, which would otherwise call `npm run build`
  // again to build the Next.js part.
  buildCommand: 'npx next build',
};
