import {FPS} from '../theme';
import type {AudioManifest, Lesson, LessonScene} from './types';

/** A narration clip placed on the scene's timeline (frames are scene-local). */
export type Clip = {key: string; from: number; dur: number; text: string; audio: boolean};

export type SceneTiming = {
	dur: number;
	clips: Clip[];
	/** show scenes: start frame and length of each beat */
	beats?: {from: number; dur: number}[];
	/** try/quiz: countdown window */
	countdown?: {from: number; dur: number};
	/** quiz: when the answer is revealed */
	revealFrom?: number;
};

const words = (t: string) => t.replace(/\{[^|{}]*\|([^{}]*)\}/g, '$1').trim().split(/\s+/).filter(Boolean).length;

/** Audio length in frames, or an estimate (≈ 2.3 words/s) when no audio exists yet. */
export const clipFrames = (manifest: AudioManifest, lessonKey: string, key: string, text: string) => {
	const secs = manifest[lessonKey]?.[key] ?? Math.max(1.2, words(text) / 2.3);
	return Math.ceil(secs * FPS);
};

export const lessonKey = (id: string) => {
	const [t, n] = id.split('.');
	// "10.4b" -> "10-04b"
	return `${t}-${n.replace(/^\d+/, (d) => d.padStart(2, '0'))}`;
};

export const timeScene = (scene: LessonScene, i: number, manifest: AudioManifest, lk: string): SceneTiming => {
	const f = (key: string, text: string) => clipFrames(manifest, lk, key, text);
	const has = (key: string) => manifest[lk]?.[key] !== undefined;
	switch (scene.kind) {
		case 'hook': {
			const d = f(`${i}`, scene.narration);
			return {dur: 20 + d + 45, clips: [{key: `${i}`, from: 20, dur: d, text: scene.narration, audio: has(`${i}`)}]};
		}
		case 'show': {
			let cursor = 25;
			const clips: Clip[] = [];
			const beats: {from: number; dur: number}[] = [];
			scene.beats.forEach((b, j) => {
				const d = f(`${i}.b${j}`, b.narration);
				const len = Math.max(d + 18, 80);
				clips.push({key: `${i}.b${j}`, from: cursor + 6, dur: d, text: b.narration, audio: has(`${i}.b${j}`)});
				beats.push({from: cursor, dur: len});
				cursor += len;
			});
			return {dur: cursor + 40, clips, beats};
		}
		case 'try': {
			const d = f(`${i}`, scene.narration);
			const cdFrom = 15 + d + 10;
			const cdDur = scene.seconds * FPS;
			return {
				dur: cdFrom + cdDur + 25,
				clips: [{key: `${i}`, from: 15, dur: d, text: scene.narration, audio: has(`${i}`)}],
				countdown: {from: cdFrom, dur: cdDur},
			};
		}
		case 'quiz': {
			const q = f(`${i}.q`, scene.narration);
			const r = f(`${i}.r`, scene.reveal);
			const cdFrom = 15 + q + 10;
			const cdDur = (scene.seconds ?? 5) * FPS;
			const revealFrom = cdFrom + cdDur + 6;
			return {
				dur: revealFrom + r + 50,
				clips: [
					{key: `${i}.q`, from: 15, dur: q, text: scene.narration, audio: has(`${i}.q`)},
					{key: `${i}.r`, from: revealFrom + 8, dur: r, text: scene.reveal, audio: has(`${i}.r`)},
				],
				countdown: {from: cdFrom, dur: cdDur},
				revealFrom,
			};
		}
		case 'recap': {
			const d = f(`${i}`, scene.narration);
			return {
				dur: Math.max(15 + d + 50, 40 + scene.points.length * 35 + 60),
				clips: [{key: `${i}`, from: 15, dur: d, text: scene.narration, audio: has(`${i}`)}],
			};
		}
		case 'next': {
			const d = f(`${i}`, scene.narration);
			return {dur: 15 + d + 45, clips: [{key: `${i}`, from: 15, dur: d, text: scene.narration, audio: has(`${i}`)}]};
		}
	}
};

export const timeLesson = (lesson: Lesson, manifest: AudioManifest) => {
	const lk = lessonKey(lesson.id);
	const scenes = lesson.scenes.map((s, i) => timeScene(s, i, manifest, lk));
	return {lk, scenes, total: scenes.reduce((n, s) => n + s.dur, 0)};
};
