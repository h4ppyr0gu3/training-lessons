import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {
	COURSE_NAME,
	TOTAL_TOPICS,
	appear,
	colors,
	font,
	pop,
	sceneFade,
	useTopic,
} from './theme';

/* ---------- Scene shell: background, header and fade ---------- */

export const Scene: React.FC<{
	duration: number;
	header?: boolean;
	children: React.ReactNode;
}> = ({duration, header = true, children}) => {
	const frame = useCurrentFrame();
	const topic = useTopic();
	const opacity = sceneFade(frame, duration);
	const drift = Math.sin(frame / 60) * 20;

	return (
		<AbsoluteFill style={{backgroundColor: colors.bg, fontFamily: font, color: colors.ink}}>
			{/* soft decorative circles */}
			<div
				style={{
					position: 'absolute',
					width: 900,
					height: 900,
					borderRadius: '50%',
					background: topic.soft,
					right: -300 + drift,
					bottom: -380,
					opacity: 0.7,
				}}
			/>
			<div
				style={{
					position: 'absolute',
					width: 300,
					height: 300,
					borderRadius: '50%',
					border: `24px solid ${topic.soft}`,
					left: -120,
					top: 620 - drift,
				}}
			/>
			{header ? <Header /> : null}
			<AbsoluteFill style={{opacity, padding: header ? '170px 130px 90px' : 0}}>
				{children}
			</AbsoluteFill>
		</AbsoluteFill>
	);
};

const Header: React.FC = () => {
	const topic = useTopic();
	return (
		<div
			style={{
				position: 'absolute',
				top: 56,
				left: 130,
				right: 130,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'space-between',
			}}
		>
			<div
				style={{
					background: topic.accent,
					color: 'white',
					padding: '12px 28px',
					borderRadius: 40,
					fontSize: 30,
					fontWeight: 700,
					letterSpacing: 1,
				}}
			>
				TOPIC {topic.num} · {topic.title.toUpperCase()}
			</div>
			<ProgressDots />
		</div>
	);
};

const ProgressDots: React.FC = () => {
	const topic = useTopic();
	return (
		<div style={{display: 'flex', gap: 14}}>
			{/* topics are numbered 0..TOTAL_TOPICS */}
			{Array.from({length: TOTAL_TOPICS + 1}).map((_, i) => (
				<div
					key={i}
					style={{
						width: i === topic.num ? 52 : 20,
						height: 20,
						borderRadius: 10,
						background: i === topic.num ? topic.accent : colors.line,
					}}
				/>
			))}
		</div>
	);
};

/* ---------- Title card ---------- */

export const TitleCard: React.FC<{
	duration: number;
	emoji: string;
	subtitle: string;
}> = ({duration, emoji, subtitle}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const s = pop(frame, fps, 4);
	const t1 = appear(frame, 10);
	const t2 = appear(frame, 18);
	const t3 = appear(frame, 30);
	const bar = appear(frame, 24, 25);

	return (
		<Scene duration={duration} header={false}>
			<AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', padding: '0 170px', gap: 110}}>
				<div
					style={{
						width: 420,
						height: 420,
						flexShrink: 0,
						borderRadius: '50%',
						background: topic.accent,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						fontSize: 230,
						transform: `scale(${s}) rotate(${(1 - s) * -25}deg)`,
						boxShadow: `0 30px 0 ${topic.soft}`,
					}}
				>
					{emoji}
				</div>
				<div>
					<div
						style={{
							fontSize: 40,
							fontWeight: 700,
							letterSpacing: 6,
							color: topic.accent,
							opacity: t1,
						}}
					>
						TOPIC {topic.num} OF {TOTAL_TOPICS}
					</div>
					<div
						style={{
							fontSize: 128,
							fontWeight: 800,
							lineHeight: 1.05,
							marginTop: 14,
							opacity: t2,
							transform: `translateY(${(1 - t2) * 40}px)`,
						}}
					>
						{topic.title}
					</div>
					<div
						style={{
							height: 14,
							width: 360 * bar,
							background: topic.accent,
							borderRadius: 7,
							margin: '34px 0',
						}}
					/>
					<div style={{fontSize: 56, color: colors.muted, opacity: t3, maxWidth: 1050}}>
						{subtitle}
					</div>
				</div>
			</AbsoluteFill>
		</Scene>
	);
};

/* ---------- "You already know this" analogy ---------- */

export const AnalogyCard: React.FC<{
	duration: number;
	emoji: string;
	lines: string[];
	takeaway: string;
}> = ({duration, emoji, lines, takeaway}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const takeawayAt = 20 + lines.length * 28 + 20;
	const t = appear(frame, takeawayAt, 20);

	return (
		<Scene duration={duration}>
			<div style={{display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center'}}>
				<Chip text="💡 You already know this" delay={0} />
				<div style={{display: 'flex', alignItems: 'center', gap: 80, marginTop: 50}}>
					<div
						style={{
							fontSize: 260,
							transform: `scale(${pop(frame, fps, 6)})`,
							flexShrink: 0,
						}}
					>
						{emoji}
					</div>
					<div>
						{lines.map((line, i) => {
							const a = appear(frame, 20 + i * 28);
							return (
								<div
									key={i}
									style={{
										fontSize: 60,
										lineHeight: 1.35,
										opacity: a,
										transform: `translateX(${(1 - a) * 40}px)`,
									}}
								>
									{line}
								</div>
							);
						})}
					</div>
				</div>
				<div
					style={{
						marginTop: 60,
						borderLeft: `14px solid ${topic.accent}`,
						paddingLeft: 36,
						fontSize: 66,
						fontWeight: 800,
						color: topic.accent,
						opacity: t,
						transform: `translateY(${(1 - t) * 30}px)`,
					}}
				>
					{takeaway}
				</div>
			</div>
		</Scene>
	);
};

/* ---------- Bulleted points ---------- */

export type Point = {emoji: string; text: string; sub?: string};

export const pointsDuration = (n: number) => 50 + n * 50 + 100;

export const Points: React.FC<{
	duration: number;
	heading: string;
	items: Point[];
}> = ({duration, heading, items}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const h = appear(frame, 4);
	const compact = items.length > 4;

	return (
		<Scene duration={duration}>
			<div
				style={{
					fontSize: 80,
					fontWeight: 800,
					opacity: h,
					transform: `translateY(${(1 - h) * 20}px)`,
					marginBottom: compact ? 30 : 50,
				}}
			>
				{heading}
			</div>
			<div style={{display: 'flex', flexDirection: 'column', gap: compact ? 22 : 34}}>
				{items.map((item, i) => {
					const delay = 40 + i * 50;
					const a = appear(frame, delay);
					const s = pop(frame, fps, delay);
					return (
						<div
							key={i}
							style={{
								display: 'flex',
								alignItems: 'center',
								gap: 40,
								opacity: a,
								transform: `translateX(${(1 - a) * 60}px)`,
							}}
						>
							<div
								style={{
									width: compact ? 100 : 120,
									height: compact ? 100 : 120,
									borderRadius: 30,
									background: topic.soft,
									border: `5px solid ${topic.accent}`,
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									fontSize: compact ? 54 : 66,
									transform: `scale(${s})`,
									flexShrink: 0,
								}}
							>
								{item.emoji}
							</div>
							<div>
								<div style={{fontSize: compact ? 50 : 56, fontWeight: 700}}>{item.text}</div>
								{item.sub ? (
									<div style={{fontSize: compact ? 34 : 40, color: colors.muted, marginTop: 4}}>
										{item.sub}
									</div>
								) : null}
							</div>
						</div>
					);
				})}
			</div>
		</Scene>
	);
};

/* ---------- Scene with a heading and a custom visual ---------- */

export const VisualScene: React.FC<{
	duration: number;
	heading: string;
	children: React.ReactNode;
}> = ({duration, heading, children}) => {
	const frame = useCurrentFrame();
	const h = appear(frame, 4);
	return (
		<Scene duration={duration}>
			<div
				style={{
					fontSize: 72,
					fontWeight: 800,
					opacity: h,
					transform: `translateY(${(1 - h) * 20}px)`,
				}}
			>
				{heading}
			</div>
			<div style={{position: 'relative', flex: 1, marginTop: 30}}>{children}</div>
		</Scene>
	);
};

/* ---------- Closing card ---------- */

export const Closing: React.FC<{
	duration: number;
	emoji: string;
	big: string;
	small: string;
}> = ({duration, emoji, big, small}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const a = appear(frame, 14);
	const b = appear(frame, 30);
	const c = appear(frame, 46);

	return (
		<Scene duration={duration} header={false}>
			<AbsoluteFill
				style={{alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 160px'}}
			>
				<div style={{fontSize: 170, transform: `scale(${pop(frame, fps, 2)})`}}>{emoji}</div>
				<div
					style={{
						fontSize: 100,
						fontWeight: 800,
						marginTop: 20,
						opacity: a,
						transform: `translateY(${(1 - a) * 30}px)`,
					}}
				>
					{big}
				</div>
				<div style={{fontSize: 56, color: colors.muted, marginTop: 24, opacity: b}}>{small}</div>
				<div
					style={{
						marginTop: 70,
						background: topic.accent,
						color: 'white',
						fontSize: 48,
						fontWeight: 700,
						padding: '20px 56px',
						borderRadius: 50,
						opacity: c,
						transform: `scale(${0.9 + 0.1 * c})`,
					}}
				>
					Let&apos;s begin! →
				</div>
				<div style={{position: 'absolute', bottom: 60, fontSize: 32, color: colors.muted, opacity: c}}>
					{COURSE_NAME} · Topic {topic.num} of {TOTAL_TOPICS}
				</div>
			</AbsoluteFill>
		</Scene>
	);
};

/* ---------- Small helpers ---------- */

export const Chip: React.FC<{text: string; delay: number; color?: string}> = ({
	text,
	delay,
	color,
}) => {
	const frame = useCurrentFrame();
	const topic = useTopic();
	const a = appear(frame, delay);
	return (
		<div
			style={{
				alignSelf: 'flex-start',
				display: 'inline-block',
				background: color ?? topic.accent,
				color: 'white',
				fontSize: 36,
				fontWeight: 700,
				padding: '12px 30px',
				borderRadius: 40,
				opacity: a,
				transform: `scale(${0.85 + 0.15 * a})`,
			}}
		>
			{text}
		</div>
	);
};
