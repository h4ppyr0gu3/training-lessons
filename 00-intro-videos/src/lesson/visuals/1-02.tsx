import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Keycap, Label, MouseShape, Pointer, Ripple, Stage, clamp, cueAt, hold, tap, tw, wallpaper} from './1-01';

/* ================================================================== */
/* Shared: a monitor and desktop icons (also used by 1-03).           */
/* ================================================================== */

/** A monitor frame; children are drawn inside the screen (inner box). */
export const Monitor: React.FC<{x: number; y: number; w: number; h: number; children: React.ReactNode; bg?: string}> = ({
	x,
	y,
	w,
	h,
	children,
	bg = wallpaper,
}) => (
	<>
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 26, background: '#2B2F2C'}} />
		<div
			style={{
				position: 'absolute',
				left: x + 18,
				top: y + 18,
				width: w - 36,
				height: h - 36,
				borderRadius: 10,
				overflow: 'hidden',
				background: bg,
			}}
		>
			{children}
		</div>
	</>
);

/** A desktop icon: emoji + name, centred at (x, y). */
export const DeskIcon: React.FC<{x: number; y: number; emoji: string; name: string; selected?: number; scale?: number; opacity?: number}> = ({
	x,
	y,
	emoji,
	name,
	selected = 0,
	scale = 1,
	opacity = 1,
}) => (
	<div
		style={{
			position: 'absolute',
			left: x - 85,
			top: y - 80,
			width: 170,
			height: 160,
			borderRadius: 16,
			display: 'flex',
			flexDirection: 'column',
			alignItems: 'center',
			justifyContent: 'center',
			background: `rgba(31,95,168,${0.45 * selected})`,
			border: `4px solid rgba(255,255,255,${selected})`,
			transform: `scale(${scale})`,
			opacity,
		}}
	>
		<div style={{fontSize: 86, lineHeight: 1}}>{emoji}</div>
		<div style={{fontSize: 32, fontWeight: 800, color: 'white', textShadow: '0 2px 4px rgba(0,0,0,0.6)', marginTop: 6}}>{name}</div>
	</div>
);

/** A simple window with title bar and the three buttons. */
export const MiniWindow: React.FC<{
	x: number;
	y: number;
	w: number;
	h: number;
	title: string;
	icon?: string;
	children?: React.ReactNode;
	scale?: number;
	opacity?: number;
	origin?: string;
	active?: boolean;
	hot?: 'min' | 'max' | 'close' | null;
	z?: number;
}> = ({x, y, w, h, title, icon, children, scale = 1, opacity = 1, origin = 'center', active = true, hot = null, z = 1}) => {
	const topic = useTopic();
	const btn = (k: 'min' | 'max' | 'close', label: string) => (
		<div
			style={{
				width: 64,
				height: 52,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				fontSize: 30,
				fontWeight: 800,
				color: hot === k && k === 'close' ? 'white' : colors.ink,
				background: hot === k ? (k === 'close' ? colors.bad : topic.soft) : 'transparent',
				borderRadius: 8,
			}}
		>
			{label}
		</div>
	);
	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: y,
				width: w,
				height: h,
				borderRadius: 12,
				overflow: 'hidden',
				background: 'white',
				boxShadow: active ? '0 14px 40px rgba(0,0,0,0.35)' : '0 6px 16px rgba(0,0,0,0.2)',
				transform: `scale(${scale})`,
				transformOrigin: origin,
				opacity,
				zIndex: z,
			}}
		>
			<div
				style={{
					height: 56,
					background: active ? '#E8E4DA' : '#F3F1EC',
					display: 'flex',
					alignItems: 'center',
					paddingLeft: 18,
					gap: 12,
					borderBottom: `2px solid ${colors.line}`,
				}}
			>
				{icon ? <span style={{fontSize: 30}}>{icon}</span> : null}
				<span style={{fontSize: 30, fontWeight: 800, color: active ? colors.ink : colors.muted}}>{title}</span>
				<span style={{flex: 1}} />
				{btn('min', '—')}
				{btn('max', '☐')}
				{btn('close', '✕')}
			</div>
			<div style={{position: 'relative', height: h - 56}}>{children}</div>
		</div>
	);
};

/* ================================================================== */
/* MouseDesk: hold, lift, click, double, right, drag, scroll          */
/* props.modes[beat]                                                  */
/* ================================================================== */

// the screen used in the action modes (inner coordinates below)
const SCR = {x: 480, y: 0, w: 1220, h: 630};
const IN = {x: SCR.x + 18, y: SCR.y + 18};
const GOAT = {x: 110, y: 100};
const COW = {x: 110, y: 290};
const CHICKEN = {x: 110, y: 480};
const FOLDER = {x: 760, y: 330};
const MOUSE_AT = {x: 230, y: 250};

const Note: React.FC<{x: number; y: number; a: number; children: React.ReactNode; w?: number}> = ({x, y, a, children, w = 420}) => (
	<div
		style={{
			position: 'absolute',
			left: x,
			top: y,
			width: w,
			textAlign: 'center',
			fontSize: 38,
			fontWeight: 800,
			color: colors.ink,
			opacity: a,
			transform: `translateY(${(1 - a) * 14}px)`,
		}}
	>
		{children}
	</div>
);

export const MouseDesk: Visual = ({beat, beatFrame: f, beats, modes = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const mode = (modes as string[])[beat] ?? 'click';
	const at = cueAt(beats, beat);

	/* ---------- hold: a big mouse with its parts ---------- */
	if (mode === 'hold') {
		const egg = pop(f, fps, at(0));
		const gl = appear(f, at(0.3), 8);
		const gr = appear(f, at(0.55), 8);
		const gw = appear(f, at(0.8), 8);
		const cur = f < at(0.55) ? 'l' : f < at(0.8) ? 'r' : 'w';
		const M = {x: 900, y: 300};
		return (
			<Stage>
				<div style={{position: 'absolute', left: 60, top: 260, width: 340, textAlign: 'center', transform: `scale(${egg})`}}>
					<div style={{fontSize: 190, lineHeight: 1}}>🥚</div>
					<div style={{fontSize: 46, fontWeight: 800, marginTop: 20}}>Hold softly</div>
				</div>
				<MouseShape x={M.x} y={M.y} glow={0} scale={2.2} left={gl * (cur === 'l' ? 1 : 0.35)} right={gr * (cur === 'r' ? 1 : 0.35)} wheel={gw} />
				<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0}}>
					<line x1={M.x - 60} y1={M.y - 120} x2={660} y2={140} stroke={topic.accent} strokeWidth={5} opacity={gl} />
					<line x1={M.x + 60} y1={M.y - 120} x2={1140} y2={140} stroke={topic.accent} strokeWidth={5} opacity={gr} />
					<line x1={M.x} y1={M.y - 60} x2={M.x + 260} y2={M.y + 150} stroke={topic.accent} strokeWidth={5} opacity={gw} />
				</svg>
				<Label x={660} y={120} anchor="right" a={gl} text="Left button ☝🏾 first finger" size={40} />
				<Label x={1140} y={120} anchor="left" a={gr} text="Right button: middle finger" size={40} />
				<Label x={M.x + 260} y={M.y + 170} anchor="left" a={gw} text="Wheel in the middle" size={40} />
			</Stage>
		);
	}

	/* ---------- lift: move to the edge, lift, carry back ---------- */
	if (mode === 'lift') {
		const T = {x: 40, y: 110, w: 700, h: 440}; // table
		const toEdge = tw(f, [at(0.02), at(0.24)], [0, 1]);
		const lift = tw(f, [at(0.28), at(0.36)], [0, 1]) * (1 - tw(f, [at(0.86), at(0.93)], [0, 1]));
		const back = tw(f, [at(0.4), at(0.84)], [0, 1]);
		const mx = 260 + toEdge * 380 - back * 380;
		const my = 330;
		const pointerX = 200 + toEdge * 460; // arrow only follows while on the table
		const still = appear(f, at(0.58), 10);
		return (
			<Stage>
				{/* table */}
				<div style={{position: 'absolute', left: T.x, top: T.y, width: T.w, height: T.h, borderRadius: '30px 0 0 30px', background: '#E9D8B4'}} />
				<div style={{position: 'absolute', left: T.x + T.w - 10, top: T.y, width: 14, height: T.h, background: '#C9A86E'}} />
				<div style={{position: 'absolute', left: T.x + 20, top: T.y + 14, fontSize: 34, fontWeight: 800, color: '#8B6B33'}}>table</div>
				<div style={{position: 'absolute', left: T.x + T.w - 150, top: T.y + T.h + 12, fontSize: 34, fontWeight: 800, color: '#8B6B33'}}>edge ↑</div>
				{/* shadow on the table while lifted */}
				<div
					style={{
						position: 'absolute',
						left: mx - 70 + 30 * lift,
						top: my - 100 + 40 * lift,
						width: 140,
						height: 200,
						borderRadius: 70,
						background: 'rgba(0,0,0,0.18)',
						filter: 'blur(6px)',
						opacity: lift,
					}}
				/>
				<MouseShape x={mx} y={my - 30 * lift} glow={lift} scale={1.2 + 0.25 * lift} />
				<Label x={mx} y={my - 200} a={lift} text="⬆ in the air" size={38} />
				{/* screen */}
				<Monitor x={800} y={40} w={880} h={520}>
					<DeskIcon x={100} y={100} emoji="🐐" name="goat" />
					<Pointer x={pointerX} y={240} />
				</Monitor>
				<div
					style={{
						position: 'absolute',
						left: 818 + pointerX - 170,
						top: 58 + 300,
						padding: '6px 18px',
						whiteSpace: 'nowrap',
						fontSize: 34,
						fontWeight: 800,
						color: 'white',
						background: topic.accent,
						borderRadius: 14,
						opacity: still,
						zIndex: 60,
					}}
				>
					arrow stays still
				</div>
			</Stage>
		);
	}

	/* ---------- the five actions on a desktop ---------- */
	let px = 600;
	let py = 320;
	let left = 0;
	let right = 0;
	let wheel = 0;
	const clicks: number[] = [];
	let goatSel = 0;
	let goatWin = 0;
	let menu = 0;
	let chick = {x: CHICKEN.x, y: CHICKEN.y, s: 1};
	let folderBounce = 1;
	let scroll = 0;
	let side: React.ReactNode = null;
	let extra: React.ReactNode = null;

	if (mode === 'click') {
		const c = at(0.24);
		px = tw(f, [at(0.02), c - 4], [600, GOAT.x + 10]);
		py = tw(f, [at(0.02), c - 4], [320, GOAT.y + 10]);
		left = tap(f, c, 6);
		clicks.push(c);
		goatSel = f > c ? 1 : 0;
		extra = <Label x={IN.x + GOAT.x + 140} y={IN.y + GOAT.y} anchor="left" a={appear(f, c + 10, 10)} text="chosen ✓" tone="good" size={40} />;
		side = (
			<Note x={20} y={470} a={appear(f, at(0.7), 10)}>
				📱 = one tap
			</Note>
		);
	} else if (mode === 'double') {
		const c = at(0.16);
		px = GOAT.x + 10;
		py = GOAT.y + 10;
		left = Math.max(tap(f, c, 4), tap(f, c + 9, 4));
		goatSel = 1;
		const c2 = at(0.7);
		const enterT = at(0.8);
		clicks.push(c, c + 9, c2);
		goatWin = appear(f, c + 14, 10) * (1 - appear(f, at(0.6), 6)) + appear(f, enterT + 6, 10);
		const inset = appear(f, at(0.6), 10);
		side = (
			<>
				<Note x={20} y={430} a={appear(f, c, 6) * (1 - inset)}>
					tak-tak 🚪
				</Note>
				<div style={{position: 'absolute', left: 40, top: 440, width: 380, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, opacity: inset}}>
					<div style={{fontSize: 38, fontWeight: 800}}>1 click +</div>
					<Keycap label="Enter ↵" w={170} h={84} size={34} down={tap(f, enterT, 8)} glow={tap(f, enterT, 8)} />
				</div>
			</>
		);
	} else if (mode === 'right') {
		const c = at(0.12);
		px = tw(f, [0, c - 4], [GOAT.x + 10, COW.x + 10]);
		py = tw(f, [0, c - 4], [GOAT.y + 10, COW.y + 10]);
		right = tap(f, c, 6);
		clicks.push(c);
		const escT = at(0.9);
		menu = appear(f, c + 4, 6) * (1 - appear(f, escT + 2, 6));
		side = (
			<>
				<Note x={20} y={420} a={appear(f, at(0.45), 10) * (1 - appear(f, at(0.7), 6))}>
					📱 = press and hold
				</Note>
				<div style={{position: 'absolute', left: 145, top: 450, opacity: appear(f, at(0.74), 8)}}>
					<Keycap label="Esc" w={170} h={90} size={40} down={tap(f, escT, 8)} glow={tap(f, escT, 8)} />
				</div>
			</>
		);
	} else if (mode === 'drag') {
		const press = at(0.08);
		const release = at(0.62);
		px = tw(f, [0, press - 4, press + 4, release], [COW.x + 10, CHICKEN.x + 10, CHICKEN.x + 10, FOLDER.x]);
		py = tw(f, [0, press - 4, press + 4, release], [COW.y + 10, CHICKEN.y + 10, CHICKEN.y + 10, FOLDER.y]);
		left = hold(f, press, release);
		clicks.push(press);
		const carry = f >= press + 4;
		const into = interpolate(f, [release, release + 10], [1, 0], clamp);
		chick = {x: carry ? px - 10 : CHICKEN.x, y: carry ? py - 10 : CHICKEN.y, s: into};
		folderBounce = 1 + 0.18 * Math.sin(interpolate(f, [release, release + 16], [0, Math.PI], clamp));
		extra = (
			<Label x={IN.x + FOLDER.x} y={IN.y + FOLDER.y + 130} a={appear(f, at(0.78), 10)} text="inside ✓" tone="good" size={40} />
		);
		side = (
			<Note x={20} y={440} a={appear(f, at(0.34), 10)}>
				🪣 carry it… put it down
			</Note>
		);
	} else if (mode === 'scroll') {
		const down = tw(f, [at(0.08), at(0.46)], [0, 1]);
		const up = tw(f, [at(0.56), at(0.9)], [0, 1]);
		scroll = (down - up) * 900;
		wheel = f > at(0.08) && f < at(0.92) ? 0.6 + 0.4 * Math.sin(f / 3) : 0;
		px = 900;
		py = 300;
		const dirDown = f < at(0.52);
		side = (
			<Note x={20} y={440} a={appear(f, at(0.06), 8)}>
				{dirDown ? '↓ towards you: page down' : '↑ away: page up'}
			</Note>
		);
	}

	const listTop = -scroll;
	return (
		<Stage>
			<MouseShape x={MOUSE_AT.x} y={MOUSE_AT.y} glow={0} scale={1.5} left={left} right={right} wheel={wheel} />
			{side}
			<Monitor x={SCR.x} y={SCR.y} w={SCR.w} h={SCR.h}>
				<DeskIcon x={GOAT.x} y={GOAT.y} emoji="🐐" name="goat" selected={goatSel} />
				<DeskIcon x={COW.x} y={COW.y} emoji="🐄" name="cow" selected={menu > 0 ? 1 : 0} />
				<DeskIcon x={FOLDER.x} y={FOLDER.y} emoji="📁" name="Practice" scale={folderBounce} />
				<DeskIcon x={chick.x} y={chick.y} emoji="🐔" name="chicken" scale={chick.s} opacity={chick.s > 0.05 ? 1 : 0} selected={mode === 'drag' && left > 0.5 ? 1 : 0} />
				{/* goat window */}
				{goatWin > 0.01 ? (
					<MiniWindow x={330} y={40} w={680} h={460} title="goat" icon="🐐" scale={0.6 + 0.4 * goatWin} opacity={goatWin} origin="top left">
						<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: 220}}>🐐</div>
					</MiniWindow>
				) : null}
				{/* right-click menu */}
				{menu > 0.01 ? (
					<div
						style={{
							position: 'absolute',
							left: COW.x + 20,
							top: COW.y + 20,
							width: 300,
							borderRadius: 14,
							background: 'white',
							boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
							padding: 10,
							opacity: menu,
							transform: `scale(${0.8 + 0.2 * menu})`,
							transformOrigin: 'top left',
							zIndex: 20,
						}}
					>
						{['Open', 'Copy', 'Rename', 'Delete'].map((m, i) => (
							<div key={m} style={{fontSize: 36, fontWeight: 700, padding: '8px 18px', borderRadius: 8, background: i === 0 ? topic.soft : 'transparent'}}>
								{m}
							</div>
						))}
					</div>
				) : null}
				{/* scroll: a long list */}
				{mode === 'scroll' ? (
					<MiniWindow x={240} y={20} w={760} h={550} title="Numbers 1 to 50" icon="📄">
						<div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
							<div style={{position: 'absolute', left: 40, top: listTop + 10, fontSize: 52, lineHeight: '64px', fontWeight: 700, color: BLUE}}>
								{Array.from({length: 50}).map((_, i) => (
									<div key={i}>{i + 1}</div>
								))}
							</div>
							<div style={{position: 'absolute', right: 10, top: 10 + (scroll / 2700) * 420, width: 14, height: 60, borderRadius: 7, background: '#B5AE9F'}} />
						</div>
					</MiniWindow>
				) : null}
				<Pointer x={px} y={py} />
				{clicks.map((c, i) => (
					<Ripple key={i} x={px} y={py} f={f} t={c} />
				))}
			</Monitor>
			{extra}
		</Stage>
	);
};

export const visuals = {MouseDesk};
