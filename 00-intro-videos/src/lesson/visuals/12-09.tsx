import React from 'react';
import {useVideoConfig} from 'remotion';
import {appear, colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import lessonJson from '../../lessons/12-09.json';
import {Arr, BLUE, Battery, Building, Bubble, DroneSide, DroneTop, Em, HOLD_ARMS, HeldController, Mark, Person, Pill, PyPanel, Sky, Stage, Tree, Txt, YEL, answerAt, linear, mix, says, tween} from './12-01';

/*
 * 12.9 Drones at work. Reusable: CropField (rows of plants from above with bad
 * patches), SiteMap (a town edge from above, 960 x 600), Binoculars.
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

export const RoundUp: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = says(lessonJson, '12-09/RoundUp', 0, beats);
	const p = (a: number) => (f >= a ? pop(f, fps, a) : 0);
	const job = cue('A job needs');
	const bat = cue('One battery');
	const no = cue('One is not');
	const U = 47; // units per minute
	return (
		<Stage w={760} h={460}>
			<Txt x={10} y={50} size={40} anchor="start" o={appear(f, job)}>The job: <tspan fill={BLUE}>14.2 min</tspan></Txt>
			<rect x={10} y={70} width={14.2 * U * tween(f, job, job + 40)} height={74} rx={12} fill="#1F6FB2" />
			<Txt x={10} y={204} size={40} anchor="start" o={appear(f, bat)}>One battery: <tspan fill={BLUE}>14 safe min</tspan></Txt>
			<rect x={10} y={224} width={14 * U * tween(f, bat, bat + 40)} height={74} rx={12} fill={colors.good} />
			<path d={`M ${10 + 14 * U} 60 V 316`} stroke={colors.bad} strokeWidth={6} strokeDasharray="12 9" opacity={appear(f, bat + 36)} />
			<g opacity={appear(f, no)}><rect x={12 + 14 * U} y={224} width={0.2 * U} height={74} fill={colors.bad} /><Txt x={750} y={346} size={38} anchor="end" color={colors.bad}>0.2 min short</Txt></g>
			{[0, 1].map((i) => <Battery key={i} x={130 + i * 250} y={412} s={0.62} wires={false} label={`${i + 1}`} puff={0} />).map((b, i) => <g key={i} opacity={appear(f, no + 10 + i * 12)}>{b}</g>)}
			<g transform={`translate(590 412) scale(${p(no + 34)})`}><Txt x={0} y={16} size={46} color={colors.good}>take 2</Txt></g>
		</Stage>
	);
};

/* ================================ mapping ================================ */

/** A town edge from above, 960 x 600: roads, buildings, a building site, a river. */
export const SiteMap: React.FC = () => (
	<g>
		<rect width={960} height={600} fill="#C6D3A6" />
		<path d="M 760 -10 Q 700 150 790 300 Q 860 440 800 610 H 890 Q 950 440 880 300 Q 800 150 850 -10 Z" fill={RIVER} />
		<path d="M 0 330 H 960 M 420 330 V 610" stroke="#8D9293" strokeWidth={36} fill="none" /><path d="M 0 330 H 960 M 420 350 V 610" stroke="white" strokeWidth={4} strokeDasharray="20 16" fill="none" />
		<rect x={60} y={50} width={330} height={230} fill="#D9C39A" stroke="#A98F5F" strokeWidth={5} />
		{[[90, 80, 110, 70], [240, 80, 110, 60], [90, 190, 150, 60]].map(([x, y, w, h]) => <rect key={`${x}${y}`} x={x} y={y} width={w} height={h} fill="#B9BEC0" stroke="#7D8588" strokeWidth={5} />)}
		<path d="M 310 165 V 265 M 275 235 H 370" stroke="#E0A512" strokeWidth={11} strokeLinecap="round" />
		{[[450, 60, 90, 80], [570, 60, 100, 80], [450, 180, 90, 90], [570, 180, 100, 90]].map(([x, y, w, h]) => <g key={`${x}${y}`}><rect x={x} y={y} width={w} height={h} fill="#A5552F" stroke="#7D3E20" strokeWidth={5} /><path d={`M ${x} ${y + h / 2} h ${w}`} stroke="#7D3E20" strokeWidth={5} /></g>)}
		<rect x={60} y={390} width={320} height={170} fill="#6C7376" />{Array.from({length: 12}).map((_, i) => <rect key={i} x={78 + (i % 6) * 49} y={402 + Math.floor(i / 6) * 90} width={30} height={54} rx={7} fill={['#E0402F', '#F4F7F5', '#2C82C9', '#D8DFDB'][i % 4]} />)}
		<rect x={470} y={400} width={230} height={150} fill="#8E9A9F" stroke="#5F6E67" strokeWidth={6} />{[0, 1, 2, 3].map((k) => <rect key={k} x={490 + k * 52} y={420} width={38} height={110} fill="#23497D" stroke="#C9D6E2" strokeWidth={3} />)}
		{[[730, 400], [725, 540], [930, 80], [930, 520], [930, 220]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={30} fill="#3F8547" /><circle cx={x - 9} cy={y - 8} r={15} fill="#5FA34A" /></g>)}
	</g>
);
const COLS = 6;
const ROWS = 4;
export const MapSurvey: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = says(lessonJson, '12-09/MapSurvey', beat, beats);
	const p = (a: number) => (f >= a ? pop(f, fps, a) : 0);
	const TW = 960 / COLS;
	const TH = 600 / ROWS;
	if (beat === 0) {
		const join = cue('joins them');
		const same = cue('the same points');
		const end = same - 20;
		const t = linear(f, 0, end) * ROWS;
		const row = Math.min(ROWS - 1, Math.floor(t));
		const u = t - row;
		const snap = tween(f, join, join + 24);
		const x = row % 2 ? mix(930, 30, u) : mix(30, 930, u);
		const M = 24; // each photo is wider than its tile: that is the overlap
		return (
			<Stage>
				<g transform="translate(60 20)">
					<rect x={-14} y={-14} width={988} height={628} rx={18} fill="white" stroke="#CFC4AE" strokeWidth={5} />
					<clipPath id="mapall"><rect width={960} height={600} /></clipPath>
					<g clipPath="url(#mapall)">
						<g opacity={0.16}><SiteMap /></g>
						{Array.from({length: ROWS * COLS}).map((_, k) => {
							const r = Math.floor(k / COLS);
							const c = k % COLS;
							const order = r * COLS + (r % 2 ? COLS - 1 - c : c);
							const at = ((order + 0.7) / (ROWS * COLS)) * end;
							if (f < at) return null;
							const loose = 1 - snap;
							return (
								<g key={k} opacity={Math.min(1, pop(f, fps, at))}>
									<clipPath id={`t${k}`}><rect x={c * TW - M} y={r * TH - M} width={TW + 2 * M} height={TH + 2 * M} /></clipPath>
									<g clipPath={`url(#t${k})`} transform={`translate(${(((k * 37) % 9) - 4) * loose} ${(((k * 53) % 9) - 4) * loose})`}><SiteMap /><rect x={c * TW - M} y={r * TH - M} width={TW + 2 * M} height={TH + 2 * M} fill="none" stroke="white" strokeWidth={9} opacity={loose} /></g>
								</g>
							);
						})}
						{f > same ? [[390, 280], [540, 140], [670, 270], [380, 390], [470, 400], [700, 550], [200, 150], [240, 250]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b}) scale(${p(same + i * 3)})`} opacity={1 - snap}><circle r={17} fill="none" stroke={colors.bad} strokeWidth={8} /><circle r={5} fill={colors.bad} /></g>) : null}
						{t < ROWS ? <DroneTop x={x} y={(row + 0.5) * TH} s={0.36} rot={row % 2 ? -90 : 90} f={f} /> : null}
					</g>
				</g>
				<g transform="translate(1370 0)">
					<Em x={0} y={120} size={150}>📷</Em>
					<Txt x={0} y={250} size={56}><tspan fill={BLUE}>{Math.min(24, Math.floor(t * COLS))}</tspan> photos</Txt>
					<Txt x={0} y={318} size={48} color={colors.bad} o={appear(f, same) * (1 - snap)}>● the same point</Txt>
					<Txt x={0} y={318} size={48} color={topic.accent} o={appear(f, cue('that overlap')) * (1 - appear(f, same - 8, 8))}>they overlap</Txt>
					<Arr x1={0} y1={345} x2={0} y2={420} p={snap} color={topic.accent} w={16} />
					<g opacity={snap}><Em x={0} y={495} size={120}>🗺️</Em><Txt x={0} y={612} size={56} color={colors.good}>one map ✓</Txt></g>
				</g>
			</Stage>
		);
	}
	const m = cue('measure');
	const ar = cue('and area');
	const big = cue('This usually');
	const a = tween(f, m, m + 22);
	return (
		<Stage>
			<g transform="translate(60 20)">
				<rect x={-14} y={-14} width={988} height={628} rx={18} fill="white" stroke="#CFC4AE" strokeWidth={5} /><SiteMap />
				<rect x={60} y={50} width={330} height={230} fill={BLUE} opacity={0.3 * appear(f, ar)} />
				<rect x={60} y={50} width={330} height={230} fill="none" stroke={BLUE} strokeWidth={10} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - a} />
				<Pill x={225} y={50} text="120 m" size={42} color={BLUE} s={p(m + 14)} /><Pill x={390} y={165} text="80 m" size={42} color={BLUE} s={p(m + 20)} />
			</g>
			<g transform={`translate(1370 145) scale(${p(ar)})`}><rect x={-300} y={-125} width={600} height={250} rx={30} fill="white" stroke={BLUE} strokeWidth={6} /><Txt x={0} y={-40} size={46}>Area of this site</Txt><Txt x={0} y={28} size={46} w={600}>120 × 80</Txt><Txt x={0} y={90} size={54} color={BLUE}>= 9600 m²</Txt></g>
			<g transform={`translate(1370 460) scale(${p(big)})`}><rect x={-300} y={-150} width={600} height={300} rx={30} fill="white" stroke={topic.accent} strokeWidth={6} /><DroneSide x={-130} y={-30} s={0.72} f={f} /><Em x={170} y={-40} size={130}>🎓</Em><Txt x={0} y={64} size={44}>bigger drone</Txt><Txt x={0} y={120} size={44}>+ more training</Txt></g>
		</Stage>
	);
};

/* ================================ other jobs ================================ */

const Pylon: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} stroke="#5F6E67" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round">
		<path d="M -80 0 L -24 -300 V -430 L 0 -470 L 24 -430 V -300 L 80 0 M -64 -84 L 54 -150 M 64 -84 L -54 -150 M -44 -190 L 32 -260 M 44 -190 L -32 -260" /><path d="M -130 -400 H 130 M -110 -310 H 110" />
		{[[-130, -400], [130, -400], [-110, -310], [110, -310]].map(([a, b]) => <path key={`${a}${b}`} d={`M ${a} ${b} v 34`} stroke="#8A5B34" strokeWidth={14} />)}
	</g>
);
export const Jobs: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = says(lessonJson, '12-09/Jobs', beat, beats);
	const p = (a: number) => (f >= a ? pop(f, fps, a) : 0);
	const D = beats[beat].dur;
	const lens = (x: number, y: number, r: number, id: string, s: number, kids: React.ReactNode) => <g transform={`translate(${x} ${y}) scale(${s})`}><clipPath id={id}><circle r={r} /></clipPath><g clipPath={`url(#${id})`}>{kids}</g><circle r={r} fill="none" stroke="#33413B" strokeWidth={14} /></g>;
	if (beat === 0) {
		const at = [cue('a roof'), cue('a bridge'), cue('or a power')];
		const x = mix(mix(mix(100, 330, tween(f, 4, at[0])), 700, tween(f, at[1] - 8, at[1] + 10)), 1010, tween(f, at[2] - 8, at[2] + 12));
		const own = cue('Near power');
		return (
			<Stage><Sky ground={90} />
				<Building x={240} y={560} w={300} h={230} /><path d="M 78 332 L 130 262 H 350 L 402 332 Z" fill="#8E9A9F" stroke="#5F6E67" strokeWidth={6} />
				<path d="M 480 560 Q 700 470 920 560 V 600 H 480 Z" fill={RIVER} /><path d="M 470 420 H 930" stroke="#7D8588" strokeWidth={30} /><path d="M 560 430 V 560 M 700 430 V 540 M 840 430 V 560" stroke="#7D8588" strokeWidth={24} />
				<path d="M 1050 160 Q 1130 210 1250 160 M 1510 160 Q 1610 210 1700 170 M 1070 250 Q 1180 296 1270 250 M 1490 250 Q 1600 296 1700 256" stroke="#33413B" strokeWidth={6} fill="none" /><Pylon x={1380} y={560} />
				<DroneSide x={x} y={(f < at[1] ? 170 : f < at[2] ? 250 : 230) + Math.sin(f / 10) * 5} s={0.5} f={f} />
				{f >= at[2] + 8 ? lens(770, 220, 130, 'ins', p(at[2] + 8), <><rect x={-130} y={-130} width={260} height={260} fill="#D9EDF9" /><path d="M 0 -130 V 130" stroke="#5F6E67" strokeWidth={14} />{[-60, 0, 60].map((y) => <ellipse key={y} cy={y} rx={56} ry={22} fill="#8A5B34" stroke="#5A3716" strokeWidth={5} />)}<path d="M 10 -20 l 14 20 l -12 8 l 10 14" stroke={colors.bad} strokeWidth={7} fill="none" /></>) : null}
				{[['Roof', 240, 0], ['Bridge', 700, 1], ['Power line', 1380, 2]].map(([t, a, i]) => <Pill key={t as string} x={a as number} y={600} text={t as string} size={44} color={topic.accent} s={p(at[i as number])} />)}
				<Pill x={850} y={48} text="Power line: written permission first" size={50} bg={YEL} stroke="#B07A06" s={p(own)} />
			</Stage>
		);
	}
	if (beat === 1) {
		const go = cue('Then a person');
		const t = tween(f, go, D - 14);
		const wx = mix(1080, 420, t);
		const wy = mix(600, 270, t);
		return (
			<Stage>
				<CropField w={1160} h={632} bad={1} clip="crop">
					<ellipse cx={260} cy={175} rx={156} ry={126} fill="none" stroke={colors.bad} strokeWidth={10} strokeDasharray="22 13" opacity={appear(f, cue('where the crop'))} />
					<DroneTop x={mix(1040, 560, tween(f, 0, go))} y={150} s={0.5} rot={-90} f={f} />
					{f >= go ? <Person x={wx} y={wy} s={0.62} view="side" flip walk={t < 1 ? f / 3 : 0} shirt="#D9771A" /> : null}
				</CropField>
				<g transform={`translate(1430 170) scale(${p(cue('a photo'))})`}><rect x={-220} y={-130} width={440} height={250} rx={28} fill="white" stroke={topic.accent} strokeWidth={6} /><Em x={0} y={-40} size={110}>📷</Em><Txt x={0} y={84} size={46}>photo: weak area</Txt></g>
				<g transform={`translate(1430 460) scale(${p(go)})`}><rect x={-220} y={-130} width={440} height={250} rx={28} fill="white" stroke={colors.good} strokeWidth={6} /><Em x={0} y={-40} size={110}>👀</Em><Txt x={0} y={84} size={46}>person: the cause</Txt></g>
			</Stage>
		);
	}
	if (beat === 2) {
		const find = cue('helps to find');
		const cmd = cue('The rescue');
		const x = mix(120, 800, tween(f, 0, find + 10));
		return (
			<Stage>
				<clipPath id="sar"><rect width={1130} height={632} rx={30} /></clipPath>
				<g clipPath="url(#sar)">
					<rect width={1130} height={632} fill="#1B2550" />
					{Array.from({length: 26}).map((_, i) => <circle key={i} cx={(i * 197) % 1130} cy={(i * 131) % 632} r={44 + (i % 3) * 14} fill="#2C3A78" />)}
					{[1, 2, 3, 4].map((i) => <path key={i} d={`M ${i * 226} 0 V 632`} stroke="#5468B8" strokeWidth={3} strokeDasharray="10 12" />)}{[1, 2].map((i) => <path key={i} d={`M 0 ${i * 211} H 1130`} stroke="#5468B8" strokeWidth={3} strokeDasharray="10 12" />)}
					<rect x={x - 160} y={270} width={320} height={240} fill="#FFFFFF" opacity={0.12} stroke="white" strokeWidth={5} />
					<g transform="translate(830 400) rotate(70)" opacity={linear(x, 640, 760)}><circle r={74} fill="#FF7A3D" opacity={0.35} /><ellipse rx={16} ry={44} fill="#FFE27A" /><circle cy={-56} r={17} fill="#FFF7D0" /><path d="M -14 -26 L -40 6 M 14 -26 L 40 6 M -8 40 L -16 84 M 8 40 L 16 84" stroke="#FFB23D" strokeWidth={12} strokeLinecap="round" /></g>
					<DroneTop x={x} y={130} s={0.5} rot={90} f={f} />
				</g>
				<rect x={690} y={280} width={280} height={240} fill="none" stroke={colors.bad} strokeWidth={10} opacity={appear(f, find + 14)} />
				<g transform={`translate(1420 160) scale(${p(cue('a thermal'))})`}><rect x={-240} y={-130} width={480} height={260} rx={28} fill="white" stroke={topic.accent} strokeWidth={6} /><Em x={0} y={-36} size={110}>🌡️</Em><Txt x={0} y={88} size={44}>thermal = heat</Txt></g>
				<g transform={`translate(1420 460) scale(${p(cmd)})`}><rect x={-240} y={-130} width={480} height={260} rx={28} fill="white" stroke={colors.good} strokeWidth={6} /><Em x={0} y={-36} size={110}>⛑️</Em><Txt x={0} y={56} size={42}>the rescue team</Txt><Txt x={0} y={104} size={42}>is in command</Txt></g>
			</Stage>
		);
	}
	const cam = cue('and a second');
	return (
		<Stage><Sky ground={90} />
			<DroneSide x={900 + Math.sin(f / 24) * 120} y={170} s={0.85} f={f} view="front" /><path d={`M ${900 + Math.sin(f / 24) * 120} 215 L ${800 + Math.sin(f / 24) * 60} 560 H ${1120 + Math.sin(f / 24) * 60} Z`} fill="#FFE27A" opacity={0.4} />
			<Building x={960} y={560} w={190} h={150} />
			<Person x={250} y={590} s={1.1} {...HOLD_ARMS} hold={<HeldController />} /><Pill x={250} y={215} text="Pilot: flies" size={46} color={topic.accent} s={p(cue('the pilot'))} />
			<g opacity={appear(f, cam)}><Person x={1430} y={590} s={1.1} shirt="#8E3FB0" {...HOLD_ARMS} hold={<g transform="translate(0 -168)"><rect x={-36} y={-24} width={72} height={46} rx={6} fill="#222B27" /><rect x={-30} y={-18} width={60} height={34} fill="#9FD3EE" /></g>} /></g><Pill x={1430} y={215} text="Camera operator" size={46} color="#8E3FB0" s={p(cam)} />
		</Stage>
	);
};

/* ================================ mission plan ================================ */

/** The site is 400 x 300 m: 800 x 600 units, so 2 units = 1 m. Rows 30 m apart, 10 rows, 9 turns. */
const ROWS_N = 10;
const PATH_M = ROWS_N * 400 + (ROWS_N - 1) * 30; // 4270 m
const onPath = (m: number): [number, number, number] => {
	const k = Math.min(ROWS_N - 1, Math.floor(m / 430));
	const r = m - k * 430;
	const y = 30 + k * 60;
	const right = k % 2 === 0;
	if (r <= 400) return [right ? r * 2 : 800 - r * 2, y, right ? 90 : -90];
	return [right ? 800 : 0, y + (r - 400) * 2, 180];
};
export const MissionPlan: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = says(lessonJson, '12-09/MissionPlan', beat, beats);
	const p = (a: number) => (f >= a ? pop(f, fps, a) : 0);
	const D = beats[beat].dur;
	const card = (y: number, s: number, label: string, work: string, res: string) => <g transform={`translate(1310 ${y}) scale(${s})`}><rect x={-370} y={-92} width={740} height={184} rx={26} fill="white" stroke={topic.accent} strokeWidth={6} /><Txt x={-335} y={-34} size={40} w={600} anchor="start" color={colors.muted}>{label}</Txt><Txt x={-335} y={46} size={48} anchor="start">{work} <tspan fill={BLUE}>{res}</tspan></Txt></g>;
	const rowsAt = beat === 1 ? cue('That makes') : -1;
	const drawn = beat === 0 ? 0 : beat === 1 ? tween(f, rowsAt, D - 20) : 1;
	const fly = beat === 2 ? linear(f, 6, D - 8) * PATH_M : beat > 2 ? PATH_M : 0;
	const [dx, dy, dr] = onPath(fly);
	const path = Array.from({length: ROWS_N}).map((_, k) => (k % 2 ? `L 800 ${30 + k * 60} L 0 ${30 + k * 60}` : `${k ? 'L' : 'M'} 0 ${30 + k * 60} L 800 ${30 + k * 60}`)).join(' ');
	const photo = beat === 1 ? appear(f, cue('Each photo')) * (1 - drawn) : 0;
	const second = beat === 1 ? tween(f, cue('With seventy'), cue('With seventy') + 24) : 0;
	return (
		<Stage>
			<g transform="translate(60 30) scale(0.97)">
				<clipPath id="site"><rect width={800} height={600} /></clipPath><g clipPath="url(#site)" opacity={beat === 0 ? 1 : 0.55}><SiteMap /></g>
				<rect width={800} height={600} fill="none" stroke={BLUE} strokeWidth={9} />
				{beat === 0 ? <><Pill x={400} y={42} text="400 m" size={50} color={BLUE} s={p(cue('four hundred'))} /><Pill x={90} y={300} text="300 m" size={50} color={BLUE} s={p(cue('three hundred'))} /></> : null}
				{photo > 0 ? <g opacity={photo}><rect x={280} y={60} width={266} height={200} fill={BLUE} opacity={0.35} stroke="white" strokeWidth={6} /><g opacity={second}><rect x={280} y={60 + second * 60} width={266} height={200} fill={YEL} opacity={0.4} stroke="white" strokeWidth={6} /></g><Arr x1={620} y1={160} x2={620} y2={62} color={BLUE} w={9} /><Arr x1={620} y1={160} x2={620} y2={258} color={BLUE} w={9} /><Pill x={712} y={160} text="100 m" size={40} color={BLUE} /><g opacity={second}><Arr x1={240} y1={36} x2={240} y2={58} w={6} /><path d="M 200 60 H 270 M 200 120 H 270" stroke={colors.bad} strokeWidth={8} /><Pill x={120} y={90} text="30 m" size={40} color={colors.bad} /></g></g> : null}
				{drawn > 0 ? <path d={path} fill="none" stroke="white" strokeWidth={9} strokeLinejoin="round" pathLength={1} strokeDasharray="1 1.1" strokeDashoffset={1 - drawn} /> : null}
				{beat >= 2 ? <><path d={path} fill="none" stroke={colors.good} strokeWidth={11} strokeLinejoin="round" strokeDasharray={`${fly * 2} 99999`} />{beat === 2 ? <DroneTop x={dx} y={dy} s={0.3} rot={dr} f={f} /> : null}</> : null}
			</g>
			{beat === 0 ? <>{card(210, p(cue('three hundred') + 14), 'Area in square metres', '400 × 300 =', '120 000 m²')}{card(430, p(cue('twelve')), '1 hectare = 10 000 m²', '120 000 ÷ 10 000 =', '12 ha')}</> : null}
			{beat === 1 ? <>{card(120, p(cue('With seventy')), 'Row spacing', '100 m × 30% =', '30 m')}{card(330, p(rowsAt), 'Rows', '300 ÷ 30 =', '10 rows')}{card(540, p(cue('about four')), '10 rows + 9 turns', '4000 + 270 =', '4270 m')}</> : null}
			{beat === 2 ? <>{card(210, p(10), 'Time = distance ÷ speed', '4270 ÷ 5 =', '854 s')}{card(430, p(cue('fourteen')), 'In minutes', '854 ÷ 60 =', '14.2 min')}</> : null}
			{beat === 3 ? (() => { const r = cue('We land'); const u = cue('so we use'); return <>
				<g transform="translate(1290 190)"><rect x={-330} y={-100} width={660} height={200} rx={30} fill="white" stroke="#33413B" strokeWidth={13} /><rect x={332} y={-42} width={34} height={84} rx={10} fill="#33413B" /><rect x={-312} y={-82} width={624} height={164} rx={16} fill={colors.good} /><rect x={-312} y={-82} width={187} height={164} rx={16} fill={colors.bad} opacity={appear(f, r)} /><Txt x={-218} y={16} size={44} color="white" o={appear(f, r)}>30%</Txt><Txt x={95} y={18} size={52} color="white">{f < r ? '20 min' : '14 min'}</Txt></g>
				<Txt x={1070} y={345} size={42} color={colors.bad} o={appear(f, r)}>reserve</Txt>{card(480, p(u), 'Safe time on one battery', '20 × 0.7 =', '14 min')}</>; })() : null}
			{beat === 4 ? <>
				<PyPanel x={930} y={30} w={750} h={270} size={42} f={f} lines={[['import math', 4, 'in'], ['math.ceil(14.2 / 14)', 24, 'in'], ['2', cue('two batteries'), 'out']]} />
				{[0, 1, 2].map((i) => <g key={i} transform={`translate(${1040 + i * 260} 420) scale(${p(i < 2 ? cue('two batteries') + i * 8 : cue('Take one'))})`}><Battery x={0} y={0} s={0.72} wires={false} label={`${i + 1}`} /><Txt x={0} y={96} size={44} color={i < 2 ? colors.good : colors.muted}>{i < 2 ? 'needed' : 'spare'}</Txt></g>)}
				<Pill x={1305} y={595} text="Round UP" size={50} bg={YEL} stroke="#B07A06" s={p(cue('Round up'))} />
			</> : null}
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
	const cue = says(lessonJson, '12-09/Spraying', beat, beats);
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
		const it: [string, string, string][] = [['people', '🧑🏾', 'People'], ['animals', '🐕', 'Animals'], ['water', '🏞️', 'Water'], ['bees', '🐝', 'Bees']];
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
	const cue = says(lessonJson, '12-09/Limits', beat, beats);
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
	const cue = says(lessonJson, '12-09/ThreeQuestions', 0, beats);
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
	const rev = answerAt(lessonJson, beats[0].dur);
	const no = f >= rev ? pop(f, fps, rev) : 0;
	return (
		<Stage w={1700} h={240}>
			<clipPath id="tom"><rect width={1700} height={236} rx={26} /></clipPath>
			<g clipPath="url(#tom)">
				<rect width={1700} height={236} fill="#D9EDF9" /><rect y={176} width={1700} height={62} fill="#B98B55" />
				{Array.from({length: 9}).map((_, i) => <g key={i} transform={`translate(${520 + i * 125} 184)`}><path d="M 0 0 V -78" stroke="#7A5230" strokeWidth={7} /><circle cy={-52} r={38} fill="#4E9A3F" /><circle cx={-20} cy={-28} r={25} fill="#5FA34A" /><circle cx={20} cy={-30} r={25} fill="#5FA34A" /><circle cx={-14} cy={-52} r={11} fill="#D23B2E" /><circle cx={15} cy={-62} r={11} fill="#D23B2E" /><circle cx={9} cy={-30} r={11} fill="#D23B2E" /></g>)}
				<Person x={160} y={222} s={0.62} shirt="#2E8B57" armR={[110, 20]} />
				<DroneSide x={mix(700, 860, 0.5 + 0.5 * Math.sin(f / 26))} y={62} s={0.52} f={f} guards />
			</g>
			<Mark x={1000} y={64} ok={false} s={no} r={48} />
			{no > 0 ? <g transform={`translate(1370 66) scale(${no})`}><rect x={-290} y={-46} width={580} height={92} rx={22} fill={colors.bad} stroke="white" strokeWidth={6} /><text y={16} fontSize={46} fontWeight={800} textAnchor="middle" fill="white">Licensed operators only</text></g> : null}
			<rect width={1700} height={236} rx={26} fill="none" stroke="#9BB9CC" strokeWidth={6} />
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {RoundUp, MapSurvey, Jobs, MissionPlan, Spraying, Limits, ThreeQuestions, TomatoQuiz};
