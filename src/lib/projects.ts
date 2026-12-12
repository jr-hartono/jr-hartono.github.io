/** 10-master-thesis/index.md → { order: 10, id: "master-thesis" } */
export function parseProjectPath(path: string) {
	const [folder, fileName] = path.split('/').slice(-2);
	const match = folder?.match(/^(\d+)-(.+)$/);
	if (!match || !/^index\.mdx?$/.test(fileName ?? '')) {
		throw new Error(
			`Project "${path}" must be a folder named <order>-<id> with an index.md, ` +
				'e.g. 10-master-thesis/index.md',
		);
	}
	return { order: Number(match[1]), id: match[2] };
}
