import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, clamp, clock, ease, Keycap, tap} from './1-05';
import {Cross, hookClock, tryClock} from './2-08';

/* ================================================================== */
/* 2-10 Variables and types. Exports a small kit: Slip (text),        */
/* Num (number), VariableJar, TypeBox, Machine, CodePanel, Shell.     */
/* ================================================================== */

export const BROWN = '#7A4B1E';

/** Paper slip: a string. Pass the text with its quotes. */
export const Slip: React.FC<{t: string; size?: number; style?: React.CSSProperties}> = ({t, size = 70, style}) => (
	<div
		style={{
			display: 'inline-block',
			background: '#FFFDF4',
			border: `4px solid ${BROWN}`,
			borderRadius: `6px ${size * 0.35}px 6px 6px`,
			color: BROWN,
			fontFamily: mono,
			fontWeight: 700,
			fontSize: size,
			lineHeight: 1,
			padding: `${size * 0.26}px ${size * 0.34}px`,
			boxShadow: '0 7px 0 rgba(122,75,30,0.18)',
			whiteSpace: 'pre',
			...style,
		}}
	>
		{t}
	</div>
);

/** A real number: blue, round. */
export const Num: React.FC<{t: string; size?: number; style?: React.CSSProperties}> = ({t, size = 70, style}) => (
	<div
		style={{
			display: 'inline-block',
			background: '#E3EEFA',
			border: `4px solid ${BLUE}`,
			borderRadius: size,
			color: BLUE,
			fontFamily: mono,
			fontWeight: 700,
			fontSize: size,
			lineHeight: 1,
			padding: `${size * 0.26}px ${size * 0.45}px`,
			boxShadow: '0 7px 0 rgba(31,95,168,0.18)',
			whiteSpace: 'pre',
			...style,
		}}
	>
		{t}
	</div>
);

/** Puts its child centred on x, y. */
export const At: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; z?: number; children: React.ReactNode}> = ({x, y, s = 1, r = 0, o = 1, z, children}) => (
	<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s}) rotate(${r}deg)`, opacity: s < 0.01 ? 0 : o, zIndex: z, whiteSpace: 'nowrap'}}>{children}</div>
);

/** Labelled glass jar, w x 1.2w, top-left at x, y. Put the content in as children (centred). */
export const VariableJar: React.FC<{x: number; y: number; w: number; label: string; labelS?: number; s?: number; children?: React.ReactNode}> = ({x, y, w, label, labelS = 1, s = 1, children}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: w * 1.2, transform: `scale(${s})`, opacity: s < 0.01 ? 0 : 1}}>
		<svg width={w} height={w * 1.2} viewBox="0 0 200 240" style={{position: 'absolute', inset: 0}}>
			<rect x="38" y="6" width="124" height="26" rx="10" fill="#D8B98A" stroke={BROWN} strokeWidth="5" />
			<path d="M46,32 L154,32 Q156,50 176,62 Q190,70 190,90 L190,206 Q190,234 162,234 L38,234 Q10,234 10,206 L10,90 Q10,70 24,62 Q44,50 46,32 Z" fill="rgba(210,230,240,0.55)" stroke="#7F98A6" strokeWidth="6" />
			<path d="M28,92 L28,150" stroke="white" strokeWidth="9" strokeLinecap="round" />
		</svg>
		<div style={{position: 'absolute', left: 0, right: 0, top: w * 0.33, height: w * 0.42, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
		<div style={{position: 'absolute', left: 0, right: 0, bottom: w * 0.09, textAlign: 'center', transform: `scale(${labelS})`}}>
			<span style={{background: 'white', border: `4px solid ${BROWN}`, borderRadius: 10, padding: `${w * 0.015}px ${w * 0.07}px`, fontFamily: mono, fontWeight: 700, fontSize: Math.max(34, w * 0.17), color: colors.ink, whiteSpace: 'pre'}}>{label}</span>
		</div>
	</div>
);

/* ---------------- the four type boxes ---------------- */

export type Kind = 'str' | 'int' | 'float' | 'bool';
const KINDS: Record<Kind, {word: string; color: string; bg: string; hint: string}> = {
	str: {word: 'string', color: BROWN, bg: '#F8EBDC', hint: 'text'},
	int: {word: 'integer', color: BLUE, bg: '#E3EEFA', hint: 'whole number'},
	float: {word: 'float', color: '#1D7A7A', bg: '#DDF1F0', hint: 'has a dot'},
	bool: {word: 'boolean', color: '#7A3E8E', bg: '#F1E4F5', hint: 'True or False'},
};
export const kindColor = (k: Kind) => KINDS[k].color;

const KindIcon: React.FC<{k: Kind; size: number}> = ({k, size}) => {
	if (k === 'str') return <span style={{fontSize: size}}>💬</span>;
	if (k === 'int') return <span style={{fontSize: size}}>🥭</span>;
	if (k === 'float')
		return (
			<span style={{display: 'inline-flex', gap: size * 0.12, fontSize: size}}>
				<span>🥭</span>
				<span style={{width: size * 0.62, overflow: 'hidden', display: 'inline-block', borderRight: `4px dashed ${colors.bad}`}}>🥭</span>
			</span>
		);
	return (
		<span style={{fontSize: size * 0.95, fontWeight: 800}}>
			<span style={{color: colors.good}}>✓</span> <span style={{color: colors.bad}}>✗</span>
		</span>
	);
};

export const TypeBox: React.FC<{k: Kind; x: number; y: number; w: number; h: number; s?: number; glow?: number; bad?: number}> = ({k, x, y, w, h, s = 1, glow = 0, bad = 0}) => {
	const K = KINDS[k];
	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: y,
				width: w,
				height: h,
				boxSizing: 'border-box',
				background: bad > 0.05 ? '#F9DEDA' : K.bg,
				border: `${6 + 4 * Math.max(glow, bad)}px solid ${bad > 0.05 ? colors.bad : K.color}`,
				borderRadius: 26,
				textAlign: 'center',
				transform: `scale(${s})`,
				opacity: s < 0.01 ? 0 : 1,
				boxShadow: glow > 0.05 ? `0 0 0 ${glow * 12}px ${K.bg}` : undefined,
			}}
		>
			<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginTop: 14, height: 84}}>
				<KindIcon k={k} size={k === 'float' ? 52 : 62} />
				<span style={{fontFamily: mono, fontWeight: 700, fontSize: 68, color: K.color}}>{k}</span>
			</div>
			<div style={{fontSize: 38, fontWeight: 700, lineHeight: 1.2}}>
				<div style={{color: K.color}}>{k === 'float' ? 'decimal number' : K.word}</div>
				<div>{K.hint}</div>
			</div>
		</div>
	);
};

/** A machine such as int( ): things go in on the left and come out changed. */
export const Machine: React.FC<{x: number; y: number; w?: number; h?: number; label: string; f: number; busy?: number; s?: number}> = ({x, y, w = 360, h = 220, label, f, busy = 0, s = 1}) => {
	const topic = useTopic();
	return (
		<At x={x} y={y + (busy ? Math.sin(f * 1.3) * 4 * busy : 0)} s={s} z={5}>
			<div style={{position: 'relative', width: w, height: h, background: topic.accent, borderRadius: 34, boxShadow: '0 12px 0 rgba(0,0,0,0.15)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
				<div style={{position: 'absolute', left: -26, top: h / 2 - 50, width: 30, height: 100, background: '#2C4180', borderRadius: '14px 0 0 14px'}} />
				<div style={{position: 'absolute', right: -26, top: h / 2 - 50, width: 30, height: 100, background: '#2C4180', borderRadius: '0 14px 14px 0'}} />
				<div style={{fontFamily: mono, fontWeight: 700, fontSize: h > 180 ? 76 : 62, color: 'white', whiteSpace: 'pre', lineHeight: 1.1}}>{label}</div>
				{h > 180 ? <div style={{fontSize: 56, lineHeight: 1.2, transform: `rotate(${f * 3 * busy}deg)`}}>⚙️</div> : null}
			</div>
		</At>
	);
};

/* ---------------- code and output ---------------- */

/** Colours "quoted text" brown and plain numbers blue; the rest stays ink. */
export const code = (t: string) =>
	(t.match(/"[^"]*"?|\b\d+(?:\.\d+)?\b|[^"\d]+|\d/g) ?? []).map((x, i) => (
		<span key={i} style={{color: x[0] === '"' ? BROWN : /^\d/.test(x) ? BLUE : undefined}}>
			{x}
		</span>
	));

/** Text typed so far. */
export const typed = (t: string, f: number, at: number, cpf = 1.5) => t.slice(0, Math.max(0, Math.floor((f - at) / cpf)));

export const Panel: React.FC<{x: number; y: number; w: number; h: number; title: string; dark?: boolean; children?: React.ReactNode; s?: number; pad?: number}> = ({x, y, w, h, title, dark, children, s = 1, pad = 30}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', borderRadius: 22, overflow: 'hidden', background: dark ? '#F1ECE1' : 'white', border: '4px solid #CFC6B4', transform: `scale(${s})`, opacity: s < 0.01 ? 0 : 1}}>
		<div style={{height: 54, boxSizing: 'border-box', background: '#E4DCCB', padding: '0 24px', lineHeight: '54px', fontSize: 34, fontWeight: 700, color: colors.muted}}>{title}</div>
		<div style={{position: 'relative', padding: `16px ${pad}px`, fontFamily: mono, whiteSpace: 'pre'}}>{children}</div>
	</div>
);

/* ================================================================== */
/* Lesson visuals                                                     */
/* ================================================================== */

/** Hook: a slip that says 12, and a basket of twelve mangoes. */
export const SlipOrMangoes: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = hookClock(beats[0].dur);
	const shake = f > at(0.37) && f < at(0.52) ? Math.sin(f * 0.9) * 5 : 0;
	const tag = appear(f, at(0.76));
	return (
		<>
			<At x={150} y={190} s={pop(f, fps, 6)} r={-6 + shake}>
				<Slip t="12" size={130} />
			</At>
			<Cross x={85} y={125} size={130} s={f >= at(0.4) ? pop(f, fps, at(0.4)) * interpolate(f, [at(0.6), at(0.65)], [1, 0], clamp) : 0} />
			<At x={350} y={200} s={f >= at(0.2) ? pop(f, fps, at(0.2)) : 0}>
				<span style={{fontSize: 130, fontWeight: 800, color: colors.bad}}>≠</span>
			</At>
			<div style={{position: 'absolute', left: 450, top: 180, fontSize: 210, lineHeight: 1, transform: 'scaleX(1.35)', transformOrigin: 'left'}}>🧺</div>
			{Array.from({length: 12}).map((_, i) => {
				const d = 10 + i * ((at(0.3) - 10) / 12);
				const row = Math.floor(i / 4);
				const s = f >= d ? pop(f, fps, d) : 0;
				return (
					<At key={i} x={478 + (i % 4) * 70 + (row % 2 ? 18 : 0)} y={209 - row * 62 - (1 - s) * 90} s={s}>
						<span style={{fontSize: 64}}>🥭</span>
					</At>
				);
			})}
			<At x={150} y={330} o={tag}>
				<span style={{fontSize: 52, fontWeight: 800, color: BROWN}}>text</span>
			</At>
			<At x={595} y={425} o={tag}>
				<span style={{fontSize: 52, fontWeight: 800, color: BLUE}}>number</span>
			</At>
		</>
	);
};

/** One jar: goats = 12, then goats = goats + 1. */
export const GoatJar: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = clock(beats, beat);
	const p = (a: number) => (f >= at(a) ? pop(f, fps, at(a)) : 0);
	const jarX = 660;
	const cx = jarX + 190;
	const inY = 170 + 380 * 0.54;
	const line = beat === 0 ? 'goats = 12' : 'goats = goats + 1';
	const up = ease(f, at(0.06), at(0.16));
	const mix = f >= at(0.22);
	const down = ease(f, at(0.27), at(0.37));
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, textAlign: 'center', fontFamily: mono, fontSize: 88, fontWeight: 700, whiteSpace: 'pre'}}>
				{beat === 0 ? code(typed(line, f, at(0.28), 3)) : code(typed(line, f, at(0), 2.2))}
			</div>
			<VariableJar x={jarX} y={170} w={380} label="goats" s={beat === 0 ? p(0.52) || (f < at(0.28) ? pop(f, fps, 4) * 0.98 : 0.98) : 1} labelS={beat === 0 ? (f < at(0.28) ? 1 : p(0.66)) : 1 + 0.18 * Math.max(0, Math.sin(ease(f, at(0.56), at(0.72)) * Math.PI))} />
			{beat === 0 ? (
				<At x={cx} y={inY - (1 - ease(f, at(0.81), at(0.92))) * 230} o={appear(f, at(0.76))}>
					<Num t="12" size={96} />
				</At>
			) : (
				<>
					{/* 12 lifts out to the right, gets +1, and 13 goes back in */}
					<At x={cx + (up - down) * 430} y={inY - Math.sin((up - down) * Math.PI) * 210 + (up - down) * 0} s={1 + 0.16 * Math.max(0, Math.sin(ease(f, at(0.76), at(0.92)) * Math.PI))} z={3}>
						<Num t={mix ? '13' : '12'} size={96} />
					</At>
					<At x={cx + 640 - 190 * ease(f, at(0.17), at(0.22))} y={inY} s={f >= at(0.07) && !mix ? pop(f, fps, at(0.07)) : 0}>
						<span style={{fontSize: 96, fontWeight: 800, color: BLUE}}>+ 1</span>
					</At>
					<div style={{position: 'absolute', left: 60, top: 480, width: 560, textAlign: 'right', fontSize: 56, fontWeight: 800, color: BROWN, opacity: appear(f, at(0.56))}}>the label stays →</div>
					<div style={{position: 'absolute', left: 1080, top: 340, width: 600, fontSize: 56, fontWeight: 800, color: topic.accent, opacity: appear(f, at(0.75))}}>← the thing inside changes</div>
				</>
			)}
			{beat === 0 ? (
				<>
					<div style={{position: 'absolute', left: 60, top: 480, width: 560, textAlign: 'right', fontSize: 56, fontWeight: 800, color: BROWN, opacity: appear(f, at(0.68))}}>the label →</div>
					<div style={{position: 'absolute', left: 1080, top: 340, fontSize: 56, fontWeight: 800, color: topic.accent, opacity: appear(f, at(0.88))}}>← what is inside</div>
				</>
			) : null}
		</div>
	);
};

const BX = (i: number) => i * 430;
const BW = 410;
const ORDER: Kind[] = ['str', 'int', 'float', 'bool'];

/** Four type boxes; a labelled jar flies into each one. */
export const FourTypes: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = clock(beats, beat);
	const jars = [
		{l: 'name', v: '"Neema"', a: 0.14, j: 0.31},
		{l: 'goats', v: '12', a: 0.38, j: 0.51},
		{l: 'price', v: '2.5', a: 0.59, j: 0.73},
		{l: 'sold', v: 'True', a: 0.84, j: 0.9},
	];
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			{ORDER.map((k, i) => {
				const on = f >= at(jars[i].a) && (i === 3 || f < at(jars[i + 1].a)) ? 1 : 0;
				return <TypeBox key={k} k={k} x={BX(i)} y={20} w={BW} h={600} s={pop(f, fps, 4 + i * 6)} glow={on} />;
			})}
			{jars.map((j, i) => {
				const s = f >= at(j.j) ? pop(f, fps, at(j.j)) : 0;
				return (
					<div key={j.l} style={{position: 'absolute', left: 0, top: -(1 - s) * 260, opacity: Math.min(1, s * 2)}}>
						<VariableJar x={BX(i) + 65} y={250} w={280} label={j.l} s={s ? 1 : 0}>
							{i === 0 ? (
								<Slip t={j.v} size={44} style={{padding: '14px 12px'}} />
							) : i === 3 ? (
								<span style={{fontFamily: mono, fontWeight: 700, fontSize: 68, color: kindColor('bool')}}>{j.v}</span>
							) : (
								<Num t={j.v} size={64} />
							)}
						</VariableJar>
					</div>
				);
			})}
		</div>
	);
};

/** Four print(type(...)) lines; answers appear one by one. */
export const AskType: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = clock(beats, beat);
	const rows: {c: string; k: Kind; a: number; o: number}[] = [
		{c: 'print(type("goat"))', k: 'str', a: 0.17, o: 0.34},
		{c: 'print(type(12))', k: 'int', a: 0.49, o: 0.6},
		{c: 'print(type(2.5))', k: 'float', a: 0.65, o: 0.79},
		{c: 'print(type(True))', k: 'bool', a: 0.85, o: 0.95},
	];
	const RH = 118;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<Panel x={0} y={20} w={860} h={RH * 4 + 90} title="You ask" s={pop(f, fps, 2)} />
			<Panel x={900} y={20} w={800} h={RH * 4 + 90} title="Python answers" dark s={pop(f, fps, 8)} />
			{rows.map((r, i) => {
				const s = f >= at(r.o) ? pop(f, fps, at(r.o)) : 0;
				const y = 20 + 54 + 18 + RH * i;
				return (
					<React.Fragment key={i}>
						<div style={{position: 'absolute', left: 34, top: y, height: RH, lineHeight: `${RH}px`, fontFamily: mono, fontSize: 66, whiteSpace: 'pre'}}>{code(typed(r.c, f, at(r.a), Math.max(0.8, Math.min(2, (at(r.o) - at(r.a) - 8) / r.c.length))))}</div>
						<div style={{position: 'absolute', left: 934, top: y, height: RH, display: 'flex', alignItems: 'center', gap: 40, fontFamily: mono, fontSize: 60, whiteSpace: 'pre', transform: `scale(${s})`, transformOrigin: 'left', opacity: s ? 1 : 0}}>
							<span>
								{"<class '"}
								<b style={{color: kindColor(r.k)}}>{r.k}</b>
								{"'>"}
							</span>
							<KindIcon k={r.k} size={60} />
						</div>
					</React.Fragment>
				);
			})}
		</div>
	);
};

/** "12" bounces off the int box and lands in str; then input() hands over a slip. */
export const QuotesSlip: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = clock(beats, beat);
	if (beat === 0) {
		const hit = at(0.36);
		const t1 = ease(f, at(0.22), hit);
		const t2 = ease(f, hit, at(0.62));
		const x = interpolate(t1, [0, 1], [850, 1260]) + interpolate(t2, [0, 1], [0, -820]);
		const y = interpolate(t1, [0, 1], [80, 130]) + interpolate(t2, [0, 1], [0, 313]) - Math.sin(t2 * Math.PI) * 190;
		const flash = interpolate(f, [hit - 1, hit + 1, hit + 16, hit + 26], [0, 1, 1, 0], clamp);
		const out = appear(f, at(0.84));
		return (
			<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
				<TypeBox k="str" x={160} y={175} w={560} h={345} glow={f > at(0.6) ? 1 : 0} />
				<TypeBox k="int" x={980} y={175} w={560} h={345} bad={flash} />
				<At x={x} y={y} s={pop(f, fps, 2)} r={t2 * -360 * (t2 < 1 ? 1 : 0)} z={9}>
					<Slip t={'"12"'} size={78} />
				</At>
				<Cross x={1210} y={350} size={130} s={flash} />
				<div style={{position: 'absolute', left: 0, right: 0, top: 540, textAlign: 'center', fontFamily: mono, fontSize: 68, whiteSpace: 'pre'}}>
					{code(typed('print(type("12"))', f, at(0.62), 1.2))}
					<span style={{opacity: out}}>
						{'  →  '}
						{"<class '"}
						<b style={{color: BROWN}}>str</b>
						{"'>"}
					</span>
				</div>
			</div>
		);
	}
	const go = ease(f, at(0.12), at(0.3));
	const k = (a: number) => tap(f, at(a), 6);
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<At x={240} y={250} s={pop(f, fps, 0)}>
				<div style={{display: 'flex', gap: 18}}>
					<Keycap label="1" size={150} down={k(0.5)} style={{fontSize: 80}} />
					<Keycap label="2" size={150} down={k(0.62)} style={{fontSize: 80}} />
				</div>
			</At>
			<At x={240} y={400}>
				<span style={{fontSize: 48, fontWeight: 700}}>A person types 12</span>
			</At>
			<At x={500} y={250}>
				<span style={{fontSize: 100, fontWeight: 800, color: topic.accent}}>→</span>
			</At>
			<Machine x={810} y={250} w={420} h={240} label="input( )" f={f} busy={go > 0 && go < 1 ? 1 : 0} s={pop(f, fps, 2)} />
			<At x={interpolate(go, [0, 1], [860, 1370])} y={250} s={0.5 + 0.5 * go} o={go > 0.05 ? 1 : 0} r={-4}>
				<Slip t={'"12"'} size={130} />
			</At>
			<At x={1370} y={400} o={appear(f, at(0.32))}>
				<span style={{fontSize: 48, fontWeight: 700}}>
					The program gets a <b style={{color: BROWN}}>string</b>
				</span>
			</At>
			<At x={850} y={550} s={f >= at(0.45) ? pop(f, fps, at(0.45)) : 0}>
				<span style={{fontSize: 60, fontWeight: 800, background: topic.soft, border: `5px solid ${topic.accent}`, borderRadius: 24, padding: '14px 40px', color: topic.accent}}>input( ) → always a string</span>
			</At>
		</div>
	);
};

/** int( ), float( ) and str( ) as machines. */
export const TypeMachine: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = clock(beats, beat);
	if (beat === 0) {
		const a = ease(f, at(0.13), at(0.5));
		const b = ease(f, at(0.62), at(0.78));
		return (
			<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
				<TypeBox k="int" x={1180} y={60} w={500} h={400} s={pop(f, fps, 4)} glow={b >= 1 ? 1 : 0} />
				<Machine x={720} y={260} w={420} h={260} label="int( )" f={f} busy={a > 0.6 && b < 0.4 ? 1 : 0} s={pop(f, fps, 0)} />
				<At x={220} y={260} o={0.3 * a} r={-4}>
					<Slip t={'"12"'} size={120} />
				</At>
				<At x={interpolate(a, [0, 1], [220, 700])} y={260} s={1 - a * 0.3} o={a < 0.98 ? 1 : 0} r={-4 + a * 4} z={3}>
					<Slip t={'"12"'} size={120} />
				</At>
				<At x={interpolate(b, [0, 1], [760, 1430])} y={interpolate(b, [0, 1], [260, 365])} s={0.7 + 0.1 * b} o={b > 0.02 ? 1 : 0} z={b > 0.5 ? 9 : 3}>
					<Num t="12" size={120} />
				</At>
				<div style={{position: 'absolute', left: 0, right: 0, top: 530, textAlign: 'center', fontFamily: mono, fontSize: 76, whiteSpace: 'pre'}}>
					{code(typed('print(int("12") + 1)', f, at(0.5), 1.4))}
					<span style={{opacity: appear(f, at(0.86)), color: BLUE, fontWeight: 700}}>{'  →  13'}</span>
				</div>
			</div>
		);
	}
	const row = (y: number, a: number, label: string, src: React.ReactNode, dst: React.ReactNode, note: string) => {
		const i = ease(f, at(a), at(a + 0.18));
		const o = ease(f, at(a + 0.18), at(a + 0.36));
		return (
			<>
				<Machine x={760} y={y} w={420} h={170} label={label} f={f} busy={i > 0.6 && o < 0.4 ? 1 : 0} s={pop(f, fps, a * 40)} />
				<At x={270} y={y} o={0.3 * i}>
					{src}
				</At>
				<At x={interpolate(i, [0, 1], [270, 740])} y={y} s={1 - i * 0.35} o={i < 0.98 ? 1 : 0} z={3}>
					{src}
				</At>
				<At x={interpolate(o, [0, 1], [780, 1220])} y={y} s={0.65 + 0.35 * o} o={o > 0.02 ? 1 : 0} z={3}>
					{dst}
				</At>
				<div style={{position: 'absolute', left: 1400, top: y - 34, fontSize: 50, fontWeight: 800, opacity: appear(f, at(a + 0.34))}}>{note}</div>
			</>
		);
	};
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			{row(160, 0.04, 'float( )', <Slip t={'"2.5"'} size={100} />, <Num t="2.5" size={100} />, 'has a dot')}
			{row(460, 0.48, 'str( )', <Num t="12" size={100} />, <Slip t={'"12"'} size={100} />, 'text again')}
		</div>
	);
};

const FIVE: {t: string; k: Kind}[] = [
	{t: '"maize"', k: 'str'},
	{t: '40', k: 'int'},
	{t: '2.5', k: 'float'},
	{t: 'True', k: 'bool'},
	{t: '"40"', k: 'str'},
];

const Plain: React.FC<{t: string; size: number}> = ({t, size}) => (
	<div style={{fontFamily: mono, fontWeight: 700, fontSize: size, lineHeight: 1, background: 'white', border: `4px solid ${colors.ink}`, borderRadius: 18, padding: `${size * 0.28}px ${size * 0.36}px`, whiteSpace: 'pre'}}>{t}</div>
);

/** Try: the five values, each lit as it is read. */
export const FiveValues: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = tryClock(beats[0].dur);
	const when = [0.29, 0.39, 0.43, 0.53, 0.57];
	return (
		<div style={{display: 'flex', flexWrap: 'wrap', gap: 30, alignItems: 'center', height: 300, alignContent: 'center'}}>
			{FIVE.map((v, i) => (
				<div key={i} style={{transform: `scale(${pop(f, fps, 20 + i * 5) * (1 + 0.14 * Math.max(0, Math.sin(ease(f, at(when[i]), at(when[i] + 0.07)) * Math.PI)))})`}}>
					<Plain t={v.t} size={76} />
				</div>
			))}
		</div>
	);
};

/** The five values drop into their boxes. */
export const SortFive: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = clock(beats, beat);
	const when = [0.08, 0.22, 0.4, 0.52, 0.73];
	const read = [0, 0.18, 0.32, 0.5, 0.63];
	const col = [0, 1, 2, 3, 0];
	const startX = [215, 540, 800, 1080, 1400];
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			{ORDER.map((k, i) => (
				<TypeBox key={k} k={k} x={BX(i)} y={180} w={BW} h={440} glow={(FIVE.findIndex((v, j) => col[j] === i && f >= at(when[j]) && f < at(when[j] + 0.1)) >= 0 ? 1 : 0) || (i === 0 && f > at(0.83) ? 1 : 0)} />
			))}
			{FIVE.map((v, i) => {
				const t = ease(f, at(when[i]), at(when[i] + 0.08));
				const x = interpolate(t, [0, 1], [startX[i], BX(col[i]) + BW / 2]);
				const y = interpolate(t, [0, 1], [80, i === 4 ? 560 : i === 0 ? 436 : 490]);
				const big = f >= at(read[i]) && t < 0.1 ? 1.15 : 1;
				return (
					<At key={i} x={x} y={y} s={pop(f, fps, i * 3) * big} z={5}>
						{t < 0.9 || v.k === 'bool' ? <Plain t={v.t} size={68} /> : v.k === 'str' ? <Slip t={v.t} size={64} /> : <Num t={v.t} size={76} />}
					</At>
				);
			})}
			<At x={475} y={556} s={f >= at(0.83) ? pop(f, fps, at(0.83)) : 0} z={8}>
				<span style={{background: '#FCE9A8', borderRadius: 14, padding: '8px 20px', fontSize: 46, fontWeight: 800}}>← quotes!</span>
			</At>
		</div>
	);
};

/** Quiz: 25 is typed into input( ); what comes out? */
export const InputQuiz: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const d = beats[0].dur;
	const go = ease(f, d * 0.79, d * 0.84);
	const topic = useTopic();
	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: 1700, height: 240}}>
			<At x={330} y={120}>
				<div style={{display: 'flex', gap: 16}}>
					<Keycap label="2" size={130} down={tap(f, 50, 8)} style={{fontSize: 70}} />
					<Keycap label="5" size={130} down={tap(f, 68, 8)} style={{fontSize: 70}} />
				</div>
			</At>
			<At x={560} y={120}>
				<span style={{fontSize: 90, fontWeight: 800, color: topic.accent}}>→</span>
			</At>
			<Machine x={850} y={120} w={420} h={170} label="input( )" f={f} busy={(f > 80 && f < 110) || (go > 0 && go < 1) ? 1 : 0} />
			<At x={1250} y={120} o={1 - go}>
				<span style={{fontSize: 150, fontWeight: 800, color: topic.accent}}>?</span>
			</At>
			<At x={interpolate(go, [0, 1], [900, 1300])} y={120} s={go > 0 ? 0.5 + 0.5 * pop(f, fps, d * 0.79) : 0} r={-4}>
				<Slip t={'"25"'} size={110} />
			</At>
		</div>
	);
};

export const visuals = {SlipOrMangoes, GoatJar, FourTypes, AskType, QuotesSlip, TypeMachine, FiveValues, SortFive, InputQuiz};
