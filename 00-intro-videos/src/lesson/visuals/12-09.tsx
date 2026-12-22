import React from 'react';
import {useVideoConfig} from 'remotion';
import {colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import lessonJson from '../../lessons/12-09.json';
import {Arr, BLUE, Bubble, DroneSide, DroneTop, Em, HOLD_ARMS, HeldController, Maize, Mark, Person, Pill, Sky, Stage, Tree, Txt, linear, mix, tween} from './12-01';
import {cuesFor, quizReveal} from './12-06';

/*
 * 12.9 Drones on the farm. Reusable: CropField (rows of plants from above with
 * bad patches), FarmMap (a small farm from above, 960 x 600), Binoculars, Cow row.
 */

const RIVER = '#5AA9D6';

/* ------------------------------ fields ------------------------------ */

type Patch = {id: string; label: string; cx: number; cy: number; r: number};
export const PATCHES: Patch[] = [
	{id: 'yellow', label: 'yellow', cx: 260, cy: 175, r: 120},
	{id: 'dry', label: 'dry', cx: 830, cy: 155, r: 110},
	{id: 'waterlogged', label: 'waterlogged', cx: 330, cy: 470, r: 120},
	{id: 'eaten', label: 'eaten', cx: 850, cy: 470, r: 110},
];
const patchAt = (x: number, y: number) => PATCHES.find((p) => ((x - p.cx) / (p.r * 1.25)) ** 2 + ((y - p.cy) / p.r) ** 2 < 1)?.id;
const Tuft: React.FC<{x: number; y: number; s?: number; kind?: string; k?: number}> = ({x, y, s = 1, kind, k = 0}) => {
	const col = kind === 'yellow' ? '#E5C22F' : kind === 'dry' ? '#A97C3F' : kind === 'waterlogged' ? '#5C8A6B' : '#4E9A3F';
	if (kind === 'eaten' && k % 3) return <circle cx={x} cy={y} r={5 * s} fill="#7A5230" />;
	return (
		<g transform={`translate(${x} ${y}) scale(${s * (kind === 'dry' ? 0.8 : kind === 'eaten' ? 0.6 : 1)}) rotate(${(k * 47) % 60})`}>
			{[0, 60, 120].map((a) => <ellipse key={a} rx={19} ry={5.5} fill={col} transform={`rotate(${a})`} />)}
			<circle r={5} fill={kind === 'yellow' ? '#C79E12' : kind === 'dry' ? '#7F5A28' : '#77BE5C'} />
		</g>
	);
};
/** Field from above. bad 0..1 fades the bad patches in. */
export const CropField: React.FC<{w: number; h: number; bad?: number; clip: string; children?: React.ReactNode}> = ({w, h, bad = 0, clip, children}) => {
	const plants: React.ReactNode[] = [];
	let k = 0;
	for (let y = 34; y < h; y += 49) for (let x = 30; x < w; x += 46) {
		const kind = bad > 0 ? patchAt(x, y) : undefined;
		plants.push(<Tuft key={k} x={x} y={y} kind={kind} k={k} />);
		k++;
	}
	return (
		<g>
			<clipPath id={clip}><rect width={w} height={h} rx={26} /></clipPath>
			<g clipPath={`url(#${clip})`}>
				<rect width={w} height={h} fill="#B98B55" />
				{Array.from({length: Math.ceil(h / 49)}).map((_, i) => <rect key={i} y={12 + i * 49} width={w} height={44} fill="#A97B47" opacity={0.5} />)}
				{bad > 0 ? <ellipse cx={330} cy={470} rx={150} ry={112} fill={RIVER} opacity={0.75 * bad} /> : null}
				{plants}
				{children}
			</g>
			<rect width={w} height={h} rx={26} fill="none" stroke="#7A5230" strokeWidth={7} />
		</g>
	);
};

export const Binoculars: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{[-1, 1].map((d) => <g key={d}><path d={`M ${d * 16} -58 L ${d * 50} -58 L ${d * 72} 50 L ${d * 8} 50 Z`} fill="#33413B" stroke="#1E2723" strokeWidth={6} strokeLinejoin="round" /><rect x={d * 33 - 21} y={-78} width={42} height={24} rx={7} fill="#5E6E66" /><ellipse cx={d * 40} cy={54} rx={34} ry={13} fill="#9FC9EA" stroke="#1E2723" strokeWidth={6} /></g>)}
		<rect x={-16} y={-30} width={32} height={40} rx={8} fill="#5E6E66" />
	</g>
);

/* ================================ hook ================================ */

export const HillYouCarry: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cuesFor(lessonJson, '12-09/HillYouCarry', 0, beats);
	const climb = tween(f, cue('a herder') - 10, cue('to see'));
	const see = tween(f, cue('to see'), cue('to see') + 20);
	const dr = cue('A drone is');
	const from = tween(f, cue('It lets'), cue('It lets') + 22);
	const tool = cue('like bino');
	const up = tween(f, dr, dr + 24);
	return (
		<Stage w={760} h={460}>
			<clipPath id="hill"><rect width={760} height={460} rx={26} /></clipPath>
			<g clipPath="url(#hill)">
				<rect width={760} height={460} fill="#D9EDF9" />
				<path d="M -20 400 Q 60 380 120 250 Q 165 160 230 240 Q 300 350 400 372 H 760 V 460 H -20 Z" fill="#8DB56A" />
				<rect y={372} width={760} height={90} fill="#BFD99A" />
				<path d={`M 172 128 L ${172 + 560 * see} ${128 + 235 * see} L ${172 + 230 * see} ${128 + 280 * see} Z`} fill="#FFE27A" opacity={0.5 * (1 - up)} />
				<path d={`M 540 120 L ${540 - 200 * from} ${120 + 290 * from} L ${540 + 200 * from} ${120 + 290 * from} Z`} fill="#FFE27A" opacity={0.6} />
				{[[430, 398, 0], [520, 424, 1], [610, 396, 0], [690, 430, 1]].map(([x, y, fl], i) => <Em key={i} x={x + Math.sin(f / 30 + i) * 8} y={y} size={62} flip={!!fl}>🐄</Em>)}
				<Person x={mix(40, 172, climb)} y={mix(404, 206, climb) + (climb > 0 && climb < 1 ? Math.sin(f / 3) * 2 : 0)} s={0.36} view="side" hat walk={climb > 0 && climb < 1 ? f / 3 : 0} shirt="#D9771A" armL={see > 0.5 ? [120, 40] : [14, 0]} armR={[14, 0]} />
				{up > 0 ? <DroneSide x={540} y={mix(330, 95, up) + Math.sin(f / 10) * 5} s={0.6} f={f} /> : null}
				{f > tool ? <g transform={`translate(330 90) scale(${pop(f, fps, tool)})`}><circle r={76} fill="white" stroke={BLUE} strokeWidth={6} /><Binoculars x={0} y={6} s={0.72} /></g> : null}
			</g>
			<rect width={760} height={460} rx={26} fill="none" stroke="#9BB9CC" strokeWidth={6} />
		</Stage>
	);
};

/* ================================ crop checks ================================ */

export const CropCheck: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cuesFor(lessonJson, '12-09/CropCheck', beat, beats);
	const D = beats[beat].dur;
	const FW = 1160;
	const PX = 1205;
	let over: React.ReactNode;
	let side: React.ReactNode;
	let bad = 1;
	if (beat === 0) {
		bad = 1;
		const t = linear(f, 4, D - 6) * 3;
		const lane = Math.min(2, Math.floor(t));
		const u = t - lane;
		const x = lane % 2 ? mix(FW - 110, 110, u) : mix(110, FW - 110, u);
		const y = 115 + lane * 205;
		const shots = Math.floor(t * 3 + 0.01);
		const flash = (t * 3) % 1;
		over = (
			<>
				{f > 8 && shots > 0 ? <rect x={x - 125} y={y - 95} width={250} height={190} fill="white" opacity={0.75 * Math.max(0, 1 - flash * 4)} stroke="white" strokeWidth={8} /> : null}
				<DroneTop x={x} y={y} s={0.46} rot={lane % 2 ? -90 : 90} f={f} />
			</>
		);
		side = (
			<>
				<Em x={PX + 245} y={70} size={110}>📷</Em>
				{Array.from({length: Math.min(9, shots)}).map((_, i) => {
					const a = 4 + ((i + 1) / 9) * (D - 10);
					const kinds = ['yellow', '', 'dry', '', '', '', 'waterlogged', '', 'eaten'];
					return (
						<g key={i} transform={`translate(${PX + 85 + (i % 3) * 160} ${220 + Math.floor(i / 3) * 150}) scale(${pop(f, fps, a)}) rotate(${((i * 5) % 9) - 4})`}>
							<rect x={-70} y={-62} width={140} height={124} rx={8} fill="white" stroke="#CFC4AE" strokeWidth={4} /><rect x={-58} y={-50} width={116} height={92} fill="#B98B55" />
							{[0, 1, 2, 3, 4, 5].map((k) => <Tuft key={k} x={-36 + (k % 3) * 36} y={-26 + Math.floor(k / 3) * 44} s={0.8} kind={kinds[i] || undefined} k={k} />)}
						</g>
					);
				})}
			</>
		);
	} else if (beat === 1) {
		const at = PATCHES.map((q) => cue(q.id));
		let cur = -1;
		at.forEach((a, i) => { if (f >= a - 3) cur = i; });
		over = PATCHES.map((q, i) => {
			const s = f >= at[i] - 3 ? pop(f, fps, at[i] - 3) : 0;
			return s > 0 ? <g key={q.id}><ellipse cx={q.cx} cy={q.cy} rx={q.r * 1.3} ry={q.r * 1.05} fill="none" stroke={colors.bad} strokeWidth={cur === i ? 12 : 7} strokeDasharray="22 13" opacity={Math.min(1, s)} /><Pill x={q.cx} y={q.cy + q.r - 4} text={q.label} size={44} color={colors.bad} s={s} /></g> : null;
		});
		const q = cur >= 0 ? PATCHES[cur] : undefined;
		side = (
			<g>
				<Txt x={PX + 245} y={52} size={44} color={topic.accent}>Look closer</Txt>
				<clipPath id="zoomc"><circle cx={PX + 245} cy={310} r={215} /></clipPath>
				<g clipPath="url(#zoomc)">
					<rect x={PX} y={90} width={490} height={450} fill="#B98B55" />
					{q?.id === 'waterlogged' ? <rect x={PX} y={90} width={490} height={450} fill={RIVER} opacity={0.8} /> : null}
					{Array.from({length: 12}).map((_, k) => <Tuft key={k} x={PX + 60 + (k % 4) * 125} y={175 + Math.floor(k / 4) * 135} s={2.7} kind={q?.id} k={k} />)}
				</g>
				<circle cx={PX + 245} cy={310} r={215} fill="none" stroke="#33413B" strokeWidth={14} />
				<Txt x={PX + 245} y={602} size={56} color={colors.bad} o={q ? 1 : 0}>{q?.label ?? ''}</Txt>
			</g>
		);
	} else {
		const own = cue('check with');
		const pin = pop(f, fps, 4);
		const t = tween(f, 14, own + 4);
		const wx = mix(1080, 420, t);
		const wy = mix(600, 270, t);
		over = (
			<>
				<path d={`M 1080 600 L ${wx} ${wy}`} stroke="white" strokeWidth={10} strokeDasharray="4 22" strokeLinecap="round" />
				<ellipse cx={260} cy={175} rx={156} ry={126} fill="none" stroke={colors.bad} strokeWidth={8} strokeDasharray="22 13" />
				<Em x={260} y={130 - (1 - pin) * 150} size={130} s={Math.min(1, pin + 0.2)}>📍</Em>
				<Person x={wx} y={wy} s={0.62} view="side" flip hat walk={t < 1 ? f / 3 : 0} shirt="#D9771A" />
			</>
		);
		side = (
			<g transform={`translate(${PX + 245} 330) scale(${f >= own - 6 ? pop(f, fps, own - 6) : 0})`}>
				<circle r={215} fill="#EAF3FB" stroke="#33413B" strokeWidth={14} />
				<g transform="translate(0 150)"><g style={{filter: 'hue-rotate(-28deg) saturate(1.4) brightness(1.2)'}}><Maize x={0} y={0} s={2.1} /></g></g>
				<Em x={0} y={-262} size={110}>👀</Em>
				<Txt x={0} y={278} size={46} color={colors.good}>Your own eyes ✓</Txt>
			</g>
		);
	}
	return <Stage><CropField w={FW} h={632} bad={bad} clip="crop">{over}</CropField>{side}</Stage>;
};

/* ================================ look and count ================================ */

const FenceLine: React.FC<{x: number; y: number; w: number; gap?: [number, number]}> = ({x, y, w, gap}) => (
	<g>
		{Array.from({length: Math.floor(w / 56) + 1}).map((_, i) => { const px = x + i * 56; return gap && px > gap[0] && px < gap[1] ? null : <rect key={i} x={px - 7} y={y - 44} width={14} height={88} rx={5} fill="#7A5230" />; })}
		{[-20, 16].map((d) => gap ? <path key={d} d={`M ${x} ${y + d} H ${gap[0]} M ${gap[1]} ${y + d} H ${x + w}`} stroke="#8A9891" strokeWidth={6} /> : <path key={d} d={`M ${x} ${y + d} H ${x + w}`} stroke="#8A9891" strokeWidth={6} />)}
	</g>
);
const GOATS: [number, number, number][] = [[230, 250, 0], [470, 200, 1], [390, 430, 0], [700, 300, 1], [640, 500, 0], [940, 210, 0], [1010, 440, 1], [1230, 310, 0], [1370, 500, 1], [1470, 210, 0]];
export const LookAndCount: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cuesFor(lessonJson, '12-09/LookAndCount', beat, beats);
	const p = (a: number) => (f >= a ? pop(f, fps, a) : 0);
	const D = beats[beat].dur;
	const frame = (id: string, fill: string, kids: React.ReactNode) => (
		<Stage><clipPath id={id}><rect width={1700} height={636} rx={30} /></clipPath><g clipPath={`url(#${id})`}><rect width={1700} height={636} fill={fill} />{kids}</g><rect width={1700} height={636} rx={30} fill="none" stroke="#7E9A5C" strokeWidth={7} /></Stage>
	);
	if (beat === 0) {
		const at = [cue('fences'), cue('water troughs'), cue('dams'), cue('irrigation')];
		const X = [212, 637, 1062, 1487];
		let x = X[0] - 330;
		x = mix(x, X[0], tween(f, 2, at[0] + 4));
		for (let i = 1; i < 4; i++) x = mix(x, X[i], tween(f, at[i] - 14, at[i] + 6));
		const tag = (i: number, t: string, ok: boolean, note: string) => (
			<g transform={`translate(${X[i]} 0)`}>
				<Pill x={0} y={478} text={t} size={42} color={topic.accent} s={p(at[i])} />
				<g transform={`translate(0 565) scale(${p(at[i] + 8)})`}><Mark x={-note.length * 11 - 34} y={0} ok={ok} r={26} /><Txt x={12} y={14} size={42} color={ok ? '#1C5E3A' : colors.bad}>{note}</Txt></g>
			</g>
		);
		return frame('look0', '#C7DC9F', (
			<>
				{[425, 850, 1275].map((v) => <line key={v} x1={v} x2={v} y1={0} y2={636} stroke="#AFC684" strokeWidth={6} strokeDasharray="20 16" />)}
				<FenceLine x={20} y={320} w={390} gap={[190, 300]} />
				{f > at[0] + 6 ? <ellipse cx={245} cy={320} rx={84} ry={74} fill="none" stroke={colors.bad} strokeWidth={11} /> : null}
				<rect x={527} y={270} width={220} height={106} rx={16} fill="#8A9891" stroke="#5F6E67" strokeWidth={7} /><rect x={545} y={287} width={184} height={72} rx={9} fill={RIVER} /><Em x={500} y={400} size={64}>🐄</Em><Em x={770} y={245} size={64} flip>🐄</Em>
				<path d="M 930 250 Q 1060 180 1190 262 Q 1230 350 1130 395 Q 1000 420 935 350 Z" fill={RIVER} stroke="#3F83AE" strokeWidth={8} /><path d="M 925 390 Q 1060 446 1190 384" fill="none" stroke="#8C6A3A" strokeWidth={26} strokeLinecap="round" />
				{[230, 310, 390].map((y) => <g key={y}><path d={`M 1310 ${y} H 1670`} stroke="#33413B" strokeWidth={11} strokeLinecap="round" />{[0, 1, 2, 3, 4].map((k) => <Tuft key={k} x={1345 + k * 75} y={y + 32} s={1.2} k={k} />)}</g>)}
				{f > at[3] ? [0, 1, 2, 3].map((k) => <circle key={k} cx={1310 + (((f * 5 + k * 90) % 360))} cy={310} r={9} fill={RIVER} stroke="white" strokeWidth={3} />) : null}
				<ellipse cx={x + 24} cy={330} rx={100} ry={90} fill="#000" opacity={0.08} />
				<DroneTop x={x} y={120} s={0.5} rot={90} f={f} /><path d={`M ${x - 40} 165 L ${x - 150} 420 H ${x + 150} L ${x + 40} 165 Z`} fill="#FFF3B0" opacity={0.35} />
				{tag(0, 'Fences', false, 'a gap!')}{tag(1, 'Troughs', true, 'has water')}{tag(2, 'Dams', true, 'full')}{tag(3, 'Irrigation', true, 'flowing')}
			</>
		));
	}
	if (beat === 1) {
		const n = Math.min(GOATS.length, Math.max(0, Math.floor((f - 6) / ((D - 30) / GOATS.length)) + 1));
		return frame('look1', '#C7DC9F', (
			<>
				<FenceLine x={20} y={600} w={1660} />
				{GOATS.map(([x, y, fl], i) => <g key={i}><Em x={x} y={y} size={118} flip={!!fl}>🐐</Em>{i < n ? <g transform={`translate(${x + 62} ${y - 62})`}><circle r={33} fill={BLUE} stroke="white" strokeWidth={5} /><text y={15} fontSize={40} fontWeight={800} textAnchor="middle" fill="white">{i + 1}</text></g> : null}</g>)}
				<DroneTop x={mix(-120, 1580, linear(f, 0, D - 12))} y={72} s={0.42} rot={90} f={f} />
				<g transform="translate(850 78)"><rect x={-150} y={-58} width={300} height={116} rx={28} fill="white" stroke={topic.accent} strokeWidth={6} /><Txt x={0} y={20} size={62}><tspan fill={BLUE}>{n}</tspan> goats</Txt></g>
			</>
		));
	}
	const at = [cue('fields'), cue('roads'), cue('bridges')];
	const dang = cue('without');
	const x = mix(mix(mix(230, 640, tween(f, 4, at[0] + 4)), 960, tween(f, at[1] - 10, at[1] + 6)), 1330, tween(f, at[2] - 8, at[2] + 8));
	return frame('look2', '#B9D192', (
		<>
			<path d="M 1190 -20 Q 1290 160 1240 330 Q 1200 480 1300 660 H 1480 Q 1390 480 1430 330 Q 1470 160 1370 -20 Z" fill="#8A7A52" /><path d="M 1210 -20 Q 1310 160 1262 330 Q 1222 480 1322 660 H 1458 Q 1370 480 1410 330 Q 1450 160 1350 -20 Z" fill="#9C8B5E" opacity={0.7} />
			<rect x={400} y={270} width={1300} height={78} fill="#D9BE8C" />
			<path d="M 1190 262 h 250 v 92 h -250 Z" fill="#9C8B5E" />
			<path d="M 1186 262 l 60 0 l -12 24 l 18 22 l -22 20 l 8 26 l -52 0 Z M 1450 262 l -40 0 l 14 28 l -20 20 l 20 44 l 26 0 Z" fill="#8C5A2B" stroke="#5A3716" strokeWidth={5} />
			<rect x={500} y={40} width={300} height={196} rx={14} fill="#A97B47" />{Array.from({length: 12}).map((_, k) => <Tuft key={k} x={540 + (k % 4) * 72} y={80 + Math.floor(k / 4) * 58} k={k} />)}<ellipse cx={650} cy={160} rx={130} ry={66} fill={RIVER} opacity={0.8} />
			<g transform="translate(960 310) rotate(72)"><Tree x={0} y={110} s={0.62} /></g>
			{[[650, 140, 175, 118], [960, 310, 130, 100], [1318, 308, 150, 100]].map(([cx, cy, rx, ry], i) => f > at[i] ? <g key={i}><ellipse cx={cx} cy={cy} rx={rx * Math.min(1.05, p(at[i]))} ry={ry * Math.min(1.05, p(at[i]))} fill="none" stroke={colors.bad} strokeWidth={12} /></g> : null)}
			<Pill x={650} y={470} text="flooded field" size={42} color={colors.bad} s={p(at[0])} /><Pill x={985} y={556} text="blocked road" size={42} color={colors.bad} s={p(at[1])} /><Pill x={1470} y={470} text="broken bridge" size={42} color={colors.bad} s={p(at[2])} />
			<DroneTop x={x} y={310 + Math.sin(f / 9) * 6 - (x < 800 ? 90 : 0)} s={0.42} rot={90} f={f} />
			<Person x={180} y={560} s={1.05} view="front" shirt="#D9771A" {...HOLD_ARMS} hold={<HeldController />} />
			<g transform={`translate(190 96) scale(${p(dang)})`}><rect x={-160} y={-58} width={320} height={116} rx={26} fill="#E3F3EA" stroke={colors.good} strokeWidth={6} /><Txt x={0} y={19} size={52} color={colors.good}>You are safe</Txt></g>
		</>
	));
};

/* ================================ map ================================ */

/** A small farm from above, 960 x 600. */
export const FarmMap: React.FC = () => (
	<g>
		<rect width={960} height={600} fill="#B9D192" />
		<path d="M 760 -10 Q 700 150 790 300 Q 860 440 800 610 H 890 Q 950 440 880 300 Q 800 150 850 -10 Z" fill={RIVER} />
		<path d="M 0 330 H 730" stroke="#D9BE8C" strokeWidth={36} /><path d="M 420 330 V 610" stroke="#D9BE8C" strokeWidth={30} />
		<rect x={60} y={50} width={330} height={230} fill="#A97B47" />{Array.from({length: 35}).map((_, k) => <Tuft key={k} x={88 + (k % 7) * 46} y={78 + Math.floor(k / 7) * 44} k={k} />)}
		<rect x={440} y={50} width={220} height={230} fill="#C9A64B" />{Array.from({length: 7}).map((_, k) => <path key={k} d={`M ${460 + k * 30} 60 V 270`} stroke="#A9862F" strokeWidth={9} />)}
		<rect x={60} y={390} width={320} height={170} fill="#7FB05A" /><Em x={150} y={450} size={54}>🐄</Em><Em x={280} y={500} size={54} flip>🐄</Em>
		<rect x={500} y={410} width={110} height={90} fill="#A5552F" stroke="#7D3E20" strokeWidth={6} /><path d="M 500 455 H 610" stroke="#7D3E20" strokeWidth={6} />
		{[[660, 400], [690, 530], [480, 560], [930, 80], [930, 520]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={34} fill="#3F8547" /><circle cx={x - 9} cy={y - 8} r={17} fill="#5FA34A" /></g>)}
	</g>
);
const COLS = 6;
const ROWS = 4;
export const MapSurvey: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cuesFor(lessonJson, '12-09/MapSurvey', beat, beats);
	const p = (a: number) => (f >= a ? pop(f, fps, a) : 0);
	const TW = 960 / COLS;
	const TH = 600 / ROWS;
	if (beat === 0) {
		const join = cue('into one');
		const end = join - 4;
		const t = linear(f, 0, end) * ROWS;
		const row = Math.min(ROWS - 1, Math.floor(t));
		const u = t - row;
		const snap = tween(f, join, join + 24);
		const x = row % 2 ? mix(930, 30, u) : mix(30, 930, u);
		return (
			<Stage>
				<g transform="translate(60 20)">
					<rect x={-14} y={-14} width={988} height={628} rx={18} fill="white" stroke="#CFC4AE" strokeWidth={5} />
					<g opacity={0.16}><FarmMap /></g>
					{Array.from({length: ROWS * COLS}).map((_, k) => {
						const r = Math.floor(k / COLS);
						const c = k % COLS;
						const order = r * COLS + (r % 2 ? COLS - 1 - c : c);
						const at = ((order + 0.7) / (ROWS * COLS)) * end;
						if (f < at) return null;
						const s = Math.min(1, pop(f, fps, at));
						const loose = 1 - snap;
						const jx = (((k * 37) % 19) - 9) * 1.5 * loose;
						const jy = (((k * 53) % 17) - 8) * 1.5 * loose;
						const cx = (c + 0.5) * TW;
						const cy = (r + 0.5) * TH;
						const z = mix(0.86, 1, snap) * s;
						return (
							<g key={k} transform={`translate(${cx + jx} ${cy + jy}) rotate(${((k * 29) % 13 - 6) * loose}) scale(${z}) translate(${-cx} ${-cy})`}>
								<clipPath id={`t${k}`}><rect x={c * TW} y={r * TH} width={TW} height={TH} /></clipPath>
								<g clipPath={`url(#t${k})`}><FarmMap /></g>
								<rect x={c * TW} y={r * TH} width={TW} height={TH} fill="none" stroke="white" strokeWidth={9 * loose} opacity={loose} />
							</g>
						);
					})}
					{snap < 0.5 ? <DroneTop x={x} y={(row + 0.5) * TH} s={0.36} rot={row % 2 ? -90 : 90} f={f} /> : null}
				</g>
				<g transform="translate(1370 0)">
					<Em x={0} y={150} size={170} s={1 - 0.25 * snap}>📷</Em>
					<Txt x={0} y={290} size={58}><tspan fill={BLUE}>{Math.min(24, Math.floor(t * COLS))}</tspan> photos</Txt>
					<Arr x1={0} y1={325} x2={0} y2={410} p={snap} color={topic.accent} w={16} />
					<g opacity={snap}><Em x={0} y={490} size={130}>🗺️</Em><Txt x={0} y={610} size={58} color={colors.good}>one map ✓</Txt></g>
				</g>
			</Stage>
		);
	}
	if (beat === 1) {
		const m = cue('measure');
		const d = cue('plan drain');
		const a = tween(f, m, m + 22);
		const b = tween(f, d, d + 26);
		return (
			<Stage>
				<g transform="translate(60 20)">
					<rect x={-14} y={-14} width={988} height={628} rx={18} fill="white" stroke="#CFC4AE" strokeWidth={5} /><FarmMap />
					<rect x={60} y={50} width={330} height={230} fill="none" stroke="white" strokeWidth={13} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - a} />
					<rect x={60} y={50} width={330} height={230} fill="none" stroke={BLUE} strokeWidth={7} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - a} />
					<Pill x={225} y={50} text="120 m" size={42} color={BLUE} s={p(m + 14)} /><Pill x={390} y={165} text="80 m" size={42} color={BLUE} s={p(m + 20)} />
					<ellipse cx={318} cy={534} rx={84} ry={36} fill={RIVER} opacity={0.8 * b} />
					<path d="M 392 534 C 480 575 640 515 806 560" fill="none" stroke="white" strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray="1 1.1" strokeDashoffset={1 - b} opacity={b > 0 ? 1 : 0} /><path d="M 392 534 C 480 575 640 515 806 560" fill="none" stroke="#1F6FB2" strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray="1 1.1" strokeDashoffset={1 - b} opacity={b > 0 ? 1 : 0} />
				</g>
				<g transform={`translate(1370 160) scale(${p(m)})`}><rect x={-290} y={-130} width={580} height={260} rx={30} fill="white" stroke={BLUE} strokeWidth={6} /><Em x={-190} y={0} size={120}>📏</Em><Txt x={-95} y={-12} size={50} anchor="start">Measure</Txt><Txt x={-95} y={52} size={42} anchor="start" w={600}>an example field</Txt></g>
				<g transform={`translate(1370 470) scale(${p(d)})`}><rect x={-290} y={-130} width={580} height={260} rx={30} fill="white" stroke={topic.accent} strokeWidth={6} /><Em x={-190} y={0} size={120}>💧</Em><Txt x={-95} y={-12} size={50} anchor="start">Plan drainage</Txt><Txt x={-95} y={52} size={42} anchor="start" w={600}>wet land → river</Txt></g>
			</Stage>
		);
	}
	const big = cue('bigger');
	const tr = cue('more training');
	return (
		<Stage>
			<DroneSide x={270} y={330 + Math.sin(f / 9) * 5} s={0.6} f={f} guards /><Txt x={270} y={500} size={44} color={colors.muted}>our small trainer</Txt>
			<Arr x1={440} y1={330} x2={570} y2={330} p={tween(f, big - 8, big + 6)} color={topic.accent} w={16} />
			<g transform={`translate(900 ${300 + Math.sin(f / 11) * 6}) scale(${p(big - 4)})`}><DroneSide x={0} y={0} s={1.6} f={f} /></g><Txt x={900} y={500} size={50} color={topic.accent} o={linear(f, big, big + 10)}>bigger drone</Txt>
			<g transform={`translate(1450 0) scale(1)`}><Txt x={-190} y={345} size={90} o={linear(f, tr, tr + 8)}>+</Txt><Em x={30} y={300} size={220} s={p(tr)}>🎓</Em><Txt x={30} y={500} size={50} color={topic.accent} o={linear(f, tr, tr + 10)}>more training</Txt></g>
		</Stage>
	);
};

/* ================================ spraying ================================ */

const Drops: React.FC<{x: number; y: number; f: number; w?: number; h?: number; n?: number}> = ({x, y, f, w = 200, h = 150, n = 14}) => (
	<g>{Array.from({length: n}).map((_, k) => { const t = (f / 34 + k * 0.137) % 1; return <circle key={k} cx={x + (((k * 61) % 100) / 100 - 0.5) * w * (0.5 + t * 0.6)} cy={y + t * h} r={7} fill="#9BCB3C" stroke="#5F8A14" strokeWidth={2} opacity={1 - t * 0.6} />; })}</g>
);
const LicTag: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => s <= 0.01 ? null : (
	<g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-440} y={-58} width={880} height={116} rx={24} fill={colors.bad} stroke="white" strokeWidth={8} /><text y={23} fontSize={66} fontWeight={800} textAnchor="middle" fill="white">Licensed operators only</text></g>
);
export const Spraying: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cuesFor(lessonJson, '12-09/Spraying', beat, beats);
	const p = (a: number) => (f >= a ? pop(f, fps, a) : 0);
	const D = beats[beat].dur;
	if (beat === 0) {
		const not = cue('This is not');
		const t = linear(f, 0, D) * 2.4;
		const lane = Math.min(2, Math.floor(t));
		const u = t - lane;
		const x = lane % 2 ? mix(1560, 140, u) : mix(140, 1560, u);
		const y = 120 + lane * 200;
		return (
			<Stage>
				<CropField w={1700} h={632} clip="spray">
					{[0, 1, 2].map((k) => k > lane ? null : <rect key={k} x={k < lane ? 60 : k % 2 ? x : 60} y={30 + k * 200} width={k < lane ? 1580 : k % 2 ? 1640 - x : x - 60} height={180} rx={30} fill="#E4F5A8" opacity={0.42} />)}
					<Drops x={x} y={y - 60} f={f} w={260} h={140} n={24} />
					<DroneTop x={x} y={y} s={0.72} rot={lane % 2 ? -90 : 90} f={f} />
				</CropField>
				<g transform={`translate(850 316) scale(${p(not)}) rotate(-4)`}><rect x={-370} y={-72} width={740} height={144} rx={26} fill="white" stroke={colors.bad} strokeWidth={13} /><text y={28} fontSize={80} fontWeight={800} textAnchor="middle" fill={colors.bad}>Not for beginners</text></g>
			</Stage>
		);
	}
	if (beat === 1) {
		const items: [string, string, string][] = [['special lic', '📜', 'Licences'], ['training', '🎓', 'Training'], ['permissions', '✍🏾', 'Permissions']];
		return (
			<Stage>
				<LicTag x={850} y={76} s={p(6)} />
				{items.map(([c, e, t], i) => <g key={t} transform={`translate(${300 + i * 550} 300) scale(${p(cue(c))})`}><rect x={-235} y={-130} width={470} height={270} rx={30} fill="white" stroke={topic.accent} strokeWidth={6} /><Em x={0} y={-30} size={140}>{e}</Em><Txt x={0} y={108} size={54}>{t}</Txt></g>)}
				<g transform={`translate(490 550) scale(${p(cue('for flying'))})`}><rect x={-300} y={-60} width={600} height={120} rx={26} fill={topic.soft} stroke={topic.accent} strokeWidth={5} /><DroneSide x={-190} y={8} s={0.42} f={f} /><Txt x={60} y={18} size={50}>for flying</Txt></g>
				<g transform={`translate(1210 550) scale(${p(cue('for the chem'))})`}><rect x={-300} y={-60} width={600} height={120} rx={26} fill="#F1F7D9" stroke="#5F8A14" strokeWidth={5} /><Em x={-200} y={0} size={84}>🧪</Em><Txt x={60} y={18} size={50}>for the chemicals</Txt></g>
			</Stage>
		);
	}
	if (beat === 2) {
		const it: [string, string, string][] = [['people', '👨🏾‍🌾', 'People'], ['animals', '🐐', 'Animals'], ['water', '🏞️', 'Water'], ['bees', '🐝', 'Bees']];
		return (
			<Stage>
				<LicTag x={850} y={58} s={0.8} />
				<g>{[0, 1, 2, 3].map((i) => <Drops key={i} x={230 + i * 413} y={130} f={f + i * 7} w={300} h={130} n={10} />)}</g>
				{it.map(([c, e, t], i) => {
					const s = p(cue(c));
					return <g key={t} transform={`translate(${230 + i * 413} 420) scale(${s})`}><rect x={-185} y={-170} width={370} height={370} rx={32} fill="white" stroke={colors.bad} strokeWidth={7} /><Em x={0} y={-30} size={190}>{e}</Em><Txt x={0} y={160} size={56}>{t}</Txt><g transform={`translate(145 -140) scale(${1 + 0.08 * Math.sin(f / 5)})`}><Em x={0} y={0} size={100}>⚠️</Em></g></g>;
				})}
			</Stage>
		);
	}
	const c1 = cue('civil');
	const c2 = cue('agriculture');
	const office = (x: number, icon: React.ReactNode, a: string, sub: string, s: number) => <g transform={`translate(${x} 330) scale(${s})`}><rect x={-290} y={-250} width={580} height={500} rx={34} fill="white" stroke={topic.accent} strokeWidth={7} /><Em x={0} y={-110} size={200}>🏛️</Em>{icon}<Txt x={0} y={100} size={54}>{a}</Txt><Txt x={0} y={162} size={54}>authority</Txt><Txt x={0} y={220} size={38} w={600} color={colors.muted}>{sub}</Txt></g>;
	return (
		<Stage>
			<Person x={150} y={600} s={1.35} shirt="#D9771A" armR={[130, 20]} />
			<Bubble x={235} y={70} w={330} h={104} text="May I?" size={56} s={p(4)} tail={[180, 185]} />
			{office(720, <DroneSide x={170} y={-190} s={0.42} f={f} />, 'Civil aviation', 'rules for flying', p(c1))}
			{office(1370, <Em x={180} y={-190} size={100}>🌽</Em>, 'Agriculture', 'rules for chemicals', p(c2))}
		</Stage>
	);
};

/* ================================ limits ================================ */

export const Limits: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cuesFor(lessonJson, '12-09/Limits', beat, beats);
	const p = (a: number) => (f >= a ? pop(f, fps, a) : 0);
	const D = beats[beat].dur;
	const box = (id: string, x: number, fill: string, kids: React.ReactNode, tone?: string) => <g transform={`translate(${x} 0)`}><clipPath id={id}><rect width={830} height={632} rx={30} /></clipPath><g clipPath={`url(#${id})`}><rect width={830} height={632} fill={fill} />{kids}</g><rect width={830} height={632} rx={30} fill="none" stroke={tone ?? '#9BB9CC'} strokeWidth={8} /></g>;
	if (beat === 0) {
		const w = cue('strong wind');
		const r = cue('or rain');
		const wb = linear(f, w - 10, w + 10);
		return (
			<Stage>
				{box('wind', 0, '#D3E4EE', <>
					<rect y={540} width={830} height={100} fill="#BFD99A" /><g transform={`rotate(${wb * (13 + Math.sin(f / 5) * 5)} 690 560)`}><Tree x={690} y={560} s={1.1} /></g>
					{[0, 1, 2, 3].map((k) => { const t = (f / 26 + k * 0.27) % 1; return <path key={k} d={`M ${-200 + t * 900} ${120 + k * 95} q 60 -34 120 0 t 120 0`} fill="none" stroke="white" strokeWidth={13} strokeLinecap="round" opacity={wb * Math.sin(t * Math.PI)} />; })}
					<DroneSide x={330 + wb * (70 + Math.sin(f / 6) * 55)} y={290 + wb * Math.sin(f / 4) * 24} s={1.05} f={f} tilt={wb * (16 + Math.sin(f / 5) * 12)} />
					<Txt x={300} y={606} size={52}>Strong wind</Txt><Mark x={90} y={90} ok={false} s={p(w + 8)} r={60} />
				</>)}
				{box('rain', 870, '#A9BCC9', <>
					<rect y={540} width={830} height={100} fill="#9DB97E" /><Em x={250} y={110} size={230}>🌧️</Em><Em x={600} y={90} size={200}>🌧️</Em>
					{Array.from({length: 34}).map((_, k) => { const t = (f / 20 + k * 0.173) % 1; return <line key={k} x1={((k * 97) % 830) + 20 - t * 30} y1={170 + t * 380} x2={((k * 97) % 830) + 10 - t * 30} y2={208 + t * 380} stroke="#3F83AE" strokeWidth={7} strokeLinecap="round" opacity={0.7 * linear(f, r - 16, r)} />; })}
					<DroneSide x={420} y={360 + linear(f, r, r + 40) * 110} s={1.05} f={f} tilt={-8 * linear(f, r, r + 30)} />
					<Txt x={415} y={606} size={52}>Rain</Txt><Mark x={90} y={90} ok={false} s={p(r + 4)} r={60} />
				</>)}
			</Stage>
		);
	}
	if (beat === 1) {
		const v = 1 - 0.88 * linear(f, 10, D - 14);
		return (
			<Stage>
				<Sky /><DroneSide x={1180} y={mix(170, 484, tween(f, D - 34, D - 8))} s={1.15} f={f} /><Txt x={1180} y={612} size={46} o={linear(f, D - 34, D - 24)}>Land early</Txt>
				<g transform="translate(420 320)"><rect x={-250} y={-125} width={500} height={250} rx={34} fill="white" stroke="#33413B" strokeWidth={14} /><rect x={252} y={-50} width={36} height={100} rx={10} fill="#33413B" /><rect x={-228} y={-103} width={456 * v} height={206} rx={18} fill={v < 0.3 ? colors.bad : v < 0.55 ? '#F2B632' : colors.good} /></g>
				<Txt x={420} y={120} size={56}>It empties fast</Txt>
				<Em x={420} y={320} size={130} r={f * 4}>⏳</Em>
			</Stage>
		);
	}
	if (beat === 2) {
		const o = cue('flying out');
		const perm = cue('usually need');
		const ds = tween(f, o, perm);
		return (
			<Stage>
				{box('night', 0, '#1F2D4D', <><Em x={660} y={120} size={150}>🌙</Em>{[[120, 90], [300, 170], [460, 70], [90, 300], [730, 330]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={6} fill="white" opacity={0.6 + 0.4 * Math.sin(f / 9 + x)} />)}<rect y={540} width={830} height={100} fill="#2E4A3A" /><DroneSide x={360} y={320 + Math.sin(f / 9) * 6} s={1.05} f={f} /><Txt x={200} y={604} size={52} color="white">At night</Txt></>)}
				{box('sight', 870, '#D9EDF9', <><DroneSide x={mix(300, 700, ds)} y={mix(180, 400, ds)} s={mix(0.7, 0.45, ds)} f={f} /><path d="M 330 560 Q 470 130 640 560 Z" fill="#7FA95C" /><rect y={540} width={830} height={100} fill="#BFD99A" /><Person x={130} y={556} s={0.85} {...HOLD_ARMS} hold={<HeldController />} /><line x1={160} y1={330} x2={mix(260, 432, ds)} y2={mix(220, 366, ds)} stroke={colors.bad} strokeWidth={8} strokeDasharray="16 12" /><Txt x={415} y={606} size={52}>Out of sight</Txt></>)}
				<Pill x={415} y={458} text="special permission?" size={56} bg="#FFF3C9" color="#7A4F00" s={p(perm)} /><Pill x={1285} y={80} text="special permission?" size={56} bg="#FFF3C9" color="#7A4F00" s={p(perm + 6)} />
			</Stage>
		);
	}
	const it: [string, React.ReactNode, string][] = [['walking', <Em key="w" x={0} y={-40} size={230}>🚶🏾</Em>, 'Walking'], ['binoculars', <Binoculars key="b" x={0} y={-35} s={1.7} />, 'Binoculars'], ['a ladder', <Em key="l" x={0} y={-40} size={230}>🪜</Em>, 'A ladder']];
	const ch = cue('is cheaper');
	return (
		<Stage>
			{it.map(([c, art, t], i) => <g key={t} transform={`translate(${290 + i * 560} 265) scale(${p(cue(c))})`}><rect x={-245} y={-230} width={490} height={460} rx={34} fill="white" stroke={topic.accent} strokeWidth={6} />{art}<Txt x={0} y={185} size={58}>{t}</Txt><Mark x={195} y={-180} ok s={p(ch + i * 4)} r={42} /></g>)}
			<Txt x={850} y={600} size={62} color={colors.good} o={linear(f, ch, ch + 10)}>Sometimes cheaper and safer</Txt>
		</Stage>
	);
};

/* ================================ try, quiz ================================ */

export const ThreeQuestions: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cuesFor(lessonJson, '12-09/ThreeQuestions', 0, beats);
	const q: [string, string, string[]][] = [['What is the job', '📋', ['What is', 'the job?']], ['Is a drone', '🔭', ['Is a drone', 'the best tool?']], ['What could', '⚠️', ['What could', 'go wrong?']]];
	const first = cue('Think of');
	return (
		<svg width="100%" height="100%" viewBox="0 0 1000 300" style={{overflow: 'visible'}}>
			{q.map(([c, e, l], i) => {
				const on = f >= cue(c);
				const now = on && (i === 2 || f < cue(q[i + 1][0]));
				return (
					<g key={c} transform={`translate(${165 + i * 335} 150) scale(${f >= first ? pop(f, fps, first + i * 6) : 0})`}>
						<rect x={-157} y={-145} width={314} height={290} rx={28} fill="white" stroke={on ? topic.accent : colors.line} strokeWidth={now ? 10 : 6} />
						{on ? <><Em x={0} y={-65} size={105} s={pop(f, fps, cue(c))}>{e}</Em>{l.map((t, k) => <text key={t} y={42 + k * 50} fontSize={43} fontWeight={800} textAnchor="middle" fill={colors.ink}>{t}</text>)}</> : <text y={42} fontSize={130} fontWeight={800} textAnchor="middle" fill="#CFC4AE">{i + 1}</text>}
					</g>
				);
			})}
		</svg>
	);
};

export const TomatoQuiz: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const rev = quizReveal(lessonJson, beats[0].dur);
	const no = f >= rev ? pop(f, fps, rev) : 0;
	return (
		<Stage w={1700} h={240}>
			<clipPath id="tom"><rect width={1700} height={236} rx={26} /></clipPath>
			<g clipPath="url(#tom)">
				<rect width={1700} height={236} fill="#D9EDF9" /><rect y={176} width={1700} height={62} fill="#B98B55" />
				{Array.from({length: 9}).map((_, i) => <g key={i} transform={`translate(${520 + i * 125} 184)`}><path d="M 0 0 V -78" stroke="#7A5230" strokeWidth={7} /><circle cy={-52} r={38} fill="#4E9A3F" /><circle cx={-20} cy={-28} r={25} fill="#5FA34A" /><circle cx={20} cy={-30} r={25} fill="#5FA34A" /><circle cx={-14} cy={-52} r={11} fill="#D23B2E" /><circle cx={15} cy={-62} r={11} fill="#D23B2E" /><circle cx={9} cy={-30} r={11} fill="#D23B2E" /></g>)}
				<Person x={160} y={222} s={0.62} hat shirt="#2E8B57" armR={[110, 20]} />
				<DroneSide x={mix(700, 860, 0.5 + 0.5 * Math.sin(f / 26))} y={62} s={0.52} f={f} guards />
			</g>
			<Mark x={1000} y={64} ok={false} s={no} r={48} />
			{no > 0 ? <g transform={`translate(1370 66) scale(${no})`}><rect x={-290} y={-46} width={580} height={92} rx={22} fill={colors.bad} stroke="white" strokeWidth={6} /><text y={16} fontSize={46} fontWeight={800} textAnchor="middle" fill="white">Licensed operators only</text></g> : null}
			<rect width={1700} height={236} rx={26} fill="none" stroke="#9BB9CC" strokeWidth={6} />
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {HillYouCarry, CropCheck, LookAndCount, MapSurvey, Spraying, Limits, ThreeQuestions, TomatoQuiz};
