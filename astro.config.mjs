// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
	// Used for absolute links in the page tags, e.g. the link preview image.
	site: 'https://jr-hartono.github.io',
	// MDX lets project pages use components, e.g. <Media> for videos.
	integrations: [mdx()],
});
