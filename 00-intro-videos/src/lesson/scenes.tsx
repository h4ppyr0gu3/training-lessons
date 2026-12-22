import React from 'react';
import {AbsoluteFill, Html5Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {appear, colors, font, pop, useTopic} from '../theme';
import type {Clip, SceneTiming} from './timing';
import type {HookScene, Lesson, NextScene, QuizScene, RecapScene, SceneVisual, ShowScene, TryScene} from './types';
import {visuals} from './registry';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/* ---------------- shared chrome ---------------- */

const PARTS = ['Hook', 'Show', 'Try it', 'Check', 'Recap'];
const partOf: Record<string, number> = {hook: 0, show: 1, try: 2, quiz: 3, recap: 4, next: 4};

export const SceneShell: React.FC<{
	lesson: Lesson;
	kind: string;
	timing: SceneTiming;
	lk: string;
	captions: boolean;
	children: React.ReactNode;
}> = ({lesson, kind, timing, lk, captions, children}) => {
	const frame = useCurrentFrame();
	const topic = useTopic();
	const fade = interpolate(frame, [0, 10, timing.dur - 10, timing.dur], [0, 1, 1, 0], clamp);
	const drift = Math.sin(frame / 70) * 18;
	const part = partOf[kind];

	return (
		<AbsoluteFill style={{backgroundColor: colors.bg, fontFamily: font, color: colors.ink}}>
			<div
				style={{
					position: 'absolute',
					width: 900,
					height: 900,
					borderRadius: '50%',
					background: topic.soft,
					right: -340 + drift,
					bottom: -460,
					opacity: 0.65,
				}}
			/>
			{/* header */}
			<div
				style={{
					position: 'absolute',
					top: 44,
					left: 110,
					right: 110,
					display: 'flex',
					justifyContent: 'space-between',
					alignItems: 'center',
				}}
			>
				<div style={{display: 'flex', alignItems: 'center', gap: 18}}>
					<div
						style={{
							background: topic.accent,
							color: 'white',
							fontWeight: 800,
							fontSize: 30,
							padding: '10px 22px',
							borderRadius: 16,
						}}
					>
						{lesson.id}
					</div>
					<div style={{fontSize: 32, fontWeight: 700, color: colors.muted}}>{lesson.title}</div>
				</div>
				<div style={{display: 'flex', gap: 10}}>
					{PARTS.map((p, i) => (
						<div
							key={p}
							style={{
								fontSize: 22,
								fontWeight: 800,
								letterSpacing: 1,
								padding: '8px 16px',
								borderRadius: 30,
								background: i === part ? topic.accent : i < part ? topic.soft : 'transparent',
								color: i === part ? 'white' : i < part ? topic.accent : '#B5AE9F',
								border: `2px solid ${i <= part ? topic.accent : colors.line}`,
							}}
						>
							{p.toUpperCase()}
						</div>
					))}
				</div>
			</div>
			<AbsoluteFill style={{opacity: fade, padding: '140px 110px 170px'}}>{children}</AbsoluteFill>
			{timing.clips.filter((c) => c.audio).map((c) => (
				<Sequence key={c.key} from={c.from} durationInFrames={c.dur + 2} layout="none">
					<Html5Audio src={staticFile(`audio/en/${lk}/${c.key}.wav`)} />
				</Sequence>
			))}
			{captions ? <Captions clips={timing.clips} /> : null}
		</AbsoluteFill>
	);
};

/** Shows the sentence being spoken, timed in proportion to its length. */
const Captions: React.FC<{clips: Clip[]}> = ({clips}) => {
	const frame = useCurrentFrame();
	const clip = clips.find((c) => frame >= c.from && frame < c.from + c.dur + 6);
	if (!clip) return null;
	const sentences = clip.text.match(/[^.!?]+[.!?]*\s*/g)?.map((s) => s.trim()).filter(Boolean) ?? [clip.text];
	const total = sentences.reduce((n, s) => n + s.length, 0);
	let acc = 0;
	const local = frame - clip.from;
	let current = sentences[sentences.length - 1];
	for (const s of sentences) {
		const end = ((acc + s.length) / total) * clip.dur;
		if (local < end) {
			current = s;
			break;
		}
		acc += s.length;
	}
	return (
		<div style={{position: 'absolute', left: 0, right: 0, bottom: 44, display: 'flex', justifyContent: 'center'}}>
			<div
				style={{
					maxWidth: 1500,
					background: 'rgba(31,42,36,0.88)',
					color: 'white',
					fontSize: current.length > 85 ? 32 : 38,
					lineHeight: 1.3,
					fontWeight: 600,
					padding: '14px 34px',
					borderRadius: 20,
					textAlign: 'center',
				}}
			>
				{current}
			</div>
		</div>
	);
};

/* ---------------- scene bodies ---------------- */

/** A registry visual inside a hook, try or quiz scene: one beat covering the whole scene. */
const Picture: React.FC<{pic: SceneVisual; dur: number; width: number | string; height: number}> = ({pic, dur, width, height}) => {
	const frame = useCurrentFrame();
	const Visual = visuals[pic.visual];
	return (
		<div style={{position: 'relative', width, height, flexShrink: 0}}>
			{Visual ? (
				<Visual beat={0} beatFrame={frame} beats={[{from: 0, dur}]} {...(pic.props ?? {})} />
			) : (
				<div style={{fontSize: 40, color: colors.bad}}>Missing visual: {pic.visual}</div>
			)}
		</div>
	);
};

export const HookBody: React.FC<{scene: HookScene; timing: SceneTiming}> = ({scene, timing}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const clip = timing.clips[0];
	const step = (clip.dur * 0.75) / Math.max(1, scene.lines.length);
	const tk = appear(frame, clip.from + clip.dur * 0.78, 18);
	return (
		<div style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%'}}>
			<div
				style={{
					alignSelf: 'flex-start',
					background: topic.accent,
					color: 'white',
					fontSize: 32,
					fontWeight: 800,
					padding: '10px 26px',
					borderRadius: 40,
					opacity: appear(frame, 4),
				}}
			>
				💡 You already know this
			</div>
			<div style={{display: 'flex', alignItems: 'center', gap: 70, marginTop: 40}}>
				{scene.picture ? (
					<Picture pic={scene.picture} dur={timing.dur} width={760} height={460} />
				) : (
					<div style={{fontSize: 240, transform: `scale(${pop(frame, fps, 6)})`}}>{scene.emoji}</div>
				)}
				<div>
					{scene.lines.map((l, i) => {
						const a = appear(frame, clip.from + i * step);
						return (
							<div
								key={i}
								style={{fontSize: 56, fontWeight: 600, lineHeight: 1.35, opacity: a, transform: `translateX(${(1 - a) * 40}px)`}}
							>
								{l}
							</div>
						);
					})}
				</div>
			</div>
			<div
				style={{
					marginTop: 46,
					borderLeft: `14px solid ${topic.accent}`,
					paddingLeft: 34,
					fontSize: 62,
					fontWeight: 800,
					color: topic.accent,
					opacity: tk,
					transform: `translateY(${(1 - tk) * 24}px)`,
				}}
			>
				{scene.takeaway}
			</div>
		</div>
	);
};

export const ShowBody: React.FC<{scene: ShowScene; timing: SceneTiming}> = ({scene, timing}) => {
	const frame = useCurrentFrame();
	const topic = useTopic();
	const beats = timing.beats!;
	let beat = 0;
	beats.forEach((b, j) => {
		if (frame >= b.from) beat = j;
	});
	const beatFrame = frame - beats[beat].from;
	const Visual = visuals[scene.visual];
	const text = scene.beats[beat].text;
	const ta = interpolate(beatFrame, [0, 12], [0, 1], clamp);
	return (
		<div style={{display: 'flex', flexDirection: 'column', height: '100%'}}>
			<div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 40}}>
				<div style={{fontSize: 64, fontWeight: 800, opacity: appear(frame, 2)}}>{scene.heading}</div>
				{text ? (
					<div
						style={{
							fontSize: 40,
							fontWeight: 800,
							color: topic.accent,
							background: 'white',
							border: `4px solid ${topic.accent}`,
							borderRadius: 18,
							padding: '8px 24px',
							opacity: ta,
							transform: `translateY(${(1 - ta) * 12}px)`,
							whiteSpace: 'nowrap',
						}}
					>
						{text}
					</div>
				) : null}
			</div>
			<div style={{position: 'relative', flex: 1, marginTop: 20}}>
				{Visual ? (
					<Visual beat={beat} beatFrame={beatFrame} beats={beats} {...(scene.props ?? {})} />
				) : (
					<div style={{fontSize: 40, color: colors.bad}}>Missing visual: {scene.visual}</div>
				)}
			</div>
		</div>
	);
};

const Ring: React.FC<{progress: number; label: string; size?: number}> = ({progress, label, size = 220}) => {
	const topic = useTopic();
	const r = size / 2 - 14;
	const c = 2 * Math.PI * r;
	return (
		<svg width={size} height={size}>
			<circle cx={size / 2} cy={size / 2} r={r} stroke={colors.line} strokeWidth={16} fill="white" />
			<circle
				cx={size / 2}
				cy={size / 2}
				r={r}
				stroke={topic.accent}
				strokeWidth={16}
				fill="none"
				strokeLinecap="round"
				strokeDasharray={c}
				strokeDashoffset={c * progress}
				transform={`rotate(-90 ${size / 2} ${size / 2})`}
			/>
			<text x="50%" y="54%" textAnchor="middle" dominantBaseline="middle" fontSize={size / 3} fontWeight={800} fill={colors.ink}>
				{label}
			</text>
		</svg>
	);
};

export const TryBody: React.FC<{scene: TryScene; timing: SceneTiming}> = ({scene, timing}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cd = timing.countdown!;
	const p = interpolate(frame, [cd.from, cd.from + cd.dur], [0, 1], clamp);
	const left = Math.ceil(scene.seconds * (1 - p));
	return (
		<div style={{display: 'flex', alignItems: 'center', height: '100%', gap: 90}}>
			<div
				style={{
					width: 300,
					height: 300,
					borderRadius: 60,
					background: topic.accent,
					color: 'white',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					fontSize: 170,
					transform: `scale(${pop(frame, fps, 4)})`,
					flexShrink: 0,
				}}
			>
				⏸
			</div>
			<div style={{flex: 1}}>
				<div style={{fontSize: 42, fontWeight: 800, color: topic.accent, letterSpacing: 2, opacity: appear(frame, 8)}}>
					PAUSE THE VIDEO AND TRY IT
				</div>
				<div style={{fontSize: 66, fontWeight: 800, marginTop: 18, lineHeight: 1.2, whiteSpace: 'pre-line', opacity: appear(frame, 16)}}>
					{scene.task}
				</div>
				{scene.steps?.map((st, i) => (
					<div key={i} style={{display: 'flex', gap: 20, alignItems: 'baseline', fontSize: 48, fontWeight: 600, marginTop: 14, opacity: appear(frame, 24 + i * 8)}}>
						<span style={{color: topic.accent, fontWeight: 800}}>{i + 1}</span>
						<span>{st}</span>
					</div>
				))}
				{scene.picture ? (
					<div style={{marginTop: 24, opacity: appear(frame, 24)}}>
						<Picture pic={scene.picture} dur={timing.dur} width="100%" height={300} />
					</div>
				) : null}
				{scene.hint ? (
					<div style={{fontSize: 40, color: colors.muted, marginTop: 22, opacity: appear(frame, 30)}}>{scene.hint}</div>
				) : null}
			</div>
			<div style={{opacity: appear(frame, cd.from - 10)}}>
				<Ring progress={p} label={frame >= cd.from + cd.dur ? '✓' : String(left)} />
			</div>
		</div>
	);
};

export const QuizBody: React.FC<{scene: QuizScene; timing: SceneTiming}> = ({scene, timing}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cd = timing.countdown!;
	const revealed = frame >= timing.revealFrom!;
	const p = interpolate(frame, [cd.from, cd.from + cd.dur], [0, 1], clamp);
	const secs = scene.seconds ?? 5;
	const letters = ['A', 'B', 'C', 'D'];
	const whyA = appear(frame, timing.revealFrom! + 12);
	return (
		<div style={{display: 'flex', flexDirection: 'column', height: '100%'}}>
			<div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 40}}>
				<div>
					<div style={{fontSize: 34, fontWeight: 800, color: topic.accent, letterSpacing: 2, opacity: appear(frame, 4)}}>
						QUICK CHECK
					</div>
					<div style={{fontSize: 62, fontWeight: 800, lineHeight: 1.2, marginTop: 10, opacity: appear(frame, 10)}}>
						{scene.question}
					</div>
				</div>
				<div style={{opacity: appear(frame, cd.from - 8), flexShrink: 0}}>
					<Ring size={170} progress={p} label={revealed ? '✓' : String(Math.ceil(secs * (1 - p)))} />
				</div>
			</div>
			{scene.picture ? (
				<div style={{marginTop: 16, opacity: appear(frame, 14)}}>
					<Picture pic={scene.picture} dur={timing.dur} width="100%" height={240} />
				</div>
			) : null}
			<div
				style={{
					display: 'grid',
					gridTemplateColumns:
						scene.options.length === 3 && scene.options.every((o) => o.length <= 14) ? '1fr 1fr 1fr' : '1fr 1fr',
					gap: 26,
					marginTop: 36,
				}}
			>
				{scene.options.map((o, i) => {
					const right = i === scene.correct;
					const s = pop(frame, fps, 18 + i * 8);
					const bg = revealed ? (right ? '#E3F3EA' : '#F1ECE1') : 'white';
					const border = revealed ? (right ? colors.good : colors.line) : topic.accent;
					return (
						<div
							key={i}
							style={{
								display: 'flex',
								alignItems: 'center',
								gap: 24,
								background: bg,
								border: `5px solid ${border}`,
								borderRadius: 26,
								padding: '22px 28px',
								fontSize: 46,
								fontWeight: 700,
								transform: `scale(${s * (revealed && right ? 1.01 : 1)})`,
								opacity: revealed && !right ? 0.5 : 1,
							}}
						>
							<div
								style={{
									width: 64,
									height: 64,
									borderRadius: 32,
									background: revealed && right ? colors.good : topic.accent,
									color: 'white',
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
									fontWeight: 800,
									fontSize: 34,
									flexShrink: 0,
								}}
							>
								{revealed && right ? '✓' : letters[i]}
							</div>
							{o}
						</div>
					);
				})}
			</div>
			<div
				style={{
					marginTop: 30,
					fontSize: 42,
					fontWeight: 700,
					color: colors.good,
					opacity: whyA,
					transform: `translateY(${(1 - whyA) * 16}px)`,
				}}
			>
				{revealed ? `Why: ${scene.why}` : ''}
			</div>
		</div>
	);
};

export const RecapBody: React.FC<{scene: RecapScene}> = ({scene}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const topic = useTopic();
	return (
		<div style={{display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%'}}>
			<div style={{fontSize: 76, fontWeight: 800, marginBottom: 40, opacity: appear(frame, 4)}}>Remember</div>
			{scene.points.map((pt, i) => {
				const d = 30 + i * 35;
				const a = appear(frame, d);
				return (
					<div
						key={i}
						style={{
							display: 'flex',
							alignItems: 'center',
							gap: 30,
							marginBottom: 26,
							opacity: a,
							transform: `translateX(${(1 - a) * 50}px)`,
						}}
					>
						<div
							style={{
								width: 76,
								height: 76,
								borderRadius: 38,
								background: topic.accent,
								color: 'white',
								fontSize: 44,
								fontWeight: 800,
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								transform: `scale(${pop(frame, fps, d)})`,
								flexShrink: 0,
							}}
						>
							✓
						</div>
						<div style={{fontSize: 56, fontWeight: 700}}>{pt}</div>
					</div>
				);
			})}
		</div>
	);
};

export const NextBody: React.FC<{scene: NextScene}> = ({scene}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const topic = useTopic();
	return (
		<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%'}}>
			<div style={{fontSize: 40, fontWeight: 800, color: topic.accent, letterSpacing: 3, opacity: appear(frame, 4)}}>
				{scene.end ? '🎉 WELL DONE!' : 'NEXT VIDEO'}
			</div>
			<div
				style={{
					marginTop: 24,
					fontSize: 84,
					fontWeight: 800,
					background: 'white',
					border: `6px solid ${topic.accent}`,
					borderRadius: 36,
					padding: '30px 60px',
					transform: `scale(${pop(frame, fps, 10)})`,
					boxShadow: `0 18px 0 ${topic.soft}`,
				}}
			>
				{scene.end ? scene.title : `${scene.title} →`}
			</div>
		</div>
	);
};
