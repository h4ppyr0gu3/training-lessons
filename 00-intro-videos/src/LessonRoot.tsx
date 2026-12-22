import React from 'react';
import {CalculateMetadataFunction, Composition, staticFile} from 'remotion';
import {LessonProps, LessonVideo} from './lesson/LessonVideo';
import {lessonKey, timeLesson} from './lesson/timing';
import type {AudioManifest} from './lesson/types';
import {lessons} from './lessons';
import {FPS, HEIGHT, WIDTH} from './theme';

const calc: CalculateMetadataFunction<LessonProps> = async ({props}) => {
	const manifest: AudioManifest = {};
	const lk = lessonKey(props.lesson.id);
	try {
		const r = await fetch(staticFile(`audio/en/${lk}/durations.json`));
		if (r.ok) manifest[lk] = await r.json();
	} catch {
		// no audio yet: timing falls back to reading speed
	}
	return {durationInFrames: timeLesson(props.lesson, manifest).total, props: {...props, manifest}};
};

export const compId = (id: string) => `Lesson-${lessonKey(id)}`;

export const LessonCompositions: React.FC = () => (
	<>
		{lessons.map((lesson) => (
			<Composition
				key={lesson.id}
				id={compId(lesson.id)}
				component={LessonVideo}
				durationInFrames={300}
				fps={FPS}
				width={WIDTH}
				height={HEIGHT}
				defaultProps={{lesson, manifest: {}, captions: true}}
				calculateMetadata={calc}
			/>
		))}
	</>
);
