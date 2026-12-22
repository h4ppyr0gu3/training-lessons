import React from 'react';
import {Series} from 'remotion';
import {TopicContext} from '../theme';
import {HookBody, NextBody, QuizBody, RecapBody, SceneShell, ShowBody, TryBody} from './scenes';
import {timeLesson} from './timing';
import type {AudioManifest, Lesson} from './types';

export type LessonProps = {lesson: Lesson; manifest: AudioManifest; captions: boolean};

export const LessonVideo: React.FC<LessonProps> = ({lesson, manifest, captions}) => {
	const {lk, scenes} = timeLesson(lesson, manifest);
	return (
		<TopicContext.Provider value={{num: lesson.topic, title: lesson.title, accent: lesson.accent, soft: lesson.soft}}>
			<Series>
				{lesson.scenes.map((scene, i) => {
					const t = scenes[i];
					let body: React.ReactNode;
					switch (scene.kind) {
						case 'hook':
							body = <HookBody scene={scene} timing={t} />;
							break;
						case 'show':
							body = <ShowBody scene={scene} timing={t} />;
							break;
						case 'try':
							body = <TryBody scene={scene} timing={t} />;
							break;
						case 'quiz':
							body = <QuizBody scene={scene} timing={t} />;
							break;
						case 'recap':
							body = <RecapBody scene={scene} />;
							break;
						case 'next':
							body = <NextBody scene={scene} />;
							break;
					}
					return (
						<Series.Sequence key={i} durationInFrames={t.dur}>
							<SceneShell lesson={lesson} kind={scene.kind} timing={t} lk={lk} captions={captions}>
								{body}
							</SceneShell>
						</Series.Sequence>
					);
				})}
			</Series>
		</TopicContext.Provider>
	);
};
