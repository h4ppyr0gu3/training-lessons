import {createContext, useContext} from 'react';
import {Easing, interpolate, spring} from 'remotion';

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TOTAL_TOPICS = 12;
export const COURSE_NAME = 'Technology Skills Training';

export const colors = {
	bg: '#F7F2E8',
	ink: '#1F2A24',
	muted: '#5B6660',
	card: '#FFFFFF',
	line: '#E4DCCB',
	good: '#2E8B57',
	bad: '#C0392B',
};

export const font =
	'"Ubuntu Sans", "Ubuntu", "Open Sans", "Noto Color Emoji", sans-serif';
export const mono = '"Ubuntu Mono", "Noto Color Emoji", monospace';

export type Topic = {
	num: number;
	title: string;
	accent: string;
	soft: string;
};

export const TopicContext = createContext<Topic>({
	num: 1,
	title: '',
	accent: '#2E7D4F',
	soft: '#DCEFE3',
});
export const useTopic = () => useContext(TopicContext);

/** 0 → 1 over `len` frames starting at `delay`, eased. */
export const appear = (frame: number, delay: number, len = 15) =>
	interpolate(frame, [delay, delay + len], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.out(Easing.cubic),
	});

/** Springy 0 → ~1 starting at `delay`. */
export const pop = (frame: number, fps: number, delay = 0) =>
	spring({frame: frame - delay, fps, config: {damping: 13, stiffness: 130}});

/** Fade in at the start and out at the end of a scene of length `duration`. */
export const sceneFade = (frame: number, duration: number) =>
	interpolate(frame, [0, 12, duration - 12, duration], [0, 1, 1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
