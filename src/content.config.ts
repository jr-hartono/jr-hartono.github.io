import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parseProjectFileName } from './lib/projects';

const projects = defineCollection({
	// Files are named <order>-<id>.md, e.g. 10-master-thesis.md. The order prefix
	// is dropped from the id, so the page is served at /projects/master-thesis/.
	loader: glob({
		base: './src/content/projects',
		pattern: '**/*.{md,mdx}',
		generateId: ({ entry }) => parseProjectFileName(entry).id,
	}),
	schema: ({ image }) =>
		z
			.object({
				title: z.string(),
				summary: z.string(),
				// Month the project started, e.g. 2026-04
				start: z.coerce.date(),
				// Month it ended, e.g. 2026-10, or "present". Leave out for a single month.
				end: z.union([z.literal('present'), z.coerce.date()]).optional(),
				// What the project was part of, e.g. a hackathon and its organizer,
				// or the institute of a thesis
				context: z.string().optional(),
				repo: z.url().optional(),
				tags: z.array(z.string()).default([]),
				// Path relative to the Markdown file, e.g. ./images/leap-teleop.jpg
				cover: image().optional(),
				coverAlt: z.string().optional(),
			})
			.refine(({ start, end }) => !(end instanceof Date) || end >= start, {
				message: '"end" must not be before "start"',
				path: ['end'],
			}),
});

export const collections = { projects };
