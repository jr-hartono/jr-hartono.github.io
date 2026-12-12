import { getCollection } from 'astro:content';
import { parseProjectPath } from './projects';

// Not in projects.ts: content.config.ts imports it, so it can't use astro:content.

/** Visible projects, highest order first, as on the home page. */
export async function getProjects() {
	const order = (filePath = '') => parseProjectPath(filePath).order;
	const projects = await getCollection('projects', ({ data }) => !data.hidden);
	return projects.sort((a, b) => order(b.filePath) - order(a.filePath));
}
