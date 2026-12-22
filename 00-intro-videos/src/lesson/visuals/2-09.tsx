import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, clamp, clock, ease, Keycap, MockWindow, tap} from './1-05';
import {CW, EnterKey, enterFrame, hookClock, OUT, PROMPT, Term, TermBody, YELLOW} from './2-08';
import type {TermItem} from './2-08';
import {At, code, Machine, Num, Slip, VariableJar} from './2-10';

/* 2-09 Same program, two ways: Scratch blocks beside Python. */

type G = 'event' | 'ask' | 'set' | 'float' | 'mul' | 'say';
const COL: Record<G, string> = {event: '#B07A00', ask: '#1F7FA3', set: '#C2560A', float: '#A3246B', mul: '#2F7D32', say: '#6A3FC4'};
const SOFT: Record<G, string> = {event: '#FFF0C2', ask: '#D7EFF8', set: '#FFE3CC', float: '#FADCEB', mul: '#DDF2DD', say: '#E8DEFB'};

/* ---------------- Scratch blocks ---------------- */

const Oval: React.FC<{g?: G; children: React.ReactNode; white?: boolean; on?: number}> = ({g, children, white, on = 0}) => (
	<span
		style={{
			display: 'inline-flex',
			alignItems: 'center',
			gap: 10,
			background: white ? 'white' : g ? COL[g] : 'rgba(0,0,0,0.2)',
			color: white ? colors.ink : 'white',
			border: `3px solid ${on > 0.1 ? '#FFE066' : 'rgba(255,255,255,0.45)'}`,
			borderRadius: 40,
			padding: '2px 16px',
			margin: '0 2px',
		}}
	>
		{children}
	</span>
);

const Block: React.FC<{g: G; y: number; w: number; s: number; glow: number; dim: number; h?: number; children: React.ReactNode}> = ({g, y, w, s, glow, dim, h = 62, children}) => (
	<div
		style={{
			position: 'absolute',
			left: 0,
			top: y,
			width: w,
			height: h,
			boxSizing: 'border-box',
			background: COL[g],
			color: 'white',
			borderRadius: g === 'event' ? '34px 34px 8px 8px' : 8,
			fontSize: 34,
			fontWeight: 700,
			display: 'flex',
			alignItems: 'center',
			gap: 10,
			padding: '0 20px',
			whiteSpace: 'nowrap',
			transform: `translateX(${(1 - s) * -80}px) scale(${1 + glow * 0.03})`,
			transformOrigin: 'left center',
			opacity: s * (1 - dim * 0.72),
			boxShadow: `inset 0 -5px 0 rgba(0,0,0,0.18)${glow > 0.05 ? `, 0 0 0 ${glow * 9}px ${SOFT[g]}, 0 0 0 ${glow * 13}px ${COL[g]}` : ''}`,
			zIndex: glow > 0.05 ? 3 : 1,
		}}
	>
		{g !== 'event' ? <div style={{position: 'absolute', left: 30, top: -2, width: 44, height: 11, background: 'rgba(0,0,0,0.28)', borderRadius: '0 0 9px 9px'}} /> : null}
		{children}
	</div>
);

/* ---------------- the Python lines ---------------- */

const CODE: {t: string; g: G}[][] = [
	[{t: 'kg =', g: 'set'}, {t: ' float(', g: 'float'}, {t: 'input("How many kg? ")', g: 'ask'}, {t: ')', g: 'float'}],
	[{t: 'price =', g: 'set'}, {t: ' float(', g: 'float'}, {t: 'input("Price per kg? ")', g: 'ask'}, {t: ')', g: 'float'}],
	[{t: 'print("Total:", ', g: 'say'}, {t: 'kg * price', g: 'mul'}, {t: ')', g: 'say'}],
];

const CodeLine: React.FC<{i: number; n: number; fs: number; glow: (g: G, line: number) => number; focus: boolean}> = ({i, n, fs, glow, focus}) => {
	let left = n;
	return (
		<div style={{fontFamily: mono, fontWeight: 700, fontSize: fs, whiteSpace: 'pre', lineHeight: 1.5}}>
			{CODE[i].map((tk, j) => {
				const txt = tk.t.slice(0, Math.max(0, left));
				left -= tk.t.length;
				const lead = txt.startsWith(' ') ? ' ' : '';
				const g = glow(tk.g, i);
				return (
					<React.Fragment key={j}>
						{lead}
						<span style={{color: COL[tk.g], opacity: focus ? 0.3 + 0.7 * g : 1, background: g > 0.05 ? SOFT[tk.g] : undefined, borderRadius: 10, boxShadow: g > 0.05 ? `0 0 0 ${g * 5}px ${SOFT[tk.g]}` : undefined}}>
							{txt.slice(lead.length)}
						</span>
					</React.Fragment>
				);
			})}
		</div>
	);
};

export const BlocksToCode: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = clock(beats, beat);
	const on = (a: number, b: number) => interpolate(f, [at(a), at(a) + 8, at(b), at(b) + 8], [0, 1, 1, 0], clamp);
	const stay = (a: number) => appear(f, at(a), 10);
	// how strongly each group glows (line: 0 kg, 1 price, 2 total)
	const glow = (g: G, line: number): number => {
		if (beat === 0) {
			const o: Record<G, number> = {event: 0, ask: on(0.74, 0.79), set: on(0.79, 0.84), float: 0, mul: on(0.85, 0.89), say: on(0.9, 0.98)};
			return o[g];
		}
		if (beat === 1) return line !== 0 ? 0 : g === 'ask' ? on(0.01, 0.3) : g === 'set' ? stay(0.32) : 0;
		if (beat === 2) return g === 'float' ? stay(0.14) : 0;
		return g === 'mul' ? on(0, 0.45) : g === 'say' ? stay(0.47) : 0;
	};
	const focus = beat > 0;
	const s = (i: number) => (beat === 0 ? pop(f, fps, 4 + i * 5) : 1);
	const dim = (g: G, line: number) => (focus ? 1 - glow(g, line) : 0);
	const R = 68;
	const q = (l: number, t: string, i: number) => (
		<Block g="ask" y={i * R} w={560} s={s(i)} glow={glow('ask', l)} dim={dim('ask', l)}>
			ask <Oval white>{t}</Oval> and wait
		</Block>
	);
	const st = (l: number, v: string, i: number) => (
		<Block g="set" y={i * R} w={460} s={s(i)} glow={glow('set', l)} dim={dim('set', l)}>
			set <Oval>{v} ▾</Oval> to <Oval g="ask">answer</Oval>
		</Block>
	);
	const sayGlow = glow('say', 2);
	const mulGlow = glow('mul', 2);
	const typ = (i: number) => (beat > 0 ? 99 : Math.floor((f - at(0.44 + i * 0.1)) / 0.6));
	const FS = 40;
	const p = (a: number) => (f >= at(a) ? pop(f, fps, at(a)) : 0);
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<Block g="event" y={0} w={420} s={s(0)} glow={0} dim={focus ? 1 : 0}>
				when 🚩 clicked
			</Block>
			{q(0, 'How many kg?', 1)}
			{st(0, 'kg', 2)}
			{q(1, 'Price per kg?', 3)}
			{st(1, 'price', 4)}
			<Block g="say" y={5 * R} w={690} h={76} s={s(5)} glow={sayGlow} dim={focus && mulGlow < 0.1 ? 1 - sayGlow : 0}>
				say <Oval g="mul">join <Oval white>Total:</Oval> <Oval g="mul" on={mulGlow}><Oval g="set">kg</Oval> * <Oval g="set">price</Oval></Oval></Oval>
			</Block>
			<div style={{position: 'absolute', left: 760, top: 0, width: 940, height: 420, background: 'white', border: '4px solid #CFC6B4', boxSizing: 'border-box', borderRadius: 22, overflow: 'hidden', opacity: beat === 0 ? appear(f, at(0.4)) : 1}}>
				<div style={{background: '#E4DCCB', height: 52, lineHeight: '52px', padding: '0 24px', fontSize: 34, fontWeight: 700, color: colors.muted}}>🐍 market.py</div>
				{[52, 188, 292].map((y, i) => (
					<div key={i} style={{position: 'absolute', left: 26, top: y + 40}}>
						<CodeLine i={i} n={typ(i)} fs={FS} glow={glow} focus={focus} />
					</div>
				))}
			</div>
			{/* lower band */}
			{beat === 0 ? (
				<div style={{position: 'absolute', left: 0, right: 0, top: 480, display: 'flex', gap: 26, justifyContent: 'center'}}>
					{([['ask', 'ask', 0.74], ['set', 'keep in a tin', 0.79], ['mul', 'think', 0.85], ['say', 'tell', 0.9]] as [G, string, number][]).map(([g, t, a]) => (
						<div key={g} style={{background: COL[g], color: 'white', fontSize: 52, fontWeight: 800, borderRadius: 24, padding: '20px 40px', transform: `scale(${p(a)})`}}>{t}</div>
					))}
				</div>
			) : null}
			{beat === 1 ? (
				<>
					<At x={350} y={540} s={p(0.02) * interpolate(f, [at(0.3), at(0.34)], [1, 0], clamp)}>
						<span style={{fontSize: 64, fontWeight: 800, color: COL.ask}}>ask  →  <span style={{fontFamily: mono}}>input( )</span></span>
					</At>
					<At x={350} y={540} s={p(0.35)}>
						<span style={{fontSize: 56, fontWeight: 800, color: COL.set}}>set kg to  →  <span style={{fontFamily: mono}}>kg =</span></span>
					</At>
					<VariableJar x={1320} y={438} w={166} label="kg" s={p(0.6)} />
					<At x={interpolate(ease(f, at(0.72), at(0.86)), [0, 1], [1000, 1403])} y={525 - Math.sin(ease(f, at(0.72), at(0.86)) * Math.PI) * 60} s={p(0.62)} z={4}>
						<Slip t="2.5" size={44} />
					</At>
					<At x={1180} y={600} o={appear(f, at(0.7))}>
						<span style={{fontSize: 44, fontWeight: 800}}><b style={{fontFamily: mono, color: COL.set}}>=</b> put into</span>
					</At>
				</>
			) : null}
			{beat === 2
				? (() => {
						const i = ease(f, at(0.32), at(0.44));
						const o = ease(f, at(0.45), at(0.56));
						return (
							<>
								<At x={300} y={540} o={0.3 + 0.7 * (1 - i)} s={p(0.22)}>
									<Slip t={'"2.5"'} size={76} />
								</At>
								<At x={interpolate(i, [0, 1], [300, 760])} y={540} s={i > 0 && i < 1 ? 1 - i * 0.3 : 0} z={3}>
									<Slip t={'"2.5"'} size={76} />
								</At>
								<Machine x={780} y={535} w={360} h={150} label="float( )" f={f} busy={i > 0.6 && o < 0.4 ? 1 : 0} s={p(0.16)} />
								<At x={interpolate(o, [0, 1], [800, 1200])} y={540} s={o > 0.02 ? 0.6 + 0.4 * o : 0} z={3}>
									<Num t="2.5" size={76} />
								</At>
								<At x={1510} y={540} o={appear(f, at(0.76))}>
									<span style={{fontSize: 44, fontWeight: 800, color: BLUE}}>a number<br />with a dot</span>
								</At>
							</>
						);
					})()
				: null}
			{beat === 3 ? (
				<>
					<At x={interpolate(ease(f, at(0.05), at(0.2)), [0, 1], [150, 260])} y={540} s={pop(f, fps, 2)}>
						<Num t="2.5" size={70} />
					</At>
					<At x={395} y={540} s={p(0.1)}>
						<span style={{fontSize: 90, fontWeight: 800, color: COL.mul}}>*</span>
					</At>
					<At x={interpolate(ease(f, at(0.05), at(0.2)), [0, 1], [650, 530])} y={540} s={pop(f, fps, 6)}>
						<Num t="120" size={70} />
					</At>
					<At x={760} y={540} s={p(0.3)}>
						<span style={{fontSize: 90, fontWeight: 800, color: colors.ink}}>→</span>
					</At>
					<div style={{position: 'absolute', left: 860, top: 470, width: 760, height: 140, borderRadius: 22, background: '#F1ECE1', border: `5px solid ${COL.say}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontWeight: 700, fontSize: 72, whiteSpace: 'pre', transform: `scale(${p(0.5)})`}}>
						<span style={{opacity: appear(f, at(0.72))}}>Total: <span style={{color: BLUE}}>300.0</span></span>
					</div>
				</>
			) : null}
		</div>
	);
};

/* ---------------- running it ---------------- */

const SRC = ['kg = float(input("How many kg? "))', 'price = float(input("Price per kg? "))', 'print("Total:", kg * price)'];

export const ThonnyRun: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = clock(beats, beat);
	const p = (a: number) => (f >= at(a) ? pop(f, fps, at(a)) : 0);
	const run = at(0.1);
	const items: TermItem[] = [
		{p: '>>> ', pc: colors.muted, cmd: '%Run market.py', at: run, cpf: 0.1, enterAt: run + 3, cc: colors.muted},
		{p: 'How many kg? ', pc: colors.ink, cmd: '2.5', at: at(0.14), cpf: 6, enterAt: at(0.23)},
		{p: 'Price per kg? ', pc: colors.ink, cmd: '120', at: at(0.28), cpf: 6, enterAt: at(0.38), out: [{t: <>Total: <span style={{color: BLUE, fontWeight: 700}}>300.0</span></>}]},
		{p: '>>> ', pc: colors.muted, cmd: '', at: Infinity},
	];
	const dn = tap(f, at(0.08), 8);
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<MockWindow x={0} y={0} w={1060} h={630} title="Thonny  –  market.py" icon="🐍">
				<div style={{height: 62, background: '#F1EEE6', borderBottom: '2px solid #E1DACB', display: 'flex', alignItems: 'center', gap: 22, padding: '0 24px', fontSize: 38, boxSizing: 'border-box'}}>
					<span>📄</span>
					<span>📂</span>
					<span>💾</span>
					<span style={{width: 52, height: 52, borderRadius: 26, background: colors.good, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 0 ${dn * 12}px #F2C230`}}>
						<svg width={24} height={26} viewBox="0 0 24 26"><path d="M3,1 L23,13 L3,25 Z" fill="white" /></svg>
					</span>
				</div>
				<div style={{padding: '8px 24px', fontFamily: mono, fontSize: 42, lineHeight: 1.32, whiteSpace: 'pre', height: 186, boxSizing: 'border-box'}}>
					{SRC.map((l, i) => (
						<div key={i}><span style={{color: '#8F887A'}}>{i + 1}  </span>{code(l)}</div>
					))}
				</div>
				<div style={{background: '#E4DCCB', fontSize: 34, fontWeight: 700, padding: '0 24px', lineHeight: 1.25, color: colors.muted}}>Shell</div>
				<div style={{padding: '8px 24px'}}>
					<TermBody items={f < run ? [{p: '>>> ', pc: colors.muted, cmd: '', at: Infinity}] : items} f={f} fs={38} lines={5} cmdColor={BLUE} outColor={colors.ink} caretColor={colors.ink} />
				</div>
			</MockWindow>
			<EnterKey items={items.slice(1)} f={f} x={820} y={420} size={86} />
			<div style={{position: 'absolute', left: 1240, top: 10, opacity: interpolate(f, [at(0.4), at(0.45)], [1, 0], clamp)}}>
				<Keycap label="F5" size={260} down={dn} />
				<div style={{textAlign: 'center', fontSize: 60, fontWeight: 800, marginTop: 40}}>= Run</div>
			</div>
			<At x={1380} y={90} s={p(0.6)}>
				<div style={{textAlign: 'center', fontSize: 38, fontWeight: 700}}>
					🐱 Scratch
					<div style={{background: 'white', border: `5px solid ${COL.say}`, borderRadius: 40, padding: '12px 40px', fontSize: 68, fontWeight: 800, marginTop: 8}}>
						Total: <span style={{color: BLUE}}>300</span>
					</div>
				</div>
			</At>
			<At x={1380} y={235} s={p(0.92)}>
				<span style={{fontSize: 90, lineHeight: 1, fontWeight: 800, color: colors.good}}>= ✓</span>
			</At>
			<At x={1380} y={370} s={p(0.47)}>
				<div style={{textAlign: 'center', fontSize: 38, fontWeight: 700}}>
					🐍 Python
					<div style={{background: '#F1ECE1', border: '5px solid #CFC6B4', borderRadius: 20, padding: '12px 40px', fontSize: 68, fontFamily: mono, fontWeight: 700, marginTop: 8}}>
						Total: <span style={{color: BLUE}}>300<span style={{background: f > at(0.72) ? SOFT.float : undefined, color: f > at(0.72) ? COL.float : BLUE}}>.0</span></span>
					</div>
				</div>
			</At>
			<At x={1380} y={555} s={p(0.76)}>
				<span style={{fontSize: 50, fontWeight: 800, color: COL.float}}><span style={{fontFamily: mono}}>.0</span> comes from <span style={{fontFamily: mono}}>float</span></span>
			</At>
		</div>
	);
};

const P = 'amina@laptop3:~$ ';
const P2 = 'amina@laptop3:~/programs$ ';
const total = (t: string) => <>Total: <span style={{background: YELLOW, color: '#1E2420'}}>{t}</span></>;

export const TerminalRun: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = clock(beats, beat);
	const p = (a: number) => (f >= at(a) ? pop(f, fps, at(a)) : 0);
	const tabAt = at(0.48);
	const upAt = at(0.86);
	const items: TermItem[] = [
		{p: P, cmd: 'cd programs', at: at(0.11), cpf: 1.8, enterAt: at(0.21)},
		{p: P2, cmd: 'python market.py', at: 0, enterAt: at(0.56), typed: (g) => (g > tabAt + 4 ? 'python market.py' : 'python mar'.slice(0, Math.max(0, Math.floor((g - at(0.25)) / 3))))},
		{p: 'How many kg? ', pc: OUT, cmd: '2.5', at: at(0.61), cpf: 3, enterAt: at(0.66)},
		{p: 'Price per kg? ', pc: OUT, cmd: '120', at: at(0.68), cpf: 3, enterAt: at(0.73), out: [{t: total('300.0')}]},
		{p: P2, cmd: 'python market.py', at: 0, enterAt: at(0.95), typed: (g) => (g > upAt + 4 ? 'python market.py' : '')},
		{p: 'How many kg? ', pc: OUT, cmd: '', at: Infinity},
	];
	const key = (label: string, a: number, b: number, down: number, txt: string) => {
		const o = interpolate(f, [at(a), at(a) + 8, at(b), at(b) + 8], [0, 1, 1, 0], clamp);
		return (
			<div style={{position: 'absolute', left: 40, top: 516, display: 'flex', alignItems: 'center', gap: 26, opacity: o}}>
				<Keycap label={label} size={110} w={label === 'Tab' ? 170 : 110} down={down} style={{fontSize: 50}} />
				<span style={{fontSize: 48, fontWeight: 800}}>{txt}</span>
			</div>
		);
	};
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<Term w={1700} h={498} items={items} f={f} fs={46} lines={7} scale={0.7 + 0.3 * pop(f, fps, 0)}>
				<EnterKey items={items} f={f} x={1450} y={76} />
				{f > tabAt + 4 && f < at(0.62) ? <div style={{position: 'absolute', left: 28 + (P2.length + 10) * 46 * CW, top: 54 + 14 + 60 + 54, width: 6 * 46 * CW, height: 7, background: YELLOW, opacity: interpolate(f, [at(0.56), at(0.61)], [1, 0], clamp)}} /> : null}
			</Term>
			{key('Tab', 0.38, 0.6, tap(f, tabAt, 6), 'finishes the name')}
			{key('↑', 0.78, 1.2, tap(f, upAt, 6), 'brings it back')}
			<div style={{position: 'absolute', right: 0, top: 520, background: 'white', border: `4px solid ${colors.line}`, borderRadius: 20, padding: '10px 28px', fontSize: 38, lineHeight: 1.35, transform: `scale(${p(0.24)})`, whiteSpace: 'pre'}}>
				<div><b>Linux:</b>      <span style={{fontFamily: mono}}>python3 market.py</span></div>
				<div><b>Windows:</b> <span style={{fontFamily: mono}}>python</span> or <span style={{fontFamily: mono}}>py market.py</span></div>
			</div>
		</div>
	);
};

export const RunAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = clock(beats, beat);
	const items: TermItem[] = [
		{p: P2, cmd: 'python market.py'},
		{p: 'How many kg? ', pc: OUT, cmd: '4', at: at(0.02), enterAt: at(0.12)},
		{p: 'Price per kg? ', pc: OUT, cmd: '50', at: at(0.24), enterAt: at(0.36), out: [{t: f >= at(0.44) ? total('200.0') : ''}]},
		...(f >= at(0.6) ? [{p: P2, cmd: '', at: Infinity, pc: PROMPT}] : []),
	];
	const s = f >= at(0.68) ? pop(f, fps, at(0.68)) : 0;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<Term w={1700} h={440} items={items} f={f} fs={54} lines={5}>
				<EnterKey items={items} f={Math.min(f, enterFrame(items[2]) + 30)} x={1440} y={170} />
			</Term>
			<At x={850} y={545} s={s}>
				<span style={{fontSize: 80, fontWeight: 800}}>
					4 kg × 50 = <span style={{color: BLUE}}>200</span> <span style={{color: colors.good}}>✓</span>
				</span>
			</At>
		</div>
	);
};

/* ---------------- pictures ---------------- */

/** Hook: one tune, the words change. */
export const SameSong: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = hookClock(beats[0].dur);
	const sw = f >= at(0.21);
	const calc = appear(f, at(0.76));
	const notes = [0, 1, 2, 3, 4, 5];
	const ny = [66, 42, 54, 18, 42, 30];
	const tune = f > at(0.44) && f < at(0.59) ? 1 : 0;
	const words = f > at(0.59) && f < at(0.74) ? 1 : 0;
	return (
		<>
			<div style={{position: 'absolute', left: 0, top: 150, fontSize: 200, lineHeight: 1, transform: `scale(${pop(f, fps, 4)}) rotate(${Math.sin(f / 8) * 3}deg)`}}>{sw ? '👨🏿‍🎤' : '👩🏾‍🎤'}</div>
			<div style={{position: 'absolute', left: 236, top: 0, width: 510, height: 330, background: 'white', borderRadius: 40, border: `6px solid ${topic.accent}`, boxSizing: 'border-box', transform: `scale(${pop(f, fps, 10)})`}}>
				{[0, 1, 2, 3, 4].map((i) => (
					<div key={i} style={{position: 'absolute', left: 28, right: 28, top: 62 + i * 24, height: 4, background: '#CFC6B4'}} />
				))}
				{notes.map((i) => {
					const beatOn = Math.floor(f / 9) % 6 === i ? 1 : 0;
					return (
						<div key={i} style={{position: 'absolute', left: 44 + i * 72, top: 20 + ny[i] - beatOn * 8, fontSize: 88, lineHeight: 1, color: tune || beatOn ? topic.accent : colors.ink, transform: `scale(${1 + tune * 0.12})`}}>♪</div>
					);
				})}
				<div style={{position: 'absolute', left: 0, right: 0, top: 218, textAlign: 'center', fontSize: 52, fontWeight: 800, color: words ? colors.bad : colors.ink, transform: `scale(${(sw ? pop(f, fps, at(0.21)) : 1) * (1 + words * 0.06)})`}}>
					{sw ? 'moja, mbili, tatu' : 'one, two, three'}
				</div>
			</div>
			<div style={{position: 'absolute', left: 236, top: 360, width: 510, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, fontSize: 48, fontWeight: 800, opacity: calc}}>
				<span style={{background: '#FFBF00', borderRadius: 16, padding: '8px 22px'}}>Scratch</span>
				<span>→</span>
				<span style={{background: '#1E2420', color: PROMPT, borderRadius: 16, padding: '8px 22px', fontFamily: mono}}>Python</span>
			</div>
		</>
	);
};

/** Quiz: the say block, then the matching print line. */
export const SayMatch: Visual = ({beatFrame: f, beats}) => {
	const d = beats[0].dur;
	const go = ease(f, d * 0.79, d * 0.83);
	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: 1700, height: 240}}>
			<div style={{position: 'absolute', left: 20, top: 74, width: 700, height: 90}}>
				<Block g="say" y={0} w={690} h={84} s={1} glow={0.6 + 0.4 * Math.sin(f / 9)} dim={0}>
					say <Oval g="mul">join <Oval white>Total:</Oval> <Oval g="mul"><Oval g="set">kg</Oval> * <Oval g="set">price</Oval></Oval></Oval>
				</Block>
			</div>
			<At x={800} y={116}>
				<span style={{fontSize: 90, fontWeight: 800}}>=</span>
			</At>
			<At x={1260} y={116} o={1 - go}>
				<span style={{fontSize: 140, fontWeight: 800, color: COL.say}}>?</span>
			</At>
			<At x={1270} y={116} o={go}>
				<span style={{fontFamily: mono, fontWeight: 700, fontSize: 50, background: SOFT.say, color: COL.say, border: `5px solid ${COL.say}`, borderRadius: 18, padding: '18px 24px', whiteSpace: 'pre'}}>
					print("Total:", <span style={{color: COL.mul}}>kg * price</span>)
				</span>
			</At>
		</div>
	);
};

export const visuals = {BlocksToCode, ThonnyRun, TerminalRun, RunAnswer, SameSong, SayMatch};
