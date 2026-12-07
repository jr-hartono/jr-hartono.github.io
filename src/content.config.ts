import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parseProjectPath } from './lib/projects';

const projects = defineCollection({
	// One folder per project, named <order>-<id>, with the text in index.md and
	// the photos and videos next to it, e.g. 10-master-thesis/index.md. The order
	// prefix is dropped from the id, so the page is served at
	// /projects/master-thesis/.
	loader: glob({
		base: './src/content/projects',
		pattern: '*/index.{md,mdx}',
		generateId: ({ entry }) => parseProjectPath(entry).id,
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
				// Image in the project's folder, e.g. ./cover.jpg
				cover: image().optional(),
				coverAlt: z.string().optional(),
				// Leave the project off the site: no card and no page
				hidden: z.boolean().default(false),
			})
			.refine(({ start, end }) => !(end instanceof Date) || end >= start, {
				message: '"end" must not be before "start"',
				path: ['end'],
			}),
});

export const collections = { projects };
