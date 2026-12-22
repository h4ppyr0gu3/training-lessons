import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Bubble, Emo, GREEN_SOFT, HandPump, RED_SOFT, Stage, Txt, Verdict, WATER, clamp, cueClock, ez, quizReveal} from './2-01';

const NO = '#B45309'; // the "else" road: not wrong, just the other way
const NO_SOFT = '#FCE9CF';

/* ---------------- flow drawing kit ---------------- */

type P = [number, number];

/** A footpath through the points, drawn up to t (0..1). */
export const Road: React.FC<{pts: P[]; t?: number; w?: number; color?: string; o?: number}> = ({pts, t = 1, w = 62, color = '#E3D3A4', o = 1}) => {
	const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
	return t > 0.005 ? (
		<g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
			<path d={d} stroke={color} strokeWidth={w} pathLength={1} strokeDasharray={`${t} 2`} />
			{t > 0.99 ? <path d={d} stroke="white" strokeWidth={5} strokeDasharray="4 26" opacity={0.9} /> : null}
		</g>
	) : null;
};

/** Point at t (0..1) along the points. */
export const along = (pts: P[], t: number): P => {
	const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
	let left = Math.min(1, Math.max(0, t)) * seg.reduce((a, b) => a + b, 0);
	for (let i = 0; i < seg.length; i++) {
		if (left <= seg[i] || i === seg.length - 1) {
			const k = seg[i] ? left / seg[i] : 0;
			return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
		}
		left -= seg[i];
	}
	return pts[0];
};

/** A question as a diamond, centred on x, y. */
export const Diamond: React.FC<{x: number; y: number; w?: number; h?: number; lines: string[]; size?: number; s?: number; hot?: boolean; o?: number}> = ({x, y, w = 460, h = 240, lines, size = 50, s = 1, hot, o = 1}) => {
	const topic = useTopic();
	return (
		<g transform={`translate(${x} ${y}) scale(${Math.max(0, s)})`} opacity={o}>
			<path d={`M0 ${-h / 2} L${w / 2} 0 L0 ${h / 2} L${-w / 2} 0 Z`} fill={hot ? '#FFF2C9' : 'white'} stroke={hot ? '#F2B632' : topic.accent} strokeWidth={hot ? 12 : 8} strokeLinejoin="round" />
			{lines.map((l, i) => (
				<Txt key={l} x={0} y={(i - (lines.length - 1) / 2) * size * 1.1 + 2} size={size}>
					{l}
				</Txt>
			))}
		</g>
	);
};

export const Tag: React.FC<{x: number; y: number; text: string; tone?: 'yes' | 'no' | 'bad' | 'plain'; s?: number; size?: number; w?: number}> = ({x, y, text, tone = 'plain', s = 1, size = 48, w}) => {
	const c = tone === 'yes' ? colors.good : tone === 'no' ? NO : tone === 'bad' ? colors.bad : colors.ink;
	const bg = tone === 'yes' ? GREEN_SOFT : tone === 'no' ? NO_SOFT : tone === 'bad' ? RED_SOFT : 'white';
	const W = w ?? text.length * size * 0.56 + 48;
	return (
		<g transform={`translate(${x} ${y}) scale(${Math.max(0, s)})`}>
			<rect x={-W / 2} y={-size * 0.8} width={W} height={size * 1.6} rx={size * 0.42} fill={bg} stroke={c} strokeWidth={5} />
			<Txt x={0} y={2} size={size} fill={c}>
				{text}
			</Txt>
		</g>
	);
};

const Shed: React.FC<{x: number; y: number; s?: number; front?: boolean}> = ({x, y, s = 1, front}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{front ? (
			<g>
				<path d="M-150 -10 V-120 H-84 V-10 Z M84 -10 V-120 H150 V-10 Z" fill="#A9793F" />
				<path d="M-84 -34 H84 M-84 -62 H84" stroke="#8A623A" strokeWidth={11} />
				<path d="M-182 -112 L0 -218 L182 -112 Z" fill="#D9B45B" stroke="#B5863B" strokeWidth={7} strokeLinejoin="round" />
				<path d="M-110 -120 L0 -190 M-50 -116 L6 -190 M110 -120 L0 -190 M50 -116 L-6 -190" stroke="#B5863B" strokeWidth={5} opacity={0.6} />
			</g>
		) : (
			<rect x={-150} y={-130} width={300} height={124} fill="#4A3420" />
		)}
	</g>
);

const Field: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<ellipse cx={0} cy={0} rx={225} ry={92} fill="#A9C96B" />
		<ellipse cx={-30} cy={-14} rx={160} ry={56} fill="#BBD77F" />
		{[-160, -90, 20, 110, 170].map((dx, i) => (
			<path key={dx} d={`M${dx} ${(i % 2) * 38 - 10} q-8 -22 -14 -26 M${dx} ${(i % 2) * 38 - 10} v-30 M${dx} ${(i % 2) * 38 - 10} q8 -22 14 -26`} stroke="#5C9A3C" strokeWidth={6} fill="none" strokeLinecap="round" />
		))}
	</g>
);

const Weather: React.FC<{x: number; y: number; rain: number; f: number; s?: number}> = ({x, y, rain, f, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<Emo x={0} y={0} size={120} o={1 - rain} rot={f / 2}>☀️</Emo>
		<g opacity={rain}>
			{[-50, -24, 2, 28, 54].map((dx, i) => {
				const t = ((f * 1.3 + i * 7) % 26) / 26;
				return <path key={dx} d={`M${dx} ${22 + t * 56} l-5 18`} stroke={WATER} strokeWidth={6} strokeLinecap="round" opacity={1 - t * 0.7} />;
			})}
			<path d="M-66 24 Q-98 18 -90 -10 Q-80 -34 -52 -28 Q-40 -66 2 -58 Q36 -54 42 -26 Q80 -30 84 0 Q84 24 58 26 Z" fill="#7F8C99" />
		</g>
	</g>
);

/** A small herd walking along the points; t 0..1. spread: spacing between goats along the path. */
const Herd: React.FC<{pts: P[]; t: number; f: number; n?: number; size?: number; o?: number; right?: boolean; fan?: number}> = ({pts, t, f, n = 4, size = 84, o = 1, right, fan = 0}) => {
	const moving = t > 0 && t < 1;
	return (
		<g opacity={o}>
			{Array.from({length: n}).map((_, i) => {
				const [x, y] = along(pts, t);
				const ox = [-46, 44, -20, 74][i] + fan * [-90, 60, -10, 110][i];
				const oy = [-26, -18, 30, 26][i] + fan * [-10, -26, 26, 20][i];
				return (
					<Emo key={i} x={x + ox} y={y + oy - (moving ? Math.abs(Math.sin(f / 3.4 + i)) * 9 : 0)} size={size} flip={right}>
						🐐
					</Emo>
				);
			})}
		</g>
	);
};

/** A person holding a coloured paper token. */
const Person: React.FC<{x: number; y: number; e?: string; token?: string | null; f?: number; walk?: boolean; size?: number}> = ({x, y, e = '🧍🏾‍♀️', token, f = 0, walk, size = 170}) => (
	<g transform={`translate(${x} ${y - (walk ? Math.abs(Math.sin(f / 3.2)) * 9 : 0)})`}>
		<Emo x={0} y={0} size={size}>{e}</Emo>
		{token ? (
			<g transform={`translate(${size * 0.31} ${-size * 0.02}) rotate(8) scale(${size / 170})`}>
				<rect x={-25} y={-33} width={50} height={66} rx={6} fill={token} stroke="white" strokeWidth={5} />
				<path d="M0 -17 q-15 20 0 26 q15 -6 0 -26" fill="white" opacity={0.95} />
			</g>
		) : null}
	</g>
);
const BLUE_TOKEN = '#2F7FD6';
const RED_TOKEN = '#D2493A';

const Tap: React.FC<{x: number; y: number; s?: number; fill?: number; f?: number}> = ({x, y, s = 1, fill = 0, f = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<HandPump x={0} y={0} pump={fill > 0 && fill < 1 ? Math.sin(f / 4) : -0.4} flow={fill > 0 && fill < 1 ? 0.8 : 0} drop={52} />
		{/* jerrycan */}
		<g transform="translate(108 0)">
			<path d="M-40 -84 H14 V-104 H34 V-84 L44 -70 V-6 Q44 0 36 0 H-36 Q-44 0 -44 -6 V-76 Z" fill="#FFF3C4" />
			<rect x={-40} y={-4 - 70 * fill} width={80} height={70 * fill + 2} fill={WATER} opacity={0.85} />
			<path d="M-40 -84 H14 V-104 H34 V-84 L44 -70 V-6 Q44 0 36 0 H-36 Q-44 0 -44 -6 V-76 Z" fill="none" stroke="#D9A21B" strokeWidth={8} strokeLinejoin="round" />
		</g>
	</g>
);

const Committee: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<Emo x={0} y={-112} size={130}>👨🏾</Emo>
		<rect x={-140} y={-58} width={280} height={22} rx={8} fill="#A9793F" />
		<path d="M-116 -36 V28 M116 -36 V28" stroke="#8A623A" strokeWidth={16} strokeLinecap="round" />
		<rect x={-100} y={-86} width={34} height={28} rx={4} fill={BLUE_TOKEN} transform="rotate(-6 -83 -72)" />
		<rect x={66} y={-86} width={34} height={28} rx={4} fill={BLUE_TOKEN} transform="rotate(7 83 -72)" />
	</g>
);

/* ------------------------------------------------------------------ */
/* RainPath: one question, two paths. modes[beat]:                      */
/* ask | split | words | true | false                                  */
/* ------------------------------------------------------------------ */

const D: P = [850, 270];
const IN: P[] = [[850, 655], [850, 465]];
const LEFT: P[] = [[850, 465], [850, 270], [560, 270], [290, 270], [290, 380]];
const RIGHT: P[] = [[850, 465], [850, 270], [1140, 270], [1410, 270], [1410, 380]];

export const RainPath: Visual = ({beat, beatFrame: f, beats, modes = []}) => {
	const {fps} = useVideoConfig();
	const mode = (modes as string[])[beat];
	const LEN: Record<string, number> = {ask: 165, split: 202, words: 174, true: 103, false: 98};
	const T = cueClock(beats[beat].dur, LEN[mode]);
	const grow = mode === 'ask' ? 0 : mode === 'split' ? ez(f, T(4), T(48)) : 1;
	const rain =
		mode === 'split' ? 1 - ez(f, T(112), T(124)) : mode === 'true' ? 1 : mode === 'false' ? 1 - ez(f, 0, 12) : mode === 'words' ? (Math.floor(f / 40) % 2 ? 0 : 1) : ez(f, T(108), T(122));
	const hotD = mode === 'ask' ? f > T(77) : mode === 'words' ? f < T(61) : mode === 'true' ? f < T(24) : mode === 'false' ? f < T(34) : false;
	// left and right word labels
	const yesAt = mode === 'split' ? T(51) : mode === 'words' ? T(58) : 0;
	const noAt = mode === 'split' ? T(126) : mode === 'words' ? T(72) : 0;
	const flipL = mode === 'words' ? ez(f, T(104), T(116)) : beat > 0 && mode !== 'split' ? 1 : 0;
	const flipR = mode === 'words' ? ez(f, T(128), T(140)) : mode === 'true' || mode === 'false' ? 1 : 0;
	const hotL = mode === 'true' && f > T(21);
	const hotR = mode === 'false' && f > T(32);
	const inT = mode === 'ask' ? ez(f, T(0), T(74)) : 1;
	const goL = mode === 'split' ? ez(f, T(68), T(108)) : mode === 'true' ? ez(f, T(42), T(80)) : 0;
	const goR = mode === 'split' ? ez(f, T(138), T(176)) : mode === 'false' ? ez(f, T(50), T(84)) : 0;
	const inside = ez(goL, 0.86, 1);
	const dimL = mode === 'false' || (mode === 'split' && f > T(116));
	const dimR = mode === 'true';
	const label = (side: 'L' | 'R') => {
		const L = side === 'L';
		const fl = L ? flipL : flipR;
		const at = L ? yesAt : noAt;
		const s = mode === 'ask' ? 0 : (mode === 'split' || mode === 'words') && at ? pop(f, fps, at) : 1;
		const hot = L ? hotL : hotR;
		return (
			<g transform={`translate(${L ? 505 : 1195} 176) scale(${hot ? 1.18 + 0.05 * Math.sin(f / 5) : 1} ${Math.abs(Math.cos(fl * Math.PI)) * (hot ? 1.18 : 1)})`}>
				<Tag x={0} y={0} size={58} text={fl > 0.5 ? (L ? 'True' : 'False') : L ? 'Yes' : 'No'} tone={L ? 'yes' : 'no'} s={s} w={210} />
			</g>
		);
	};
	const herdVisible = mode !== 'words';
	return (
		<Stage>
			<Road pts={IN} />
			<g opacity={dimL ? 0.45 : 1}>
				<Road pts={[[850, 270], [560, 270], [290, 270], [290, 400]]} t={grow} color={hotL ? '#BFE3CB' : undefined} />
			</g>
			<g opacity={dimR ? 0.45 : 1}>
				<Road pts={[[850, 270], [1140, 270], [1410, 270], [1410, 400]]} t={grow} color={hotR ? '#F6D9AE' : undefined} />
				<g transform={`translate(1410 470) scale(${mode === 'split' ? pop(f, fps, T(40)) : grow})`}>
					<Field x={0} y={0} s={1.15} />
				</g>
			</g>
			<g transform={`translate(290 560) scale(${mode === 'split' ? pop(f, fps, T(30)) : grow})`} opacity={dimL ? 0.6 : 1}>
				<Shed x={0} y={0} s={1.1} />
				{goL > 0.5 && inside > 0.02
					? [-52, 14, 60].map((dx) => (
							<Emo key={dx} x={dx} y={-62 + (1 - inside) * 20} size={78} o={inside}>
								🐐
							</Emo>
						))
					: null}
				<Shed x={0} y={0} s={1.1} front />
			</g>
			{herdVisible && (mode === 'ask' || goL < 1) && mode !== 'false' ? <Herd pts={goL > 0 ? LEFT : IN} t={goL > 0 ? goL : inT} f={f} o={1 - inside} /> : null}
			{mode === 'false' || (mode === 'split' && f > T(118)) ? (
				<Herd
					pts={goR > 0 ? [...RIGHT.slice(0, 4), [1410, 440]] : IN}
					t={goR > 0 ? goR : mode === 'split' ? ez(f, T(116), T(136)) : 1}
					f={f}
					right={goR > 0.1}
					fan={ez(goR, 0.8, 1)}
					o={mode === 'split' ? ez(f, T(118), T(124)) : 1}
				/>
			) : null}
			<Diamond x={D[0]} y={D[1]} lines={['Is it raining?']} size={54} w={540} h={232} s={mode === 'ask' ? pop(f, fps, T(77)) : 1} hot={hotD} />
			<g opacity={mode === 'ask' ? ez(f, T(108), T(118)) : 1}>
				<Weather x={850} y={76} rain={rain} f={f} />
			</g>
			{label('L')}
			{label('R')}
			{mode === 'split' ? (
				<>
					<Txt x={290} y={608} size={50} fill={colors.good} o={appear(f, T(58))}>IF raining → inside</Txt>
					<Txt x={1410} y={608} size={50} fill={NO} o={appear(f, T(118))}>ELSE → graze</Txt>
				</>
			) : null}
			{mode === 'words' ? (
				<>
					<Txt x={290} y={608} size={56} fill={colors.good} o={appear(f, T(110))}>Yes = True</Txt>
					<Txt x={1410} y={608} size={56} fill={NO} o={appear(f, T(134))}>No = False</Txt>
				</>
			) : null}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* TokenPath: blue token → tap, anything else → committee table         */
/* ------------------------------------------------------------------ */

export const TokenPath: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const T = cueClock(beats[beat].dur, [248, 120][beat]);
	const wait: P = [850, 520];
	const toTap: P[] = [wait, [850, 250], [470, 250], [470, 440]];
	const toTable: P[] = [wait, [850, 250], [1230, 250], [1230, 440]];
	const go1 = beat === 0 ? ez(f, T(140), T(186)) : 1;
	const in1 = beat === 0 ? ez(f, T(40), T(78)) : 1;
	const p1: P = go1 > 0 ? along(toTap, go1) : [850, 580 - 60 * in1];
	const fill = beat === 0 ? ez(f, T(196), T(232)) : 1;
	const go2 = beat === 1 ? ez(f, T(2), T(42)) : 0;
	const go3 = beat === 1 ? ez(f, T(22), T(62)) : 0;
	return (
		<Stage>
			<Road pts={[[850, 655], [850, 250]]} />
			<Road pts={toTap.slice(1)} t={beat === 0 ? ez(f, T(100), T(130)) : 1} color={go1 > 0 && beat === 0 ? '#BFE3CB' : undefined} />
			<Road pts={toTable.slice(1)} t={beat === 0 ? ez(f, T(110), T(138)) : 1} color={beat === 1 ? '#F6D9AE' : undefined} />
			<Tap x={210} y={560} s={1.18} fill={fill} f={f} />
			<g opacity={beat === 0 ? 0.55 : 1}>
				<Committee x={1490} y={545} s={1.25} />
			</g>
			{beat === 1 ? (
				<>
					<Person x={go3 > 0 ? along(toTable, go3)[0] - 75 * ez(go3, 0.8, 1) : 940} y={go3 > 0 ? along(toTable, go3)[1] + 24 * ez(go3, 0.8, 1) : 540} e="🧍🏿‍♂️" f={f} walk={go3 > 0 && go3 < 1} />
					<Person x={(go2 > 0 ? along(toTable, go2)[0] : 780) + 20 * ez(go2, 0.8, 1)} y={go2 > 0 ? along(toTable, go2)[1] + 50 * ez(go2, 0.8, 1) : 540} e="🧍🏾‍♂️" token={RED_TOKEN} f={f} walk={go2 > 0 && go2 < 1} />
				</>
			) : (
				<>
					<g opacity={in1}><Person x={975} y={575 + (1 - in1) * 40} e="🧍🏿‍♂️" size={150} /></g>
					<g opacity={in1}><Person x={725} y={575 + (1 - in1) * 40} e="🧍🏾‍♂️" token={RED_TOKEN} size={150} /></g>
				</>
			)}
			<g opacity={Math.min(1, in1 * 2)}>
				<Person x={p1[0]} y={p1[1]} token={BLUE_TOKEN} f={f} walk={(in1 > 0 && in1 < 1) || (go1 > 0 && go1 < 1)} />
			</g>
			<Diamond x={850} y={190} lines={['Blue token?']} size={56} w={500} h={230} s={beat === 0 ? pop(f, fps, T(36)) : 1} hot={beat === 0 && f > T(82) && f < T(146)} />
			<Tag x={510} y={164} text="Yes" tone="yes" size={56} s={beat === 0 ? pop(f, fps, T(132)) : 1} w={180} />
			<Tag x={1190} y={164} text="No" tone="no" size={56} s={beat === 1 ? pop(f, fps, 0) : 0} w={180} />
			<Bubble x={30} y={14} w={390} h={150} tx={300} ty={250} s={beat === 0 ? pop(f, fps, T(172)) : 0} stroke={colors.good}>
				<Txt x={225} y={62} size={48}>Welcome!</Txt>
				<Txt x={225} y={116} size={42} w={700}>Fill your jerrycan.</Txt>
			</Bubble>
			<Bubble x={1320} y={14} w={370} h={210} tx={1470} ty={340} s={beat === 1 ? pop(f, fps, T(30)) : 0} stroke={NO}>
				<Txt x={1505} y={72} size={46}>Please buy</Txt>
				<Txt x={1505} y={124} size={46}>a token here</Txt>
				<Txt x={1505} y={176} size={46}>first.</Txt>
			</Bubble>
			<Txt x={250} y={618} size={46} fill={colors.good} o={beat === 0 ? appear(f, T(172)) : 1}>IF blue token → fill</Txt>
			<Txt x={1440} y={622} size={46} fill={NO} o={beat === 1 ? appear(f, T(8)) : 0}>ELSE → buy a token</Txt>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* NightPath: two checks in a row. modes[beat]: closed | first | wrong  */
/* ------------------------------------------------------------------ */

const NightBadge: React.FC<{x: number; y: number; night: number; time: string; s?: number}> = ({x, y, night, time, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-130} y={-52} width={260} height={104} rx={30} fill={night > 0.5 ? '#26324F' : '#CFE7F5'} />
		<Emo x={-76} y={0} size={62}>{night > 0.5 ? '🌙' : '☀️'}</Emo>
		<Txt x={36} y={2} size={54} fill={night > 0.5 ? 'white' : colors.ink}>{time}</Txt>
	</g>
);

const Closed: React.FC<{x: number; y: number; s?: number; hot?: number; k?: number}> = ({x, y, s = 1, hot = 0, k = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s * k * (1 + hot * 0.08)})`}>
		<rect x={-170} y={-56} width={340} height={112} rx={22} fill={hot ? colors.bad : 'white'} stroke={colors.bad} strokeWidth={7} />
		<Emo x={-112} y={-2} size={62}>🔒</Emo>
		<Txt x={34} y={2} size={60} fill={hot ? 'white' : colors.bad}>Closed</Txt>
	</g>
);

export const NightPath: Visual = ({beat, beatFrame: f, beats, modes = []}) => {
	const {fps} = useVideoConfig();
	const mode = (modes as string[])[beat];
	const LEN: Record<string, number> = {closed: 199, first: 97, wrong: 149};
	const T = cueClock(beats[beat].dur, LEN[mode]);
	const Y = 260;
	if (mode === 'wrong') {
		const go = ez(f, T(66), T(108));
		const inn = ez(f, T(4), T(40));
		const pts: P[] = [[250, Y], [520, Y], [1330, Y]];
		const p: P = go > 0 ? along(pts, go) : [40 + 210 * inn, Y];
		const open = ez(f, T(104), T(136));
		return (
			<Stage>
				<Road pts={[[40, Y], [1400, Y]]} color={go > 0.3 ? '#F3C9C2' : undefined} />
				<Road pts={[[560, Y], [560, 520], [860, 520]]} o={0.5} />
				<Diamond x={560} y={Y} lines={['Blue token?']} size={50} w={440} h={220} hot={f < T(66)} />
				<g opacity={0.45}>
					<Diamond x={930} y={520} lines={['After 6 pm?']} size={46} w={400} h={190} />
				</g>
				<Txt x={1420} y={520} size={48} fill={colors.muted} o={appear(f, T(80))}>Nobody asks the time!</Txt>
				<Tag x={860} y={170} text="Yes" tone="yes" s={pop(f, fps, T(58))} />
				<Tag x={640} y={428} text="No" tone="no" size={42} />
				<Tap x={1470} y={400} s={1.1} fill={open} f={f} />
				<Person x={p[0]} y={p[1] + 4} token={BLUE_TOKEN} f={f} walk={(inn > 0 && inn < 1) || (go > 0 && go < 1)} />
				<NightBadge x={150} y={70} night={1} time="7 pm" />
				<g transform={`translate(1330 60) scale(${pop(f, fps, T(100))})`}>
					<Verdict x={-215} y={0} ok={false} r={40} />
					<Txt x={-155} y={2} size={56} fill={colors.bad} anchor="start">Open at night!</Txt>
				</g>
			</Stage>
		);
	}
	const first = mode === 'first';
	const add = first ? 1 : ez(f, T(20), T(44));
	const night = first ? 1 : ez(f, T(56), T(66));
	const inn = first ? 0 : ez(f, T(58), T(92));
	const down = first ? 0 : ez(f, T(98), T(134));
	const hotTime = first ? f > T(54) : f > T(44) && f < T(96);
	const p: P = down > 0 ? along([[270, Y], [600, Y], [600, 470]], down) : [first ? 270 : 40 + 230 * inn, Y];
	const hit = down >= 1;
	return (
		<Stage>
			<Road pts={[[40, Y], [1420, Y]]} />
			<Road pts={[[600, Y], [600, 560]]} t={add} color={down > 0 ? '#F3C9C2' : undefined} />
			<Road pts={[[1080, Y], [1080, 520]]} />
			<Diamond x={1080} y={Y} lines={['Blue token?']} size={48} w={420} h={220} />
			<Diamond x={600} y={Y} lines={['After 6 pm?']} size={48} w={420} h={220} s={first ? 1 : pop(f, fps, T(22))} hot={hotTime} />
			<Tag x={690} y={404} text="Yes" tone="bad" size={42} s={add} />
			<Tag x={842} y={196} text="No" tone="no" size={42} s={add} />
			<Tag x={1326} y={196} text="Yes" tone="yes" size={42} />
			<Tag x={1160} y={404} text="No" tone="no" size={42} />
			<Tap x={1500} y={390} s={1.05} />
			<Tag x={1080} y={550} text="Buy a token" size={46} />
			<Closed x={600} y={566} s={add} hot={!first && f > T(96) ? 1 : 0} />
			{first ? (
				<>
					{[
						[600, '1', T(52)],
						[1080, '2', T(64)],
					].map(([x, n, at]) => (
						<g key={n} transform={`translate(${x} 96) scale(${pop(f, fps, at as number)})`}>
							<circle r={56} fill={n === '1' ? colors.good : '#8B97A5'} />
							<Txt x={0} y={4} size={72} fill="white">{n}</Txt>
						</g>
					))}
					{f < T(50) ? <Txt x={840} y={84} size={90} fill={colors.bad} o={appear(f, 4)}>Which first?</Txt> : null}
				</>
			) : null}
			<Person x={hit ? 340 : p[0]} y={hit ? 540 : p[1] + 4} token={BLUE_TOKEN} f={f} walk={(inn > 0 && inn < 1) || (down > 0 && !hit)} />
			{!first ? (
				<g transform={`translate(196 380) scale(${pop(f, fps, T(140))})`}>
					<Txt x={-160} y={0} size={42} fill={colors.bad} anchor="start">Even with a blue token</Txt>
				</g>
			) : null}
			<NightBadge x={150} y={70} night={night} time={night > 0.5 ? '7 pm' : '2 pm'} />
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* PythonIf: the rule as one line of Python, == highlighted             */
/* ------------------------------------------------------------------ */

export const PythonIf: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const T = cueClock(beats[beat].dur, 342);
	// [text, start cue, end cue, colour]
	const parts: [string, number, number, string][] = [
		['if ', 98, 104, '#7A3E9D'],
		['token ', 106, 117, colors.ink],
		['== ', 119, 134, '#B45309'],
		['"blue"', 138, 156, '#2E7D4F'],
		[':', 163, 166, colors.ink],
	];
	const size = 104;
	const cw = size * 0.56; // width of one Ubuntu Mono character
	const x0 = 850 - (20 * cw) / 2;
	let col = 0;
	const hot = f > T(183);
	const answer = pop(f, fps, T(256));
	return (
		<Stage>
			<g transform={`translate(850 60) scale(${pop(f, fps, T(4))})`}>
				<rect x={-440} y={-54} width={880} height={108} rx={28} fill="white" stroke="#C9CFDD" strokeWidth={5} />
				<Txt x={0} y={2} size={56}>IF <tspan fill={BLUE_TOKEN}>blue token</tspan> → fill</Txt>
			</g>
			<Txt x={850} y={156} size={56} fill={colors.muted} o={appear(f, T(41))}>↓</Txt>
			<g opacity={appear(f, T(41))}>
				<rect x={x0 - 80} y={200} width={20 * cw + 160} height={190} rx={28} fill="#FBFCFF" stroke="#AEB8CC" strokeWidth={6} />
			</g>
			{hot ? <rect x={x0 + 9 * cw - 12} y={232} width={2 * cw + 24} height={126} rx={18} fill="#FFE08A" stroke="#F2B632" strokeWidth={6 + 3 * Math.sin(f / 5)} /> : null}
			{parts.map(([t, a, b, c], i) => {
				const at = col;
				col += t.length;
				const n = Math.floor(interpolate(f, [T(a), Math.max(T(a) + 1, T(b))], [0, t.length], clamp));
				return (
					<text key={i} x={x0 + at * cw} y={298} fontSize={size} fontFamily={mono} fontWeight={700} fill={c} dominantBaseline="central" style={{whiteSpace: 'pre'}}>
						{t.slice(0, n)}
					</text>
				);
			})}
			{f > T(44) && f < T(170) && Math.floor(f / 9) % 2 === 0 ? <rect x={x0 + parts.reduce((n, [t, a, b]) => n + Math.floor(interpolate(f, [T(a), Math.max(T(a) + 1, T(b))], [0, t.length], clamp)), 0) * cw + 4} y={248} width={8} height={94} fill={colors.ink} /> : null}
			<g opacity={ez(f, T(183), T(195))}>
				<path d={`M${x0 + 10 * cw} 364 V424`} stroke="#F2B632" strokeWidth={8} strokeLinecap="round" />
				<Txt x={x0 + 10 * cw} y={458} size={52} fill={NO}>== asks: is it the same?</Txt>
			</g>
			<g opacity={ez(f, T(214), T(224))}>
				{[640, 880].map((x) => (
					<g key={x}>
						<rect x={x - 32} y={516} width={64} height={86} rx={8} fill={BLUE_TOKEN} stroke="white" strokeWidth={5} />
						<path d={`M${x} 538 q-18 26 0 34 q18 -8 0 -34`} fill="white" />
					</g>
				))}
				<Txt x={760} y={560} size={76} fill={NO} ff={mono}>==</Txt>
				<g transform={`translate(1080 560) scale(${answer})`}>
					<Tag x={0} y={0} text="True" tone="yes" size={58} w={220} />
				</g>
			</g>
			<g transform={`translate(1490 545) scale(${pop(f, fps, T(281))}) rotate(-4)`}>
				<rect x={-170} y={-54} width={340} height={108} rx={26} fill="#FFF2C9" stroke="#E0B95B" strokeWidth={6} />
				<Txt x={0} y={2} size={54}>Session <tspan fill={BLUE}>8</tspan></Txt>
			</g>
		</Stage>
	);
};

/* ---------------- phone battery: Try and answer ---------------- */

const Phone: React.FC<{x: number; y: number; s?: number; level: number; f: number; charging?: boolean}> = ({x, y, s = 1, level, f, charging}) => {
	const low = level < 0.25;
	const c = low ? colors.bad : colors.good;
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<rect x={-76} y={-140} width={152} height={280} rx={24} fill="#2B333B" />
			<rect x={-64} y={-122} width={128} height={236} rx={10} fill="#F6F9FF" />
			<g opacity={low && !charging ? 0.55 + 0.45 * Math.sin(f / 5) : 1}>
				<rect x={-44} y={-42} width={80} height={44} rx={8} fill="none" stroke={c} strokeWidth={7} />
				<rect x={38} y={-30} width={10} height={20} rx={3} fill={c} />
				<rect x={-36} y={-34} width={Math.max(6, 64 * level)} height={28} rx={3} fill={c} />
			</g>
			<Txt x={0} y={46} size={42} fill={c}>{Math.round(level * 100)}%</Txt>
			{charging ? <Emo x={0} y={-82} size={50}>⚡</Emo> : null}
		</g>
	);
};

export const LowBattery: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	return (
		<Stage w={1000} h={300}>
			<Phone x={100} y={150} s={1} level={0.08} f={f} />
			<Road pts={[[200, 150], [560, 150]]} w={34} />
			<Road pts={[[560, 150], [560, 66], [680, 66]]} w={34} />
			<Road pts={[[560, 150], [560, 234], [680, 234]]} w={34} />
			<Diamond x={440} y={150} lines={['Battery', 'low?']} size={38} w={300} h={176} s={pop(f, fps, 26)} />
			<Tag x={835} y={66} text="THEN  ?" tone="yes" size={50} w={290} s={pop(f, fps, 40)} />
			<Tag x={835} y={234} text="ELSE  ?" tone="no" size={50} w={290} s={pop(f, fps, 50)} />
		</Stage>
	);
};

export const BatteryPath: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const T = cueClock(beats[beat].dur, 191);
	const l = ez(f, T(24), T(44));
	const r = ez(f, T(76), T(94));
	return (
		<Stage>
			<Road pts={[[850, 150], [420, 150], [420, 300]]} t={l} color="#BFE3CB" />
			<Road pts={[[850, 150], [1280, 150], [1280, 300]]} t={r} color="#F6D9AE" />
			<Diamond x={850} y={140} lines={['Battery low?']} size={54} w={520} h={230} s={pop(f, fps, 0)} hot={f < T(40)} />
			<Tag x={500} y={70} text="Yes" tone="yes" s={l} />
			<Tag x={1200} y={70} text="No" tone="no" s={r} />
			<g opacity={appear(f, 2)}>
				<Phone x={330} y={400} s={0.95} level={0.08 + 0.5 * ez(f, T(48), T(150))} f={f} charging={f > T(44)} />
			</g>
			<g opacity={l}>
				<path d="M330 533 Q330 580 420 572 Q500 566 500 500" stroke="#2B333B" strokeWidth={9} fill="none" />
				<Emo x={504} y={452} size={96}>🔌</Emo>
				<Txt x={690} y={410} size={56} fill={colors.good} o={appear(f, T(43))}>THEN</Txt>
				<Txt x={690} y={474} size={56} o={appear(f, T(46))}>charge it</Txt>
			</g>
			<g opacity={r}>
				<Phone x={1190} y={400} s={0.95} level={0.8} f={f} />
				<Emo x={1010} y={400} size={150}>👩🏾</Emo>
				<Txt x={1470} y={410} size={56} fill={NO} o={appear(f, T(78))}>ELSE</Txt>
				<Txt x={1470} y={474} size={56} o={appear(f, T(94))}>keep using it</Txt>
			</g>
			<Txt x={850} y={612} size={48} fill={colors.muted} o={appear(f, T(122))}>Your answer may be different. That is fine.</Txt>
		</Stage>
	);
};

/* ---------------- quiz and hook ---------------- */

export const QuizNight: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const r = quizReveal(beats[0].dur, 0.333);
	const go = ez(f, r + 4, r + 30);
	const p = along([[430, 110], [620, 110], [740, 110]], go);
	const hit = f > r + 30;
	return (
		<Stage w={1700} h={240}>
			<Road pts={[[400, 118], [1460, 118]]} w={36} />
			<NightBadge x={150} y={118} night={1} time="7 pm" />
			<Diamond x={800} y={118} lines={['After 6 pm?']} size={40} w={330} h={170} hot={f > r} />
			{f > r + 28 ? <Closed x={1160} y={118} s={pop(f, fps, r + 26)} hot={hit ? 1 : 0} /> : <Diamond x={1160} y={118} lines={['Blue token?']} size={40} w={330} h={170} />}
			<Tap x={1500} y={214} s={0.72} />
			<Person x={Math.min(p[0], 590)} y={116} token={BLUE_TOKEN} size={150} f={f} walk={go > 0 && go < 0.8} />
		</Stage>
	);
};

export const MorningSky: Visual = ({beatFrame: f, beats}) => {
	const k = beats[0].dur / 320;
	const T = (c: number) => (20 + c) * k;
	const rain = ez(f, T(56), T(68)) * (1 - ez(f, T(134), T(146)));
	const out = ez(f, T(156), T(196));
	return (
		<Stage w={760} h={460}>
			<defs>
				<clipPath id="ms">
					<rect width={760} height={460} rx={34} />
				</clipPath>
			</defs>
			<g clipPath="url(#ms)">
				<rect width={760} height={460} fill="#CFE7F5" />
				<rect width={760} height={460} fill="#8FA0AE" opacity={rain * 0.75} />
				<path d="M0 300 Q300 260 760 300 V460 H0 Z" fill="#B3C77F" />
				<Weather x={470} y={86} rain={rain} f={f} s={0.95} />
				{rain > 0.3
					? Array.from({length: 16}).map((_, i) => {
							const t = ((f * 1.4 + i * 11) % 40) / 40;
							const x = 30 + ((i * 97) % 710);
							return <path key={i} d={`M${x} ${130 + t * 260} l-6 22`} stroke={WATER} strokeWidth={5} strokeLinecap="round" opacity={0.7 * rain} />;
						})
					: null}
				{/* house with the farmer in the door */}
				<rect x={36} y={210} width={210} height={180} fill="#D9A36B" />
				<path d="M10 220 L141 116 L272 220 Z" fill="#9C5A3C" />
				<rect x={90} y={250} width={104} height={140} rx={6} fill="#5A3A22" />
				<Emo x={142} y={312} size={124} rot={-6}>👩🏾‍🌾</Emo>
				{/* goat shed */}
				<Shed x={400} y={398} s={0.72} />
				{[-42, 8, 48].map((dx, i) => (
					<Emo key={dx} x={400 + dx + out * (170 + i * 48)} y={352 + out * (28 + (i % 2) * 26) - (out > 0 && out < 1 ? Math.abs(Math.sin(f / 3 + i)) * 7 : 0)} size={58 + 16 * out} flip={out > 0.05}>
						🐐
					</Emo>
				))}
				{out < 0.1 ? <Shed x={400} y={398} s={0.72} front /> : null}
			</g>
			{out >= 0.1 ? (
				<g>
					<g transform="translate(400 398) scale(0.72)">
						<path d="M-150 -10 V-120 H-84 V-10 Z" fill="#A9793F" />
						<path d="M-182 -112 L0 -218 L182 -112 Z" fill="#D9B45B" stroke="#B5863B" strokeWidth={7} strokeLinejoin="round" />
					</g>
				</g>
			) : null}
		</Stage>
	);
};

export const visuals = {RainPath, TokenPath, NightPath, PythonIf, LowBattery, BatteryPath, QuizNight, MorningSky};
