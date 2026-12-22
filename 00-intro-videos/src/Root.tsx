import React from 'react';
import {Composition} from 'remotion';
import {FPS, HEIGHT, WIDTH} from './theme';
import {TopicVideoComp, topicVideos, totalDuration} from './topics';
import {LessonCompositions} from './LessonRoot';

export const RemotionRoot: React.FC = () => (
	<>
		{topicVideos.map((t) => (
			<Composition
				key={t.id}
				id={t.id}
				component={TopicVideoComp}
				durationInFrames={totalDuration(t)}
				fps={FPS}
				width={WIDTH}
				height={HEIGHT}
				defaultProps={{topicId: t.id}}
			/>
		))}
		<LessonCompositions />
	</>
);
