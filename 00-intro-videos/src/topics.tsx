import React from 'react';
import {Series} from 'remotion';
import {AnalogyCard, Closing, Points, TitleCard, VisualScene, pointsDuration} from './components';
import type {Point} from './components';
import {CaseMatching, KeyboardTour, ShortcutGrid, TextVsNumber, caseMatchDuration, keyTourDuration} from './basics';
import {AIClassifier, BlocksToCode, DroneParts, PhoneApp} from './visuals';
import {Topic, TopicContext} from './theme';

type SceneDef = {d: number; render: (d: number) => React.ReactNode};

const title = (emoji: string, subtitle: string): SceneDef => ({
	d: 150,
	render: (d) => <TitleCard duration={d} emoji={emoji} subtitle={subtitle} />,
});

const analogy = (emoji: string, lines: string[], takeaway: string): SceneDef => ({
	d: 60 + lines.length * 28 + 140,
	render: (d) => <AnalogyCard duration={d} emoji={emoji} lines={lines} takeaway={takeaway} />,
});

const points = (heading: string, items: Point[]): SceneDef => ({
	d: pointsDuration(items.length),
	render: (d) => <Points duration={d} heading={heading} items={items} />,
});

const visual = (heading: string, d: number, el: React.ReactNode): SceneDef => ({
	d,
	render: (dur) => (
		<VisualScene duration={dur} heading={heading}>
			{el}
		</VisualScene>
	),
});

const closing = (emoji: string, big: string, small: string): SceneDef => ({
	d: 150,
	render: (d) => <Closing duration={d} emoji={emoji} big={big} small={small} />,
});

export type TopicVideo = Topic & {id: string; folder: string; scenes: SceneDef[]};

export const topicVideos: TopicVideo[] = [
	{
		id: 'Topic01-ComputerBasics',
		folder: '01-computer-basics',
		num: 1,
		title: 'Computer Basics',
		accent: '#3F5BA9',
		soft: '#DFE5F5',
		scenes: [
			title('⌨️', 'The keyboard, shortcuts, and how a computer reads what you type'),
			analogy(
				'🚲',
				['Before you ride a bicycle to market,', 'you learn the brakes, the pedals and the bell.'],
				'The keyboard is your bicycle: learn every key.',
			),
			visual('Meet the special keys', keyTourDuration, <KeyboardTour />),
			visual('Shortcuts: two keys, one job', 280, <ShortcutGrid />),
			visual('"1" and 1 are not the same', 330, <TextVsNumber />),
			visual('Capitals matter… sometimes', caseMatchDuration, <CaseMatching />),
			closing('🖱️', 'Small keys, big power.', 'Practise every day and it becomes easy.'),
		],
	},
	{
		id: 'Topic02-Programming',
		folder: '02-programming',
		num: 2,
		title: 'Programming & Coding',
		accent: '#2E7D4F',
		soft: '#DCEFE3',
		scenes: [
			title('💻', 'Teaching a machine, step by step'),
			analogy(
				'🚶',
				['“Walk to the borehole.', 'Turn left at the mango tree.', 'Fill two buckets and come back.”'],
				"That's a program: clear steps, in order.",
			),
			points('Three big ideas', [
				{emoji: '🔁', text: 'Loops', sub: '“Repeat 10 times”'},
				{emoji: '🔀', text: 'Decisions', sub: '“If it rains, then…”'},
				{emoji: '📦', text: 'Variables', sub: '“Number of goats = 12”'},
			]),
			visual('From puzzle blocks to real code', 300, <BlocksToCode />),
			points('How we will learn', [
				{emoji: '🧍', text: 'The robot game', sub: 'Give a friend exact instructions: no computer needed'},
				{emoji: '🧩', text: 'Scratch', sub: 'Snap puzzle blocks together'},
				{emoji: '🐍', text: 'Python', sub: 'Write real code, like the professionals'},
				{emoji: '💡', text: 'micro:bit', sub: 'Make lights and sensors obey your code'},
			]),
			closing('🤖', 'Computers do exactly what we say.', "So let's learn to say it well."),
		],
	},
	{
		id: 'Topic06-Apps',
		folder: '06-apps',
		num: 6,
		title: 'Building Apps',
		accent: '#C86B1A',
		soft: '#F8E3CC',
		scenes: [
			title('📱', 'Make your phone do the work for you'),
			analogy(
				'📒',
				['A notebook remembers what you write.', 'An app remembers, counts and reminds you,', 'on the phone already in your pocket.'],
				'An app is a notebook that can think.',
			),
			visual('Watch an app at work', 300, <PhoneApp />),
			points('From idea to app', [
				{emoji: '✏️', text: 'Draw your screens on paper'},
				{emoji: '🧩', text: 'Build with MIT App Inventor', sub: 'Free, and it uses blocks'},
				{emoji: '📲', text: 'Test on your own Android phone'},
				{emoji: '🤝', text: 'Share it with your community'},
			]),
			closing('🚀', 'If you can draw it, you can build it.', 'Your phone becomes your tool.'),
		],
	},
	{
		id: 'Topic10-AI',
		folder: '10-ai',
		num: 10,
		title: 'AI & Algorithms',
		accent: '#6A4C93',
		soft: '#E7DEF2',
		scenes: [
			title('🧠', 'Machines that learn from examples'),
			analogy(
				'🌦️',
				['An experienced farmer reads the clouds, the wind and the birds', 'and knows when rain is coming.', 'They learned from many seasons.'],
				'AI learns the same way: from many examples.',
			),
			visual('How AI learns', 300, <AIClassifier />),
			points('Using AI wisely', [
				{emoji: '🧪', text: 'Train your own with Teachable Machine', sub: 'Free, in the browser, no coding'},
				{emoji: '💬', text: 'Ask chatbots for help', sub: 'Explain, translate, draft'},
				{emoji: '⚠️', text: 'AI can be confidently wrong', sub: 'Always check important answers'},
				{emoji: '🔒', text: 'Keep private things private', sub: 'Never type passwords, ID numbers or personal details'},
			]),
			closing('🤝', 'AI is the helper. You are the boss.', 'Learn it, check it, use it wisely.'),
		],
	},
	{
		id: 'Topic12-Drones',
		folder: '12-drones',
		num: 12,
		title: 'Drones',
		accent: '#1F6FB2',
		soft: '#D7E8F6',
		scenes: [
			title('🚁', 'Flying and building your own eyes in the sky'),
			points('Safety first', [
				{emoji: '📜', text: 'Know the law', sub: 'Register and follow civil aviation rules'},
				{emoji: '🚫', text: 'Respect no-fly zones', sub: 'Airports, crowds, restricted areas'},
				{emoji: '🔥', text: 'Care for batteries', sub: 'LiPo batteries can catch fire'},
				{emoji: '👀', text: 'Keep it in sight', sub: 'Always be able to see your drone'},
			]),
			analogy(
				'🦅',
				['A bird stays steady in the wind', 'by adjusting its wings, again and again.'],
				'A drone does the same, by changing the speed of its four propellers.',
			),
			visual('Inside a drone', 300, <DroneParts />),
			points('Our flight path', [
				{emoji: '🎮', text: 'Simulator', sub: 'Crash for free while you learn'},
				{emoji: '🛸', text: 'Small trainer drone', sub: 'Fly it, then program it with code'},
				{emoji: '🔧', text: 'Build our own', sub: 'From a kit, part by part'},
				{emoji: '🌾', text: 'Put it to work', sub: 'Crop checks, spraying, surveying, mapping'},
			]),
			closing('🌤️', 'Safety first. Then the sky.', 'Every pilot started on the ground.'),
		],
	},
];

export const totalDuration = (t: TopicVideo) => t.scenes.reduce((n, s) => n + s.d, 0);

export const TopicVideoComp: React.FC<{topicId: string}> = ({topicId}) => {
	const t = topicVideos.find((x) => x.id === topicId)!;
	return (
		<TopicContext.Provider value={t}>
			<Series>
				{t.scenes.map((s, i) => (
					<Series.Sequence key={i} durationInFrames={s.d}>
						{s.render(s.d)}
					</Series.Sequence>
				))}
			</Series>
		</TopicContext.Provider>
	);
};
