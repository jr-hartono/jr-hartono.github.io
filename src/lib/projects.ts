/** Splits a project file name like `10-master-thesis.md` into its order and id. */
export function parseProjectFileName(path: string) {
	const fileName = path.split('/').pop() ?? path;
	const match = fileName.match(/^(\d+)-(.+)\.mdx?$/);
	if (!match) {
		throw new Error(
			`Project file "${path}" must be named <order>-<id>.md, e.g. 10-master-thesis.md`,
		);
	}
	return { order: Number(match[1]), id: match[2] };
}
