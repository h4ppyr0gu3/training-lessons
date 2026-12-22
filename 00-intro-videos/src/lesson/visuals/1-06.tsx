import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {H, Keycap, KeysOverlay, MockWindow, Pointer, Ripple, W, clamp, clock, glide, tap} from './1-05';

const SEL = '#CFE3FF';

/* ================================================================== */
/* HoldTap: Ctrl goes down and stays, C taps once, both rise.         */
/* A "key down" track under each key shows holding vs tapping.        */
/* ================================================================== */

export const HoldTap: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = clock(beats, beat);
	const f = beatFrame;
	// first, slow cycle (taught), then a quick rhythm cycle ("say it with me")
	const cycles = [
		{hold: t(0.14), tap: t(0.37), up: t(0.5)},
		{hold: t(0.76), tap: t(0.84), up: t(0.92)},
	];
	const ctrlDown = cycles.some((c) => f >= c.hold && f < c.up) ? 1 : 0;
	const cDown = Math.max(...cycles.map((c) => tap(f, c.tap, 6)));
	const words = [
		{w: 'Hold…', at: cycles[0].hold},
		{w: 'tap…', at: cycles[0].tap},
		{w: 'let go', at: cycles[0].up},
	];
	const rhythm = cycles[1];
	const wordOn = (i: number) => {
		const ats = [rhythm.hold, rhythm.tap, rhythm.up];
		return f >= ats[i] && f < ats[i] + 14;
	};
	// track: frames 0..end mapped to 0..trackW
	const end = beats[beat].dur;
	const trackW = 1100;
	const X = (fr: number) => (Math.min(fr, f) / end) * trackW;
	const bar = (from: number, to: number) => (f < from ? null : {left: X(from), width: Math.max(8, X(to) - X(from))});
	const ctrlBars = cycles.map((c) => bar(c.hold, c.up));
	const cBars = cycles.map((c) => bar(c.tap, c.tap + 12));
	const twoKeys = appear(f, 4);
	return (
		<div style={{position: 'relative', width: W, height: H, margin: '0 auto'}}>
			{/* keys */}
			<div style={{position: 'absolute', left: 120, top: 100, display: 'flex', alignItems: 'center', gap: 50, opacity: twoKeys}}>
				<div style={{position: 'relative'}}>
					<Keycap label="Ctrl" size={200} w={300} glow={ctrlDown > 0} down={ctrlDown} />
					<div style={{position: 'absolute', left: 110, top: -90, fontSize: 90, opacity: ctrlDown, transform: `translateY(${ctrlDown * 20}px)`}}>👇🏾</div>
				</div>
				<span style={{fontSize: 90, fontWeight: 800, color: colors.muted}}>+</span>
				<div style={{position: 'relative'}}>
					<Keycap label="C" size={200} glow={cDown > 0.3} down={cDown} />
					<div style={{position: 'absolute', left: 50, top: -90, fontSize: 90, opacity: cDown, transform: `translateY(${cDown * 20}px)`}}>👇🏾</div>
				</div>
			</div>
			{/* the three words */}
			<div style={{position: 'absolute', left: 1000, top: 40, display: 'flex', flexDirection: 'column', gap: 6}}>
				{words.map((w, i) => {
					const a = appear(f, w.at, 10);
					const hot = wordOn(i);
					return (
						<div
							key={w.w}
							style={{
								fontSize: 92,
								fontWeight: 800,
								color: hot ? 'white' : i === 0 ? topic.accent : colors.ink,
								background: hot ? topic.accent : 'transparent',
								borderRadius: 24,
								padding: '0 24px',
								opacity: a,
								transform: `translateX(${(1 - a) * 40}px) scale(${hot ? 1.06 : 1})`,
								transformOrigin: 'left center',
							}}
						>
							{i + 1}. {w.w}
						</div>
					);
				})}
			</div>
			{/* key-down tracks */}
			<div style={{position: 'absolute', left: 120, top: 400, opacity: appear(f, cycles[0].hold - 6)}}>
				<div style={{fontSize: 34, fontWeight: 700, color: colors.muted, marginBottom: 10}}>Key pressed down:</div>
				{[
					{k: 'Ctrl', bars: ctrlBars, note: 'held'},
					{k: 'C', bars: cBars, note: 'one tap'},
				].map((row) => (
					<div key={row.k} style={{display: 'flex', alignItems: 'center', gap: 24, marginBottom: 14}}>
						<div style={{width: 120, fontSize: 40, fontWeight: 800}}>{row.k}</div>
						<div style={{position: 'relative', width: trackW, height: 60, background: 'white', borderRadius: 14, boxShadow: '0 0 0 3px #E4DCCB'}}>
							{row.bars.map((b, i) =>
								b ? (
									<div
										key={i}
										style={{position: 'absolute', top: 8, height: 44, left: b.left, width: b.width, borderRadius: 10, background: topic.accent}}
									/>
								) : null,
							)}
						</div>
						<div style={{fontSize: 36, fontWeight: 700, color: topic.accent, opacity: appear(f, row.k === 'C' ? cycles[0].tap : cycles[0].up)}}>{row.note}</div>
					</div>
				))}
			</div>
			<div style={{position: 'absolute', left: 1000, top: 360, fontSize: 30, opacity: 0, transform: `scale(${pop(f, fps, 0)})`}} />
		</div>
	);
};

/* ================================================================== */
/* MarketList: Writer with a market list. Copy/paste, cut, undo/redo. */
/* ================================================================== */

type Item = {id: string; text: string};
const ITEMS: Item[] = [
	{id: 'S2', text: 'soap'},
	{id: 'T', text: 'tomatoes'},
	{id: 'O', text: 'onions'},
	{id: 'M', text: 'maize flour'},
	{id: 'C', text: 'cooking oil'},
	{id: 'S', text: 'soap'},
	{id: 'P1', text: 'onions'},
	{id: 'P2', text: 'onions'},
	{id: 'P3', text: 'onions'},
];
const LH = 50;
const WX = 0;
const WY = 0;
const WW = 1000;
const TOP = WY + 64 + 54 + 14; // first line top (title + menu + gap)
const TX = WX + 70; // text left

export const MarketList: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = clock(beats, beat);
	const f = beatFrame;

	// per-beat event times
	const ev = {
		dbl: t(0.16),
		copy: t(0.3),
		endClick: t(0.56),
		pastes: [t(0.62), t(0.74), t(0.86)],
		selS: t(0.04),
		cut: t(0.2),
		topClick: t(0.5),
		pasteTop: t(0.62),
		del: t(0.04),
		undo1: t(0.2),
		undo2: t(0.62),
		redo: t(0.8),
	};

	// visible amount 0..1 of each line
	const vis: Record<string, number> = {S2: 0, T: 1, O: 1, M: 1, C: 1, S: 1, P1: 0, P2: 0, P3: 0};
	const flash: Record<string, string | undefined> = {};
	let selected: string | null = null;
	let clipboard = '';
	if (beat === 0) {
		ev.pastes.forEach((p, i) => (vis[`P${i + 1}`] = appear(f, p + 3, 8)));
		if (f >= ev.dbl + 4 && f < ev.endClick) selected = 'O';
		if (f >= ev.copy + 4) clipboard = 'onions';
		ev.pastes.forEach((p, i) => {
			if (f >= p + 3 && f < p + 25) flash[`P${i + 1}`] = '#E3F3EA';
		});
	} else {
		vis.P1 = vis.P2 = vis.P3 = 1;
		clipboard = 'onions';
	}
	if (beat === 1) {
		if (f >= ev.selS + 4 && f < ev.cut + 4) selected = 'S';
		vis.S = 1 - appear(f, ev.cut + 4, 12);
		vis.S2 = appear(f, ev.pasteTop + 3, 10);
		if (f >= ev.cut + 4) clipboard = 'soap';
		if (f >= ev.pasteTop + 3 && f < ev.pasteTop + 30) flash.S2 = '#E3F3EA';
	}
	if (beat === 2) {
		clipboard = 'soap';
		vis.S = 0;
		vis.S2 = 1;
		// mistake: maize flour deleted, then Ctrl+Z brings it back
		const gone = f >= ev.del + 14 && f < ev.undo1 + 3;
		vis.M = gone ? 1 - appear(f, ev.del + 14, 8) : 1;
		if (f >= ev.del && f < ev.del + 14) flash.M = '#F9D3CE';
		if (f >= ev.undo1 + 3 && f < ev.undo1 + 40) flash.M = '#CDEBD8';
		// undo too much: soap at the top goes; Ctrl+Y brings it back
		if (f >= ev.undo2 + 3 && f < ev.redo + 3) vis.S2 = 1 - appear(f, ev.undo2 + 3, 8);
		if (f >= ev.redo + 3 && f < ev.redo + 40) flash.S2 = '#CDEBD8';
	}

	// line layout
	const ys: Record<string, number> = {};
	let y = TOP;
	for (const it of ITEMS) {
		ys[it.id] = y;
		y += LH * vis[it.id];
	}
	const endY = y;

	// pointer path
	let pts: [number, number, number][];
	if (beat === 0)
		pts = [
			[0, 700, 520],
			[ev.dbl - 18, 700, 520],
			[ev.dbl - 2, TX + 70, ys.O + 16],
			[ev.endClick - 20, TX + 70, ys.O + 16],
			[ev.endClick - 2, TX + 280, ys.S + 22],
		];
	else if (beat === 1)
		pts = [
			[0, TX + 280, 520],
			[ev.selS - 2, TX + 50, ys.S + 16],
			[ev.topClick - 20, TX + 50, ys.S + 16],
			[ev.topClick - 2, TX + 4, TOP + 16],
		];
	else pts = [[0, 760, 560]];
	const p = glide(f, pts);

	// right-hand panel
	const RX = 1060;
	const copyFlash = beat === 0 ? interpolate(f, [ev.copy + 2, ev.copy + 6, ev.copy + 20], [0, 1, 0], clamp) : 0;
	const clipPulse = beat === 0 ? pop(f, fps, ev.copy + 4) : beat === 1 ? pop(f, fps, ev.cut + 4) : 1;

	return (
		<div style={{position: 'relative', width: W, height: H, margin: '0 auto'}}>
			<MockWindow x={WX} y={WY} w={WW} h={H - 10} title="market-list.odt – Writer" menu={['File', 'Edit', 'View', 'Insert']}>
				<div style={{position: 'absolute', left: 24, right: 24, top: 0, bottom: 0, background: '#FBFAF7', boxShadow: '0 0 0 2px #EEE8DC'}} />
			</MockWindow>
			{ITEMS.map((it) => {
				const v = vis[it.id];
				if (v <= 0.01) return null;
				const sel = selected === it.id;
				const lift = beat === 1 && it.id === 'S' ? (1 - v) * -60 : 0;
				return (
					<div
						key={it.id}
						style={{
							position: 'absolute',
							left: TX - 10,
							top: ys[it.id] + lift,
							height: LH,
							display: 'flex',
							alignItems: 'center',
							fontSize: 42,
							opacity: v,
							transform: `scaleY(${Math.max(0.2, v)})`,
							transformOrigin: 'top',
							zIndex: 3,
						}}
					>
						<span style={{color: colors.muted, marginRight: 14}}>•</span>
						<span style={{background: sel ? SEL : flash[it.id] ?? 'transparent', borderRadius: 6, padding: '0 6px'}}>{it.text}</span>
					</div>
				);
			})}
			{/* text cursor after a click */}
			{(beat === 0 && f > ev.endClick && f < ev.pastes[2] + 6) || (beat === 1 && f > ev.topClick && f < ev.pasteTop + 3) ? (
				<div
					style={{
						position: 'absolute',
						left: beat === 0 ? TX + 260 : TX + 20,
						top: (beat === 0 ? endY : TOP) + 6,
						width: 4,
						height: LH - 12,
						background: colors.ink,
						opacity: Math.floor(f / 8) % 2 ? 0.2 : 1,
						zIndex: 4,
					}}
				/>
			) : null}

			{/* mistake marker in beat 2 */}
			{beat === 2 ? (
				<div
					style={{
						position: 'absolute',
						left: TX + 330,
						top: ys.M - 4,
						fontSize: 40,
						fontWeight: 800,
						color: f < ev.undo1 + 3 ? colors.bad : colors.good,
						opacity: interpolate(f, [ev.del, ev.del + 6, ev.undo1 + 40, ev.undo1 + 50], [0, 1, 1, 0], clamp),
						zIndex: 5,
					}}
				>
					{f < ev.undo1 + 3 ? '✗ deleted by mistake!' : '✓ back again'}
				</div>
			) : null}

			{/* clipboard */}
			<div style={{position: 'absolute', left: RX, top: 0, width: W - RX}}>
				<div style={{fontSize: 36, fontWeight: 700, color: colors.muted}}>📋 The computer remembers:</div>
				<div
					style={{
						marginTop: 10,
						height: 96,
						background: 'white',
						border: `4px dashed ${clipboard ? topic.accent : '#CFC6B4'}`,
						borderRadius: 18,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						fontSize: 52,
						fontWeight: 800,
						transform: `scale(${0.9 + 0.1 * clipPulse})`,
					}}
				>
					{clipboard || <span style={{color: '#B5AE9F', fontSize: 40}}>(nothing yet)</span>}
				</div>
			</div>
			{/* analogy cards */}
			{beat === 0 ? (
				<div style={{position: 'absolute', left: RX, top: 190, width: W - RX, opacity: appear(f, ev.copy + 10), transform: `scale(${pop(f, fps, ev.copy + 10)})`}}>
					<div style={{background: 'white', borderRadius: 26, padding: '22px 26px', boxShadow: `0 0 0 4px ${topic.accent}`}}>
						<div style={{fontSize: 46, fontWeight: 800}}>
							<span style={{fontSize: 70}}>📷</span> Copy = a photo
						</div>
						<div style={{fontSize: 40, marginTop: 6}}>
							<span style={{fontSize: 56}}>📄</span> The paper stays.
						</div>
					</div>
					<div style={{fontSize: 42, fontWeight: 800, color: topic.accent, marginTop: 22, opacity: appear(f, ev.pastes[1])}}>
						Paste again and again ✓
					</div>
				</div>
			) : null}
			{beat === 1 ? (
				<div style={{position: 'absolute', left: RX, top: 190, width: W - RX, opacity: appear(f, ev.cut + 6), transform: `scale(${pop(f, fps, ev.cut + 6)})`}}>
					<div style={{background: 'white', borderRadius: 26, padding: '22px 26px', boxShadow: `0 0 0 4px ${topic.accent}`}}>
						<div style={{fontSize: 46, fontWeight: 800}}>
							<span style={{fontSize: 70}}>✂️</span> Cut = it leaves
						</div>
						<div style={{fontSize: 40, marginTop: 6, opacity: appear(f, ev.pasteTop)}}>then lands where you paste.</div>
					</div>
				</div>
			) : null}
			{beat === 2 ? <Rubber f={f} from={ev.undo1 + 6} to={ev.undo2 - 8} redoAt={ev.redo} undo2={ev.undo2} x={RX} /> : null}
			{/* camera flash */}
			{copyFlash > 0 ? <div style={{position: 'absolute', inset: 0, background: 'white', opacity: copyFlash * 0.7, zIndex: 40}} /> : null}

			{beat === 0 ? <Ripple x={TX + 80} y={ys.O + 24} frame={f} at={ev.dbl} double /> : null}
			{beat === 0 ? <Ripple x={TX + 290} y={ys.S + 30} frame={f} at={ev.endClick} /> : null}
			{beat === 1 ? <Ripple x={TX + 60} y={ys.S + 24} frame={f} at={ev.selS} double /> : null}
			{beat === 1 ? <Ripple x={TX + 14} y={TOP + 24} frame={f} at={ev.topClick} /> : null}
			{beat < 2 ? <Pointer x={p.x} y={p.y} /> : null}

			{beat === 0 ? (
				<>
					<KeysOverlay keys={['Ctrl', 'C']} frame={f} at={ev.copy} len={40} />
					{ev.pastes.map((pp, i) => (
						<KeysOverlay key={i} keys={['Ctrl', 'V']} frame={f} at={pp} len={i === 2 ? 40 : 28} />
					))}
				</>
			) : null}
			{beat === 1 ? (
				<>
					<KeysOverlay keys={['Ctrl', 'X']} frame={f} at={ev.cut} len={40} />
					<KeysOverlay keys={['Ctrl', 'V']} frame={f} at={ev.pasteTop} len={40} />
				</>
			) : null}
			{beat === 2 ? (
				<>
					<KeysOverlay keys={['Delete']} frame={f} at={ev.del} len={14} />
					<KeysOverlay keys={['Ctrl', 'Z']} frame={f} at={ev.undo1} len={40} />
					<KeysOverlay keys={['Ctrl', 'Z']} frame={f} at={ev.undo2} len={34} />
					<KeysOverlay keys={['Ctrl', 'Y']} frame={f} at={ev.redo} len={40} />
				</>
			) : null}
		</div>
	);
};

/** A rubber rubs a pencil mistake away; then the undo / redo pair. */
const Rubber: React.FC<{f: number; from: number; to: number; redoAt: number; undo2: number; x: number}> = ({f, from, to, redoAt, undo2, x}) => {
	const topic = useTopic();
	const rub = interpolate(f, [from, to], [0, 1], clamp);
	const rx = Math.sin(rub * Math.PI * 7) * 110;
	return (
		<div style={{position: 'absolute', left: x, top: 190, width: W - x}}>
			<div
				style={{
					position: 'relative',
					height: 190,
					background: 'white',
					borderRadius: 26,
					boxShadow: `0 0 0 4px ${topic.accent}`,
					opacity: appear(f, from - 10),
					overflow: 'hidden',
				}}
			>
				<div style={{position: 'absolute', left: 30, top: 16, fontSize: 40, fontWeight: 800}}>Ctrl+Z = a rubber</div>
				<svg width={520} height={90} style={{position: 'absolute', left: 50, top: 80, opacity: 1 - rub}}>
					<path d="M5,60 C60,5 100,85 160,40 S260,10 300,55 S420,80 500,30" stroke="#555" strokeWidth={7} fill="none" strokeLinecap="round" />
				</svg>
				<div
					style={{
						position: 'absolute',
						left: 240 + rx,
						top: 84,
						width: 120,
						height: 70,
						borderRadius: 14,
						background: 'linear-gradient(90deg, #F48FB1 0 55%, #5C8DD6 55% 100%)',
						transform: 'rotate(-12deg)',
						opacity: rub > 0 && rub < 1 ? 1 : 0.0,
						boxShadow: '0 6px 0 rgba(0,0,0,0.12)',
					}}
				/>
				<div style={{position: 'absolute', left: 40, top: 100, fontSize: 44, fontWeight: 800, color: colors.good, opacity: appear(f, to)}}>
					✓ mistake gone
				</div>
			</div>
			<div style={{display: 'flex', gap: 20, marginTop: 24, opacity: appear(f, undo2 - 6)}}>
				<div style={{fontSize: 40, fontWeight: 700, lineHeight: 1.3}}>
					Undid too much?
					<br />
					<b style={{color: topic.accent, opacity: appear(f, redoAt)}}>Ctrl+Y = redo</b>
				</div>
			</div>
		</div>
	);
};

/* ================================================================== */
/* MoreShortcuts: beat 0 = four Ctrl tiles; beat 1 = window shortcuts */
/* ================================================================== */

const TILES = [
	{k: 'S', e: '💾', w: 'Save'},
	{k: 'A', e: '▦', w: 'Select all'},
	{k: 'F', e: '🔍', w: 'Find a word'},
	{k: 'P', e: '🖨️', w: 'Print'},
];

export const MoreShortcuts: Visual = (props) => (props.beat === 0 ? <CtrlTiles {...props} /> : <WindowKeys {...props} />);

const CtrlTiles: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = clock(beats, beat);
	const f = beatFrame;
	const ats = [t(0.12), t(0.26), t(0.4), t(0.55)];
	const dlgAt = t(0.64);
	const escAt = t(0.86);
	const current = ats.filter((a) => f >= a).length - 1;
	const dlg = f < escAt + 4 ? pop(f, fps, dlgAt) : 1 - appear(f, escAt + 4, 8);
	return (
		<div style={{position: 'relative', width: W, height: H, margin: '0 auto'}}>
			<div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 30, paddingTop: 40}}>
				{TILES.map((tl, i) => {
					const on = i === current;
					const s = pop(f, fps, ats[i] - 4);
					return (
						<div
							key={tl.k}
							style={{
								background: on ? 'white' : topic.soft,
								border: `5px solid ${on ? topic.accent : 'transparent'}`,
								borderRadius: 30,
								padding: '50px 10px',
								textAlign: 'center',
								opacity: f < ats[i] - 4 ? 0.35 : 1,
								transform: `scale(${f < ats[i] - 4 ? 0.92 : 0.92 + 0.08 * s * (on ? 1.04 : 1)})`,
								boxShadow: on ? `0 14px 0 ${topic.soft}` : 'none',
							}}
						>
							<div style={{display: 'flex', gap: 12, justifyContent: 'center', alignItems: 'center'}}>
								<Keycap label="Ctrl" size={84} down={on ? tap(f, ats[i], 14) : 0} />
								<span style={{fontSize: 44, fontWeight: 800}}>+</span>
								<Keycap label={tl.k} size={84} glow={f >= ats[i]} down={on ? tap(f, ats[i] + 5, 8) : 0} />
							</div>
							<div style={{fontSize: 150, marginTop: 30, height: 190, fontWeight: 800, color: topic.accent}}>{tl.e}</div>
							<div style={{fontSize: 54, fontWeight: 800}}>{tl.w}</div>
						</div>
					);
				})}
			</div>
			{/* print dialog: you do not have to print */}
			{dlg > 0.01 ? (
				<div
					style={{
						position: 'absolute',
						left: W / 2 - 430,
						top: 150,
						width: 860,
						background: 'white',
						borderRadius: 26,
						boxShadow: '0 0 0 4px #CFC6B4, 0 24px 50px rgba(0,0,0,0.25)',
						padding: '30px 40px',
						transform: `scale(${dlg})`,
						zIndex: 10,
					}}
				>
					<div style={{fontSize: 52, fontWeight: 800}}>🖨️ Print</div>
					<div style={{fontSize: 40, color: colors.muted, marginTop: 10}}>You do not have to print.</div>
					<div style={{display: 'flex', justifyContent: 'flex-end', gap: 26, marginTop: 30}}>
						<div
							style={{
								fontSize: 42,
								fontWeight: 800,
								padding: '14px 36px',
								borderRadius: 16,
								border: `4px solid ${colors.good}`,
								background: f >= escAt ? '#CDEBD8' : 'white',
								color: colors.good,
							}}
						>
							Cancel
						</div>
						<div style={{fontSize: 42, fontWeight: 800, padding: '14px 36px', borderRadius: 16, background: '#E4DCCB', color: colors.muted}}>Print</div>
					</div>
				</div>
			) : null}
			<KeysOverlay keys={['Ctrl', 'P']} frame={f} at={ats[3]} len={30} />
			<KeysOverlay keys={['Esc']} frame={f} at={escAt} len={40} />
		</div>
	);
};

const Screen: React.FC<{children: React.ReactNode; dark?: number}> = ({children, dark = 0}) => (
	<div
		style={{
			position: 'relative',
			width: 520,
			height: 330,
			borderRadius: 22,
			background: dark > 0 ? `rgba(31,42,36,${0.15 + 0.85 * dark})` : 'linear-gradient(160deg, #3E7C5A, #285A40)',
			boxShadow: '0 0 0 6px #2F3A34',
			overflow: 'hidden',
		}}
	>
		{children}
	</div>
);

const MiniWin: React.FC<{x: number; y: number; title: string; icon: string; front?: boolean; s?: number}> = ({x, y, title, icon, front, s = 1}) => (
	<div
		style={{
			position: 'absolute',
			left: x,
			top: y,
			width: 300,
			height: 200,
			background: 'white',
			borderRadius: 14,
			overflow: 'hidden',
			boxShadow: front ? '0 10px 24px rgba(0,0,0,0.35)' : 'none',
			opacity: front ? 1 : 0.85,
			zIndex: front ? 2 : 1,
			transform: `scale(${s})`,
		}}
	>
		<div style={{height: 50, background: '#2F3A34', color: 'white', fontSize: 34, fontWeight: 700, display: 'flex', alignItems: 'center', padding: '0 14px', gap: 10}}>
			{icon} {title}
		</div>
	</div>
);

const WindowKeys: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = clock(beats, beat);
	const f = beatFrame;
	const altTab = t(0.05);
	const altF4 = t(0.2);
	const warnAt = t(0.4);
	const lockAt = t(0.74);
	const swap = interpolate(f, [altTab + 6, altTab + 22], [0, 1], clamp);
	const closeS = 1 - appear(f, altF4 + 6, 10);
	const warn = pop(f, fps, warnAt);
	const lock = appear(f, lockAt + 6, 12);
	const panels = [
		{
			keys: ['Alt', 'Tab'],
			what: 'switch window',
			at: altTab,
			body: (
				<Screen>
					<MiniWin x={40 + 130 * swap} y={30 + 60 * swap} title="Writer" icon="📝" front={swap < 0.5} />
					<MiniWin x={170 - 130 * swap} y={90 - 60 * swap} title="Firefox" icon="🌐" front={swap >= 0.5} />
				</Screen>
			),
		},
		{
			keys: ['Alt', 'F4'],
			what: 'close window',
			at: altF4,
			body: (
				<Screen>
					{closeS > 0.01 ? <MiniWin x={110} y={60} title="Writer" icon="📝" front s={closeS} /> : null}
					{f >= warnAt - 2 ? (
						<div
							style={{
								position: 'absolute',
								left: 40,
								top: 70,
								width: 440,
								background: '#FFF3F1',
								border: `6px solid ${colors.bad}`,
								borderRadius: 20,
								padding: '18px 20px',
								transform: `scale(${warn})`,
								textAlign: 'center',
							}}
						>
							<div style={{fontSize: 46, fontWeight: 800, color: colors.bad}}>⚠️ Shut down?</div>
							<div style={{fontSize: 34, marginTop: 6}}>No window was open!</div>
						</div>
					) : null}
				</Screen>
			),
		},
		{
			keys: ['⊞', 'L'],
			what: 'lock: walk away',
			at: lockAt,
			body: (
				<Screen dark={lock}>
					<div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: lock}}>
						<div style={{fontSize: 130, transform: `scale(${pop(f, fps, lockAt + 10)})`}}>🔒</div>
						<div style={{color: 'white', fontSize: 38, fontWeight: 700}}>Locked</div>
					</div>
					{lock < 1 ? <MiniWin x={110} y={60} title="Calc" icon="📊" front s={1 - lock * 0.3} /> : null}
				</Screen>
			),
		},
	];
	return (
		<div style={{position: 'relative', width: W, height: H, margin: '0 auto', display: 'flex', justifyContent: 'space-between', paddingTop: 10}}>
			{panels.map((p, i) => {
				const a = appear(f, p.at - 8, 12);
				const live = f >= p.at && (i === 2 || f < panels[i + 1].at);
				return (
					<div key={i} style={{width: 540, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.3 + 0.7 * a}}>
						<div style={{display: 'flex', alignItems: 'center', gap: 12, height: 110}}>
							<Keycap label={p.keys[0]} size={88} glow={live} down={tap(f, p.at, 16)} />
							<span style={{fontSize: 44, fontWeight: 800}}>+</span>
							<Keycap label={p.keys[1]} size={88} glow={live} down={tap(f, p.at + 6, 10)} />
						</div>
						<div style={{marginTop: 20}}>{p.body}</div>
						<div style={{fontSize: 46, fontWeight: 800, marginTop: 22, color: live ? topic.accent : colors.ink}}>{p.what}</div>
					</div>
				);
			})}
		</div>
	);
};

export const visuals = {HoldTap, MarketList, MoreShortcuts};
