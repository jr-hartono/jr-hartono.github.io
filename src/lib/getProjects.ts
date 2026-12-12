import { getCollection } from 'astro:content';
import { parseProjectPath } from './projects';

// Kept apart from projects.ts, which content.config.ts imports and which
// therefore must not import astro:content itself.

/**
 * The projects shown on the site, in the order of the home page: highest order
 * prefix in the folder name first, e.g. 10-master-thesis before 1-cable-grasping.
 */
export async function getProjects() {
	const order = (filePath = '') => parseProjectPath(filePath).order;
	const projects = await getCollection('projects', ({ data }) => !data.hidden);
	return projects.sort((a, b) => order(b.filePath) - order(a.filePath));
}
