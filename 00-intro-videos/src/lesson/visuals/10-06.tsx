import React from 'react';
import {colors, mono, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Emo, Stage, Txt, Verdict, ez} from './2-01';
import {cueClock, hookCue, lerp, typed} from './6-01';
import {G, Pill, popAt, tryCue} from './7-01';
import {LoopRing} from './10-04';
import lessonJson from '../../lessons/10-06.json';

/* ==================================================================== */
/* TEACHABLE MACHINE KIT (exported). SVG, 1700 x 640.                      */
/*  <TMScreen .../>   the project page: classes, Training, Preview.        */
/*     Drawn from the labels in the lesson plan (version 2.4).             */
/*  <Tomato ripe/>    0 = green, 0.5 = half ripe, 1 = red                  */
/*  <Shot k cx cy/>   zooms the screen on a point, clipped to the window   */
/*  <Mouse x y/>      arrow with click ripples (at = frames)               */
/* ==================================================================== */

const GB = '#1967D2';
const GL = '#E8F0FE';
const GREY = '#5F6368';
const EDGE = '#DADCE0';
const AMBER = '#E09F1F';

const mix = (a: number[], b: number[], t: number) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(',')})`;

export const Tomato: React.FC<{x?: number; y?: number; s?: number; r?: number; ripe?: number; o?: number}> = ({x = 0, y = 0, s = 1, r = 0, ripe = 1, o = 1}) => (
	<g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
		<path d="M0 -46 C52 -66 78 -26 74 10 C70 52 36 68 0 66 C-36 68 -70 52 -74 10 C-78 -26 -52 -66 0 -46 Z" fill={ripe < 0.5 ? mix([122, 176, 72], [236, 158, 52], ripe * 2) : mix([236, 158, 52], [214, 48, 36], ripe * 2 - 1)} stroke={ripe < 0.5 ? mix([84, 130, 46], [186, 112, 24], ripe * 2) : mix([186, 112, 24], [158, 28, 22], ripe * 2 - 1)} strokeWidth={5} />
		<path d="M-50 -8 Q-50 -34 -28 -38" stroke="white" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.5} />
		<path d="M0 -42 L-34 -56 L-14 -36 L-26 -14 L-2 -30 L22 -12 L14 -36 L36 -52 Z" fill="#3F7D3A" />
		<path d="M0 -42 Q2 -64 14 -70" stroke="#3F7D3A" strokeWidth={9} strokeLinecap="round" fill="none" />
	</g>
);

export const RedCup: React.FC<{x?: number; y?: number; s?: number}> = ({x = 0, y = 0, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M44 -26 Q86 -30 80 8 Q74 38 38 34" fill="none" stroke="#B32A20" strokeWidth={15} />
		<path d="M-54 -58 H54 L42 62 Q0 74 -42 62 Z" fill="#D63024" stroke="#9E1C16" strokeWidth={5} />
		<ellipse cx={0} cy={-58} rx={54} ry={13} fill="#7E1712" />
		<path d="M-34 -30 L-28 40" stroke="white" strokeWidth={10} strokeLinecap="round" opacity={0.4} />
	</g>
);

export const Mouse: React.FC<{x: number; y: number; f: number; at?: number[]; s?: number; o?: number; down?: number}> = ({x, y, f, at = [], s = 1, o = 1, down = 0}) => (
	<g transform={`translate(${x} ${y})`} opacity={o}>
		{at.map((t, i) => {
			const p = (f - t) / 20;
			return p < 0 || p > 1 ? null : <circle key={i} r={(12 + p * 50) * s} fill="rgba(255,214,10,0.35)" stroke="#F2B705" strokeWidth={6 * s} opacity={1 - p} />;
		})}
		{down > 0 ? <circle r={30 * s + Math.sin(f / 4) * 3} fill="rgba(255,214,10,0.4)" stroke="#F2B705" strokeWidth={6 * s} opacity={down} /> : null}
		<path d="M0 0 L0 44 L11 34 L19 52 L28 48 L20 31 L35 31 Z" fill="#1B1B1B" stroke="white" strokeWidth={4} strokeLinejoin="round" transform={`scale(${s})`} />
	</g>
);

/** Moves through [frame, x, y] points. */
const path = (f: number, pts: [number, number, number][]) => {
	let x = pts[0][1];
	let y = pts[0][2];
	for (let i = 1; i < pts.length; i++) {
		const p = ez(f, pts[i][0] - 18, pts[i][0]);
		x = lerp(x, pts[i][1], p);
		y = lerp(y, pts[i][2], p);
	}
	return {x, y};
};

export const Shot: React.FC<{k?: number; cx?: number; cy?: number; children?: React.ReactNode; id: string}> = ({k = 1, cx = 850, cy = 320, id, children}) => {
	const x = Math.min(0, Math.max(1700 - 1700 * k, 850 - cx * k));
	const y = Math.min(0, Math.max(640 - 640 * k, 320 - cy * k));
	return (
		<>
			<defs><clipPath id={id}><rect width={1700} height={640} rx={20} /></clipPath></defs>
			<rect x={-3} y={-3} width={1706} height={646} rx={22} fill="#B9B4AC" />
			<g clipPath={`url(#${id})`}><g transform={`translate(${x} ${y}) scale(${k})`}>{children}</g></g>
		</>
	);
};

const Chrome: React.FC<{url: string; caret?: boolean; hot?: number; f?: number}> = ({url, caret, hot = 0, f = 0}) => (
	<>
		<rect width={1700} height={640} fill="#F1F3F4" />
		<rect width={1700} height={72} fill="#DEE1E6" />
		<Txt x={40} y={36} size={36} fill={GREY}>←</Txt>
		<Txt x={96} y={36} size={36} fill="#A9ADB2">→</Txt>
		<Txt x={152} y={36} size={36} fill={GREY}>⟳</Txt>
		<rect x={200} y={10} width={1460} height={52} rx={26} fill="white" stroke={hot > 0.05 ? AMBER : EDGE} strokeWidth={lerp(2, 7, hot)} />
		<Txt x={232} y={37} size={34} w={600} anchor="start" ff={mono}>{url + (caret && Math.floor(f / 9) % 2 ? '|' : '')}</Txt>
	</>
);

const Pencil: React.FC<{x: number; y: number; hot?: number}> = ({x, y, hot = 0}) => (
	<g transform={`translate(${x} ${y})`}>
		{hot > 0 ? <circle r={28} fill="#FCE9A8" stroke="#F2B705" strokeWidth={4} opacity={hot} /> : null}
		<path d="M-13 13 L-10 3 L7 -14 L14 -7 L-3 10 Z M3 -10 L10 -3" fill="none" stroke={GREY} strokeWidth={4} strokeLinejoin="round" />
	</g>
);
const CamIcon: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`} fill="none" stroke={GB} strokeWidth={5} strokeLinejoin="round"><rect x={-26} y={-15} width={36} height={30} rx={5} /><path d="M10 -5 L26 -14 V14 L10 5" /></g>;
const UpIcon: React.FC<{x: number; y: number}> = ({x, y}) => <path transform={`translate(${x} ${y})`} d="M0 12 V-16 M-11 -6 L0 -17 L11 -6 M-20 8 V18 H20 V8" fill="none" stroke={GB} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />;

const TMBtn: React.FC<{x: number; y: number; w: number; h?: number; size?: number; bg?: string; ink?: string; hot?: number; children: React.ReactNode}> = ({x, y, w, h = 56, size = 30, bg = GB, ink = 'white', hot = 0, children}) => (
	<g transform={`translate(${x} ${y})`}>
		{hot > 0 ? <rect x={-w / 2 - 9} y={-h / 2 - 9} width={w + 18} height={h + 18} rx={15} fill="none" stroke="#F2B705" strokeWidth={9} opacity={hot} /> : null}
		<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={bg} />
		<Txt x={0} y={1} size={size} fill={ink} w={700}>{children}</Txt>
	</g>
);

const Thumb: React.FC<{x: number; y: number; ripe: number; i: number; s?: number}> = ({x, y, ripe, i, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-32} y={-32} width={64} height={64} rx={5} fill="#F4F1E6" stroke={EDGE} strokeWidth={2} />
		<Tomato s={0.33} r={(i * 37) % 60 - 30} ripe={ripe} y={3} />
	</g>
);

export type TMProps = {
	f: number;
	names?: string[];
	/** class being renamed */
	edit?: number;
	pencilHot?: number;
	counts?: [number, number];
	/** class 1 card opened for the webcam or for upload; open = 0..1 */
	mode?: 'webcam' | 'upload';
	open?: number;
	cam?: React.ReactNode;
	recDown?: number;
	webHot?: number;
	upHot?: number;
	chooseHot?: number;
	squareHot?: number;
	train?: 'idle' | 'run' | 'done';
	prog?: number;
	trainHot?: number;
	preview?: React.ReactNode;
	rows?: {label: string; pct: number; color: string}[];
	grow?: number;
	source?: 'Webcam' | 'File';
	drop?: number;
	third?: number;
	addHot?: number;
	menu?: number;
	menuHot?: number;
	itemHot?: number[];
	url?: string;
};

const CX = 40;
const CW = 740;

/** Positions for the mouse, in screen coordinates. */
export const TM = {
	pencil: (k: number, w = 118) => ({x: CX + 36 + w + 24, y: (k ? 372 : 150) + 38}),
	webcam: (k: number) => ({x: CX + 90, y: (k ? 372 : 150) + 142}),
	upload: (k: number) => ({x: CX + 232, y: (k ? 372 : 150) + 142}),
	hold: {x: CX + 180, y: 530},
	choose: {x: CX + 180, y: 330},
	train: {x: 990, y: 360},
	source: {x: 1530, y: 256},
	add: {x: CX + CW / 2, y: 614},
	menu: {x: 48, y: 108},
	item: (i: number) => ({x: 300, y: 172 + i * 66}),
};

export const TMScreen: React.FC<TMProps> = ({f, names = ['Class 1', 'Class 2'], edit = -1, pencilHot = -1, counts = [0, 0], mode, open = 0, cam, recDown = 0, webHot = 0, upHot = 0, chooseHot = 0, squareHot = 0, train = 'idle', prog = 0, trainHot = 0, preview, rows, grow = 1, source = 'Webcam', drop = 0, third = 0, addHot = 0, menu = 0, menuHot = 0, itemHot = [], url = 'teachablemachine.withgoogle.com/train/image'}) => {
	const h1 = lerp(206, 436, open);
	const y2 = 150 + h1 + 16;
	const ready = counts[0] > 0 && counts[1] > 0;
	const card = (x: number, y: number, w: number, h: number) => <rect x={x} y={y} width={w} height={h} rx={14} fill="white" stroke={EDGE} strokeWidth={3} />;
	const cls = (k: number, y: number, h: number) => {
		const name = names[k];
		const n = counts[k];
		const nw = name.length * 17.5;
		const big = k === 0 && open > 0.5;
		return (
			<g key={k}>
				{card(CX, y, CW, h)}
				{edit === k ? <rect x={CX + 26} y={y + 12} width={Math.max(160, nw + 40)} height={50} rx={6} fill={GL} stroke={GB} strokeWidth={3} /> : null}
				<Txt x={CX + 36} y={y + 38} size={36} w={700} anchor="start">{name + (edit === k && Math.floor(f / 8) % 2 ? '|' : '')}</Txt>
				{edit === k ? null : <Pencil x={CX + 36 + nw + 36} y={y + 38} hot={pencilHot === k ? 1 : 0} />}
				{[0, 1, 2].map((i) => <circle key={i} cx={CX + CW - 34} cy={y + 26 + i * 12} r={4} fill={GREY} />)}
				<path d={`M${CX} ${y + 72} H${CX + CW}`} stroke={EDGE} strokeWidth={3} />
				{big ? (
					<g opacity={ez(open, 0.5, 1)}>
						<rect x={CX + 2} y={y + 74} width={352} height={h - 78} fill={GL} />
						<Txt x={CX + 24} y={y + 100} size={30} fill={GB} anchor="start" w={700}>{mode === 'webcam' ? 'Webcam' : 'File'}</Txt>
						{mode === 'webcam' ? (
							<>
								<svg x={CX + 58} y={y + 122} width={244} height={214} viewBox="-122 -107 244 214">
									<rect x={-122} y={-107} width={244} height={214} fill="#D9D5CB" />
									{cam}
								</svg>
								<TMBtn x={TM.hold.x} y={TM.hold.y} w={260} bg={recDown > 0.5 ? '#0B4AA8' : GB} hot={recDown}>Hold to Record</TMBtn>
							</>
						) : (
							<>
								<rect x={CX + 34} y={y + 126} width={292} height={110} rx={10} fill={chooseHot > 0 ? '#CFE0FC' : 'white'} stroke={GB} strokeWidth={3} strokeDasharray="10 8" />
								<Txt x={TM.choose.x} y={y + 164} size={28} fill={GB} w={700}>Choose images</Txt>
								<Txt x={TM.choose.x} y={y + 200} size={28} fill={GB} w={700}>from your files</Txt>
								{squareHot > 0 ? <rect x={CX + 20} y={y + 262} width={320} height={86} rx={12} fill="#FCE9A8" stroke="#F2B705" strokeWidth={5} opacity={squareHot} /> : null}
								<Txt x={TM.choose.x} y={y + 288} size={28} fill={GREY} w={600}>Images will be</Txt>
								<Txt x={TM.choose.x} y={y + 322} size={28} fill={GREY} w={600}>cropped to square</Txt>
							</>
						)}
						<Txt x={CX + 376} y={y + 104} size={30} anchor="start" fill={n ? BLUE : GREY} w={700}>{n ? `${n} Image Samples` : 'Add Image Samples:'}</Txt>
						{Array.from({length: Math.min(20, Math.ceil(n / 3))}, (_, i) => <Thumb key={i} x={CX + 412 + (i % 5) * 69} y={y + 166 + Math.floor(i / 5) * 69} ripe={1 - k} i={i} s={0.98} />)}
					</g>
				) : (
					<>
						<Txt x={CX + 36} y={y + 92} size={27} anchor="start" fill={n ? BLUE : GREY} w={700}>{n ? `${n} Image Samples` : 'Add Image Samples:'}</Txt>
						{[
							{x: TM.webcam(k).x, t: 'Webcam', hot: k === 0 ? webHot : 0},
							{x: TM.upload(k).x, t: 'Upload', hot: k === 0 ? upHot : 0},
						].map((b, i) => (
							<g key={b.t}>
								{b.hot > 0 ? <rect x={b.x - 67} y={y + 111} width={134} height={90} rx={13} fill="none" stroke="#F2B705" strokeWidth={8} opacity={b.hot} /> : null}
								<rect x={b.x - 62} y={y + 114} width={124} height={82} rx={8} fill={GL} />
								{i ? <UpIcon x={b.x} y={y + 138} /> : <CamIcon x={b.x} y={y + 138} />}
								<Txt x={b.x} y={y + 178} size={26} fill={GB} w={700}>{b.t}</Txt>
							</g>
						))}
						{Array.from({length: Math.min(6, Math.ceil(n / 8))}, (_, i) => <Thumb key={i} x={CX + 346 + i * 70} y={y + 156} ripe={1 - k} i={i + k * 7} />)}
					</>
				)}
			</g>
		);
	};
	const wire = (y: number) => <path d={`M${CX + CW} ${y} C ${CX + CW + 50} ${y} ${810} 340 850 340`} stroke="#BDC1C6" strokeWidth={5} fill="none" />;
	return (
		<>
			<Chrome url={url} />
			<rect y={72} width={1700} height={72} fill="white" />
			{menuHot > 0 ? <circle cx={48} cy={108} r={32} fill="#FCE9A8" stroke="#F2B705" strokeWidth={5} opacity={menuHot} /> : null}
			<path d="M32 94 H64 M32 108 H64 M32 122 H64" stroke={GREY} strokeWidth={6} strokeLinecap="round" />
			<Txt x={92} y={109} size={36} fill={GB} anchor="start" w={700}>Teachable Machine</Txt>
			{wire(150 + h1 / 2)}
			{y2 < 640 ? wire(y2 + 103) : null}
			<path d="M1150 340 H1230" stroke="#BDC1C6" strokeWidth={5} />
			{cls(0, 150, h1)}
			{cls(1, y2, 206)}
			{open < 0.05 ? (
				<>
					<rect x={CX} y={592} width={CW} height={44} rx={10} fill={third > 0 ? 'white' : '#F8F9FA'} stroke={addHot > 0 ? '#F2B705' : '#BDC1C6'} strokeWidth={addHot > 0 ? 7 : 3} strokeDasharray={third > 0 ? undefined : '12 8'} />
					{third > 0 ? <><Txt x={CX + 36} y={614} size={32} w={700} anchor="start">Nothing</Txt><Txt x={CX + 220} y={614} size={27} w={700} anchor="start" fill={BLUE}>{Math.round(58 * third)} Image Samples</Txt></> : <Txt x={TM.add.x} y={614} size={29} fill={GREY} w={700}>+ Add a class</Txt>}
				</>
			) : null}
			{/* Training */}
			{card(850, 248, 290, 210)}
			<Txt x={876} y={284} size={34} w={700} anchor="start">Training</Txt>
			{train === 'run' ? (
				<>
					<Txt x={995} y={334} size={30} fill={GB} w={700}>Training...</Txt>
					<rect x={876} y={360} width={238} height={16} rx={8} fill={EDGE} />
					<rect x={876} y={360} width={Math.max(16, 238 * prog)} height={16} rx={8} fill={GB} />
					<Txt x={995} y={404} size={30} fill={GREY} w={700}>{Math.round(50 * prog)} / 50</Txt>
				</>
			) : (
				<>
					<TMBtn x={995} y={350} w={238} bg={train === 'done' ? '#E6F4EA' : ready ? GB : '#E8EAED'} ink={train === 'done' ? '#137333' : ready ? 'white' : '#9AA0A6'} hot={trainHot}>{train === 'done' ? 'Model Trained' : 'Train Model'}</TMBtn>
					<path d="M876 400 H1114" stroke={EDGE} strokeWidth={3} />
					<Txt x={876} y={428} size={28} anchor="start" fill={GREY} w={600}>Advanced</Txt>
					<path d="M1088 422 l10 10 l10 -10" stroke={GREY} strokeWidth={4} fill="none" />
				</>
			)}
			{/* Preview */}
			{card(1230, 150, 430, 482)}
			<Txt x={1256} y={188} size={34} w={700} anchor="start">Preview</Txt>
			<rect x={1452} y={164} width={190} height={46} rx={8} fill={train === 'done' ? GL : '#F1F3F4'} />
			<Txt x={1547} y={188} size={26} w={700} fill={train === 'done' ? GB : '#9AA0A6'}>Export Model</Txt>
			<path d="M1230 222 H1660" stroke={EDGE} strokeWidth={3} />
			{train === 'done' ? (
				<>
					<Txt x={1254} y={256} size={28} anchor="start" w={700}>Input</Txt>
					<rect x={1336} y={240} width={62} height={32} rx={16} fill={GB} />
					<circle cx={1381} cy={256} r={12} fill="white" />
					<Txt x={1414} y={257} size={24} anchor="start" fill={GB} w={700}>ON</Txt>
					<rect x={1468} y={234} width={176} height={46} rx={8} fill={GL} stroke={GB} strokeWidth={3} />
					<Txt x={1482} y={258} size={28} anchor="start" fill={GB} w={700}>{source}</Txt>
					<path d="M1616 252 l9 10 l9 -10" stroke={GB} strokeWidth={5} fill="none" />
					<svg x={1330} y={292} width={230} height={176} viewBox="-115 -88 230 176">
						<rect x={-115} y={-88} width={230} height={176} rx={8} fill="#D9D5CB" />
						{preview}
					</svg>
					{(rows ?? []).map((r, i) => {
						const gap = (rows ?? []).length > 2 ? 48 : 62;
						const y = 502 + i * gap;
						return (
							<g key={r.label}>
								<Txt x={1250} y={y} size={28} anchor="start" w={700}>{r.label}</Txt>
								<rect x={1374} y={y - 19} width={270} height={38} rx={8} fill="#F1F3F4" />
								<rect x={1374} y={y - 19} width={Math.max(4, 2.7 * r.pct * grow)} height={38} rx={8} fill={r.color} />
								<Txt x={r.pct > 45 ? 1374 + 2.7 * r.pct * grow - 10 : 1386 + 2.7 * r.pct * grow} y={y + 1} size={28} fill={r.pct > 45 ? 'white' : colors.ink} anchor={r.pct > 45 ? 'end' : 'start'}>{Math.round(r.pct * grow)}%</Txt>
							</g>
						);
					})}
					{drop > 0 ? (
						<g opacity={drop}>
							<rect x={1468} y={284} width={176} height={104} rx={8} fill="white" stroke={GREY} strokeWidth={3} />
							<Txt x={1482} y={310} size={30} anchor="start" w={700}>Webcam</Txt>
							<rect x={1472} y={336} width={168} height={48} fill={GL} />
							<Txt x={1482} y={360} size={30} anchor="start" w={700} fill={GB}>File</Txt>
						</g>
					) : null}
				</>
			) : (
				<>
					{['You must train a', 'model on the left', 'before you can', 'preview it here.'].map((t, i) => <Txt key={t} x={1445} y={340 + i * 42} size={32} fill={GREY} w={600}>{t}</Txt>)}
				</>
			)}
			{menu > 0 ? (
				<g opacity={menu}>
					<rect x={16} y={138} width={560} height={214} rx={12} fill="white" stroke={GREY} strokeWidth={3} />
					{['Save project to Drive', 'Download project as file', 'Open project from file'].map((t, i) => (
						<g key={t}>
							{(itemHot[i] ?? 0) > 0 ? <rect x={24} y={TM.item(i).y - 30} width={544} height={60} rx={10} fill="#FCE9A8" stroke="#F2B705" strokeWidth={5} opacity={itemHot[i]} /> : null}
							<Txt x={48} y={TM.item(i).y} size={36} anchor="start" w={700}>{t}</Txt>
						</g>
					))}
				</g>
			) : null}
		</>
	);
};

const SK = '#6B4127';
/** A hand that holds something up to the camera. */
const Held: React.FC<{x?: number; y?: number; children?: React.ReactNode}> = ({x = 0, y = 0, children}) => (
	<g transform={`translate(${x} ${y})`}>
		<path d="M30 130 Q36 74 24 52 L-28 52 Q-40 78 -30 130 Z" fill={SK} />
		{children}
		<path d="M-52 44 Q-58 20 -46 14 M52 44 Q60 20 48 14" stroke={SK} strokeWidth={20} strokeLinecap="round" fill="none" />
		<path d="M-50 50 Q0 74 52 50" stroke={SK} strokeWidth={24} strokeLinecap="round" fill="none" />
	</g>
);

const Keys: React.FC<{x: number; y: number; keys: string[]; s: number; down?: number}> = ({x, y, keys, s, down = 0}) => (
	<G x={x} y={y} s={s}>
		{keys.map((k, i) => {
			const w = k.length > 1 ? 150 : 96;
			const cx = keys.length > 1 ? (i ? 100 : -70) : 0;
			return (
				<g key={i} transform={`translate(${cx} ${down * 9})`}>
					<rect x={-w / 2} y={-46 + 10 * (1 - down)} width={w} height={96} rx={16} fill="#B9B0A0" />
					<rect x={-w / 2} y={-48} width={w} height={94} rx={16} fill="white" stroke="#B9B0A0" strokeWidth={4} />
					<Txt x={0} y={-2} size={54}>{k}</Txt>
				</g>
			);
		})}
	</G>
);

const RIPE = '#D63024';
const UNRIPE = '#5B9A3C';

/* ------------------------------------------------------------------ */
/* OpenSite                                                             */
/* ------------------------------------------------------------------ */

const URL = 'teachablemachine.withgoogle.com';
const OpenSite: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-06/OpenSite', beat, beats);
	if (beat === 1) {
		const after = cue('After that');
		return (
			<Stage>
				<Shot id="tm-os2"><TMScreen f={f} /></Shot>
				<rect x={-3} y={-3} width={1706} height={646} rx={22} fill="#1F2A24" opacity={0.55 * ez(f, 0, 14)} />
				{[
					{x: 440, at: 6, e: '📶', a: 'Before class:', b: 'open the page', c: '(needs internet)'},
					{x: 1260, at: after, e: '💻', a: 'In class:', b: 'training happens', c: 'on the laptop'},
				].map((c) => (
					<G key={c.a} x={c.x} y={320} s={popAt(f, c.at)}>
						<rect x={-350} y={-230} width={700} height={460} rx={44} fill="white" stroke={topic.accent} strokeWidth={9} />
						<Emo x={0} y={-112} size={170}>{c.e}</Emo>
						<Txt x={0} y={36} size={56} fill={topic.accent}>{c.a}</Txt>
						<Txt x={0} y={106} size={60}>{c.b}</Txt>
						<Txt x={0} y={174} size={c.at > 6 ? 60 : 46} fill={c.at > 6 ? colors.ink : colors.muted}>{c.c}</Txt>
					</G>
				))}
			</Stage>
		);
	}
	const type = cue('teachable machine');
	const typeEnd = cue('Click Get') - 14;
	const start = cue('Get Started') + 12;
	const img = cue('Image Project') + 14;
	const std = cue('Standard') + 16;
	const page = f < typeEnd ? 0 : f < start + 8 ? 1 : f < std + 10 ? 2 : 3;
	const m = path(f, [[0, 900, 560], [start, 400, 450], [img, 400, 320], [std, 700, 480]]);
	const dlg = ez(f, img + 6, img + 16);
	return (
		<Stage>
			<Shot id="tm-os1">
				{page < 3 ? <Chrome url={f < typeEnd ? typed(f, type, typeEnd - type - 6, URL) : page === 1 ? URL : `${URL}/train`} caret={f < typeEnd} f={f} hot={f < typeEnd ? 1 : 0} /> : <TMScreen f={f} />}
				{page === 0 ? <rect x={0} y={72} width={1700} height={568} fill="white" /> : null}
				{page === 1 ? (
					<>
						<rect y={72} width={1700} height={568} fill="white" />
						<Txt x={110} y={190} size={90} fill={GB} anchor="start">Teachable Machine</Txt>
						<Txt x={112} y={282} size={42} fill={GREY} anchor="start" w={600}>Train a computer to recognize</Txt>
						<Txt x={112} y={336} size={42} fill={GREY} anchor="start" w={600}>your own images, sounds, & poses.</Txt>
						<TMBtn x={270} y={440} w={320} h={84} size={44} hot={ez(f, start - 20, start - 8)}>Get Started</TMBtn>
						<g transform="translate(1290 360)"><Emo x={0} y={0} size={280}>💻</Emo><Tomato x={-6} y={-38} s={0.9} /></g>
					</>
				) : null}
				{page === 2 ? (
					<>
						<rect y={72} width={1700} height={568} fill="#F8F9FA" />
						<Txt x={80} y={136} size={54} anchor="start">New Project</Txt>
						{['Image Project', 'Audio Project', 'Pose Project'].map((t, i) => (
							<g key={t} transform={`translate(${330 + i * 520} 390)`}>
								<rect x={-230} y={-190} width={460} height={380} rx={20} fill="white" stroke={i === 0 && f > img - 26 ? '#F2B705' : EDGE} strokeWidth={i === 0 && f > img - 26 ? 10 : 3} />
								<rect x={-230} y={-190} width={460} height={230} rx={20} fill={[GL, '#FCE8E6', '#E6F4EA'][i]} />
								<Emo x={0} y={-74} size={140}>{['🖼️', '🎤', '🤸🏾'][i]}</Emo>
								<Txt x={0} y={104} size={50}>{t}</Txt>
							</g>
						))}
						{dlg > 0 ? (
							<g opacity={dlg}>
								<rect y={72} width={1700} height={568} fill="#202124" opacity={0.55} />
								<rect x={330} y={140} width={1040} height={430} rx={22} fill="white" />
								<Txt x={380} y={200} size={50} anchor="start">New Image Project</Txt>
								{[['Standard image model', 'Best for most uses'], ['Embedded image model', 'Best for microcontrollers']].map(([a, b], i) => (
									<g key={a} transform={`translate(${600 + i * 500} 400)`}>
										<rect x={-230} y={-130} width={460} height={260} rx={16} fill={i ? 'white' : GL} stroke={i ? EDGE : f > std - 22 ? '#F2B705' : GB} strokeWidth={i ? 3 : f > std - 22 ? 10 : 4} />
										<Emo x={0} y={-62} size={80}>{i ? '🔌' : '🖼️'}</Emo>
										<Txt x={0} y={24} size={37}>{a}</Txt>
										<Txt x={0} y={80} size={32} fill={GREY} w={600}>{b}</Txt>
									</g>
								))}
							</g>
						) : null}
					</>
				) : null}
				{page > 0 ? <Mouse x={m.x} y={m.y} f={f} at={[start, img, std]} s={1.5} /> : null}
			</Shot>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* ThreeParts                                                           */
/* ------------------------------------------------------------------ */

const ThreeParts: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-06/ThreeParts', beat, beats);
	const P = [
		{r: [26, 138, 768, 502], at: cue('On the left'), n: cue('These are'), e: '🧺', t: 'Baskets'},
		{r: [838, 236, 314, 234], at: cue('In the middle'), n: cue('That is the teacher'), e: '👩🏾‍🏫', t: 'Teacher'},
		{r: [1218, 138, 454, 502], at: cue('On the right'), n: cue('That is the exam'), e: '📝', t: 'Exam'},
	];
	return (
		<Stage>
			<Shot id="tm-tp"><TMScreen f={f} /></Shot>
			{P.map(({r, at, n, e, t}, i) => {
				const on = ez(f, at, at + 10);
				const live = f >= at && (i === 2 || f < P[i + 1].at);
				const cx = r[0] + r[2] / 2;
				return on > 0 ? (
					<g key={t} opacity={on}>
						<rect x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx={24} fill={topic.accent} fillOpacity={live ? 0.12 : 0.04} stroke={topic.accent} strokeWidth={live ? 13 : 7} />
						<G x={i ? cx : 590} y={i === 1 ? 560 : i ? 400 : 356} s={popAt(f, n)}>
							<rect x={-190} y={-78} width={380} height={156} rx={36} fill="white" stroke={topic.accent} strokeWidth={8} />
							<Emo x={-116} y={0} size={104}>{e}</Emo>
							<Txt x={-46} y={2} size={56} anchor="start" fill={topic.accent}>{t}</Txt>
						</G>
					</g>
				) : null;
			})}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* NameClasses                                                          */
/* ------------------------------------------------------------------ */

const NameClasses: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '10-06/NameClasses', beat, beats);
	const c1 = cue('pencil next to Class one');
	const t1 = cue('Ripe.');
	const c2 = cue('Click the pencil next to Class two') + 20;
	const t2 = cue('Not ripe');
	const n1 = f < t1 ? (f < c1 + 14 ? 'Class 1' : '') : typed(f, t1, 18, 'Ripe');
	const n2 = f < c2 + 12 ? 'Class 2' : typed(f, t2, 26, 'Not ripe');
	const p1 = TM.pencil(0, 122);
	const p2 = TM.pencil(1, 122);
	const m = path(f, [[0, 640, 480], [c1, p1.x + 4, p1.y + 4], [c2, p2.x + 4, p2.y + 4], [c2 + 40, 600, 560]]);
	const k = lerp(1, 1.85, ez(f, 4, 26));
	const typing = f >= t1 && f < t1 + 34 ? n1 : f >= t2 && f < t2 + 60 ? n2 : '';
	return (
		<Stage>
			<Shot id="tm-nc" k={k} cx={440} cy={312}>
				<TMScreen f={f} names={[n1, n2]} edit={f >= c1 + 6 && f < c2 - 12 ? 0 : f >= c2 + 6 ? 1 : -1} pencilHot={f > c1 - 24 && f < c1 + 6 ? 0 : f > c2 - 24 && f < c2 + 6 ? 1 : -1} />
				<Mouse x={m.x} y={m.y} f={f} at={[c1, c2]} />
			</Shot>
			{typing ? <Keys x={1530} y={540} keys={[typing[typing.length - 1] === ' ' ? '␣' : typing[typing.length - 1].toUpperCase()]} s={1.2} down={Math.sin(f) > 0 ? 1 : 0} /> : null}
			{f >= t2 + 34 ? (
				<G x={1500} y={330} s={popAt(f, t2 + 34)}>
					<rect x={-180} y={-150} width={360} height={300} rx={36} fill="white" stroke="#6A4C93" strokeWidth={7} />
					<Tomato x={-86} y={-62} s={0.72} /><Txt x={90} y={-60} size={46}>Ripe</Txt>
					<Tomato x={-86} y={72} s={0.72} ripe={0} /><Txt x={84} y={72} size={42}>Not ripe</Txt>
				</G>
			) : null}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* AddWebcam                                                            */
/* ------------------------------------------------------------------ */

const AddWebcam: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '10-06/AddWebcam', beat, beats);
	const click = cue('click Webcam') + 14;
	const ask = cue('If the browser');
	const allow = cue('click Allow') + 14;
	const hold = cue('Hold a ripe');
	const rec = cue('Press and hold') + 10;
	const turn = cue('turn the tomato');
	const go = cue('Let go') + 6;
	const three = cue('Use three');
	const open = ez(f, click + 4, click + 22);
	const w = TM.webcam(0);
	const m = path(f, [[0, 520, 420], [click, w.x, w.y], [allow, 548, 346], [rec - 4, TM.hold.x + 112, TM.hold.y + 8]]);
	const n = Math.round(30 * ez(f, rec, go)) + Math.round(30 * ez(f, three + 10, three + 60));
	const spin = f >= turn && f < go ? (f - turn) * 2.2 : 0;
	const live = f >= allow + 6;
	const again = f >= three + 10 && f < three + 60;
	const down = (f >= rec && f < go) || again ? 1 : 0;
	const k = lerp(1, 1.42, ez(f, 6, 26));
	return (
		<Stage>
			<Shot id="tm-aw" k={k} cx={500} cy={365}>
				<TMScreen
					f={f}
					names={['Ripe', 'Not ripe']}
					counts={[n, 0]}
					mode="webcam"
					open={open}
					webHot={f > 10 && f < click + 4 ? 1 : 0}
					recDown={down}
					cam={live ? (f >= hold ? <Held y={lerp(180, 0, ez(f, hold, hold + 18))}><Tomato r={spin + (again ? (f - three) * 4 : 0)} s={again ? [0.95, 0.78, 1.08][Math.floor((f - three - 10) / 17) % 3] : 0.95} /></Held> : <Emo x={0} y={0} size={90}>👋🏾</Emo>) : <Txt x={0} y={0} size={30} fill={GREY}>no camera yet</Txt>}
				/>
				<G x={330} y={262} s={f < allow + 8 ? popAt(f, ask) : 0}>
					<rect x={-300} y={-96} width={620} height={216} rx={16} fill="white" stroke={GREY} strokeWidth={4} />
					<CamIcon x={-256} y={-46} />
					<Txt x={-216} y={-46} size={34} anchor="start" w={700}>Use your camera?</Txt>
					<TMBtn x={200} y={78} w={170} hot={f > allow - 20 ? 1 : 0}>Allow</TMBtn>
					<TMBtn x={0} y={78} w={170} bg={GL} ink={GB}>Block</TMBtn>
				</G>
				<Mouse x={m.x} y={m.y} f={f} at={[click, allow]} down={down} s={0.95} />
			</Shot>
			{f >= rec ? (
				<G x={1440} y={150} s={popAt(f, rec)}>
					<rect x={-210} y={-96} width={420} height={192} rx={34} fill="white" stroke="#6A4C93" strokeWidth={7} />
					<Txt x={0} y={-24} size={104} fill={BLUE}>{n}</Txt>
					<Txt x={0} y={58} size={42} fill={colors.muted}>photos of Ripe</Txt>
				</G>
			) : null}
			{f >= go && f < three ? <Pill x={1440} y={320} s={popAt(f, go)} size={50} bg={colors.good}>Let go: stops</Pill> : null}
			<G x={1440} y={410} s={popAt(f, three)}>
				<rect x={-225} y={-130} width={450} height={260} rx={34} fill="white" stroke="#6A4C93" strokeWidth={7} />
				{[0, 1, 2].map((i) => <Tomato key={i} x={-140 + i * 140} y={-34} s={[0.8, 0.62, 0.86][i] * popAt(f, three + 6 + i * 8)} r={i * 14 - 10} />)}
				<Txt x={0} y={82} size={46}>3 different ones</Txt>
			</G>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* AddUpload                                                            */
/* ------------------------------------------------------------------ */

const AddUpload: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '10-06/AddUpload', beat, beats);
	const up = cue('Click Upload') + 16;
	const ch = cue('then Choose') + 22;
	const fold = cue('Open your folder');
	const key = cue('control A');
	const done = cue('Keep the fruit') - 4;
	const mid = cue('Keep the fruit');
	const cut = cue('because the photos');
	const open = ez(f, up + 4, up + 20);
	const u = TM.upload(0);
	const m = path(f, [[0, 560, 440], [up, u.x + 20, u.y + 10], [ch, TM.choose.x + 90, TM.choose.y + 40]]);
	const k = lerp(1, 1.42, ez(f, 4, 22));
	const n = f >= done ? 60 : 0;
	const cw = lerp(520, 330, ez(f, cut + 8, cut + 34));
	return (
		<Stage>
			<Shot id="tm-au" k={k} cx={500} cy={365}>
				<TMScreen f={f} names={['Ripe', 'Not ripe']} counts={[Math.round(n * ez(f, done, done + 20)), 0]} mode="upload" open={open} upHot={f > 4 && f < up + 4 ? 1 : 0} chooseHot={f > ch - 20 && f < ch + 10 ? 1 : 0} squareHot={ez(f, cut, cut + 10)} />
				<Mouse x={m.x} y={m.y} f={f} at={[up, ch]} s={0.95} />
			</Shot>
			{f >= ch + 8 && f < done + 6 ? (
				<g opacity={1 - ez(f, done - 4, done + 6)}>
					<G x={1010} y={300} s={popAt(f, ch + 8)}>
						<rect x={-530} y={-260} width={1060} height={520} rx={18} fill="white" stroke={GREY} strokeWidth={5} />
						<rect x={-530} y={-260} width={1060} height={70} rx={18} fill="#3A4450" />
						<Txt x={-500} y={-224} size={38} fill="white" anchor="start">{f >= fold ? '📁 ripe-tomatoes' : 'Open files'}</Txt>
						{f < fold ? (
							['📁 ripe-tomatoes', '📁 green-tomatoes'].map((t, i) => <Txt key={t} x={-460} y={-120 + i * 80} size={46} anchor="start" w={700}>{t}</Txt>)
						) : (
							Array.from({length: 12}, (_, i) => {
								const sel = ez(f, key + 8 + i, key + 14 + i);
								return (
									<g key={i} transform={`translate(${-430 + (i % 6) * 172} ${-100 + Math.floor(i / 6) * 160})`}>
										<rect x={-78} y={-72} width={156} height={148} rx={10} fill="#BBD5F8" opacity={sel} />
										<rect x={-64} y={-50} width={128} height={96} fill={i % 2 ? '#EDE6D2' : '#DDE9D8'} />
										<Tomato s={0.52} r={(i * 47) % 50 - 25} />
									</g>
								);
							})
						)}
						<TMBtn x={410} y={216} w={170} size={36} hot={f > key + 26 ? 1 : 0}>Open</TMBtn>
						{f >= key ? <Txt x={-490} y={216} size={36} anchor="start" fill={GREY}>all photos picked</Txt> : null}
					</G>
				</g>
			) : null}
			{f >= key - 8 && f < done ? <Keys x={1120} y={508} keys={['Ctrl', 'A']} s={popAt(f, key - 8)} down={f > key + 2 && f < key + 24 ? 1 : 0} /> : null}
			{f >= mid ? (
				<G x={1340} y={310} s={popAt(f, mid)}>
					<rect x={-330} y={-250} width={660} height={500} rx={36} fill="white" stroke="#6A4C93" strokeWidth={7} />
					<rect x={-260} y={-190} width={520} height={330} fill="#DDE9D8" />
					<Tomato x={0} y={-22} s={1.35} />
					<rect x={-260} y={-190} width={(520 - cw) / 2} height={330} fill="#1F2A24" opacity={0.6} />
					<rect x={260 - (520 - cw) / 2} y={-190} width={(520 - cw) / 2} height={330} fill="#1F2A24" opacity={0.6} />
					<rect x={-cw / 2} y={-190} width={cw} height={330} fill="none" stroke="#F2B705" strokeWidth={11} />
					<Txt x={0} y={194} size={48}>{f >= cut ? 'Cut to a square' : 'Fruit in the middle'}</Txt>
				</G>
			) : null}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* EqualCounts                                                          */
/* ------------------------------------------------------------------ */

const EqualCounts: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '10-06/EqualCounts', beat, beats);
	const go = cue('for Not ripe');
	const same = cue('about the same');
	const n = Math.round(58 * ez(f, go, same - 6));
	return (
		<Stage>
			<Shot id="tm-ec" k={lerp(1, 1.32, ez(f, 2, 22))} cx={500} cy={372}>
				<TMScreen f={f} names={['Ripe', 'Not ripe']} counts={[60, n]} />
			</Shot>
			{[
				{y: 146, v: 60, r: 1, t: 'Ripe', at: 8},
				{y: 486, v: n, r: 0, t: 'Not ripe', at: go},
			].map((c) => (
				<G key={c.t} x={1420} y={c.y} s={popAt(f, c.at)}>
					<rect x={-240} y={-120} width={480} height={240} rx={36} fill="white" stroke={f >= same ? colors.good : '#6A4C93'} strokeWidth={8} />
					<Tomato x={-130} y={-4} s={1.05} ripe={c.r} />
					<Txt x={90} y={-26} size={110} fill={BLUE}>{c.v}</Txt>
					<Txt x={90} y={66} size={46}>{c.t}</Txt>
				</G>
			))}
			<Pill x={1420} y={316} s={popAt(f, same)} size={46} bg={colors.good}>about the same ✓</Pill>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* TrainModel                                                           */
/* ------------------------------------------------------------------ */

const TrainModel: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '10-06/TrainModel', beat, beats);
	const click = cue('Train Model') + 12;
	const wait = cue('do not close');
	const ins = cue('Inside');
	const at = [cue('guess,'), cue('measure'), cue('turn many'), cue('again and')];
	const cur = at.filter((t) => f >= t).length - 1;
	const D = beats[beat].dur;
	const lit = f >= at[3] ? (3 + Math.floor((f - at[3]) / 9)) % 4 : cur;
	const m = path(f, [[0, 700, 520], [click, TM.train.x + 20, TM.train.y]]);
	const k = lerp(1, 1.7, ez(f, 2, 20)) - 0.7 * ez(f, ins - 14, ins);
	return (
		<Stage>
			<Shot id="tm-tr" k={k} cx={lerp(995, 850, ez(f, ins - 14, ins))} cy={345}>
				<TMScreen f={f} names={['Ripe', 'Not ripe']} counts={[60, 58]} train={f > click + 4 ? 'run' : 'idle'} prog={ez(f, click + 4, D + 20)} trainHot={f < click + 4 ? 1 : 0} />
				<Mouse x={m.x} y={m.y} f={f} at={[click]} />
			</Shot>
			{f >= wait ? (
				<G x={850} y={f < ins ? 560 : 590} s={popAt(f, wait) * lerp(1, 0.8, ez(f, ins, ins + 10))}>
					<rect x={-420} y={-60} width={840} height={120} rx={32} fill="#FBE4E0" stroke={colors.bad} strokeWidth={7} />
					<Verdict x={-350} y={0} ok={false} r={36} />
					<Txt x={36} y={2} size={60} fill={colors.bad}>Do not close the tab</Txt>
				</G>
			) : null}
			{f >= ins ? (
				<G x={850} y={262} s={popAt(f, ins)}>
					<rect x={-560} y={-262} width={1120} height={524} rx={44} fill="#F7F2E8" stroke="#6A4C93" strokeWidth={9} />
					<LoopRing x={10} y={0} s={0.94} lit={lit} f={f} turn={50 + Math.sin(f / 6) * 26} />
				</G>
			) : null}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* TestNew                                                              */
/* ------------------------------------------------------------------ */

const ScoreRow: React.FC<{y: number; item: React.ReactNode; guess: string; ok?: boolean; p: number; q: number}> = ({y, item, guess, ok = true, p, q}) => (
	<g transform={`translate(0 ${y})`}>
		<path d="M-330 50 H330" stroke="#B9D2E8" strokeWidth={4} />
		<g transform="translate(-250 0)">{item}</g>
		<Txt x={-30} y={0} size={44} fill={BLUE} o={p}>{guess}</Txt>
		<Verdict x={250} y={0} ok={ok} r={32} s={q} />
	</g>
);

const TestNew: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '10-06/TestNew', beat, beats);
	const hold = cue('Hold up');
	const bars = cue('Read the bars');
	const pct = cue('Ripe, ninety');
	const write = cue('Write down');
	const right = cue('whether it was');
	const file = cue('To test a photo');
	const pick = cue('Webcam to File') + 20;
	const s = TM.source;
	const m = path(f, [[0, 1100, 560], [file + 16, s.x + 40, s.y + 6], [pick, 1540, 366]]);
	const isFile = f >= pick + 6;
	const has = f >= hold + 12;
	const k = lerp(1, 1.6, ez(f, 4, 26));
	return (
		<Stage>
			<Shot id="tm-tn" k={k} cx={1300} cy={410}>
				<TMScreen
					f={f}
					names={['Ripe', 'Not ripe']}
					counts={[60, 58]}
					train="done"
					source={isFile ? 'File' : 'Webcam'}
					drop={f >= file + 18 && !isFile ? ez(f, file + 18, file + 24) : 0}
					preview={isFile ? <><rect x={-60} y={-60} width={120} height={120} fill="#DDE9D8" stroke="white" strokeWidth={6} /><Tomato s={0.6} ripe={0} /></> : has || f >= hold ? <Held y={lerp(180, 0, ez(f, hold, hold + 18))}><Tomato s={0.82} r={Math.sin(f / 12) * 12} /></Held> : <Emo x={0} y={0} size={80}>👋🏾</Emo>}
					rows={[{label: 'Ripe', pct: isFile ? 4 : has ? 97 : 48, color: RIPE}, {label: 'Not ripe', pct: isFile ? 96 : has ? 3 : 52, color: UNRIPE}]}
					grow={isFile ? ez(f, pick + 8, pick + 22) : has ? ez(f, hold + 12, bars + 10) : 1}
				/>
				{f >= bars && f < write ? <rect x={1240} y={474} width={412} height={124} rx={14} fill="none" stroke="#F2B705" strokeWidth={9} /> : null}
				{f >= file ? <Mouse x={m.x} y={m.y} f={f} at={[file + 18, pick]} /> : null}
			</Shot>
			<rect width={930} height={640} rx={20} fill="#F7F2E8" opacity={ez(f, 14, 28)} />
			<Pill x={465} y={110} s={f < write ? popAt(f, hold + 6) : 0} size={50}>New: not in the training</Pill>
			<G x={465} y={330} s={f < write ? popAt(f, pct) : 0}><Tomato x={0} y={-60} s={1.2} /><Txt x={0} y={90} size={110} fill={BLUE}>Ripe 97%</Txt></G>
			<G x={465} y={320} s={popAt(f, write) * 1.1}>
				<rect x={-360} y={-230} width={720} height={460} rx={16} fill="#FFFDF4" stroke="#C9B787" strokeWidth={7} />
				<Txt x={-250} y={-180} size={40} fill={colors.muted}>Thing</Txt><Txt x={-30} y={-180} size={40} fill={colors.muted}>Guess</Txt><Txt x={240} y={-180} size={40} fill={colors.muted}>Right?</Txt>
				<path d="M-330 -146 H330" stroke="#E39A9A" strokeWidth={5} />
				<ScoreRow y={-88} item={<Tomato s={0.48} />} guess="Ripe 97%" p={ez(f, write + 6, write + 20)} q={popAt(f, right)} />
				<ScoreRow y={18} item={<Tomato s={0.48} ripe={0} />} guess="Not ripe 96%" p={ez(f, pick + 22, pick + 30)} q={popAt(f, pick + 32)} />
				<ScoreRow y={124} item={<Tomato s={0.48} ripe={0.5} />} guess="" p={0} q={0} />
			</G>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* TrickIt                                                              */
/* ------------------------------------------------------------------ */

const TrickIt: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '10-06/TrickIt', beat, beats);
	if (beat === 0) {
		const cup = cue('Show a red');
		const says = cue('It may say');
		const red = cue('red means');
		const not = cue('not tomato');
		return (
			<Stage>
				<Shot id="tm-t1" k={1.6} cx={1300} cy={410}>
					<TMScreen f={f} names={['Ripe', 'Not ripe']} counts={[60, 58]} train="done" preview={f >= cup ? <Held y={lerp(180, 0, ez(f, cup, cup + 16))}><RedCup s={0.86} y={-6} /></Held> : <Emo x={0} y={0} size={80}>👋🏾</Emo>} rows={[{label: 'Ripe', pct: f >= says ? 99 : 52, color: RIPE}, {label: 'Not ripe', pct: f >= says ? 1 : 48, color: UNRIPE}]} grow={f >= says ? ez(f, says, says + 16) : 1} />
				</Shot>
				<rect width={930} height={640} rx={20} fill="#F7F2E8" opacity={1} />
				<G x={465} y={160} s={popAt(f, says + 12) * 1.15}>
					<rect x={-320} y={-100} width={640} height={200} rx={36} fill="#FBE4E0" stroke={colors.bad} strokeWidth={8} />
					<RedCup x={-220} y={0} s={0.9} />
					<Txt x={40} y={-30} size={62} fill={BLUE}>Ripe 99%?</Txt>
					<Txt x={40} y={44} size={48} fill={colors.bad}>Wrong!</Txt>
					<Verdict x={270} y={-70} ok={false} r={46} />
				</G>
				<G x={465} y={470} s={popAt(f, red)}>
					<rect x={-320} y={-130} width={640} height={260} rx={36} fill="white" stroke="#6A4C93" strokeWidth={7} />
					<Txt x={0} y={-76} size={46}>It learned:</Txt>
					<circle cx={-190} cy={26} r={52} fill={RIPE} />
					<Txt x={40} y={28} size={64}>red = ripe</Txt>
					<Txt x={0} y={96} size={42} fill={colors.bad} o={ez(f, not, not + 8)}>not “tomato”</Txt>
				</G>
			</Stage>
		);
	}
	const paper = cue('empty paper');
	const still = cue('It still');
	const two = cue('two baskets');
	const add = cue('Add a third') + 16;
	const name = cue('Nothing,');
	const train = cue('train again') + 6;
	const third = ez(f, name, name + 20);
	const done = f >= train + 26;
	const wide = ez(f, two + 14, two + 34);
	const m = path(f, [[0, 1100, 560], [add, TM.add.x + 60, TM.add.y - 6], [train, TM.train.x + 30, TM.train.y]]);
	const run = f >= train + 4 && !done;
	return (
		<Stage>
			<Shot id="tm-t2" k={lerp(1.6, 1, wide)} cx={lerp(1300, 850, wide)} cy={lerp(410, 320, wide)}>
				<TMScreen
					f={f}
					names={['Ripe', 'Not ripe']}
					counts={[60, 58]}
					train={run ? 'run' : f >= name && !done ? 'idle' : 'done'}
					prog={ez(f, train + 4, train + 26)}
					trainHot={f > train - 16 && f < train + 4 ? 1 : 0}
					third={third}
					addHot={f > add - 26 && f < name ? 1 : 0}
					preview={<rect x={-84} y={-66} width={168} height={132} fill="white" stroke={EDGE} strokeWidth={3} opacity={f >= paper ? 1 : 0.2} />}
					rows={done ? [{label: 'Ripe', pct: 1, color: RIPE}, {label: 'Not ripe', pct: 2, color: UNRIPE}, {label: 'Nothing', pct: 97, color: '#7C8894'}] : [{label: 'Ripe', pct: f >= still ? 28 : 50, color: RIPE}, {label: 'Not ripe', pct: f >= still ? 72 : 50, color: UNRIPE}]}
					grow={done ? ez(f, train + 26, train + 42) : f >= still ? ez(f, still, still + 14) : 1}
				/>
				{f >= add - 24 ? <Mouse x={m.x} y={m.y} f={f} at={[add, train]} s={1.2} /> : null}
			</Shot>
			<g opacity={1 - wide}>
				<rect width={930} height={640} rx={20} fill="#F7F2E8" opacity={1} />
				<G x={465} y={210} s={popAt(f, still) * 1.15}>
					<rect x={-320} y={-120} width={640} height={240} rx={36} fill="#FBE4E0" stroke={colors.bad} strokeWidth={8} />
					<rect x={-280} y={-60} width={130} height={110} fill="white" stroke={EDGE} strokeWidth={5} />
					<Txt x={64} y={-46} size={50}>Empty paper?</Txt>
					<Txt x={64} y={32} size={56} fill={BLUE}>Not ripe 72%</Txt>
				</G>
				<Pill x={465} y={460} s={popAt(f, two - 14)} size={56}>It only knows 2 baskets</Pill>
			</g>
			{done ? <Pill x={1440} y={250} s={popAt(f, train + 40)} size={48} bg={colors.good}>Nothing ✓</Pill> : null}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* SaveProject                                                          */
/* ------------------------------------------------------------------ */

const SaveProject: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '10-06/SaveProject', beat, beats);
	const open = cue('open the menu') + 20;
	const dl = cue('Download project') + 18;
	const next = cue('Next time');
	const of = cue('Open project from') + 14;
	const no = cue('No account');
	const m = path(f, [[0, 700, 420], [open, 54, 112], [dl, 480, TM.item(1).y + 10], [of, 480, TM.item(2).y + 10]]);
	const menu = f >= open + 4 ? 1 : 0;
	return (
		<Stage>
			<Shot id="tm-sp" k={lerp(1, 1.6, ez(f, 6, 28))} cx={520} cy={260}>
				<TMScreen f={f} names={['Ripe', 'Not ripe']} counts={[60, 58]} train="done" menu={menu} menuHot={f < open + 4 ? ez(f, open - 20, open - 10) : 0} itemHot={[0, f > dl - 14 && f < next ? 1 : 0, f > of - 18 ? 1 : 0]} preview={<Tomato s={0.8} />} rows={[{label: 'Ripe', pct: 97, color: RIPE}, {label: 'Not ripe', pct: 3, color: UNRIPE}]} />
				<Mouse x={m.x} y={m.y} f={f} at={[open, dl, of]} />
			</Shot>
			<G x={1360} y={f >= next ? 250 : 300} s={popAt(f, dl + 4)}>
				<rect x={-270} y={-150} width={540} height={300} rx={36} fill="white" stroke="#6A4C93" strokeWidth={8} />
				<Emo x={-150} y={-30} size={130}>💻</Emo>
				<g transform={`translate(110 ${lerp(-150, -30, ez(f, dl + 8, dl + 26))})`}>
					<path d="M-52 -66 H24 L52 -38 V66 H-52 Z" fill={GL} stroke={GB} strokeWidth={6} strokeLinejoin="round" />
					<Txt x={0} y={14} size={44} fill={GB}>.tm</Txt>
				</g>
				<Txt x={0} y={100} size={46}>{f >= of ? 'opened again' : 'saved on the laptop'}</Txt>
			</G>
			<Pill x={1360} y={500} s={popAt(f, no)} size={52} bg={colors.good}>No account needed</Pill>
		</Stage>
	);
};

/* ---------------- hook, try ---------------- */

const TomatoHook: Visual = ({beatFrame: f, beats}) => {
	const cue = hookCue(lessonJson, beats[0].dur);
	const ripe = cue('ripe tomatoes');
	const green = cue('green ones');
	const ex = cue('Just examples');
	return (
		<Stage w={760} h={460}>
			<rect width={760} height={460} rx={36} fill="#EADFF5" />
			<rect x={0} y={372} width={760} height={88} fill="#A9793F" />
			<g transform="translate(380 200)">
				<rect x={-190} y={-140} width={380} height={262} rx={18} fill="#3A4450" />
				<rect x={-172} y={-120} width={344} height={222} rx={6} fill="#F6F9FF" />
				<circle cx={0} cy={-130} r={5} fill="#9BF0A8" />
				<path d="M-190 122 H190 L236 172 H-236 Z" fill="#9AA5B1" />
				{f < ripe ? <Txt x={0} y={-10} size={130} fill={BLUE}>?</Txt> : (
					<>
						<Tomato x={-84} y={-44} s={0.72 * popAt(f, ripe)} />
						<Txt x={-84} y={52} size={40} fill={RIPE}>Ripe</Txt>
						<Tomato x={84} y={-44} s={0.72 * popAt(f, green)} ripe={0} />
						<Txt x={84} y={52} size={40} fill={UNRIPE} o={ez(f, green, green + 8)}>Green</Txt>
					</>
				)}
			</g>
			<Tomato x={86} y={330} s={1.0 * popAt(f, 6)} />
			<Tomato x={676} y={330} s={1.0 * popAt(f, 12)} ripe={0} />
			{Array.from({length: 6}, (_, i) => <Thumb key={i} x={150 + i * 92} y={420} ripe={i % 2} i={i} s={popAt(f, ex + i * 3)} />)}
		</Stage>
	);
};

const ScoreTry: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = tryCue(lessonJson, beats[0].dur);
	const items = [
		{t: 'Ripe', at: cue('a new ripe'), n: <Tomato s={0.62} />},
		{t: 'Green', at: cue('a new green'), n: <Tomato s={0.62} ripe={0} />},
		{t: 'Half-ripe', at: cue('a half-ripe'), n: <Tomato s={0.62} ripe={0.5} />},
		{t: 'Paper', at: cue('and empty'), n: <rect x={-44} y={-34} width={88} height={70} fill="white" stroke={GREY} strokeWidth={5} />},
	];
	return (
		<Stage w={1000} h={300}>
			<Txt x={0} y={226} size={40} anchor="start" fill={colors.muted}>Right?</Txt>
			{items.map((it, i) => (
				<G key={it.t} x={250 + i * 204} y={0} s={popAt(f, 24 + i * 5)}>
					<rect x={-94} y={4} width={188} height={160} rx={18} fill={f >= it.at && f < it.at + 40 ? '#FCE9A8' : 'white'} stroke={topic.accent} strokeWidth={5} />
					<g transform="translate(0 62)">{it.n}</g>
					<Txt x={0} y={138} size={36}>{it.t}</Txt>
					<rect x={-94} y={176} width={188} height={96} rx={18} fill="white" stroke={colors.line} strokeWidth={5} strokeDasharray="12 9" />
					<Txt x={0} y={225} size={46} fill="#B5AE9F">✓ / ✗</Txt>
				</G>
			))}
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {OpenSite, ThreeParts, NameClasses, AddWebcam, AddUpload, EqualCounts, TrainModel, TestNew, TrickIt, SaveProject, TomatoHook, ScoreTry};
