// @ts-check
import { defineConfig } from 'astro/config';
import rehypeTimelineEntries from './src/plugins/rehype-timeline-entries.mjs';

// https://astro.build/config
export default defineConfig({
  // Custom domain (see public/CNAME), so no `base` path is needed.
  site: 'https://www.pranandarao.com',
  markdown: {
    // Splits src/content/timeline.md into one block per entry.
    rehypePlugins: [rehypeTimelineEntries],
  },
});
