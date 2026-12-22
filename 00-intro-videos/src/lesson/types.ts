/**
 * A lesson is plain data (lessons/*.json) so trainers can edit words without
 * touching animation code. Every piece of narration becomes one audio clip
 * (made by tts/build_audio.py); scene lengths come from the real audio length.
 */

export type Beat = {
	/** Short on-screen caption for this beat (optional). */
	text?: string;
	/** What the voice says during this beat. */
	narration: string;
};

/** An optional picture inside a hook, try or quiz scene (same registry as show scenes, one beat). */
export type SceneVisual = {visual: string; props?: Record<string, unknown>};

export type HookScene = {
	kind: 'hook';
	emoji: string;
	/** Replaces the emoji with an animated visual (about 760 x 460 px). */
	picture?: SceneVisual;
	/** "You already know this" lines, shown one by one. */
	lines: string[];
	takeaway: string;
	narration: string;
};

export type ShowScene = {
	kind: 'show';
	heading: string;
	/** Key into the visual registry, e.g. "MangoShare". */
	visual: string;
	props?: Record<string, unknown>;
	beats: Beat[];
};

export type TryScene = {
	kind: 'try';
	task: string;
	/** Optional smaller hint under the task. */
	hint?: string;
	/** Optional numbered steps, shown larger than the hint. */
	steps?: string[];
	/** Optional picture under the text (about 1000 x 300 px). */
	picture?: SceneVisual;
	/** How long the countdown runs, in seconds. */
	seconds: number;
	narration: string;
};

export type QuizScene = {
	kind: 'quiz';
	question: string;
	/** Optional picture under the question (about 1000 x 240 px). */
	picture?: SceneVisual;
	options: string[];
	/** Index into options. */
	correct: number;
	why: string;
	/** Read before the countdown. */
	narration: string;
	/** Read after the answer is revealed. */
	reveal: string;
	/** Thinking time in seconds (default 5). */
	seconds?: number;
};

export type RecapScene = {
	kind: 'recap';
	points: string[];
	narration: string;
};

export type NextScene = {
	kind: 'next';
	title: string;
	/** Last video of a topic: shows a celebration instead of "NEXT VIDEO". */
	end?: boolean;
	narration: string;
};

export type LessonScene = HookScene | ShowScene | TryScene | QuizScene | RecapScene | NextScene;

export type Lesson = {
	/** "0.4" */
	id: string;
	topic: number;
	title: string;
	/** Topic accent colours. */
	accent: string;
	soft: string;
	scenes: LessonScene[];
};

/** seconds of audio for each narration clip, keyed "<sceneIndex>" or "<sceneIndex>.<part>" */
export type AudioManifest = Record<string, Record<string, number>>;
