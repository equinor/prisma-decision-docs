import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
	docs: defineCollection({
		// Same as Starlight's docsLoader, but additionally ignores README.md files,
		// which document a folder on GitHub without becoming pages of the site.
		// The technical notes are kept in the repository but not published yet.
		loader: glob({
			base: './src/content/docs',
			pattern: ['**/[^_]*.{md,mdx}', '!**/README.md', '!methodology/technical_notes/**'],
		}),
		schema: docsSchema(),
	}),
};
