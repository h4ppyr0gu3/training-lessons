import type {Lesson} from '../lesson/types';

/*
 * Every lessons/*.json file is picked up automatically, sorted by id.
 * File name: <topic>-<two-digit number>.json, e.g. 0-04.json.
 */
declare const require: {context: (dir: string, deep: boolean, re: RegExp) => {keys(): string[]; (k: string): Lesson}};
const ctx = require.context('./', false, /\.json$/);

// parseFloat so "10.4b" sorts with 4 (and after "10.4", because sort is stable)
const order = (id: string) => id.split('.').map(parseFloat);
export const lessons: Lesson[] = ctx
	.keys()
	.map((k) => ctx(k))
	.sort((a, b) => {
		const [x1, y1] = order(a.id);
		const [x2, y2] = order(b.id);
		return x1 - x2 || y1 - y2;
	});
