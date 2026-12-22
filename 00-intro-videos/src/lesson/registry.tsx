import React from 'react';
import {useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../theme';

/** Every lesson visual receives the current beat and frames since it began. */
export type VisualProps = {
	beat: number;
	beatFrame: number;
	beats: {from: number; dur: number}[];
	[key: string]: unknown;
};

export type Visual = React.FC<VisualProps>;

/* ---------- generic visuals usable by any topic ---------- */

type Card = {emoji?: string; big?: string; small?: string; mono?: boolean; tone?: 'good' | 'bad'};

/**
 * Cards: one card per beat, earlier cards stay (dimmed). Good for
 * step-by-step ideas. props.cards[i] belongs to beat i (null = keep previous).
 */
export const Cards: Visual = ({beat, beatFrame, cards}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const list = (cards as (Card | null)[]) ?? [];
	const shown = list.slice(0, beat + 1).map((c, i) => ({c, i})).filter((x) => x.c);
	const cols = Math.min(4, Math.max(1, list.filter(Boolean).length));
	return (
		<div
			style={{
				display: 'grid',
				gridTemplateColumns: `repeat(${cols}, 1fr)`,
				gap: 30,
				alignContent: 'center',
				height: '100%',
			}}
		>
			{shown.map(({c, i}) => {
				const isNew = i === beat;
				const s = isNew ? pop(beatFrame, fps, 4) : 1;
				const border = c!.tone === 'good' ? colors.good : c!.tone === 'bad' ? colors.bad : topic.accent;
				return (
					<div
						key={i}
						style={{
							background: 'white',
							border: `5px solid ${border}`,
							borderRadius: 30,
							padding: '34px 26px',
							textAlign: 'center',
							transform: `scale(${s})`,
							opacity: isNew ? 1 : 0.72,
							boxShadow: isNew ? `0 14px 0 ${topic.soft}` : 'none',
						}}
					>
						{c!.emoji ? <div style={{fontSize: 110}}>{c!.emoji}</div> : null}
						{c!.big ? (
							<div
								style={{
									fontSize: c!.mono ? 64 : 58,
									fontWeight: 800,
									fontFamily: c!.mono ? mono : undefined,
									marginTop: 10,
									color: c!.tone === 'bad' ? colors.bad : colors.ink,
								}}
							>
								{c!.big}
							</div>
						) : null}
						{c!.small ? <div style={{fontSize: 34, color: colors.muted, marginTop: 10}}>{c!.small}</div> : null}
					</div>
				);
			})}
		</div>
	);
};

/** BigLine: one large statement per beat, replacing the last (props.lines[i]). */
export const BigLine: Visual = ({beat, beatFrame, lines}) => {
	const l = (lines as string[])[beat] ?? '';
	const a = appear(beatFrame, 2, 14);
	return (
		<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%'}}>
			<div
				style={{
					fontSize: 92,
					fontWeight: 800,
					textAlign: 'center',
					lineHeight: 1.2,
					opacity: a,
					transform: `translateY(${(1 - a) * 20}px)`,
				}}
			>
				{l}
			</div>
		</div>
	);
};

/*
 * Each file in ./visuals/ exports `visuals` (name → component). They are all
 * collected here, so lesson builders add files without editing this one.
 * Names must be unique across files; shared ones live in ./visuals/shared*.tsx.
 */
declare const require: {context: (dir: string, deep: boolean, re: RegExp) => {keys(): string[]; (k: string): {visuals?: Record<string, Visual>}}};
const ctx = require.context('./visuals', false, /\.tsx$/);

export const visuals: Record<string, Visual> = {Cards, BigLine};
// Each visual is registered as "<file>/<Name>" (e.g. "0-05/ClockWrap") and, if
// the bare name is still free, as "<Name>" too. Lessons should use the
// prefixed form for their own visuals so parallel builders never collide.
for (const k of ctx.keys().sort()) {
	const stem = k.replace(/^\.\//, '').replace(/\.tsx$/, '');
	for (const [name, comp] of Object.entries(ctx(k).visuals ?? {})) {
		visuals[`${stem}/${name}`] = comp;
		if (!(name in visuals)) visuals[name] = comp;
	}
}
