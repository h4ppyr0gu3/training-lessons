import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Cursor, Mark, Ripple, beatClock, glide, kf} from './1-13';
import {Term} from './2-08';
import type {TermItem} from './2-08';
import {quizReveal, typed} from './3-01';
import {At, BLUE, Chip, FlowArrow, PETER_KEY, Phone, PhotoFile, Sack, Stage, StoreRoom, W} from './5-01';
import {KeyParts} from './5-02';

/*
 * RustFS console kit (exported for the other storage videos):
 *   Shop        small store building; `open` 0..1 rolls up the shutter, `board` shows OPEN / CLOSED
 *   Laptop      laptop with anything on its screen
 *   Web         browser with a big, readable address bar; priv = private window
 *   Page        console page inside Web: "RustFS" strip with the path, and an optional button
 *   CBtn, Input, Panel, Switch, Mouse (pointer that glides and clicks)
 */

const UIB = '#2563C9';

/* ---------------- store, laptop ---------------- */

/** Drawn 400 x 420, scaled to width w. Put it in an <At>. */
export const Shop: React.FC<{w?: number; name?: string; open?: number; board?: boolean; door?: string; doorO?: number; glow?: number; roof?: string; children?: React.ReactNode}> = ({w = 400, name, open = 0, board, door, doorO = 1, glow = 0, roof = '#9C5A3C', children}) => {
	const on = open > 0.6;
	return (
		<div style={{width: w, height: w * 1.05, position: 'relative', filter: glow ? `drop-shadow(0 0 ${22 * glow}px #E0A100)` : undefined}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 400, height: 420, transform: `scale(${w / 400})`, transformOrigin: '0 0'}}>
				<svg width={400} height={420} style={{position: 'absolute', overflow: 'visible'}}>
					<rect x={24} y={104} width={352} height={306} fill="#EFE0C2" stroke="#8C6430" strokeWidth={8} />
					<path d="M-8 114 L200 2 L408 114 Z" fill={roof} stroke="#6E3B25" strokeWidth={6} strokeLinejoin="round" />
					<rect x={96} y={196} width={208} height={214} fill="#5A3A22" />
					<rect x={96} y={300} width={208} height={8} fill="#B07B45" />
				</svg>
				{[0, 1, 2].map((i) => <At key={i} x={132 + i * 68} y={268}><Sack w={58} /></At>)}
				{[0, 1, 2].map((i) => <At key={i} x={132 + i * 68} y={374}><Sack w={62} /></At>)}
				<div style={{position: 'absolute', left: 96, top: 196, width: 208, height: 214 * (1 - open), background: 'repeating-linear-gradient(#B9C0C4 0 16px, #98A1A6 16px 20px)', overflow: 'hidden'}}>
					{door ? <div style={{position: 'absolute', left: 0, right: 0, bottom: 38, textAlign: 'center', fontSize: 120, lineHeight: 1.1, fontWeight: 900, color: BLUE, opacity: doorO, textShadow: '0 0 8px white, 0 0 8px white'}}>{door}</div> : null}
				</div>
				<div style={{position: 'absolute', left: 88, top: 188, width: 224, height: 222, border: '8px solid #7A4A1E', borderBottom: 'none', boxSizing: 'border-box'}} />
				{name ? <At x={200} y={82}><div style={{fontSize: 44, fontWeight: 800, color: 'white', whiteSpace: 'nowrap'}}>{name}</div></At> : null}
				{board ? (
					<At x={200} y={152}>
						<div style={{background: on ? colors.good : colors.bad, color: 'white', fontSize: 46, fontWeight: 900, letterSpacing: 3, padding: '0 22px', borderRadius: 10, border: '5px solid white'}}>{on ? 'OPEN' : 'CLOSED'}</div>
					</At>
				) : null}
				{children}
			</div>
		</div>
	);
};

export const Laptop: React.FC<{w: number; h: number; children?: React.ReactNode; bg?: string}> = ({w, h, children, bg = '#1E2420'}) => (
	<div style={{position: 'relative', width: w, height: h}}>
		<div style={{position: 'absolute', left: w * 0.09, top: 0, width: w * 0.82, height: h - 34, boxSizing: 'border-box', border: '13px solid #3B4246', borderBottomWidth: 18, borderRadius: '20px 20px 0 0', background: bg, overflow: 'hidden'}}>{children}</div>
		<div style={{position: 'absolute', left: 0, bottom: 0, width: w, height: 36, borderRadius: '6px 6px 26px 26px', background: '#8B9398', borderTop: '5px solid #B9C0C4', boxSizing: 'border-box'}} />
		<div style={{position: 'absolute', left: w * 0.42, bottom: 22, width: w * 0.16, height: 12, borderRadius: '0 0 10px 10px', background: '#6A7277'}} />
	</div>
);

/* ---------------- browser and console ---------------- */

export const WEB_TOP = 84;
export const Web: React.FC<{x?: number; y?: number; w: number; h: number; url: React.ReactNode; size?: number; caret?: boolean; f?: number; lit?: number; priv?: boolean; s?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, w, h, url, size = 38, caret, f = 0, lit = 0, priv, s = 1, o = 1, children}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 20, overflow: 'hidden', background: 'white', border: '3px solid #B9B4AC', boxSizing: 'border-box', boxShadow: '0 10px 0 rgba(0,0,0,0.07)', transform: `scale(${s})`, opacity: o}}>
		<div style={{height: WEB_TOP, boxSizing: 'border-box', background: priv ? '#4A4458' : '#DCDFE3', display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px'}}>
			{priv ? <div style={{fontSize: 34, width: 54, height: 54, borderRadius: 30, background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>🕶️</div> : ['#E5534B', '#E2B93B', '#57AB5A'].map((c) => <div key={c} style={{width: 18, height: 18, borderRadius: 10, background: c, marginRight: -6, flexShrink: 0}} />)}
			<div style={{flex: 1, minWidth: 0, height: 60, borderRadius: 30, background: 'white', display: 'flex', alignItems: 'center', padding: '0 24px', fontFamily: mono, fontWeight: 700, fontSize: size, whiteSpace: 'pre', overflow: 'hidden', boxShadow: lit ? `0 0 0 ${7 * lit}px #F2B705` : undefined}}>
				{url}
				{caret && Math.floor(f / 12) % 2 === 0 ? <span style={{width: 4, height: size, background: colors.ink, marginLeft: 2}} /> : null}
			</div>
		</div>
		<div style={{position: 'absolute', left: 0, right: 0, top: WEB_TOP, bottom: 0}}>{children}</div>
	</div>
);

export const CONSOLE_URL = 'http://127.0.0.1:9001/rustfs/console/…';

export const CBtn: React.FC<{children: React.ReactNode; ghost?: boolean; red?: boolean; hot?: number; size?: number}> = ({children, ghost, red, hot = 0, size = 36}) => (
	<div style={{display: 'inline-block', whiteSpace: 'nowrap', fontSize: size, fontWeight: 700, padding: '9px 26px', borderRadius: 12, background: ghost ? 'white' : red ? colors.bad : UIB, color: ghost ? colors.ink : 'white', border: `3px solid ${ghost ? '#AEB4BC' : red ? colors.bad : UIB}`, boxShadow: hot ? `0 0 0 ${7 * hot}px #F2B705` : undefined}}>
		{children}
	</div>
);

/** Page body: title strip with path; right = button at the top right. */
export const Page: React.FC<{path: string[]; lit?: number; right?: React.ReactNode; children?: React.ReactNode}> = ({path, lit = 0, right, children}) => (
	<>
		<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 88, borderBottom: '3px solid #E1E4E8', display: 'flex', alignItems: 'center', padding: '0 34px', boxSizing: 'border-box'}}>
			<div style={{fontSize: 40, fontWeight: 800, whiteSpace: 'nowrap', padding: '2px 14px', borderRadius: 12, marginLeft: -14, boxShadow: lit ? `0 0 0 ${6 * lit}px #F2B705` : undefined}}>
				{path.map((p, i) => (
					<React.Fragment key={i}>
						{i ? <span style={{color: colors.muted}}> &gt; </span> : null}
						<span style={{color: i < path.length - 1 ? UIB : colors.ink}}>{p}</span>
					</React.Fragment>
				))}
			</div>
			<div style={{marginLeft: 'auto'}}>{right}</div>
		</div>
		<div style={{position: 'absolute', left: 0, right: 0, top: 88, bottom: 0}}>{children}</div>
	</>
);

/** One line of a console list. */
export const Row: React.FC<{y: number; icon?: React.ReactNode; name: string; lit?: number; right?: React.ReactNode; o?: number; w?: number | string}> = ({y, icon, name, lit = 0, right, o = 1, w}) => (
	<div style={{position: 'absolute', left: 34, right: w ? undefined : 34, width: w, top: y, height: 86, boxSizing: 'border-box', borderRadius: 14, border: '3px solid #E1E4E8', background: `rgba(252,226,130,${lit})`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 24px', opacity: o, fontSize: 42, fontWeight: 700}}>
		{icon ? <span style={{fontSize: 48, display: 'flex'}}>{icon}</span> : null}
		<span style={{color: UIB, fontFamily: mono, whiteSpace: 'pre'}}>{name}</span>
		<span style={{marginLeft: 'auto', display: 'flex', alignItems: 'center'}}>{right}</span>
	</div>
);

export const Input: React.FC<{label?: string; value: React.ReactNode; w: number | string; f?: number; caret?: boolean; err?: boolean; lit?: number; size?: number}> = ({label, value, w, f = 0, caret, err, lit = 0, size = 42}) => (
	<div style={{width: w}}>
		{label ? <div style={{fontSize: 34, fontWeight: 700, color: colors.muted, marginBottom: 4}}>{label}</div> : null}
		<div style={{height: 68, boxSizing: 'border-box', border: `4px solid ${err ? colors.bad : caret ? UIB : '#AEB4BC'}`, borderRadius: 12, background: 'white', display: 'flex', alignItems: 'center', padding: '0 18px', fontFamily: mono, fontWeight: 700, fontSize: size, whiteSpace: 'pre', boxShadow: lit ? `0 0 0 ${7 * lit}px #F2B705` : undefined}}>
			{value}
			{caret && Math.floor(f / 12) % 2 === 0 ? <span style={{width: 4, height: 40, background: colors.ink}} /> : null}
		</div>
	</div>
);

export const Panel: React.FC<{x: number; y: number; w: number; h: number; title?: string; s?: number; children?: React.ReactNode; close?: boolean}> = ({x, y, w, h, title, s = 1, children, close = true}) =>
	s <= 0.01 ? null : (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', background: 'white', border: '3px solid #C6CBD2', borderRadius: 20, boxShadow: '0 16px 50px rgba(0,0,0,0.28)', transform: `scale(${s})`, opacity: Math.min(1, s * 1.5), zIndex: 10}}>
			{title ? <div style={{position: 'absolute', left: 32, top: 18, fontSize: 42, fontWeight: 800, whiteSpace: 'nowrap'}}>{title}</div> : null}
			{close ? <div style={{position: 'absolute', right: 26, top: 12, fontSize: 44, color: colors.muted}}>×</div> : null}
			{children}
		</div>
	);

export const Switch: React.FC<{on: number}> = ({on}) => (
	<div style={{width: 92, height: 50, borderRadius: 25, background: on > 0.5 ? colors.good : '#B9C0C4', position: 'relative'}}>
		<div style={{position: 'absolute', top: 5, left: 5 + 42 * on, width: 40, height: 40, borderRadius: 20, background: 'white'}} />
	</div>
);

/** Pointer: pts = [frame, x, y][]; clicks = [frame, x, y][] in stage pixels. */
export const Mouse: React.FC<{f: number; pts: [number, number, number][]; clicks?: [number, number, number][]; o?: number}> = ({f, pts, clicks = [], o = 1}) => {
	const p = glide(f, pts);
	return o <= 0 ? null : (
		<div style={{position: 'absolute', left: 0, top: 0, zIndex: 60, opacity: o}}>
			{clicks.map(([t, x, y], i) => <Ripple key={i} x={x} y={y} f={f} at={t} />)}
			<Cursor x={p.x} y={p.y} size={62} />
		</div>
	);
};

export const Toast: React.FC<{x: number; y: number; s: number; children: React.ReactNode}> = ({x, y, s, children}) => (
	<At x={x} y={y} s={s} z={40}>
		<div style={{background: '#E3F3EA', border: `4px solid ${colors.good}`, color: '#1D6B3F', fontSize: 40, fontWeight: 800, padding: '8px 30px', borderRadius: 16, whiteSpace: 'nowrap'}}>✓ {children}</div>
	</At>
);

/* ================================================================== */
/* 5.4                                                                 */
/* ================================================================== */

/** Hook: a laptop grows a roof and becomes the store. */
export const LaptopStore: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const d = beats[0].dur;
	const t = (p: number) => 20 + p * (d - 65);
	const roof = pop(f, fps, t(0.16));
	const run = appear(f, t(0.42));
	const open = kf(f, [[t(0.7), 0], [t(0.88), 1]]);
	return (
		<Stage w={760} h={460}>
			<At x={380} y={305} s={pop(f, fps, 4)}>
				<Laptop w={620} h={310} bg="#5A3A22">
					{[0, 1, 2, 3].map((i) => <At key={i} x={80 + i * 108} y={150} ><Sack w={96} /></At>)}
					<div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: `${100 * (1 - open)}%`, background: '#1E2420', overflow: 'hidden', borderBottom: '8px solid #98A1A6', boxSizing: 'border-box'}}>
						<div style={{position: 'absolute', left: 0, right: 0, top: 56, textAlign: 'center', fontSize: 100, fontWeight: 800, color: 'white', opacity: run}}>RustFS</div>
						{run < 0.5 ? <div style={{position: 'absolute', left: 26, top: 16, fontFamily: mono, fontSize: 48, color: '#7FD18B'}}>$ {Math.floor(f / 12) % 2 ? '▌' : ''}</div> : null}
					</div>
				</Laptop>
			</At>
			<div style={{position: 'absolute', left: 0, top: (1 - roof) * -160, opacity: Math.min(1, roof * 1.5)}}>
				<svg width={760} height={170} style={{overflow: 'visible'}}>
					<path d="M60 156 L380 10 L700 156 Z" fill="#9C5A3C" stroke="#6E3B25" strokeWidth={7} strokeLinejoin="round" />
				</svg>
				<At x={380} y={112}><div style={{fontSize: 46, fontWeight: 800, color: 'white', whiteSpace: 'nowrap'}}>CO-OP STORE</div></At>
			</div>
			<At x={640} y={400} s={pop(f, fps, t(0.86))} r={-6 + Math.sin(f / 10) * 3} z={9}>
				<div style={{background: colors.good, color: 'white', fontSize: 64, fontWeight: 900, letterSpacing: 4, padding: '4px 28px', borderRadius: 14, border: '7px solid white', boxShadow: '0 8px 0 rgba(0,0,0,0.15)'}}>OPEN</div>
			</At>
		</Stage>
	);
};

/** Different stores, one language on every door. */
export const S3Stores: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = beatClock(beats, 0);
	const X = [560, 880, 1200, 1520];
	const inAt = [0.03, 0.32, 0.35, 0.38];
	const roofs = ['#4F7CAC', '#4F7CAC', '#6E8B5B', topic.accent];
	const lab: [string, number][] = [['big cloud', 0.43], ['big cloud', 0.46], ['free program', 0.54], ['RustFS', 0.65]];
	const us = appear(f, T(0.65));
	const talk = f > T(0.1) && f < T(0.32) ? (f - T(0.1)) / (T(0.32) - T(0.1)) : -1;
	return (
		<Stage>
			<div style={{position: 'absolute', left: 0, right: 0, top: 500, height: 10, borderRadius: 5, background: colors.line}} />
			<At x={190} y={360} s={pop(f, fps, 2)}>
				<Phone w={170} h={280}>
					<div style={{height: '100%', background: '#E3ECF7', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
						<div style={{fontSize: 78}}>🌽</div>
						<div style={{fontSize: 38, fontWeight: 800, color: BLUE}}>app</div>
					</div>
				</Phone>
			</At>
			{X.map((x, i) => (
				<React.Fragment key={x}>
					<At x={x} y={345} s={i ? (0.88 + 0.12 * pop(f, fps, T(inAt[i]))) * (i === 3 ? 1 + 0.08 * us : 1) : pop(f, fps, T(inAt[0]))} o={(i ? 0.22 + 0.78 * appear(f, T(inAt[i])) : 1) * (i < 3 ? 1 - 0.35 * us * (1 - appear(f, T(0.79))) : 1)}>
						<Shop w={270} door="S3" roof={roofs[i]} doorO={appear(f, T(i ? inAt[i] + 0.05 : 0.22))} glow={i === 3 ? us : 0} />
					</At>
					<At x={x} y={158} s={i < 2 ? pop(f, fps, T(lab[i][1])) : 0}><div style={{fontSize: 100}}>☁️</div></At>
					<At x={x} y={558} s={pop(f, fps, T(lab[i][1]))}>
						<Chip size={i === 3 ? 48 : 42} bg={i === 3 ? topic.accent : 'white'} color={i === 3 ? 'white' : colors.ink} border={roofs[i]}>{lab[i][0]}</Chip>
					</At>
				</React.Fragment>
			))}
			<At x={1520} y={138} s={pop(f, fps, T(0.73))}><Chip size={48} bg="#FCE9A8">free</Chip></At>
			{talk >= 0 ? (
				<At x={interpolate(talk < 0.5 ? talk * 2 : 2 - talk * 2, [0, 1], [290, 420])} y={260} z={20}><Chip size={56} bg={BLUE} color="white">S3</Chip></At>
			) : null}
			{X.map((x, i) => {
				const p = kf(f, [[T(0.8) + i * 6, 0], [T(0.87) + i * 6, 1]]);
				return p > 0 ? (
					<React.Fragment key={x}>
						<At x={interpolate(p, [0, 1], [230, x])} y={interpolate(p, [0, 1], [240, 420]) - Math.sin(p * Math.PI) * 200} o={p < 1 ? 1 : 0} z={20}><Chip size={56} bg={BLUE} color="white">S3</Chip></At>
						<Mark x={x + 100} y={270} ok size={80} s={pop(f, fps, T(0.87) + i * 6)} />
					</React.Fragment>
				) : null;
			})}
		</Stage>
	);
};

const START = [
	'chmod +x rustfs',
	'mkdir -p "$HOME/rustfs-data"',
	'export RUSTFS_ACCESS_KEY=rustfsadmin',
	'export RUSTFS_SECRET_KEY=rustfsadmin',
	'export RUSTFS_ADDRESS=127.0.0.1:9000',
	'export RUSTFS_CONSOLE_ENABLE=true',
	'export RUSTFS_CONSOLE_ADDRESS=127.0.0.1:9001',
];

/** Beats: 0 unzip and type the lines, 1 the window goes quiet. */
export const StartServer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = beatClock(beats, beat);
	const term = beat ? 1 : pop(f, fps, T(0.34));
	const step = (T(0.97) - T(0.44)) / START.length;
	const items: TermItem[] = beat
		? [...START.map((cmd) => ({p: '$ ', cmd})), {p: '$ ', cmd: './rustfs "$HOME/rustfs-data"', at: T(0.01), cpf: 0.8, enterAt: T(0.18)}, {p: '', cmd: '', at: Infinity}]
		: [...START.map((cmd, i) => ({p: '$ ', cmd, at: T(0.44) + i * step, cpf: (step - 9) / cmd.length, enterAt: T(0.44) + (i + 1) * step - 8})), {p: '$ ', cmd: '', at: Infinity}];
	const unzip = pop(f, fps, T(0.23));
	const open = kf(f, [[T(0.6), 0], [T(0.74), 1]]);
	const close = pop(f, fps, T(0.86));
	return (
		<Stage>
			{beat === 0 ? (
				<>
					<At x={270} y={130} s={pop(f, fps, 2)}>
						<div style={{textAlign: 'center'}}>
							<div style={{fontSize: 150, lineHeight: 1.1}}>{f > T(0.12) ? '📂' : '📁'}</div>
							<div style={{fontSize: 44, fontWeight: 800, fontFamily: mono}}>storage-kit</div>
						</div>
					</At>
					<At x={270} y={340} s={pop(f, fps, T(0.1))}>
						<div style={{display: 'flex', alignItems: 'center', gap: 16, background: 'white', border: `4px solid ${colors.line}`, borderRadius: 18, padding: '10px 22px'}}>
							<span style={{fontSize: 64, transform: `rotate(${Math.sin(Math.min(1, unzip) * Math.PI * 3) * 8}deg)`}}>🗜️</span>
							<span style={{fontFamily: mono, fontWeight: 700, fontSize: 40, whiteSpace: 'nowrap'}}>rustfs-linux-….zip</span>
						</div>
					</At>
					<FlowArrow a={[270, 400]} b={[270, 470]} p={kf(f, [[T(0.22), 0], [T(0.27), 1]])} />
					<At x={270} y={535} s={unzip}>
						<div style={{display: 'flex', alignItems: 'center', gap: 16, background: topic.soft, border: `4px solid ${topic.accent}`, borderRadius: 18, padding: '10px 30px'}}>
							<span style={{fontSize: 64}}>⚙️</span>
							<span style={{fontFamily: mono, fontWeight: 700, fontSize: 52}}>rustfs</span>
						</div>
					</At>
				</>
			) : (
				<>
					<At x={270} y={270} s={0.6 + 0.4 * pop(f, fps, 0)}><Shop w={430} name="RustFS" board open={open} glow={open} /></At>
					<At x={270} y={565} s={pop(f, fps, T(0.7))}><Chip size={50} bg={colors.good} color="white">The store is open</Chip></At>
				</>
			)}
			{term > 0.02 ? (
				<Term x={580} w={1120} h={640} items={items} f={f} fs={40} lines={10} scale={term}>
					{beat ? (
						<>
							<At x={230} y={545} s={pop(f, fps, T(0.2))}><Chip size={46} bg="#FCE9A8">quiet…</Chip></At>
							<At x={640} y={545} s={pop(f, fps, T(0.38))}><Chip size={46} bg="#FCE9A8">no new prompt: normal</Chip></At>
							<div style={{position: 'absolute', left: 12, top: 8, width: 38, height: 38, borderRadius: 24, border: '6px solid #FFB454', opacity: Math.min(1, close), boxSizing: 'border-box', transform: `scale(${1 + 0.12 * Math.sin(f / 5)})`}} />
							<At x={440} y={27} s={close} z={30}><div style={{background: colors.bad, color: 'white', fontSize: 38, lineHeight: '46px', fontWeight: 800, padding: '0 22px', borderRadius: 12, whiteSpace: 'nowrap'}}>← Don't close it</div></At>
						</>
					) : null}
				</Term>
			) : null}
			{beat === 0 ? <At x={1235} y={585} s={pop(f, fps, T(0.62))} z={10}><Chip size={42} bg="#FFF6DC" border={topic.accent}>📄 from your handout · Windows: Part 1</Chip></At> : null}
		</Stage>
	);
};

/** Two ports: programs at 9000, people at 9001. */
export const TwoDoors: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = beatClock(beats, 0);
	const a = kf(f, [[T(0.27), 0], [T(0.4), 1]]);
	const b = kf(f, [[T(0.55), 0], [T(0.68), 1]]);
	const door = (x: number, num: string, o: number, at: number) => (
		<>
			<div style={{position: 'absolute', left: x - 130, top: 290, width: 260, height: 284, background: '#FCE9A8', border: '9px solid #7A4A1E', borderBottom: 'none', boxSizing: 'border-box', overflow: 'hidden'}}>
				<At x={75} y={210}><Sack w={90} /></At>
				<At x={170} y={210}><Sack w={90} /></At>
				<div style={{position: 'absolute', left: 0, top: 0, height: '100%', width: 242, background: '#B0713A', transform: `scaleX(${1 - o * 0.86})`, transformOrigin: 'left'}}>
					<div style={{position: 'absolute', right: 18, top: 130, width: 24, height: 24, borderRadius: 12, background: '#F2C14E'}} />
				</div>
			</div>
			<At x={x} y={222} s={pop(f, fps, T(at))}>
				<div style={{background: 'white', border: `7px solid ${BLUE}`, color: BLUE, fontWeight: 900, fontSize: 92, lineHeight: 1.05, padding: '0 24px', borderRadius: 18}}>{num}</div>
			</At>
		</>
	);
	const truck = kf(f, [[T(0.27), -300], [T(0.46), 250]]);
	const man = kf(f, [[T(0.56), 1980], [T(0.72), 1450]]);
	return (
		<Stage>
			<div style={{position: 'absolute', left: 0, right: 0, top: 580, height: 12, borderRadius: 6, background: colors.line}} />
			<StoreRoom x={440} y={-20} w={820} h={620} sign="RustFS">{null}</StoreRoom>
			{door(660, '9000', a, 0.26)}
			{door(1040, '9001', b, 0.51)}
			<At x={850} y={430} s={pop(f, fps, T(0.17))}><Chip size={44} bg={topic.accent} color="white">ports</Chip></At>
			<At x={truck} y={500} z={8}><div style={{fontSize: 210, lineHeight: 1, transform: 'scaleX(-1)'}}>🚚</div></At>
			<At x={210} y={330} s={pop(f, fps, T(0.4))}><Chip size={46} border={BLUE}>programs</Chip></At>
			<At x={man - 30} y={490} z={8}><div style={{fontSize: 190, lineHeight: 1}}>🧍🏾</div></At>
			<At x={1485} y={330} s={pop(f, fps, T(0.81))}><Chip size={46} border={BLUE}>people</Chip></At>
			<At x={1475} y={175} s={pop(f, fps, T(0.66))}>
				<div style={{width: 430, height: 190, borderRadius: 16, border: '4px solid #B9B4AC', background: 'white', overflow: 'hidden'}}>
					<div style={{background: '#DCDFE3', padding: '8px 12px'}}><div style={{background: 'white', borderRadius: 20, fontFamily: mono, fontWeight: 700, fontSize: 36, padding: '2px 18px', whiteSpace: 'nowrap'}}>127.0.0.1:<span style={{background: '#FCD65C'}}>9001</span></div></div>
					<div style={{textAlign: 'center', fontSize: 52, fontWeight: 800, marginTop: 24}}>the console</div>
				</div>
			</At>
		</Stage>
	);
};

/** Beats: 0 type the address, 1 the login page. */
export const LogIn: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const clock = beatClock(beats, beat);
	// one timeline 0..1 over both beats; the cut is at 0.49
	const T = (p: number) => (beat === 0 ? (p < 0.49 ? clock(p / 0.49) : 1e5 + p * 1000) : p < 0.49 ? -1e5 + p * 1000 : clock((p - 0.49) / 0.51));
	const parts: [string, number, number, string, string][] = [
		['http://', 0.09, 0.2, 'web address', '#E9E2D2'],
		['127.0.0.1', 0.21, 0.36, 'this laptop', '#DCEFE3'],
		[':9001', 0.37, 0.48, 'the people’s door', '#FCE9A8'],
	];
	const url = parts.map((p) => typed(p[0], f, T(p[1]), T(p[2]))).join('');
	const grown = f > T(0.51);
	const extra = typed('/rustfs/console/…', f, T(0.52), T(0.6));
	const login = pop(f, fps, T(0.54));
	const inn = f > T(0.97);
	const acc = typed('rustfsadmin', f, T(0.74), T(0.82));
	const key = typed('•••••••••••', f, T(0.84), T(0.91));
	const OX = 960; // left of the login card
	let px = 0;
	const cw = 55.7;
	return (
		<Stage>
			<Web w={1700} h={640} size={46} f={f} caret={!grown && f > T(0.05)} lit={f > T(0.05) && f < T(0.64) ? 0.6 + 0.4 * Math.abs(Math.sin(f / 9)) : 0} url={<>{url}<span style={{background: '#FCE9A8'}}>{grown ? extra : ''}</span></>}>
				{!grown ? (
					<div style={{position: 'absolute', left: (1700 - 21 * cw) / 2, top: 150}}>
						{parts.map(([t, a, b, l, bg]) => {
							const left = px;
							px += t.length * cw;
							const w = t.length * cw;
							return (
								<React.Fragment key={t}>
									<div style={{position: 'absolute', left, top: 0, width: w, height: 130, background: bg, borderRadius: 12, opacity: appear(f, T(a))}} />
									<div style={{position: 'absolute', left, top: 0, height: 130, lineHeight: '130px', fontFamily: mono, fontWeight: 700, fontSize: 100, whiteSpace: 'pre'}}>{typed(t, f, T(a), T(b))}</div>
									<At x={left + w / 2} y={190} s={pop(f, fps, T(b) - 8)}><div style={{fontSize: 42, fontWeight: 800, whiteSpace: 'nowrap', color: colors.muted}}>{l}</div></At>
								</React.Fragment>
							);
						})}
					</div>
				) : inn ? (
					<Page path={['Buckets']} right={<CBtn>+ Create Bucket</CBtn>}><div style={{textAlign: 'center', fontSize: 60, fontWeight: 700, color: colors.muted, marginTop: 160}}>No Buckets</div></Page>
				) : (
					<div style={{background: '#F1F4F8', position: 'absolute', inset: 0}}>
						<Panel x={OX - 200} y={24} w={800} h={506} s={login} close={false}>
							<div style={{position: 'absolute', left: 40, top: 18, fontSize: 42, fontWeight: 800, color: UIB, borderBottom: `6px solid ${UIB}`, paddingBottom: 4}}>Key Login</div>
							<div style={{position: 'absolute', left: 40, top: 100}}><Input label="Account" value={acc} w={714} f={f} caret={f > T(0.7) && f < T(0.83)} lit={f > T(0.69) && f < T(0.76) ? 1 : 0} /></div>
							<div style={{position: 'absolute', left: 40, top: 236}}><Input label="Key" value={key} w={714} f={f} caret={f >= T(0.83) && f < T(0.92)} lit={f > T(0.69) && f < T(0.76) ? 1 : 0} /></div>
							<div style={{position: 'absolute', left: 40, top: 396}}><CBtn size={44} hot={appear(f, T(0.92))}>Login</CBtn></div>
						</Panel>
						<At x={380} y={270} s={pop(f, fps, T(0.76))} r={-3}>
							<div style={{background: '#FFFBEF', border: `5px solid ${topic.accent}`, borderRadius: 16, padding: '20px 34px', fontSize: 42, fontWeight: 700, whiteSpace: 'nowrap', lineHeight: 1.4}}>
								<div style={{color: topic.accent, fontWeight: 800}}>📄 Handout</div>
								<div>Practice login:</div>
								<div style={{fontFamily: mono, fontSize: 46}}>rustfsadmin</div>
								<div style={{fontFamily: mono, fontSize: 46}}>rustfsadmin</div>
							</div>
						</At>
					</div>
				)}
			</Web>
			<Mouse f={f} o={f > T(0.6) && !inn ? 1 : 0} pts={[[T(0.6), 1500, 600], [T(0.7), 1200, 262], [T(0.82), 1200, 262], [T(0.84), 1200, 398], [T(0.9), 1200, 398], [T(0.935), 870, 545]]} clicks={[[T(0.71), 1200, 262], [T(0.845), 1200, 398], [T(0.945), 870, 545]]} />
		</Stage>
	);
};

/** Create Bucket: the rule for names, the refused name, then the new bucket. */
export const MakeBucket: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const T = beatClock(beats, 0);
	const dlg = f < T(0.77) ? pop(f, fps, T(0.07)) : 0;
	const bad = f > T(0.45) && f < T(0.66);
	const err = f > T(0.58) && f < T(0.66);
	const name = f < T(0.45) ? typed('coop-photos', f, T(0.13), T(0.26)) : bad ? typed('Coop Photos', f, T(0.46), T(0.53)) : typed('coop-photos', f, T(0.66), T(0.7));
	const made = f > T(0.77);
	const rule = (t: React.ReactNode, i: number, at: number) => (
		<At x={250} y={240 + i * 110} s={pop(f, fps, T(at))} o={f > T(0.77) ? 0 : bad ? 0.45 : 1} z={20}><Chip size={46} border={colors.good}><span style={{color: colors.good}}>✓</span> {t}</Chip></At>
	);
	const DX = 520;
	return (
		<Stage>
			<Web w={1700} h={640} url={CONSOLE_URL}>
				<Page path={['Buckets']} right={<CBtn hot={f < T(0.07) ? 1 : 0}>+ Create Bucket</CBtn>}>
					{made ? <Row y={40} icon="🪣" name="coop-photos" lit={appear(f, T(0.82))} right={<span style={{color: colors.muted}}>empty</span>} /> : <div style={{textAlign: 'center', fontSize: 56, fontWeight: 700, color: colors.muted, marginTop: 150}}>No Buckets</div>}
				</Page>
				{dlg > 0 ? <div style={{position: 'absolute', inset: 0, background: 'rgba(31,42,36,0.22)', opacity: dlg}} /> : null}
				<Panel x={DX} y={30} w={1080} h={490} title="Create Bucket" s={dlg}>
					<div style={{position: 'absolute', left: 40, top: 92}}><Input label="Name" value={name} w={990} f={f} caret={f > T(0.11) && f < T(0.7)} err={err} size={54} /></div>
					<div style={{position: 'absolute', left: 40, top: 212, fontSize: 38, fontWeight: 800, color: colors.bad, whiteSpace: 'nowrap', opacity: err ? 1 : 0}}>Bucket names must not contain uppercase letters</div>
					<div style={{position: 'absolute', left: 40, top: 292, display: 'flex', alignItems: 'center', gap: 24, fontSize: 40, fontWeight: 700}}>Version <Switch on={0} /></div>
					<div style={{position: 'absolute', right: 40, bottom: 34}}><CBtn size={44} hot={f > T(0.7) ? 1 : 0}>Create</CBtn></div>
				</Panel>
			</Web>
			{rule('small letters', 0, 0.28)}
			{rule(<>a dash <span style={{fontFamily: mono}}>-</span></>, 1, 0.36)}
			{rule('no spaces', 2, 0.41)}
			<Mark x={1500} y={296} ok={false} size={90} s={err ? pop(f, fps, T(0.58)) : 0} />
			<Toast x={850} y={560} s={pop(f, fps, T(0.78)) * (1 - appear(f, T(1.02)))}>Create Success</Toast>
			<Mouse f={f} o={made ? 1 - appear(f, T(0.78)) : 1} pts={[[0, 1200, 420], [T(0.04), 1500, 132], [T(0.07), 1500, 132], [T(0.12), 1100, 310], [T(0.5), 1100, 330], [T(0.56), 1490, 560], [T(0.76), 1490, 560]]} clicks={[[T(0.05), 1500, 132], [T(0.57), 1490, 560], [T(0.74), 1490, 560]]} />
		</Stage>
	);
};

const FILE = '2026-12-22-maize.jpg';

/** Beats: 0 the upload box, 1 the full key. */
export const UploadKey: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const T = beatClock(beats, beat);
	if (beat === 0) {
		const inn = f > T(0.07);
		const dlg = pop(f, fps, T(0.2));
		const file = pop(f, fps, T(0.78));
		const DX = 330;
		return (
			<Stage>
				<Web w={1700} h={640} url={CONSOLE_URL}>
					{inn ? (
						<Page path={['coop-photos']} right={<CBtn hot={f < T(0.2) ? 1 : 0}>Upload File/Folder</CBtn>}>
							<div style={{textAlign: 'center', fontSize: 56, fontWeight: 700, color: colors.muted, marginTop: 150}}>No Objects</div>
						</Page>
					) : (
						<Page path={['Buckets']} right={<CBtn>+ Create Bucket</CBtn>}><Row y={40} icon="🪣" name="coop-photos" lit={0.7} /></Page>
					)}
					{dlg > 0.02 ? <div style={{position: 'absolute', inset: 0, background: 'rgba(31,42,36,0.22)', opacity: dlg}} /> : null}
					<Panel x={DX} y={14} w={1100} h={526} title="Upload File" s={dlg}>
						<div style={{position: 'absolute', left: 40, top: 80}}><Input label="Current Prefix" value={typed('farmers/M004/', f, T(0.38), T(0.6))} w={1016} f={f} caret={f > T(0.3) && f < T(0.62)} lit={f > T(0.26) && f < T(0.62) ? 1 : 0} size={54} /></div>
						<div style={{position: 'absolute', left: 40, top: 222}}><CBtn ghost size={42} hot={f > T(0.63) && f < T(0.76) ? 1 : 0}>Select File</CBtn></div>
						<div style={{position: 'absolute', left: 40, top: 312, width: 1016, height: 100, boxSizing: 'border-box', border: '4px dashed #C6CBD2', borderRadius: 14}} />
						<At x={548} y={362} s={file}><div style={{display: 'flex', alignItems: 'center', gap: 26, fontFamily: mono, fontWeight: 700, fontSize: 46}}><PhotoFile w={106} />{FILE}</div></At>
						<div style={{position: 'absolute', right: 40, bottom: 22}}><CBtn size={42} hot={f > T(0.88) ? 1 : 0}>Start Upload</CBtn></div>
					</Panel>
				</Web>
				<Mouse f={f} pts={[[0, 500, 380], [T(0.03), 330, 256], [T(0.08), 330, 256], [T(0.15), 1500, 132], [T(0.2), 1500, 132], [T(0.3), 900, 280], [T(0.6), 900, 300], [T(0.67), 520, 356], [T(0.82), 520, 356], [T(0.91), 1290, 585]]} clicks={[[T(0.04), 330, 256], [T(0.17), 1500, 132], [T(0.31), 900, 280], [T(0.69), 520, 356], [T(0.93), 1290, 585]]} />
			</Stage>
		);
	}
	const lvl = f < T(0.2) ? 0 : f < T(0.5) ? 1 : 2;
	const path = ['coop-photos', 'farmers', 'M004'].slice(0, lvl + 1);
	return (
		<Stage>
			<Web w={1700} h={340} url={CONSOLE_URL}>
				<Page path={path} lit={lvl === 2 ? 1 : 0} right={<CBtn>Upload File/Folder</CBtn>}>
					<Row y={40} icon={lvl < 2 ? '📁' : <PhotoFile w={78} />} name={['farmers/', 'M004/', FILE][lvl]} lit={0.6} />
				</Page>
			</Web>
			<Toast x={1290} y={258} s={pop(f, fps, 2)}>Task Management: Upload · Success</Toast>
			<Mouse f={f} o={1 - appear(f, T(0.55))} pts={[[0, 700, 300], [T(0.16), 260, 262], [T(0.3), 260, 262], [T(0.46), 220, 262]]} clicks={[[T(0.18), 260, 262], [T(0.48), 220, 262]]} />
			<KeyParts y={450} f={f} T={T} size={78} frameAt={0.16} parts={[{t: 'farmers/M004/', label: 'Current Prefix', at: 0.2}, {t: FILE, label: 'file name', at: 0.79}]} />
		</Stage>
	);
};

/** Beats: 0 details and download, 1 delete a test file only. */
export const GetDelete: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = beatClock(beats, beat);
	if (beat === 0) {
		const det = pop(f, fps, T(0.12));
		const saved = pop(f, fps, T(0.74));
		const lit = (a: number, b: number) => (f > T(a) && f < T(b) ? 1 : 0);
		const fact = (l: string, v: string, a: number, b: number, big = false) => (
			<div style={{background: lit(a, b) ? '#FCE282' : undefined, borderRadius: 12, padding: '4px 14px', marginLeft: -14}}>
				<div style={{fontSize: 34, fontWeight: 700, color: colors.muted}}>{l}</div>
				<div style={{fontFamily: mono, fontWeight: 700, fontSize: big ? 40 : 42, color: BLUE, whiteSpace: 'nowrap'}}>{v}</div>
			</div>
		);
		return (
			<Stage>
				<Web w={1700} h={640} url={CONSOLE_URL}>
					<Page path={['coop-photos', 'farmers', 'M004']}><Row y={40} icon={<PhotoFile w={78} />} name={FILE} lit={0.6} /></Page>
				</Web>
				<Panel x={860} y={104} w={820} h={520} title="Object Details" s={det}>
					<div style={{position: 'absolute', left: 36, top: 84, right: 20}}>
						{fact('Object Name', PETER_KEY, 0.33, 0.44, true)}
						<div style={{display: 'flex', gap: 70, marginTop: 12}}>
							{fact('Object Size', '2.4 MB', 0.44, 0.5)}
							{fact('Object Type', 'image/jpeg', 0.5, 0.56)}
						</div>
						<div style={{marginTop: 12}}>{fact('Last Modified Time', '2026-12-22', 0.56, 0.63)}</div>
					</div>
					<div style={{position: 'absolute', left: 36, bottom: 24}}><CBtn size={42} hot={f > T(0.61) ? 1 : 0}>Download</CBtn></div>
				</Panel>
				<At x={430} y={440} s={saved} z={30}>
					<div style={{background: 'white', border: `5px solid ${colors.good}`, borderRadius: 22, padding: '18px 26px', boxShadow: '0 14px 40px rgba(0,0,0,0.25)', textAlign: 'center'}}>
						<PhotoFile w={320} />
						<div style={{fontSize: 46, fontWeight: 800, color: colors.good, marginTop: 14, opacity: appear(f, T(0.84))}}>✓ the same photo</div>
					</div>
				</At>
				<FlowArrow a={[890, 580]} b={[690, 500]} bend={-30} p={kf(f, [[T(0.68), 0], [T(0.76), 1]])} />
				<Mouse f={f} pts={[[0, 700, 480], [T(0.09), 420, 262], [T(0.3), 420, 262], [T(0.62), 1010, 575]]} clicks={[[T(0.11), 420, 262], [T(0.66), 1010, 575]]} />
			</Stage>
		);
	}
	const menu = f > T(0.09) && f < T(0.25);
	const warn = f < T(0.52) ? pop(f, fps, T(0.25)) : 0;
	const gone = appear(f, T(0.53));
	const ask = pop(f, fps, T(0.38));
	return (
		<Stage>
			<Web w={1010} h={640} url={CONSOLE_URL} size={36}>
				<Page path={['coop-photos', 'test']}>
					{gone < 1 ? <Row y={30} icon={<PhotoFile w={78} kind="beans" />} name="test-photo.jpg" o={1 - gone} lit={0.5} right={<span style={{fontSize: 60, fontWeight: 900, padding: '0 14px'}}>⋮</span>} /> : null}
				</Page>
				<div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', fontSize: 52, fontWeight: 700, color: colors.muted, opacity: gone}}>Test file deleted</div>
			</Web>
			<Panel x={690} y={290} w={270} h={86} s={menu ? 1 : 0} close={false}><div style={{position: 'absolute', left: 26, top: 14, fontSize: 42, fontWeight: 700, color: colors.bad}}>🗑️ Delete</div></Panel>
			<Panel x={110} y={270} w={800} h={340} title="⚠️ Warning" s={warn}>
				<div style={{position: 'absolute', left: 34, top: 88, fontSize: 40, fontWeight: 600}}>Are you sure…?</div>
				<div style={{position: 'absolute', left: 34, top: 158, display: 'flex', alignItems: 'center', gap: 18, fontSize: 40, fontWeight: 700}}>
					<div style={{width: 40, height: 40, borderRadius: 8, border: '4px solid #8B9398', background: 'white', boxSizing: 'border-box'}} />
					Delete All Versions
					<span style={{fontSize: 36, color: topic.accent, fontWeight: 800}}>← leave empty</span>
				</div>
				<div style={{position: 'absolute', right: 36, bottom: 26}}><CBtn red size={42}>Delete</CBtn></div>
			</Panel>
			<Mouse f={f} o={1 - appear(f, T(0.58))} pts={[[0, 760, 430], [T(0.06), 925, 246], [T(0.12), 925, 246], [T(0.19), 800, 336], [T(0.3), 800, 336], [T(0.45), 780, 552]]} clicks={[[T(0.07), 925, 246], [T(0.21), 800, 336], [T(0.49), 780, 552]]} />
			<At x={1365} y={300} s={ask}>
				<div style={{width: 620, height: 590, boxSizing: 'border-box', background: 'white', border: `6px solid ${topic.accent}`, borderRadius: 30, padding: 28, textAlign: 'center'}}>
					<div style={{fontSize: 50, fontWeight: 800}}>A real photo</div>
					<div style={{display: 'flex', justifyContent: 'center', marginTop: 14}}><PhotoFile w={390} /></div>
					<div style={{fontSize: 56, fontWeight: 800, color: topic.accent, marginTop: 24, whiteSpace: 'nowrap', transform: `scale(${pop(f, fps, T(0.66))})`}}>✋🏾 Ask first!</div>
				</div>
			</At>
		</Stage>
	);
};

/** Try picture: the prefix with a gap for the learner's own number. */
export const YourPrefix: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = (p: number) => 15 + p * Math.max(60, beats[0].dur - 50 - 12 * 30);
	return (
		<Stage w={1000} h={300}>
			<div style={{position: 'absolute', left: 0, top: 10}}>
				<Input
					label="Current Prefix"
					w={980}
					size={58}
					lit={f > t(0.2) && f < t(0.6) ? 1 : 0}
					value={
						<>
							<span style={{opacity: appear(f, t(0.26))}}>farmers/</span>
							<span style={{background: '#FCD65C', borderRadius: 10, padding: '0 14px', margin: '0 6px', transform: `scale(${pop(f, fps, t(0.43)) * (1 + 0.03 * Math.sin(f / 8))})`}}>your number</span>
							<span style={{opacity: appear(f, t(0.56))}}>/</span>
						</>
					}
				/>
			</div>
			<At x={110} y={210} s={pop(f, fps, t(0.12))}><PhotoFile kind="beans" w={170} /></At>
			<FlowArrow a={[220, 210]} b={[392, 210]} p={kf(f, [[t(0.58), 0], [t(0.66), 1]])} />
			<At x={705} y={210} s={pop(f, fps, t(0.64))}><Chip size={39} bg={topic.soft} border={topic.accent}>full key = prefix + file name</Chip></At>
		</Stage>
	);
};

/** Quiz: the page won't open; the answer opens the store again. */
export const WontOpen: Visual = ({beatFrame: f, beats, share = 0.55}) => {
	const {fps} = useVideoConfig();
	const r = quizReveal(beats[0].dur, share as number);
	const open = kf(f, [[r + 60, 0], [r + 85, 1]]);
	const ok = f > r + 90;
	return (
		<Stage h={240}>
			<Web x={60} w={1080} h={232} url="http://127.0.0.1:9001" s={pop(f, fps, 14)} size={42}>
				<div style={{height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, fontSize: 52, fontWeight: 800, color: ok ? colors.good : colors.bad}}>{ok ? '✓ Key Login' : '⚠️ Unable to connect'}</div>
			</Web>
			{f < r ? (
				<At x={1420} y={120} s={pop(f, fps, 24) * (1 + 0.05 * Math.sin(f / 8))}><div style={{fontSize: 220, fontWeight: 900, color: '#A63D57', lineHeight: 1}}>?</div></At>
			) : (
				<At x={1420} y={118} s={pop(f, fps, r)}><Shop w={225} name="RustFS" board open={open} /></At>
			)}
		</Stage>
	);
};

export const visuals = {LaptopStore, S3Stores, StartServer, TwoDoors, LogIn, MakeBucket, UploadKey, GetDelete, YourPrefix, WontOpen};
