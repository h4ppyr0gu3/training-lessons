import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, H, Keyboard, Keycap, KeysOverlay, W, clamp, clock, layoutKeyboard, tap} from './1-05';

const SKIN = '#8D5A3B';

/* ================================================================== */
/* HomeRow: F and J (with bumps) glow, fingers land, "home".          */
/* ================================================================== */

const LEFT_FINGERS = ['a', 's', 'd', 'f'];
const RIGHT_FINGERS = ['j', 'k', 'l', ';'];

export const HomeRow: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = clock(beats, beat);
	const f = beatFrame;
	const U = 86;
	const P = U * 0.35;
	const {keys, width} = layoutKeyboard(U, {fRow: false});
	const kbW = width + 2 * P;
	const kbX = (W - kbW) / 2;
	const kbY = 100;
	const findAt = t(0.02);
	const bumpAt = t(0.14);
	const leftAt = t(0.3);
	const rightAt = t(0.43);
	const restAt = t(0.56);
	const homeAt = t(0.8);
	const pulse = 0.6 + Math.sin(f / 5) * 0.4;
	const fj = f >= findAt ? ['f', 'j'] : [];
	const home = f >= restAt ? [...LEFT_FINGERS, ...RIGHT_FINGERS] : fj;
	const bump = interpolate(f, [bumpAt, bumpAt + 8, bumpAt + 50, bumpAt + 60], [0, 1, 1, 0], clamp);
	const pos = (id: string) => {
		const k = keys.find((kk) => kk.id === id)!;
		return {x: kbX + P + k.x + k.width / 2, y: kbY + P + k.y + k.height / 2};
	};
	// fingertip dots
	const dots = [
		...LEFT_FINGERS.map((id, i) => ({id, at: id === 'f' ? leftAt : restAt + (3 - i) * 5, first: id === 'f'})),
		...RIGHT_FINGERS.map((id, i) => ({id, at: id === 'j' ? rightAt : restAt + i * 5 + 3, first: id === 'j'})),
	];
	const homeA = appear(f, homeAt, 12);
	const homeRowY = pos('a').y;
	return (
		<div style={{position: 'relative', width: W, height: H, margin: '0 auto'}}>
			<div style={{position: 'absolute', left: kbX, top: kbY}}>
				<Keyboard
					U={U}
					fRow={false}
					active={home}
					pulse={pulse}
					keyFont={34}
					override={(k) =>
						f >= restAt && !['f', 'j'].includes(k.id ?? '') && home.includes(k.id ?? '') ? {background: topic.soft, color: colors.ink, borderColor: topic.accent} : undefined
					}
					extra={(k) =>
						k.id === 'f' || k.id === 'j' ? (
							<div
								style={{
									position: 'absolute',
									bottom: U * 0.14,
									left: '50%',
									width: U * 0.36,
									marginLeft: -U * 0.18,
									height: 7,
									borderRadius: 4,
									background: f >= findAt ? 'white' : colors.ink,
									boxShadow: bump > 0 ? `0 0 0 ${6 * bump}px #F2C230` : 'none',
								}}
							/>
						) : null
					}
				/>
			</div>
			{/* bump callouts */}
			{['f', 'j'].map((id) => {
				const p = pos(id);
				return (
					<div
						key={id}
						style={{
							position: 'absolute',
							left: p.x - 90,
							top: p.y + 60,
							width: 180,
							textAlign: 'center',
							fontSize: 36,
							fontWeight: 800,
							color: '#9A6A00',
							opacity: bump,
							zIndex: 10,
						}}
					>
						↑ bump
					</div>
				);
			})}
			{/* fingertips */}
			{dots.map((d) => {
				const p = pos(d.id);
				const s = pop(f, fps, d.at);
				if (f < d.at) return null;
				const size = d.first ? 70 : 54;
				return (
					<div
						key={d.id}
						style={{
							position: 'absolute',
							left: p.x - size / 2,
							top: p.y - size / 2 - 4,
							width: size,
							height: size,
							borderRadius: '50%',
							background: SKIN,
							opacity: 0.82,
							border: d.first ? '5px solid #F2C230' : '3px solid #5E3A24',
							transform: `translateY(${(1 - s) * -60}px) scale(${0.6 + 0.4 * s})`,
							zIndex: 8,
						}}
					/>
				);
			})}
			{/* left / right hand labels */}
			{[
				{id: 'f', at: leftAt, txt: '🤚🏾 left first finger', side: -1},
				{id: 'j', at: rightAt, txt: 'right first finger 🤚🏾', side: 1},
			].map((h) => {
				const p = pos(h.id);
				const a = appear(f, h.at, 10) * (1 - appear(f, homeAt - 6, 8));
				return (
					<div
						key={h.id}
						style={{
							position: 'absolute',
							top: 20,
							left: h.side < 0 ? p.x - 470 : p.x - 30,
							width: 500,
							textAlign: h.side < 0 ? 'right' : 'left',
							fontSize: 40,
							fontWeight: 800,
							color: topic.accent,
							opacity: a,
						}}
					>
						{h.side < 0 ? `${h.txt} ↘` : `↙ ${h.txt}`}
					</div>
				);
			})}
			<div
				style={{
					position: 'absolute',
					left: pos('a').x - 56,
					width: pos(';').x - pos('a').x + 112,
					top: homeRowY - 54,
					height: 108,
					border: `7px solid #F2C230`,
					borderRadius: 26,
					opacity: homeA,
					zIndex: 9,
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: 14,
					textAlign: 'center',
					zIndex: 9,
					opacity: homeA,
					transform: `scale(${0.8 + 0.2 * homeA})`,
				}}
			>
				<span style={{fontSize: 64, fontWeight: 800, color: 'white', background: topic.accent, borderRadius: 24, padding: '4px 34px'}}>🏠 This is home</span>
			</div>
		</div>
	);
};

/* ================================================================== */
/* TypeAlong: target words, typed letters turn green / red.           */
/* ================================================================== */

type Stroke = {ch: string; at: number; bs?: boolean};

/** Replays keystrokes up to frame f; returns typed chars with ok flags. */
const replay = (strokes: Stroke[], target: string, f: number) => {
	const out: {ch: string; ok: boolean}[] = [];
	for (const s of strokes) {
		if (s.at > f) break;
		if (s.bs) out.pop();
		else out.push({ch: s.ch, ok: s.ch === target[out.length]});
	}
	return out;
};

const typeSpan = (text: string, from: number, per: number): Stroke[] => text.split('').map((ch, i) => ({ch, at: from + i * per}));

const TypedLine: React.FC<{
	target: string;
	typed: {ch: string; ok: boolean}[];
	size: number;
	f: number;
	marks?: Record<number, number>; // index → highlight strength
	color?: (i: number) => string | undefined;
}> = ({target, typed, size, f, marks = {}, color}) => {
	const topic = useTopic();
	const cw = size * 0.5;
	return (
		<div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
			{/* target */}
			<div style={{display: 'flex', fontFamily: mono, fontSize: size, fontWeight: 700, color: colors.ink}}>
				{target.split('').map((c, i) => {
					const m = marks[i] ?? 0;
					const next = i === typed.length;
					return (
						<span
							key={i}
							style={{
								width: cw,
								textAlign: 'center',
								position: 'relative',
								color: color?.(i) ?? colors.ink,
								background: m > 0 ? `rgba(242,194,48,${0.6 * m})` : 'transparent',
								borderRadius: 8,
								transform: `scale(${1 + 0.25 * m})`,
								borderBottom: next ? `6px solid ${topic.accent}` : '6px solid transparent',
							}}
						>
							{c === ' ' ? ' ' : c}
						</span>
					);
				})}
			</div>
			{/* typed */}
			<div
				style={{
					display: 'flex',
					fontFamily: mono,
					fontSize: size,
					fontWeight: 700,
					background: 'white',
					borderRadius: 18,
					boxShadow: '0 0 0 3px #CFC6B4',
					padding: '6px 0',
					minHeight: size * 1.3,
					width: target.length * cw + 20,
				}}
			>
				{typed.map((c, i) => (
					<span
						key={i}
						style={{
							width: cw,
							textAlign: 'center',
							color: c.ok ? colors.good : 'white',
							background: c.ok ? 'transparent' : colors.bad,
							borderRadius: 6,
						}}
					>
						{c.ch === ' ' ? ' ' : c.ch}
					</span>
				))}
				<span style={{width: 4, background: colors.ink, opacity: Math.floor(f / 8) % 2 ? 0.2 : 1, marginLeft: 2}} />
			</div>
		</div>
	);
};

const SENT = 'My name is Amina.';

export const TypeAlong: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = clock(beats, beat);
	const f = beatFrame;
	const size = 92;
	const cw = size * 0.5;

	if (beat === 0) {
		const start = t(0.16);
		const per = Math.max(4, (t(0.38) - start) / 13);
		const wrongAt = t(0.42);
		const bsAt = t(0.6);
		const rest = t(0.66);
		const strokes: Stroke[] = [
			...typeSpan('My name is Am', start, per),
			{ch: 'n', at: wrongAt},
			{ch: '', at: bsAt, bs: true},
			...typeSpan('ina.', rest, Math.max(4, (t(0.85) - rest) / 4)),
		];
		const typed = replay(strokes, SENT, f);
		const greens = typed.filter((c) => c.ok).length;
		const reds = typed.filter((c) => !c.ok).length;
		const x0 = (W - SENT.length * cw) / 2;
		return (
			<div style={{position: 'relative', width: W, height: H, margin: '0 auto'}}>
				<div style={{position: 'absolute', left: x0, top: 10, fontSize: 36, fontWeight: 700, color: colors.muted, opacity: appear(f, 2)}}>
					🎯 Target words — then you type below
				</div>
				<div style={{position: 'absolute', left: x0, top: 70}}>
					<TypedLine target={SENT} typed={typed} size={size} f={f} />
				</div>
				<div style={{position: 'absolute', left: x0, top: 380, display: 'flex', gap: 40, fontSize: 48, fontWeight: 800}}>
					<span style={{color: colors.good, opacity: appear(f, start)}}>✓ right letter = green</span>
					<span style={{color: colors.bad, opacity: appear(f, wrongAt)}}>✗ wrong = red</span>
				</div>
				<div style={{position: 'absolute', left: x0, top: 470, fontSize: 40, fontWeight: 700, color: colors.muted, opacity: appear(f, start)}}>
					{greens} green · {reds} red
				</div>
				<KeysOverlay keys={['n']} frame={f} at={wrongAt} len={20} />
				<KeysOverlay keys={['⌫ Backspace']} frame={f} at={bsAt} len={30} />
			</div>
		);
	}

	if (beat === 1) {
		const mAt = t(0.08);
		const aAt = t(0.38);
		const dotAt = t(0.64);
		const typed = SENT.split('').map((ch) => ({ch, ok: true}));
		const x0 = (W - SENT.length * cw) / 2;
		const mark = (at: number) => interpolate(f, [at, at + 8, at + 60, at + 75], [0, 1, 1, 0.35], clamp);
		const marks: Record<number, number> = {0: mark(mAt), 11: mark(aAt), 16: mark(dotAt)};
		const shift = (at: number, end: number, lower: string, upper: string) => {
			const a = interpolate(f, [at - 4, at + 6, Math.max(at + 7, end - 8), Math.max(at + 8, end)], [0, 1, 1, 0], clamp);
			return (
				<div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22, opacity: a}}>
					<Keycap label="Shift" size={110} w={220} glow down={f > at && f < at + 50 ? 1 : 0} />
					<span style={{fontSize: 70, fontWeight: 800}}>+</span>
					<Keycap label={lower} size={110} down={tap(f, at + 14, 10)} />
					<span style={{fontSize: 70, fontWeight: 800}}>=</span>
					<span style={{fontFamily: mono, fontSize: 120, fontWeight: 800, color: topic.accent}}>{upper}</span>
				</div>
			);
		};
		const dotA = appear(f, dotAt, 10);
		return (
			<div style={{position: 'relative', width: W, height: H, margin: '0 auto'}}>
				<div style={{position: 'absolute', left: x0, top: 70}}>
					<TypedLine target={SENT} typed={typed} size={size} f={f} marks={marks} />
				</div>
				<div style={{position: 'absolute', left: x0 - 10, top: 14, fontSize: 38, fontWeight: 800, color: topic.accent, opacity: appear(f, mAt)}}>
					start of sentence ↓
				</div>
				<div style={{position: 'absolute', left: x0 + 11 * cw - 10, top: 14, fontSize: 38, fontWeight: 800, color: topic.accent, opacity: appear(f, aAt)}}>
					↓ start of a name
				</div>
				{shift(mAt + 6, aAt + 2, 'm', 'M')}
				{shift(aAt + 6, dotAt - 2, 'a', 'A')}
				<div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 30, opacity: dotA}}>
					<Keycap label="." size={120} glow down={tap(f, dotAt + 10, 10)} style={{fontSize: 90}} />
					<span style={{fontSize: 60, fontWeight: 800}}>full stop at the end</span>
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 540, textAlign: 'center', fontSize: 40, color: colors.muted, opacity: appear(f, 4)}}>
					Hold <b>Shift</b>, tap the letter, let go
				</div>
			</div>
		);
	}

	// beat 2: phone number and email
	const PHONE = '0712 345 678';
	const MAIL = 'amina@example.com';
	const pFrom = t(0.04);
	const pPer = Math.max(4, (t(0.28) - pFrom) / PHONE.length);
	const mFrom = t(0.34);
	const mPer = Math.max(3, (t(0.56) - mFrom) / MAIL.length);
	const markAt = t(0.6);
	const checkFrom = t(0.8);
	const phoneTyped = replay(typeSpan(PHONE, pFrom, pPer), PHONE, f);
	const mailTyped = replay(typeSpan(MAIL, mFrom, mPer), MAIL, f);
	const lastPhone = phoneTyped.length ? PHONE[phoneTyped.length - 1] : '';
	const lastAt = pFrom + (phoneTyped.length - 1) * pPer;
	const sz = 72;
	const mk = (i: number, at: number) => interpolate(f, [at + i * 8, at + i * 8 + 8], [0, 1], clamp);
	const atIdx = MAIL.indexOf('@');
	const dotIdx = MAIL.indexOf('.');
	const check = interpolate(f, [checkFrom, checkFrom + 50], [0, 1], clamp);
	return (
		<div style={{position: 'relative', width: W, height: H, margin: '0 auto'}}>
			{/* number row */}
			<div style={{position: 'absolute', left: 60, top: 0, display: 'flex', gap: 10, alignItems: 'center'}}>
				<span style={{fontSize: 36, fontWeight: 700, color: colors.muted, width: 230}}>number row:</span>
				{'1234567890'.split('').map((d) => (
					<Keycap key={d} label={d} size={74} w={74} glow={f < mFrom && lastPhone === d} down={lastPhone === d ? tap(f, lastAt, 4) : 0} style={{color: f < mFrom && lastPhone === d ? 'white' : BLUE}} />
				))}
			</div>
			<div style={{position: 'absolute', left: 60, top: 120}}>
				<div style={{fontSize: 38, fontWeight: 800, marginBottom: 4}}>📞 Phone</div>
				<TypedLine target={PHONE} typed={phoneTyped} size={sz} f={f} color={(i) => (PHONE[i] === ' ' ? undefined : BLUE)} />
			</div>
			<div style={{position: 'absolute', left: 60, top: 390, opacity: appear(f, mFrom - 10)}}>
				<div style={{fontSize: 38, fontWeight: 800, marginBottom: 4}}>
					✉️ Email <span style={{color: topic.accent, opacity: appear(f, mFrom + 10)}}>· no spaces</span>
				</div>
				<TypedLine target={MAIL} typed={mailTyped} size={sz} f={f} marks={{[atIdx]: mk(0, markAt), [dotIdx]: mk(1, markAt)}} />
			</div>
			{/* labels for @ and . */}
			<div style={{position: 'absolute', left: 1060, top: 420, fontSize: 44, fontWeight: 800, lineHeight: 1.4, opacity: appear(f, markAt)}}>
				<div>
					<span style={{fontFamily: mono, background: '#F7DC8A', borderRadius: 8, padding: '0 10px'}}>@</span> at sign
				</div>
				<div style={{opacity: appear(f, markAt + 8)}}>
					<span style={{fontFamily: mono, background: '#F7DC8A', borderRadius: 8, padding: '0 14px'}}>.</span> dot
				</div>
			</div>
			{/* check every letter */}
			<div style={{position: 'absolute', left: 1180, top: 150, opacity: appear(f, checkFrom), textAlign: 'center', width: 460}}>
				<div style={{fontSize: 110, transform: `translateX(${Math.sin(check * Math.PI * 3) * 60}px) scale(${pop(f, fps, checkFrom)})`}}>🔍</div>
				<div style={{fontSize: 48, fontWeight: 800, color: colors.good}}>Check every letter{check >= 1 ? ' ✓' : ''}</div>
			</div>
		</div>
	);
};

/* ================================================================== */
/* Accuracy: fast with mistakes vs slow and correct; 10 minutes a day. */
/* ================================================================== */

const LINE = 'I sell tomatoes';
const FAST = 'I swlk tonarowd'; // same length, 6 wrong letters

export const Accuracy: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = clock(beats, beat);
	const f = beatFrame;
	const typeEnd = t(0.2);
	const fingerAt = t(0.27);
	const eyesAt = t(0.4);
	const calAt = t(0.68);
	const nFast = Math.floor(interpolate(f, [8, typeEnd * 0.55], [0, FAST.length], clamp));
	const nSlow = Math.floor(interpolate(f, [8, typeEnd], [0, LINE.length], clamp));
	// mistakes in the fast line, compared letter by letter
	const fastChars = FAST.slice(0, nFast).split('');
	const fastBad = fastChars.map((c, i) => c !== LINE[i]);
	const mistakes = fastBad.filter(Boolean).length;
	const done = f > typeEnd + 6;
	const cards = [
		{
			title: '🐇 fast',
			chars: fastChars.map((c, i) => ({c, ok: !fastBad[i]})),
			result: `${mistakes} mistakes`,
			good: false,
		},
		{
			title: '🐢 slow',
			chars: LINE.slice(0, nSlow).split('').map((c) => ({c, ok: true})),
			result: '0 mistakes',
			good: true,
		},
	];
	const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
	const shrink = interpolate(f, [calAt - 10, calAt + 10], [1, 0.82], clamp);
	return (
		<div style={{position: 'relative', width: W, height: H, margin: '0 auto'}}>
			<div style={{display: 'flex', gap: 40, transform: `scale(${shrink})`, transformOrigin: 'top center'}}>
				{cards.map((c) => (
					<div
						key={c.title}
						style={{
							flex: 1,
							background: 'white',
							borderRadius: 28,
							border: `6px solid ${done ? (c.good ? colors.good : colors.bad) : '#CFC6B4'}`,
							padding: '20px 30px',
							height: 270,
						}}
					>
						<div style={{fontSize: 48, fontWeight: 800}}>{c.title}</div>
						<div style={{fontFamily: mono, fontSize: 64, fontWeight: 700, marginTop: 12, height: 80, display: 'flex'}}>
							{c.chars.map((ch, i) => (
								<span key={i} style={{width: 36, textAlign: 'center', color: ch.ok ? colors.good : 'white', background: ch.ok ? 'transparent' : colors.bad, borderRadius: 6}}>
									{ch.c === ' ' ? ' ' : ch.c}
								</span>
							))}
						</div>
						<div style={{fontSize: 52, fontWeight: 800, marginTop: 10, color: c.good ? colors.good : colors.bad, opacity: done ? 1 : 0}}>
							{c.good ? '✓ ' : '✗ '}
							{c.result}
						</div>
					</div>
				))}
			</div>
			{/* tips */}
			<div style={{position: 'absolute', left: 0, top: shrink < 1 ? 250 : 310, display: 'flex', gap: 30}}>
				{[
					{at: fingerAt, txt: '☝🏾 One finger is fine for now'},
					{at: eyesAt, txt: '👀 Eyes on the words you copy'},
				].map((tip) => (
					<div
						key={tip.txt}
						style={{
							fontSize: 44,
							fontWeight: 800,
							background: topic.soft,
							borderRadius: 24,
							padding: '16px 30px',
							opacity: appear(f, tip.at, 10),
							transform: `scale(${f >= tip.at ? pop(f, fps, tip.at) : 0.8})`,
						}}
					>
						{tip.txt}
					</div>
				))}
			</div>
			{/* calendar */}
			<div style={{position: 'absolute', left: 0, right: 0, top: 360, opacity: appear(f, calAt - 6, 12)}}>
				<div style={{display: 'flex', alignItems: 'center', gap: 16}}>
					{days.map((d, i) => {
						const tickAt = calAt + 10 + i * 9;
						return (
							<div
								key={d}
								style={{
									width: 150,
									height: 170,
									background: 'white',
									borderRadius: 20,
									boxShadow: '0 0 0 3px #CFC6B4',
									overflow: 'hidden',
									textAlign: 'center',
								}}
							>
								<div style={{background: topic.accent, color: 'white', fontSize: 34, fontWeight: 800, padding: '4px 0'}}>{d}</div>
								<div style={{fontSize: 70, color: colors.good, fontWeight: 800, transform: `scale(${pop(f, fps, tickAt)})`, height: 80}}>✓</div>
								<div style={{fontSize: 34, fontWeight: 700, color: BLUE}}>10 min</div>
							</div>
						);
					})}
					<div style={{marginLeft: 26, fontSize: 52, fontWeight: 800, lineHeight: 1.2, opacity: appear(f, calAt + 80)}}>
						<span style={{color: colors.good}}>Every day</span>
						<br />
						beats one long hour
					</div>
				</div>
			</div>
		</div>
	);
};

export const visuals = {HomeRow, TypeAlong, Accuracy};
