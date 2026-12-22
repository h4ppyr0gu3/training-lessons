import {bundle, webpack} from '@remotion/bundler';
import {selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const COURSE = path.resolve(ROOT, '..');

export const lessonFile = (key) => path.join(ROOT, 'src/lessons', `${key}.json`);
export const readLesson = (key) => JSON.parse(fs.readFileSync(lessonFile(key), 'utf8'));
export const allKeys = () =>
	fs.readdirSync(path.join(ROOT, 'src/lessons')).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5))
		.sort((a, b) => a.localeCompare(b, 'en', {numeric: true}));

/** Visual files a lesson needs: its own, plus any "x-yy/Name" it refers to. */
export const visualStems = (key) => {
	const text = fs.readFileSync(lessonFile(key), 'utf8');
	return [...new Set([key, ...[...text.matchAll(/"visual":\s*"([^"/]+)\//g)].map((m) => m[1])])];
};

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Bundle one lesson only, so unfinished files of other lessons cannot break it. */
export const bundleLesson = async (key) => {
	const only = (names, ext) => new RegExp(`^\\./(${names.map(esc).join('|')})\\.${ext}$`);
	return bundle({
		entryPoint: path.join(ROOT, 'src/index.ts'),
		symlinkPublicDir: true,
		enableCaching: false, // parallel builds with different lessons must not share a cache
		webpackOverride: (c) => ({
			...c,
			plugins: [
				...(c.plugins ?? []),
				new webpack.ContextReplacementPlugin(/src[\\/]lessons$/, only([key], 'json')),
				new webpack.ContextReplacementPlugin(/lesson[\\/]visuals$/, only(visualStems(key), 'tsx')),
			],
		}),
	});
};

export const getComposition = (serveUrl, key) => selectComposition({serveUrl, id: `Lesson-${key}`, inputProps: {}});

export const topicFolder = (topic) =>
	fs.readdirSync(COURSE).find((d) => d.startsWith(`${String(topic).padStart(2, '0')}-`) && d !== '00-intro-videos');

const slug = (t) => t.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Small copy goes in the topic's videos/ folder; the 1080p master in _masters/ (not in git). */
export const outputs = (key) => {
	const l = readLesson(key);
	const folder = topicFolder(l.topic);
	const small = path.join(COURSE, folder, 'videos');
	const master = path.join(COURSE, '_masters', folder);
	const existing = [master, small].filter(fs.existsSync).flatMap((d) => fs.readdirSync(d)).find((f) => f.startsWith(`${key}-`) && f.endsWith('.mp4'));
	const name = existing ?? `${key}-${slug(l.title)}.mp4`;
	return {small: path.join(small, name), master: path.join(master, name)};
};
