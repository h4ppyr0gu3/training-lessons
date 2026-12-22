import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Keycap, Label, Pointer, Ripple, Stage, StartLogo, YELLOW, clamp, cueAt, hold, tap, tw, typed} from './1-01';
import {DeskIcon, MiniWindow, Monitor} from './1-02';

/* ================================================================== */
/* WindowDesk: desktop, icons, taskbar; open an app by name; window    */
/* buttons; move; resize; switch (taskbar, Alt+Tab).                   */
/* props.modes[beat]: parts | open | book | hide | bigclose | move |   */
/*                    resize | switch | alttab                         */
/* ================================================================== */

const MON = {x: 0, y: 0, w: 1260, h: 630};
const IW = MON.w - 36; // inner width 1224
const IH = MON.h - 36; // inner height 594
const TB = 66; // taskbar height
const TBY = IH - TB / 2; // taskbar centre y
const tbX = {start: 44, files: 124, writer: 204, calc: 284};
const WIN = {x: 230, y: 40, w: 700, h: 420};
const MOVED = {x: 470, y: 70};
const CALC = {x: 640, y: 110, w: 440, h: 400};
const MAXW = {x: 0, y: 0, w: IW, h: IH - TB};
const btn = (r: {x: number; y: number; w: number}, k: 'min' | 'max' | 'close') => ({
	x: r.x + r.w - (k === 'close' ? 32 : k === 'max' ? 96 : 160),
	y: r.y + 28,
});
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const WriterPage: React.FC = () => (
	<div style={{position: 'absolute', inset: 0, background: '#ECE9E2'}}>
		<div style={{height: 46, background: '#F7F5F0', borderBottom: `2px solid ${colors.line}`, display: 'flex', gap: 14, alignItems: 'center', padding: '0 16px', fontSize: 26, fontWeight: 800, color: colors.muted}}>
			<span>B</span>
			<span style={{fontStyle: 'italic'}}>I</span>
			<span style={{textDecoration: 'underline'}}>U</span>
		</div>
		<div style={{position: 'absolute', left: '12%', right: '12%', top: 64, bottom: 0, background: 'white', padding: '30px 34px'}}>
			{[90, 70, 84, 50].map((w, i) => (
				<div key={i} style={{height: 14, width: `${w}%`, background: '#DDD8CC', borderRadius: 7, marginBottom: 22}} />
			))}
		</div>
	</div>
);

const CalcPad: React.FC = () => (
	<div style={{position: 'absolute', inset: 0, background: '#F3F1EC', padding: 18}}>
		<div style={{background: 'white', borderRadius: 10, textAlign: 'right', fontSize: 52, fontWeight: 800, color: BLUE, padding: '4px 18px'}}>0</div>
		<div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginTop: 14}}>
			{['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '+'].map((k) => (
				<div key={k} style={{background: 'white', borderRadius: 8, textAlign: 'center', fontSize: 34, fontWeight: 800, color: /\d/.test(k) ? BLUE : colors.ink, padding: '6px 0'}}>
					{k}
				</div>
			))}
		</div>
	</div>
);

const TaskItem: React.FC<{x: number; emoji: string; on?: boolean; glow?: number; show?: number}> = ({x, emoji, on, glow = 0, show = 1}) => (
	<div
		style={{
			position: 'absolute',
			left: x - 32,
			top: IH - TB + 5,
			width: 64,
			height: 56,
			borderRadius: 10,
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'center',
			fontSize: 36,
			background: glow > 0.05 ? `rgba(245,197,24,${0.6 * glow})` : on ? 'rgba(255,255,255,0.16)' : 'transparent',
			borderBottom: on ? '4px solid #9FD9B5' : '4px solid transparent',
			opacity: show,
			transform: `scale(${0.6 + 0.4 * show})`,
		}}
	>
		{emoji}
	</div>
);

/** The — ☐ ✕ buttons, big, in the side panel; `hot` is highlighted. */
const ButtonZoom: React.FC<{hot: 'min' | 'max' | 'close' | null; a: number}> = ({hot, a}) => {
	const topic = useTopic();
	const items: {k: 'min' | 'max' | 'close'; s: string; t: string}[] = [
		{k: 'min', s: '—', t: 'hide'},
		{k: 'max', s: '☐', t: 'big'},
		{k: 'close', s: '✕', t: 'close'},
	];
	return (
		<div style={{display: 'flex', gap: 14, opacity: a}}>
			{items.map((it) => {
				const on = hot === it.k;
				return (
					<div key={it.k} style={{textAlign: 'center'}}>
						<div
							style={{
								width: 116,
								height: 100,
								borderRadius: 16,
								background: on ? (it.k === 'close' ? colors.bad : topic.accent) : 'white',
								color: on ? 'white' : colors.ink,
								border: `4px solid ${on ? 'transparent' : '#CFC6B4'}`,
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								fontSize: 54,
								fontWeight: 800,
								transform: `scale(${on ? 1.08 : 1})`,
							}}
						>
							{it.s}
						</div>
						<div style={{fontSize: 36, fontWeight: 800, marginTop: 8, color: on ? colors.ink : colors.muted}}>{it.t}</div>
					</div>
				);
			})}
		</div>
	);
};

export const WindowDesk: Visual = ({beat, beatFrame: f, beats, modes = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const mode = (modes as string[])[beat] ?? 'parts';
	const at = cueAt(beats, beat);

	// defaults
	let px = 760;
	let py = 300;
	let shape: 'arrow' | 'resize' = 'arrow';
	const clicks: {t: number; x: number; y: number}[] = [];
	let writer = {x: WIN.x, y: WIN.y, w: WIN.w, h: WIN.h, s: 1, o: 1, origin: 'center'};
	let writerOn = true; // on the taskbar
	let writerTask = 1;
	let calc: typeof writer | null = null;
	let calcFront = false;
	let hot: 'min' | 'max' | 'close' | null = null;
	let glowWriterTask = 0;
	let glowCalcTask = 0;
	let side: React.ReactNode = null;
	let over: React.ReactNode = null; // drawn above the screen
	let menu: React.ReactNode = null;
	let partsGlow = {desk: 0, icons: 0, bar: 0};
	let titleGlow = 0;
	let switcher = 0;

	if (mode === 'parts') {
		writerOn = false;
		writer = {...writer, o: 0};
		writerTask = 0;
		const d = appear(f, at(0), 10);
		const i = appear(f, at(0.36), 10);
		const b = appear(f, at(0.7), 10);
		partsGlow = {desk: d * (f < at(0.36) ? 1 : 0.3), icons: i * (f < at(0.7) ? 1 : 0.3), bar: b};
		over = (
			<>
				<Label x={720} y={250} a={d} text="Desktop" />
				<Label x={240} y={300} anchor="left" a={i} text="← Icons" />
				<Label x={640} y={480} a={b} text="Taskbar ↓" />
			</>
		);
		const row = (a: number, l: string, r: string) => (
			<div style={{display: 'flex', alignItems: 'center', gap: 16, fontSize: 40, fontWeight: 800, opacity: a, transform: `translateX(${(1 - a) * 30}px)`, marginBottom: 34}}>
				<span style={{minWidth: 170}}>{l}</span>
				<span style={{color: topic.accent}}>=</span>
				<span>{r}</span>
			</div>
		);
		side = (
			<div style={{position: 'absolute', left: 1300, top: 120, width: 400}}>
				{row(d, 'Desktop', '🪵 table')}
				{row(i, 'Icons', '🔨 tools')}
				{row(b, 'Taskbar', '🗄️ shelf')}
			</div>
		);
	} else if (mode === 'open') {
		const superT = at(0.06);
		const startT = at(0.3);
		const t0 = at(0.46);
		const t1 = at(0.7);
		const enterT = at(0.9);
		const menuA = appear(f, superT + 2, 8) * (1 - appear(f, enterT + 4, 6));
		const word = typed('writer', f, t0, t1);
		px = tw(f, [at(0.15), startT - 3, startT + 10, startT + 30], [760, tbX.start, tbX.start, 640]);
		py = tw(f, [at(0.15), startT - 3, startT + 10, startT + 30], [300, TBY, TBY, 420]);
		clicks.push({t: startT, x: tbX.start, y: TBY});
		const winA = pop(f, fps, enterT + 6);
		writer = {...writer, s: 0.4 + 0.6 * winA, o: Math.min(1, winA * 1.5)};
		writerOn = f > enterT + 6;
		writerTask = writerOn ? 1 : 0;
		menu = (
			<div
				style={{
					position: 'absolute',
					left: 12,
					bottom: TB + 10,
					width: 520,
					height: 380,
					borderRadius: 16,
					background: '#F7F5F0',
					boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
					opacity: menuA,
					transform: `scale(${0.9 + 0.1 * menuA})`,
					transformOrigin: 'bottom left',
					padding: 20,
					zIndex: 5,
				}}
			>
				<div style={{background: 'white', border: `4px solid ${topic.accent}`, borderRadius: 12, padding: '8px 16px', fontSize: 40, fontWeight: 700, height: 66, display: 'flex', alignItems: 'center'}}>
					🔍&nbsp;{word}
					<span style={{opacity: Math.floor(f / 8) % 2 ? 0 : 1, color: topic.accent}}>|</span>
				</div>
				<div style={{marginTop: 18}}>
					{(word.length >= 2 ? ['📝 Writer'] : ['📝 Writer', '🧮 Calculator', '📁 Files']).map((a, i) => (
						<div
							key={a}
							style={{
								fontSize: 38,
								fontWeight: 700,
								padding: '10px 16px',
								borderRadius: 10,
								background: word.length >= 2 && i === 0 ? topic.accent : 'transparent',
								color: word.length >= 2 && i === 0 ? 'white' : colors.ink,
							}}
						>
							{a}
						</div>
					))}
				</div>
			</div>
		);
		side = (
			<div style={{position: 'absolute', left: 1300, top: 40, width: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
				<Keycap label="Super ⊞" w={260} h={110} size={42} down={tap(f, superT, 10)} glow={appear(f, superT - 4, 6) * (1 - appear(f, t0, 10))} />
				<div style={{fontSize: 36, fontWeight: 800, color: colors.muted, opacity: appear(f, startT - 10, 8)}}>or click Start</div>
				<div style={{fontSize: 40, fontWeight: 800, color: colors.ink, opacity: appear(f, t0, 8), fontFamily: 'monospace'}}>type: writer</div>
				<Keycap label="Enter ↵" w={220} h={110} size={42} down={tap(f, enterT, 10)} glow={appear(f, enterT - 8, 6)} />
			</div>
		);
	} else if (mode === 'book') {
		const a = interpolate(f, [at(0.15), at(0.3), at(0.95), at(0.95) + 20], [0, 1, 1, 0.25], clamp);
		over = (
			<>
				<svg width={WIN.w + 80} height={WIN.h + 80} viewBox="0 0 780 500" style={{position: 'absolute', left: 18 + WIN.x - 40, top: 18 + WIN.y - 40, opacity: a, zIndex: 30}}>
					<path d="M390 70 C 300 30, 120 30, 40 60 L 40 460 C 120 430, 300 430, 390 470 Z" fill="rgba(255,250,235,0.55)" stroke={topic.accent} strokeWidth={10} strokeLinejoin="round" />
					<path d="M390 70 C 480 30, 660 30, 740 60 L 740 460 C 660 430, 480 430, 390 470 Z" fill="rgba(255,250,235,0.55)" stroke={topic.accent} strokeWidth={10} strokeLinejoin="round" />
					<line x1={390} y1={70} x2={390} y2={470} stroke={topic.accent} strokeWidth={8} />
				</svg>
			</>
		);
		side = (
			<div style={{position: 'absolute', left: 1300, top: 140, width: 400, textAlign: 'center', opacity: a}}>
				<div style={{fontSize: 150}}>📖</div>
				<div style={{fontSize: 44, fontWeight: 800}}>a window</div>
				<div style={{fontSize: 36, fontWeight: 700, color: colors.muted}}>= a book open on the table</div>
			</div>
		);
	} else if (mode === 'hide') {
		const m = btn(WIN, 'min');
		const c1 = at(0.3);
		const c2 = at(0.84);
		px = tw(f, [at(0.08), c1 - 3, c1 + 8, c2 - 3], [760, m.x, m.x, tbX.writer]);
		py = tw(f, [at(0.08), c1 - 3, c1 + 8, c2 - 3], [300, m.y, m.y, TBY]);
		clicks.push({t: c1, x: m.x, y: m.y}, {t: c2, x: tbX.writer, y: TBY});
		const away = interpolate(f, [c1 + 2, c1 + 14], [0, 1], clamp) * (1 - interpolate(f, [c2 + 2, c2 + 16], [0, 1], clamp));
		const tx = tbX.writer - (WIN.x + WIN.w / 2);
		const ty = TBY - (WIN.y + WIN.h / 2);
		writer = {...writer, x: WIN.x + tx * away, y: WIN.y + ty * away, s: 1 - 0.95 * away, o: 1 - away * 0.9};
		hot = f > at(0.12) && f < c1 + 10 ? 'min' : null;
		glowWriterTask = away > 0.9 ? 0.6 + 0.4 * Math.sin(f / 4) : 0;
		over = <Label x={18 + tbX.writer + 60} y={18 + TBY - 120} anchor="left" a={appear(f, at(0.5), 10) * (1 - appear(f, c2 + 4, 8))} text="Not closed! Waiting here ↓" tone="good" />;
		side = (
			<div style={{position: 'absolute', left: 1290, top: 80}}>
				<ButtonZoom hot={f < c2 ? 'min' : null} a={appear(f, at(0.05), 10)} />
			</div>
		);
	} else if (mode === 'bigclose') {
		const c1 = at(0.12);
		const c2 = at(0.52);
		const c3 = at(0.84);
		const big = interpolate(f, [c1 + 2, c1 + 14], [0, 1], clamp) * (1 - interpolate(f, [c2 + 2, c2 + 14], [0, 1], clamp));
		const cur = {x: mix(WIN.x, MAXW.x, big), y: mix(WIN.y, MAXW.y, big), w: mix(WIN.w, MAXW.w, big), h: mix(WIN.h, MAXW.h, big)};
		const mN = btn(WIN, 'max');
		const mB = btn(MAXW, 'max');
		const x3 = btn(WIN, 'close');
		px = tw(f, [0, c1 - 3, c1 + 14, c2 - 3, c2 + 14, c3 - 3], [tbX.writer, mN.x, mB.x, mB.x, mN.x, x3.x]);
		py = tw(f, [0, c1 - 3, c1 + 14, c2 - 3, c2 + 14, c3 - 3], [TBY, mN.y, mB.y, mB.y, mN.y, x3.y]);
		clicks.push({t: c1, x: mN.x, y: mN.y}, {t: c2, x: mB.x, y: mB.y}, {t: c3, x: x3.x, y: x3.y});
		const gone = interpolate(f, [c3 + 2, c3 + 12], [0, 1], clamp);
		writer = {...cur, s: 1 - 0.1 * gone, o: 1 - gone, origin: 'center'};
		writerTask = 1 - gone;
		hot = f < c2 + 6 ? 'max' : f > c3 - 16 ? 'close' : null;
		side = (
			<div style={{position: 'absolute', left: 1290, top: 80}}>
				<ButtonZoom hot={f < c3 - 16 ? 'max' : 'close'} a={1} />
				<div style={{fontSize: 40, fontWeight: 800, marginTop: 40, textAlign: 'center', color: f > c3 ? colors.bad : topic.accent, opacity: appear(f, c1, 8)}}>
					{f > c3 ? 'closed ✕' : big > 0.5 ? 'fills the screen' : f > c2 ? 'normal size again' : ''}
				</div>
			</div>
		);
	} else if (mode === 'move') {
		const p0 = at(0.12);
		const r = at(0.85);
		const tb = {x: WIN.x + 260, y: WIN.y + 28};
		const t = tw(f, [p0 + 4, r], [0, 1]);
		const pos = {x: mix(WIN.x, MOVED.x, t), y: mix(WIN.y, MOVED.y, t)};
		px = tw(f, [0, p0 - 3], [760, tb.x]) + (pos.x - WIN.x);
		py = tw(f, [0, p0 - 3], [300, tb.y]) + (pos.y - WIN.y);
		clicks.push({t: p0, x: tb.x, y: tb.y});
		writer = {...writer, x: pos.x, y: pos.y, o: appear(f, 0, 8)};
		titleGlow = hold(f, p0, r);
		side = (
			<div style={{position: 'absolute', left: 1300, top: 140, width: 400, textAlign: 'center'}}>
				<div style={{fontSize: 44, fontWeight: 800, opacity: appear(f, p0, 8)}}>Hold the top bar</div>
				<div style={{fontSize: 100, opacity: appear(f, p0 + 10, 8)}}>↘</div>
				<div style={{fontSize: 44, fontWeight: 800, color: colors.good, opacity: appear(f, r, 8)}}>Let go ✓</div>
			</div>
		);
	} else if (mode === 'resize') {
		const corner0 = {x: MOVED.x + WIN.w, y: MOVED.y + WIN.h};
		const change = at(0.5);
		const d0 = at(0.72);
		const d1 = at(1) + 20;
		const grow = tw(f, [d0, d1], [0, 1]);
		const W2 = 1190 - MOVED.x;
		const H2 = IH - TB - 20 - MOVED.y;
		writer = {...writer, x: MOVED.x, y: MOVED.y, w: mix(WIN.w, W2, grow), h: mix(WIN.h, H2, grow)};
		// creep slowly to the corner
		px = tw(f, [at(0.02), change - 4], [MOVED.x + WIN.w - 200, corner0.x]) + (writer.w - WIN.w);
		py = tw(f, [at(0.02), change - 4], [MOVED.y + WIN.h - 140, corner0.y]) + (writer.h - WIN.h);
		shape = f >= change ? 'resize' : 'arrow';
		const a = appear(f, change, 8);
		side = (
			<div style={{position: 'absolute', left: 1300, top: 100, width: 400, textAlign: 'center'}}>
				<div style={{fontSize: 40, fontWeight: 800, color: colors.muted, opacity: appear(f, at(0.05), 8)}}>slowly to the corner…</div>
				<div style={{position: 'relative', height: 200, opacity: a, transform: `scale(${pop(f, fps, change)})`}}>
					<Pointer x={200} y={110} shape="resize" size={3.2} />
				</div>
				<div style={{fontSize: 44, fontWeight: 800, color: topic.accent, opacity: a}}>double arrow ⤡</div>
				<div style={{fontSize: 40, fontWeight: 800, marginTop: 20, opacity: appear(f, d0, 8)}}>now drag</div>
			</div>
		);
	} else if (mode === 'switch' || mode === 'alttab') {
		calc = {...CALC, s: 1, o: 1, origin: 'center'};
		if (mode === 'switch') {
			const c1 = at(0.4);
			const c2 = at(0.85);
			px = tw(f, [at(0.1), c1 - 3, c1 + 10, c2 - 3], [760, tbX.calc, tbX.calc, tbX.writer]);
			py = tw(f, [at(0.1), c1 - 3, c1 + 10, c2 - 3], [300, TBY, TBY, TBY]);
			clicks.push({t: c1, x: tbX.calc, y: TBY}, {t: c2, x: tbX.writer, y: TBY});
			calcFront = f > c1 && f < c2;
			glowCalcTask = tap(f, c1, 14);
			glowWriterTask = tap(f, c2, 14);
			side = (
				<div style={{position: 'absolute', left: 1300, top: 160, width: 400, textAlign: 'center'}}>
					<div style={{fontSize: 44, fontWeight: 800, opacity: appear(f, at(0.05), 8)}}>Two windows</div>
					<div style={{fontSize: 90, marginTop: 10}}>
						<span style={{opacity: calcFront ? 0.4 : 1}}>📝</span> <span style={{opacity: calcFront ? 1 : 0.4}}>🧮</span>
					</div>
					<div style={{fontSize: 40, fontWeight: 800, color: topic.accent, marginTop: 10, opacity: appear(f, c1, 8)}}>
						front: {calcFront ? 'Calculator' : 'Writer'}
					</div>
				</div>
			);
		} else {
			const a0 = at(0.18);
			const tabT = at(0.38);
			const rel = at(0.62);
			const altDown = hold(f, a0, rel);
			calcFront = f > rel;
			switcher = interpolate(f, [tabT, tabT + 6, rel, rel + 6], [0, 1, 1, 0], clamp);
			px = 1100;
			py = 520;
			side = (
				<div style={{position: 'absolute', left: 1290, top: 80, width: 410, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
					<div style={{fontSize: 34, fontWeight: 800, color: colors.muted}}>keys pressed</div>
					<div style={{display: 'flex', alignItems: 'center', gap: 16}}>
						<Keycap label="Alt" w={150} h={110} size={44} down={altDown} glow={altDown} />
						<span style={{fontSize: 50, fontWeight: 800}}>+</span>
						<Keycap label="Tab" w={150} h={110} size={44} down={tap(f, tabT, 8)} glow={tap(f, tabT, 8)} />
					</div>
					<div style={{fontSize: 38, fontWeight: 800, textAlign: 'center', lineHeight: 1.4}}>
						<div style={{opacity: appear(f, a0, 6)}}>hold Alt</div>
						<div style={{opacity: appear(f, tabT, 6)}}>tap Tab</div>
						<div style={{opacity: appear(f, rel, 6), color: colors.good}}>let go → jump ✓</div>
					</div>
				</div>
			);
		}
	}

	const writerWin =
		writer.o > 0.01 ? (
			<MiniWindow
				x={writer.x}
				y={writer.y}
				w={writer.w}
				h={writer.h}
				title="Writer"
				icon="📝"
				scale={writer.s}
				opacity={writer.o}
				origin={writer.origin}
				active={!calcFront}
				hot={hot}
				z={calcFront ? 1 : 2}
			>
				<WriterPage />
			</MiniWindow>
		) : null;

	return (
		<Stage h={640}>
			<Monitor x={MON.x} y={MON.y} w={MON.w} h={MON.h}>
				<DeskIcon x={90} y={90} emoji="📁" name="Documents" />
				<DeskIcon x={90} y={260} emoji="🗑️" name="Trash" />
				<DeskIcon x={90} y={430} emoji="📄" name="notes" />
				{/* glows for the parts beat */}
				<div style={{position: 'absolute', left: 6, top: 6, right: 6, bottom: TB + 6, borderRadius: 10, border: `8px solid ${YELLOW}`, opacity: partsGlow.desk}} />
				<div style={{position: 'absolute', left: 0, top: 4, width: 184, height: 520, borderRadius: 16, border: `8px solid ${YELLOW}`, opacity: partsGlow.icons}} />
				{calc ? (
					<MiniWindow x={calc.x} y={calc.y} w={calc.w} h={calc.h} title="Calculator" icon="🧮" active={calcFront} z={calcFront ? 2 : 1}>
						<CalcPad />
					</MiniWindow>
				) : null}
				{writerWin}
				{/* title bar glow while dragging */}
				{titleGlow > 0.01 ? (
					<div style={{position: 'absolute', left: writer.x - 4, top: writer.y - 4, width: writer.w + 8, height: 64, borderRadius: 12, border: `6px solid ${YELLOW}`, opacity: titleGlow, zIndex: 3}} />
				) : null}
				{/* taskbar */}
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: TB, background: 'rgba(20,30,25,0.9)', zIndex: 4}}>
					<div style={{position: 'absolute', inset: -8, border: `8px solid ${YELLOW}`, borderRadius: 8, opacity: partsGlow.bar}} />
					<div style={{position: 'absolute', left: tbX.start - 20, top: 13, width: 40, height: 40}}>
						<StartLogo size={40} />
					</div>
					<div style={{position: 'absolute', left: 0, top: -(IH - TB), width: IW, height: IH}}>
						<TaskItem x={tbX.files} emoji="📁" />
						<TaskItem x={tbX.writer} emoji="📝" on={writerOn} glow={glowWriterTask} show={writerTask} />
						{calc ? <TaskItem x={tbX.calc} emoji="🧮" on glow={glowCalcTask} /> : null}
					</div>
				</div>
				{menu}
				{/* Alt+Tab switcher */}
				{switcher > 0.01 ? (
					<div style={{position: 'absolute', left: 0, right: 0, top: 200, display: 'flex', justifyContent: 'center', zIndex: 10, opacity: switcher}}>
						<div style={{display: 'flex', gap: 30, background: 'rgba(30,36,32,0.92)', borderRadius: 24, padding: 30}}>
							{[
								{e: '📝', n: 'Writer', on: false},
								{e: '🧮', n: 'Calculator', on: true},
							].map((it) => (
								<div key={it.n} style={{width: 220, height: 170, borderRadius: 16, border: `6px solid ${it.on ? YELLOW : 'transparent'}`, background: 'rgba(255,255,255,0.1)', color: 'white', textAlign: 'center', paddingTop: 14}}>
									<div style={{fontSize: 80}}>{it.e}</div>
									<div style={{fontSize: 32, fontWeight: 800}}>{it.n}</div>
								</div>
							))}
						</div>
					</div>
				) : null}
				<Pointer x={px} y={py} shape={shape} />
				{clicks.map((c, i) => (
					<Ripple key={i} x={c.x} y={c.y} f={f} t={c.t} />
				))}
			</Monitor>
			{over}
			{side}
		</Stage>
	);
};

export const visuals = {WindowDesk};
