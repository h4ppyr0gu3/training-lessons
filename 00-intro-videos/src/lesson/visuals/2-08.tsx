import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {clamp, clock, ease, Keycap, tap} from './1-05';

/* ================================================================== */
/* 2-08 Meet the terminal. Exports a terminal kit for other lessons.  */
/* ================================================================== */

export const OUT = '#8EC5FF';
export const PROMPT = '#7FD18B';
export const YELLOW = '#FCE9A8';
/** Width of one letter of the mono font, as a part of the font size. */
export const CW = 0.557;

/** Clocks for pictures: frame at which fraction `f` of the narration is reached. */
export const hookClock = (dur: number) => (f: number) => 20 + f * Math.max(40, dur - 65);
export const tryClock = (dur: number, seconds = 10) => (f: number) => 15 + f * Math.max(40, dur - 50 - seconds * 30);

/* ---------------- terminal text engine ---------------- */

export type TermItem = {
	/** Text before the typed part: a prompt, or a question the program asks. */
	p: string;
	pc?: string;
	/** What the person types. */
	cmd: string;
	/** Frame typing starts. Leave out: already done. Infinity: still waiting. */
	at?: number;
	/** Frames per typed character. */
	cpf?: number;
	/** Custom typing (e.g. Tab completion): text shown at frame f. Needs enterAt. */
	typed?: (f: number) => string;
	enterAt?: number;
	out?: {t: React.ReactNode; c?: string}[];
	cc?: string;
};

export const enterFrame = (it: TermItem) =>
	it.at === undefined ? -1000 : it.enterAt ?? it.at + it.cmd.length * (it.cpf ?? 2.4) + 9;

/** Lines of a terminal: each item shows once the one before it is finished. */
export const TermBody: React.FC<{items: TermItem[]; f: number; fs: number; lines: number; cmdColor?: string; outColor?: string; caretColor?: string}> = ({
	items,
	f,
	fs,
	lines,
	cmdColor = '#E8EDE9',
	outColor = OUT,
	caretColor = '#E8EDE9',
}) => {
	const rows: React.ReactNode[] = [];
	for (let i = 0; i < items.length; i++) {
		const it = items[i];
		const prev = i > 0 ? enterFrame(items[i - 1]) + 7 : -1000;
		if (f < prev) break;
		const ent = enterFrame(it);
		const done = f >= ent;
		const txt = done
			? it.cmd
			: it.typed
				? it.typed(f)
				: it.at === undefined || it.at === Infinity || f < it.at
					? ''
					: it.cmd.slice(0, Math.floor((f - it.at) / (it.cpf ?? 2.4)) + 1);
		rows.push(
			<div key={`c${i}`} style={{whiteSpace: 'pre', color: it.cc ?? cmdColor}}>
				<span style={{color: it.pc ?? PROMPT}}>{it.p}</span>
				{txt}
				{!done && Math.floor(f / 14) % 2 === 0 ? <span style={{background: caretColor, display: 'inline-block', width: fs * CW, height: fs * 1.0, verticalAlign: '-18%'}} /> : null}
			</div>,
		);
		if (f >= ent + 6)
			it.out?.forEach((o, j) =>
				rows.push(
					<div key={`o${i}-${j}`} style={{whiteSpace: 'pre', color: o.c ?? outColor}}>
						{o.t}
					</div>,
				),
			);
	}
	return <div style={{fontFamily: mono, fontSize: fs, lineHeight: 1.3}}>{rows.slice(-lines)}</div>;
};

export const TERM_BAR = 54;
export const Term: React.FC<{
	x?: number;
	y?: number;
	w: number;
	h: number;
	items: TermItem[];
	f: number;
	fs?: number;
	lines: number;
	corner?: string;
	scale?: number;
	children?: React.ReactNode;
}> = ({x = 0, y = 0, w, h, items, f, fs = 40, lines, corner, scale = 1, children}) => (
	<div
		style={{
			position: 'absolute',
			left: x,
			top: y,
			width: w,
			height: h,
			background: '#1E2420',
			borderRadius: 22,
			overflow: 'hidden',
			boxShadow: '0 12px 0 rgba(0,0,0,0.08)',
			transform: `scale(${scale})`,
		}}
	>
		<div style={{height: TERM_BAR, display: 'flex', gap: 12, padding: '0 24px', background: '#2C3430', alignItems: 'center', boxSizing: 'border-box'}}>
			{['#E5534B', '#E2B93B', '#57AB5A'].map((c) => (
				<div key={c} style={{width: 20, height: 20, borderRadius: 10, background: c}} />
			))}
			<div style={{color: '#D5DCD7', fontSize: 34, marginLeft: 12, flex: 1}}>Terminal</div>
			{corner ? (
				<div style={{color: '#D5DCD7', fontSize: 34, fontFamily: mono, whiteSpace: 'pre'}}>
					<span style={{color: '#E2B93B'}}>Windows: </span>
					{corner}
				</div>
			) : null}
		</div>
		<div style={{padding: '14px 28px'}}>
			<TermBody items={items} f={f} fs={fs} lines={lines} />
		</div>
		{children}
	</div>
);

/** An Enter key that dips each time a command is sent. */
export const EnterKey: React.FC<{items: TermItem[]; f: number; x: number; y: number; size?: number}> = ({items, f, x, y, size = 92}) => {
	const hits = items.map(enterFrame).filter((e) => e > -1000 && Number.isFinite(e));
	const near = Math.max(0, ...hits.map((e) => interpolate(f, [e - 16, e - 8, e + 14, e + 24], [0, 1, 1, 0], clamp)));
	const down = Math.max(0, ...hits.map((e) => tap(f, e - 4, 6)));
	if (near <= 0) return null;
	return (
		<div style={{position: 'absolute', left: x, top: y, opacity: near, zIndex: 20}}>
			<Keycap label="Enter ⏎" size={size} w={size * 2.1} down={down} style={{fontSize: size * 0.38}} />
		</div>
	);
};

export const Cross: React.FC<{x: number; y: number; size: number; s: number}> = ({x, y, size, s}) => (
	<svg
		width={size}
		height={size}
		viewBox="0 0 100 100"
		style={{position: 'absolute', left: x, top: y, transform: `scale(${s})`, opacity: s > 0.02 ? 1 : 0, zIndex: 30}}
	>
		<path d="M14,14 L86,86 M86,14 L14,86" stroke="white" strokeWidth={26} strokeLinecap="round" />
		<path d="M14,14 L86,86 M86,14 L14,86" stroke={colors.bad} strokeWidth={17} strokeLinecap="round" />
	</svg>
);

/* ---------------- the folder picture ---------------- */

const FOLDERS = ['Desktop', 'Documents', 'Downloads', 'Music', 'Pictures', 'Public', 'Videos'];
const SLOT = 190;
const slotX = (i: number) => 30 + i * (SLOT + 17);

const Pin: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
	const topic = useTopic();
	return (
		<div style={{position: 'absolute', left: x - 170, top: y, width: 340, textAlign: 'center', transform: `scale(${s})`, zIndex: 10}}>
			<span
				style={{
					display: 'inline-block',
					background: topic.accent,
					color: 'white',
					fontWeight: 800,
					fontSize: 34,
					padding: '4px 18px',
					borderRadius: 30,
					whiteSpace: 'nowrap',
				}}
			>
				📍 You are here
			</span>
		</div>
	);
};

const Room: React.FC<{
	y: number;
	h: number;
	inside: number;
	folder: (i: number) => number;
	hot?: (i: number) => number;
	drop?: number;
	pinS?: number;
	pinY?: number;
}> = ({y, h, inside, folder, hot = () => 0, drop = 0, pinS = 1, pinY = 0}) => {
	const topic = useTopic();
	const px = interpolate(inside, [0, 1], [850, slotX(7) + SLOT / 2 - 30]);
	return (
		<div style={{position: 'absolute', left: 0, top: y, width: 1700, height: h}}>
			<div
				style={{
					position: 'absolute',
					inset: 0,
					boxSizing: 'border-box',
					borderRadius: 26,
					border: `6px solid ${inside > 0.5 ? '#C9BFA9' : topic.accent}`,
					background: inside > 0.5 ? '#FBF8F1' : 'white',
				}}
			/>
			<div style={{position: 'absolute', left: 28, top: 14, fontSize: 42, fontWeight: 800}}>
				🏠 amina <span style={{fontFamily: mono, fontWeight: 400, color: colors.muted, fontSize: 36}}>/home/amina</span>
			</div>
			{[...FOLDERS, 'programs'].map((n, i) => {
				const isP = i === 7;
				const s = isP ? (drop > 0 ? 1 : 0) : folder(i);
				if (s <= 0.01) return null;
				const g = isP ? Math.max(hot(7), inside) : hot(i);
				return (
					<div
						key={n}
						style={{
							position: 'absolute',
							left: slotX(i),
							top: h - 196 - (isP ? (1 - drop) * 330 : 0),
							width: SLOT,
							height: 176,
							boxSizing: 'border-box',
							borderRadius: 20,
							border: `5px solid ${g > 0.1 ? topic.accent : 'transparent'}`,
							background: g > 0.1 ? topic.soft : 'transparent',
							textAlign: 'center',
							transform: `scale(${s * (1 + 0.04 * g)})`,
							opacity: isP ? Math.min(1, drop * 3) : 1 - inside * 0.5,
						}}
					>
						<div style={{fontSize: 92, lineHeight: 1.15}}>{isP && inside > 0.5 ? '📂' : '📁'}</div>
						<div style={{fontSize: 34, fontWeight: 700, lineHeight: 1.3}}>{n}</div>
					</div>
				);
			})}
			<Pin x={px} y={(inside > 0 ? interpolate(inside, [0, 1], [18, h - 252]) : 18) - Math.sin(inside * Math.PI) * 30 + pinY} s={pinS} />
		</div>
	);
};

/* ---------------- TermRooms: main demo, 5 beats ---------------- */

const P = 'amina@laptop3:~$ ';
const P2 = 'amina@laptop3:~/programs$ ';
const LS1 = 'Desktop  Documents  Downloads  Music  Pictures  Public  Videos';

export const TermRooms: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = clock(beats, beat);
	const pwd: TermItem = {p: P, cmd: 'pwd', out: [{t: '/home/amina'}]};
	const ls: TermItem = {p: P, cmd: 'ls', out: [{t: LS1}]};
	const mk: TermItem = {p: P, cmd: 'mkdir programs'};
	const ls2: TermItem = {
		p: P,
		cmd: 'ls',
		out: [
			{
				t: (
					<>
						Desktop{'  '}Documents{'  '}Downloads{'  '}Music{'  '}Pictures{'  '}
						<span style={{background: YELLOW, color: '#1E2420'}}>programs</span>
						{'  '}Public{'  '}Videos
					</>
				),
			},
		],
	};
	const idle = (p = P): TermItem => ({p, cmd: '', at: Infinity});
	let items: TermItem[] = [idle()];
	if (beat === 1) items = [{...pwd, at: at(0.03), enterAt: at(0.16)}, idle()];
	if (beat === 2) items = [pwd, {...ls, at: at(0.01), enterAt: at(0.08)}, idle()];
	if (beat === 3) items = [pwd, ls, {...mk, at: at(0.02), cpf: 2, enterAt: at(0.3)}, {...ls2, at: at(0.64), enterAt: at(0.74)}, idle()];
	if (beat === 4)
		items = [
			mk,
			ls2,
			{p: P, cmd: 'cd programs', at: at(0.01), enterAt: at(0.15)},
			{p: P2, cmd: 'cd ..', at: at(0.52), cpf: 7, enterAt: at(0.68)},
			idle(),
		];
	const big = beat === 0 ? 1 : beat === 1 ? 1 - ease(f, 0, 12) : 0;
	const fs = 40 + 24 * big;
	const inP = beat === 4 ? ease(f, at(0.17), at(0.3)) - ease(f, at(0.7), at(0.84)) : 0;
	const corner = beat === 4 && f > at(0.17) && f < at(0.7) ? 'PS C:\\Users\\Amina\\programs>' : 'PS C:\\Users\\Amina>';

	const TH = 290;
	const flow = beat === 0 ? interpolate(f, [at(0.13), at(0.17), at(0.4), at(0.43)], [0, 1, 1, 0], clamp) : 0;
	const pr = beat === 0 ? appear(f, at(0.42)) : 0;
	const rdy = beat === 0 ? appear(f, at(0.64)) : 0;
	const hm = beat === 0 ? appear(f, at(0.74)) : 0;
	const step = (a: number) => (f >= at(a) ? pop(f, fps, at(a)) : 0);
	const promptW = P.trim().length * 64 * CW;
	const tildeX = 28 + 14.5 * 64 * CW;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<Term w={1700} h={TH} items={items} f={f} fs={fs} lines={4} corner={corner} scale={beat === 0 ? 0.6 + 0.4 * pop(f, fps, 2) : 1}>
				{pr > 0 ? (
					<>
						<div style={{position: 'absolute', left: 28, top: 158, width: promptW * pr, height: 8, borderRadius: 4, background: YELLOW}} />
						<div style={{position: 'absolute', left: 28, top: 178, fontSize: 48, fontWeight: 800, color: YELLOW, opacity: pr, whiteSpace: 'nowrap'}}>
							the prompt
							<span style={{opacity: rdy}}> = “I am ready”</span>
						</div>
					</>
				) : null}
				{hm > 0 ? (
					<div
						style={{
							position: 'absolute',
							left: tildeX - 26,
							top: 76,
							width: 52,
							height: 72,
							boxSizing: 'border-box',
							border: '6px solid #FFB454',
							borderRadius: 14,
							opacity: hm,
							transform: `scale(${1 + Math.sin(f / 6) * 0.06})`,
						}}
					/>
				) : null}
				{hm > 0 ? (
					<div style={{position: 'absolute', left: 690, top: 82, fontSize: 48, fontWeight: 800, color: '#FFB454', opacity: hm, whiteSpace: 'nowrap'}}>
						← <span style={{fontFamily: mono}}>~</span> = home folder
					</div>
				) : null}
				<EnterKey items={items} f={f} x={1450} y={beat === 4 && f > at(0.45) ? 172 : 70} />
				{beat === 2 ? (
					<div style={{position: 'absolute', right: 30, bottom: 26, fontSize: 38, fontWeight: 700, color: '#1E2420', background: YELLOW, padding: '6px 20px', borderRadius: 14, opacity: appear(f, at(0.84))}}>
						Windows: <span style={{fontFamily: mono}}>dir</span> = same job
					</div>
				) : null}
			</Term>
			{flow > 0 ? (
				<div style={{position: 'absolute', left: 0, right: 0, top: 350, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 34, opacity: flow}}>
					{[
						{a: 0.15, e: '⌨️', t: 'You type'},
						{a: 0.22, e: '', t: 'press Enter'},
						{a: 0.28, e: '💬', t: 'It answers in words'},
					].map((c, i) => (
						<React.Fragment key={i}>
							{i ? <div style={{fontSize: 80, fontWeight: 800, color: topic.accent, transform: `scale(${step(c.a)})`}}>→</div> : null}
							<div style={{width: 420, height: 240, background: 'white', borderRadius: 28, border: `5px solid ${topic.accent}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${step(c.a)})`}}>
								{c.e ? <div style={{fontSize: 100, lineHeight: 1.2}}>{c.e}</div> : <Keycap label="Enter ⏎" size={104} w={230} down={tap(f, at(0.24), 8)} style={{fontSize: 42, marginBottom: 18}} />}
								<div style={{fontSize: 42, fontWeight: 800}}>{c.t}</div>
							</div>
						</React.Fragment>
					))}
				</div>
			) : null}
			{beat > 0 || hm > 0 ? (
				<div style={{opacity: beat === 0 ? hm : 1}}>
					<Room
						y={320}
						h={310}
						inside={inP}
						folder={(i) => (beat > 2 ? 1 : beat === 2 ? pop(f, fps, at(0.12) + i * 4) : 0)}
						hot={(i) => {
							if (beat === 2) {
								const a = [0.34, 0.39, -1, -1, 0.45][i];
								return a && a > 0 && f >= at(a) && f < at(0.62) ? 1 : 0;
							}
							if (beat === 3 && i === 7) return 1;
							return 0;
						}}
						drop={beat === 3 ? pop(f, fps, at(0.32)) : beat > 3 ? 1 : 0}
						pinS={beat === 0 ? pop(f, fps, at(0.78)) : beat === 1 ? 1 + 0.12 * Math.sin(ease(f, at(0.72), at(0.95)) * Math.PI) : 1}
					/>
					{beat === 1 ? (
						<>
							<div style={{position: 'absolute', left: 0, width: 1700, top: 440, textAlign: 'center', fontSize: 76, fontWeight: 600, opacity: interpolate(f, [at(0.19), at(0.23), at(0.4), at(0.43)], [0, 1, 1, 0], clamp)}}>
								{['print ', 'working ', 'directory'].map((w) => (
									<span key={w}>
										<b style={{color: topic.accent, fontWeight: 800}}>{w[0]}</b>
										{w.slice(1)}
									</span>
								))}
							</div>
							<div style={{position: 'absolute', left: 0, width: 1700, top: 440, textAlign: 'center', fontSize: 76, fontWeight: 800, opacity: interpolate(f, [at(0.44), at(0.48), at(0.67), at(0.71)], [0, 1, 1, 0], clamp)}}>
								Which folder am I in?
							</div>
						</>
					) : null}
					{beat < 2 ? (
						<div style={{position: 'absolute', left: 0, width: 1700, top: 440, textAlign: 'center', fontSize: 84, fontWeight: 800, fontFamily: beat === 1 ? mono : undefined, color: BROWN_DARK, opacity: beat === 1 ? appear(f, at(0.72)) : hm}}>
							{beat === 1 ? '/home/amina' : 'home folder'}
						</div>
					) : null}
				</div>
			) : null}
		</div>
	);
};
const BROWN_DARK = '#7A4B1E';

/* ---------------- SafetyRules ---------------- */

export const SafetyRules: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = clock(beats, beat);
	const p = (a: number) => (f >= at(a) ? pop(f, fps, at(a)) : 0);
	if (beat === 0) {
		const pull = ease(f, at(0.3), at(0.45)) * (1 - ease(f, at(0.47), at(0.58)));
		return (
			<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
				<div style={{position: 'absolute', left: 60, top: 10, width: 720, height: 610, borderRadius: 50, background: '#E9E0D2', border: '14px solid #2F3A34', boxSizing: 'border-box', overflow: 'hidden'}}>
					<div style={{background: '#1B6F5C', color: 'white', fontSize: 40, fontWeight: 700, padding: '18px 28px'}}>👤 Unknown number</div>
				</div>
				<div
					style={{
						position: 'absolute',
						left: 110 + pull * 480,
						top: 170,
						width: 580,
						background: 'white',
						borderRadius: '8px 30px 30px 30px',
						padding: '26px 32px',
						boxSizing: 'border-box',
						boxShadow: '0 8px 0 rgba(0,0,0,0.1)',
						transform: `scale(${p(0.05)}) rotate(${pull * 3}deg)`,
						transformOrigin: 'left top',
						zIndex: 5,
					}}
				>
					<div style={{fontSize: 48, fontWeight: 800, lineHeight: 1.25}}>🎁 Paste this for free data!</div>
					<div style={{marginTop: 20, background: '#1E2420', borderRadius: 14, padding: '18px 22px', fontFamily: mono, fontSize: 42, color: OUT}}>
						?????? ??? ????
					</div>
				</div>
				<Term x={960} y={90} w={700} h={400} items={[{p: '$ ', cmd: '', at: Infinity}]} f={f} fs={56} lines={3} />
				<Cross x={750} y={190} size={270} s={p(0.46)} />
				<div style={{position: 'absolute', left: 1010, top: 520, width: 600, textAlign: 'center', fontSize: 76, fontWeight: 800, color: colors.bad, transform: `scale(${p(0.62)}) rotate(-3deg)`}}>
					It is a trick!
				</div>
			</div>
		);
	}
	const gone = ease(f, at(0.3), at(0.45));
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			{['rm', 'del'].map((k, i) => (
				<div key={k} style={{position: 'absolute', left: 60 + i * 310, top: 90, transform: `scale(${p(0.02 + i * 0.05)})`}}>
					<Keycap label={k} size={230} w={260} style={{fontFamily: mono, fontSize: 110}} />
					<Cross x={175} y={-45} size={120} s={p(0.21 + i * 0.05)} />
					<div style={{textAlign: 'center', fontSize: 38, fontWeight: 700, color: colors.muted, marginTop: 34}}>{i ? 'Windows' : 'Linux'}</div>
				</div>
			))}
			<div style={{position: 'absolute', left: 780, top: 90, width: 340, textAlign: 'center'}}>
				<div style={{fontSize: 190, lineHeight: 1.2, opacity: 1 - gone, transform: `scale(${1 - gone * 0.6}) rotate(${gone * 40}deg)`}}>📄</div>
				<div style={{fontSize: 52, fontWeight: 800, color: colors.bad, opacity: appear(f, at(0.34)), marginTop: 34}}>gone for ever</div>
			</div>
			{gone > 0.5 ? <div style={{position: 'absolute', left: 850, top: 150, width: 200, height: 160, border: `6px dashed ${colors.bad}`, borderRadius: 20, boxSizing: 'border-box', opacity: appear(f, at(0.4))}} /> : null}
			<div style={{position: 'absolute', left: 1230, top: 90, width: 400, textAlign: 'center', transform: `scale(${p(0.47)})`}}>
				<div style={{fontSize: 190, lineHeight: 1.2, opacity: 0.45}}>🗑️</div>
				<div style={{fontSize: 52, fontWeight: 800, marginTop: 34}}>no recycle bin</div>
				<Cross x={105} y={25} size={190} s={p(0.55)} />
			</div>
			<div
				style={{
					position: 'absolute',
					left: 300,
					right: 300,
					top: 500,
					background: colors.bad,
					color: 'white',
					borderRadius: 26,
					fontSize: 62,
					fontWeight: 800,
					padding: '18px 0',
					textAlign: 'center',
					transform: `scale(${p(0.72)})`,
				}}
			>
				Not used in our class
			</div>
		</div>
	);
};

/* ---------------- TryAnswer ---------------- */

export const TryAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = clock(beats, beat);
	const items: TermItem[] = [
		{p: P, cmd: 'pwd', at: at(0.02), enterAt: at(0.12), out: [{t: '/home/amina'}]},
		{p: P, cmd: 'mkdir programs', at: at(0.15), cpf: 1.1, enterAt: at(0.22)},
		{p: P, cmd: 'cd programs', at: at(0.25), cpf: 1.1, enterAt: at(0.31)},
		{p: P2, cmd: 'pwd', at: at(0.34), enterAt: at(0.38), out: [{t: <span style={{background: f > at(0.42) ? YELLOW : undefined, color: f > at(0.42) ? '#1E2420' : OUT}}>/home/amina/programs</span>}]},
		{p: P2, cmd: '', at: Infinity},
	];
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<Term w={1700} h={500} items={items} f={f} fs={46} lines={7} corner="C:\Users\Amina\programs">
				<EnterKey items={items} f={f} x={1450} y={76} />
			</Term>
			<div style={{position: 'absolute', left: 60, right: 60, top: 526, display: 'flex', gap: 34, justifyContent: 'center', alignItems: 'center', background: 'white', border: `5px solid ${colors.good}`, borderRadius: 26, padding: '12px 30px', boxSizing: 'border-box', transform: `scale(${f >= at(0.69) ? pop(f, fps, at(0.69)) : 0})`}}>
				<span style={{fontFamily: mono, fontSize: 50, color: colors.bad}}>File exists</span>
				<span style={{fontSize: 50, fontWeight: 800}}>? You made it before. Fine, carry on.</span>
				<span style={{fontSize: 60, fontWeight: 800, color: colors.good}}>✓</span>
			</div>
		</div>
	);
};

/* ---------------- pictures ---------------- */

/** Hook: tap an app, or dial a code; both show the same screen. */
export const TapOrDial: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = hookClock(beats[0].dur);
	const same = appear(f, at(0.66));
	const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
	const hits: [string, number][] = [['*', 0.51], ['5', 0.55], ['8', 0.575], ['0', 0.6], ['#', 0.63]];
	const n = hits.filter((h) => f >= at(h[1])).length;
	const cur = hits.map((h) => tap(f, at(h[1]), 4));
	const Phone: React.FC<{x: number; d: number; children: React.ReactNode}> = ({x, d, children}) => (
		<div style={{position: 'absolute', left: x, top: 0, width: 300, height: 450, boxSizing: 'border-box', borderRadius: 40, border: '12px solid #2F3A34', background: 'white', overflow: 'hidden', transform: `scale(${pop(f, fps, d)})`}}>
			{children}
			<div style={{position: 'absolute', inset: 0, background: topic.soft, opacity: same, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
				<div style={{fontSize: 90}}>💰</div>
				<div style={{fontSize: 38, fontWeight: 800}}>Your balance</div>
				<div style={{fontSize: 60, fontWeight: 800, color: '#1F5FA8', letterSpacing: 6}}>• • • •</div>
			</div>
		</div>
	);
	const press = tap(f, at(0.32), 8);
	return (
		<>
			<Phone x={30} d={6}>
				<div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, padding: 22}}>
					{['📷', '🎵', '💬', '💰', '🗺️', '⏰'].map((e, i) => (
						<div key={e} style={{height: 112, borderRadius: 26, background: i === 3 ? topic.soft : '#F1ECE1', border: i === 3 ? `5px solid ${topic.accent}` : '5px solid transparent', boxSizing: 'border-box', fontSize: 58, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: i === 3 ? `scale(${1 - press * 0.12})` : undefined}}>
							{e}
						</div>
					))}
				</div>
			</Phone>
			<div style={{position: 'absolute', left: interpolate(ease(f, at(0.22), at(0.31)), [0, 1], [270, 222]), top: interpolate(ease(f, at(0.22), at(0.31)), [0, 1], [400, 212]) + press * 6, fontSize: 90, opacity: 1 - same}}>👆🏾</div>
			<Phone x={430} d={14}>
				<div style={{height: 74, fontFamily: mono, fontSize: 48, fontWeight: 700, textAlign: 'center', lineHeight: '74px', color: '#1F5FA8', letterSpacing: 6}}>
					{['*', '•', '•', '•', '#'].slice(0, n).join('')}
				</div>
				<div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, padding: '4px 16px'}}>
					{keys.map((k) => {
						const h = Math.max(0, ...hits.map((x, i) => (x[0] === k ? cur[i] : 0)));
						return (
							<div key={k} style={{height: 74, borderRadius: 18, background: h > 0.3 ? topic.accent : '#F1ECE1', color: h > 0.3 ? 'white' : colors.ink, fontSize: 42, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
								{k}
							</div>
						);
					})}
				</div>
			</Phone>
			<div style={{position: 'absolute', left: 332, top: 170, width: 96, textAlign: 'center', fontSize: 96, fontWeight: 800, color: colors.good, opacity: same}}>=</div>
		</>
	);
};

/** Try: how to open a terminal on Windows and on Linux. */
export const OpenKeys: Visual = ({beatFrame: f, beats}) => {
	const at = tryClock(beats[0].dur);
	const topic = useTopic();
	const row = (y: number, a: number, name: string, body: React.ReactNode) => (
		<div style={{position: 'absolute', left: 0, top: y, height: 124, width: 960, boxSizing: 'border-box', padding: '0 24px', display: 'flex', alignItems: 'center', gap: 18, borderRadius: 22, background: 'white', border: `4px solid ${f >= at(a) && f < at(a + 0.25) ? topic.accent : colors.line}`}}>
			<div style={{width: 170, fontSize: 38, fontWeight: 800}}>{name}</div>
			{body}
		</div>
	);
	const plus = <span style={{fontSize: 44, fontWeight: 800}}>+</span>;
	const arr = <span style={{fontSize: 44, fontWeight: 800, color: topic.accent}}>→</span>;
	return (
		<>
			{row(0, 0.17, 'Windows', (
				<>
					<Keycap label="⊞" size={76} down={tap(f, at(0.27))} />
					{arr}
					<div style={{fontFamily: mono, fontSize: 42, background: '#F1ECE1', borderRadius: 12, padding: '0 18px', width: 230, height: 70, lineHeight: '66px', boxSizing: 'border-box'}}>
						{'terminal'.slice(0, Math.max(0, Math.floor((f - at(0.31)) / 2.5)))}
					</div>
					{arr}
					<Keycap label="Enter" size={76} w={140} down={tap(f, at(0.4))} style={{fontSize: 34}} />
				</>
			))}
			{row(144, 0.43, 'Linux', (
				<>
					<Keycap label="Ctrl" size={76} w={110} down={tap(f, at(0.51), 30)} style={{fontSize: 34}} />
					{plus}
					<Keycap label="Alt" size={76} w={100} down={tap(f, at(0.54), 24)} style={{fontSize: 34}} />
					{plus}
					<Keycap label="T" size={76} down={tap(f, at(0.57), 10)} />
				</>
			))}
		</>
	);
};

/** Quiz: the pin waits in programs, and walks out after the answer. */
export const QuizRoom: Visual = ({beatFrame: f, beats}) => {
	const d = beats[0].dur;
	return (
		<div style={{position: 'absolute', left: 0, top: -30, width: 1700, height: 270}}>
			<Room y={0} h={270} inside={1 - ease(f, d * 0.78, d * 0.84)} folder={() => 1} drop={1} />
		</div>
	);
};

export const visuals = {TermRooms, SafetyRules, TryAnswer, TapOrDial, OpenKeys, QuizRoom};
