import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parseProjectPath } from './lib/projects';

const projects = defineCollection({
	// <order>-<id>/index.md, served at /projects/<id>/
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
				start: z.coerce.date(),
				// Leave out for a single month
				end: z.union([z.literal('present'), z.coerce.date()]).optional(),
				context: z.string().optional(),
				repo: z.url().optional(),
				tags: z.array(z.string()).default([]),
				cover: image().optional(),
				coverAlt: z.string().optional(),
				hidden: z.boolean().default(false),
			})
			.refine(({ start, end }) => !(end instanceof Date) || end >= start, {
				message: '"end" must not be before "start"',
				path: ['end'],
			}),
});

export const collections = { projects };
