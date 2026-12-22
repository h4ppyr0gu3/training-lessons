import React from 'react';
import {Easing, interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, CodeView, TinJar, tween, type CodeRow, type Fence} from './2-13';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const GOLD = '#C9982F';
const WOOD = '#A9713A';

/* ------------------------------------------------------------------ */
/* MuseumFrame: a gold picture frame with a name plate                 */
/* ------------------------------------------------------------------ */

export const MuseumFrame: React.FC<{width: number; height: number; plate?: string; tone?: 'bad' | 'good' | 'plain'; plateSize?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({
	width, height, plate, tone = 'bad', plateSize = 36, children, style,
}) => (
	<div style={{width, height, position: 'relative', ...style}}>
		<div style={{position: 'absolute', inset: 0, borderRadius: 14, border: `16px solid ${GOLD}`, boxSizing: 'border-box', background: '#FFFDF7', boxShadow: `inset 0 0 0 5px #E9CF8E, 0 10px 0 rgba(0,0,0,0.07)`, overflow: 'hidden'}}>{children}</div>
		{plate ? (
			<div style={{position: 'absolute', left: 0, right: 0, bottom: -plateSize * 0.55, display: 'flex', justifyContent: 'center'}}>
				<div style={{background: tone === 'good' ? colors.good : tone === 'plain' ? '#5B4A1E' : colors.bad, color: 'white', borderRadius: 10, border: '4px solid #E9CF8E', padding: '2px 20px', fontFamily: mono, fontWeight: 700, fontSize: plateSize, whiteSpace: 'nowrap'}}>{plate}</div>
			</div>
		) : null}
	</div>
);

/* ------------------------------------------------------------------ */
/* ErrorPanel: small grey traceback, large red last line               */
/* ------------------------------------------------------------------ */

export const ErrorPanel: React.FC<{trace?: string[]; last?: string; ok?: string[]; traceP?: number; lastP?: number; okP?: number; hot?: {from: number; to: number; p: number}; width?: number; height?: number; lastSize?: number}> = ({
	trace = [], last, ok = [], traceP = 0, lastP = 0, okP = 0, hot, width = 1700, height = 258, lastSize = 40,
}) => (
	<div style={{width, height, background: '#1E2420', borderRadius: 22, overflow: 'hidden', fontFamily: mono, whiteSpace: 'pre', position: 'relative'}}>
		<div style={{height: 42, background: '#2C3430', color: '#AEB8B1', fontSize: 28, display: 'flex', alignItems: 'center', padding: '0 24px'}}>Output</div>
		{okP > 0 ? (
			<div style={{padding: '22px 26px', fontSize: 54, lineHeight: 1.35, color: '#7FD18B', opacity: okP}}>
				{ok.map((t) => <div key={t}>{t}</div>)}
			</div>
		) : (
			<div style={{padding: '8px 26px'}}>
				<div style={{fontSize: 28, lineHeight: '35px', color: '#8D9991', opacity: traceP}}>{trace.map((t, i) => <div key={i}>{t}</div>)}</div>
				{last ? (
					<div style={{fontSize: lastSize, lineHeight: '54px', fontWeight: 700, color: '#FF8A80', opacity: lastP, marginLeft: -12, paddingLeft: 12, borderRadius: 10, background: `rgba(192,57,43,${0.32 * lastP})`, display: 'inline-block', paddingRight: 12}}>
						{hot ? (
							<>
								{last.slice(0, hot.from)}
								<span style={{background: `rgba(255,215,106,${hot.p})`, color: hot.p > 0.5 ? '#1E2420' : undefined, borderRadius: 8}}>{last.slice(hot.from, hot.to)}</span>
								{last.slice(hot.to)}
							</>
						) : last}
					</div>
				) : null}
			</div>
		)}
	</div>
);

/** Code top-left, framed picture top-right, output below. */
const Exhibit: React.FC<{code: React.ReactNode; picture: React.ReactNode; plate: string; tone: 'bad' | 'good' | 'plain'; out: React.ReactNode; f: number}> = ({code, picture, plate, tone, out, f}) => {
	const {fps} = useVideoConfig();
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			{code}
			<div style={{position: 'absolute', left: 1040, top: 0, transform: `scale(${pop(f, fps, 2)})`}}>
				<MuseumFrame width={660} height={336} plate={plate} tone={tone}>{picture}</MuseumFrame>
			</div>
			<div style={{position: 'absolute', left: 0, bottom: 0}}>{out}</div>
		</div>
	);
};

const typeRow = (t: string, f: number, start: number, speed = 1.1): CodeRow => {
	const pre = t.length - t.trimStart().length;
	const len = t.length - pre;
	return {t, grow: tween(f, start - 6, start + 1), typed: f < start ? 0 : (pre + interpolate(f, [start, start + Math.max(4, len * speed)], [0, len], clamp)) / t.length};
};

/* ------------------------------------------------------------------ */
/* 1. ZeroDivisionError                                                */
/* ------------------------------------------------------------------ */

export const ZeroExhibit: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const d = beats[beat].dur;
	const fix = beat === 1;
	const rows: CodeRow[] = fix
		? [
				{t: 'total = 300'}, {t: 'members = 0'},
				typeRow('if members != 0:', f, d * 0.12),
				{t: 'print(total / members)', dx: 4 * tween(f, d * 0.3, d * 0.3 + 14)},
				typeRow('else:', f, d * 0.4),
				typeRow('    print("No members, so we cannot share.")', f, d * 0.44, 0.7),
			]
		: [typeRow('total = 300', f, d * 0.04), typeRow('members = 0', f, d * 0.2), typeRow('print(total / members)', f, d * 0.3)];
	const cur = fix ? (f > d * 0.7 ? 5 : f > d * 0.6 ? 4 : f > d * 0.52 ? 2 : null) : f > d * 0.5 ? 2 : null;
	const ask = pop(f, fps, d * 0.08);
	const no = appear(f, d * 0.56);
	return (
		<Exhibit
			f={fix ? 99 : f}
			plate="ZeroDivisionError"
			tone={fix ? 'good' : 'bad'}
			code={<CodeView rows={rows} width={1010} height={366} size={fix ? 34 : 48} title="share.py" current={cur} tone={fix ? (cur === 5 ? 'good' : 'now') : 'bad'} />}
			picture={
				fix ? (
					<>
						<div style={{position: 'absolute', left: 0, right: 0, top: 22, display: 'flex', justifyContent: 'center', transform: `scale(${ask})`}}>
							<div style={{background: topic.soft, border: `5px solid ${topic.accent}`, borderRadius: 60, padding: '6px 36px', fontSize: 46, fontWeight: 800}}>Any members?</div>
						</div>
						<div style={{position: 'absolute', left: 70, top: 98, width: 210, textAlign: 'center', opacity: appear(f, d * 0.3) * (1 - 0.65 * no)}}>
							<div style={{fontSize: 42, fontWeight: 800}}>yes ↓</div>
							<div style={{fontSize: 66, lineHeight: 1.1}}>🌾</div>
							<div style={{fontSize: 40, fontWeight: 700}}>share</div>
						</div>
						<div style={{position: 'absolute', left: 340, top: 98, width: 230, textAlign: 'center', opacity: no}}>
							<div style={{fontSize: 42, fontWeight: 800, color: colors.good}}>no ↓</div>
							<div style={{fontSize: 66, lineHeight: 1.1, transform: `scale(${pop(f, fps, d * 0.6)})`}}>✋🏾</div>
							<div style={{fontSize: 40, fontWeight: 700}}>stop, say so</div>
						</div>
					</>
				) : (
					<>
						<div style={{position: 'absolute', left: 20, top: 26, width: 230}}>
							{Array.from({length: 9}).map((_, i) => {
								const row = i < 4 ? 0 : i < 7 ? 1 : 2;
								const col = row === 0 ? i : row === 1 ? i - 4 : i - 7;
								const p = pop(f, fps, d * 0.05 + i * 4);
								return <div key={i} style={{position: 'absolute', left: col * 56 + row * 28, top: 122 - row * 54 - (1 - p) * 60, fontSize: 60, opacity: Math.min(1, p * 2)}}>🌾</div>;
							})}
							<div style={{position: 'absolute', top: 200, left: 24, width: 200, textAlign: 'center', fontSize: 46, fontWeight: 800, color: BLUE}}>300 kg</div>
						</div>
						<div style={{position: 'absolute', left: 268, top: 92, fontSize: 72, fontWeight: 800, opacity: appear(f, d * 0.24)}}>÷</div>
						{[0, 1, 2].map((i) => (
							<div key={i} style={{position: 'absolute', left: 336 + i * 92, top: 78, width: 78, height: 108, borderRadius: 40, border: `5px dashed #B5AE9F`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52, fontWeight: 800, color: '#B5AE9F', opacity: appear(f, d * 0.26 + i * 5)}}>{f > d * 0.4 ? '?' : ''}</div>
						))}
						<div style={{position: 'absolute', left: 330, top: 226, width: 270, textAlign: 'center', fontSize: 46, fontWeight: 800, color: colors.bad, opacity: appear(f, d * 0.4)}}>{f > d * 0.76 ? 'nobody!' : '0 members'}</div>
					</>
				)
			}
			out={
				fix ? (
					<ErrorPanel trace={['Traceback (most recent call last):', '  File "share.py", line 3, in <module>', '    print(total / members)', '          ~~~~~~^~~~~~~~~']} last="ZeroDivisionError: division by zero" lastSize={46} traceP={0.4} lastP={0.4} ok={['No members, so we cannot share.']} okP={appear(f, d * 0.72)} />
				) : (
					<ErrorPanel
						trace={['Traceback (most recent call last):', '  File "share.py", line 3, in <module>', '    print(total / members)', '          ~~~~~~^~~~~~~~~']}
						last="ZeroDivisionError: division by zero"
						traceP={appear(f, d * 0.47)}
						lastP={appear(f, d * 0.52)}
						hot={{from: 19, to: 35, p: appear(f, d * 0.64)}}
						lastSize={46}
					/>
				)
			}
		/>
	);
};

/* ------------------------------------------------------------------ */
/* 2. ValueError: the int( ) machine                                   */
/* ------------------------------------------------------------------ */

const Slip: React.FC<{t: string; x: number; y: number; rot?: number; opacity?: number}> = ({t, x, y, rot = 0, opacity = 1}) => (
	<div style={{position: 'absolute', left: x, top: y, background: '#FFFBEF', border: `4px solid ${colors.line}`, borderRadius: 8, padding: '6px 16px', fontFamily: mono, fontWeight: 700, fontSize: 48, color: '#2B7A4B', transform: `rotate(${rot}deg)`, opacity, boxShadow: '0 5px 0 rgba(0,0,0,0.06)', whiteSpace: 'nowrap'}}>{t}</div>
);

export const ValueExhibit: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const d = beats[beat].dur;
	const fix = beat === 1;
	const old = 'goats = int("five")';
	const rows: CodeRow[] = fix
		? [{t: f < d * 0.16 ? old : 'goats = int("5")', typed: 1}, {t: 'print(goats)'}]
		: [typeRow(old, f, d * 0.03), typeRow('print(goats)', f, d * 0.14)];
	const go = fix ? interpolate(f, [d * 0.18, d * 0.45], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)}) : interpolate(f, [d * 0.06, d * 0.25], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
	const back = fix ? 0 : spring({frame: f - d * 0.27, fps, config: {damping: 11, stiffness: 110}});
	const shake = !fix && f > d * 0.25 && f < d * 0.25 + 18 ? Math.sin(f * 2.2) * 7 : 0;
	const outP = fix ? spring({frame: f - d * 0.48, fps, config: {damping: 14}}) : 0;
	return (
		<Exhibit
			f={fix ? 99 : f}
			plate="ValueError"
			tone={fix ? 'good' : 'bad'}
			code={<CodeView rows={rows} width={1010} height={366} size={54} title="goats.py" current={fix ? 0 : f > d * 0.25 ? 0 : null} tone={fix ? 'good' : 'bad'} marks={fix ? {0: [{from: 12, to: 15, color: '#8FD6AC', p: f < d * 0.16 ? 0 : 1}]} : {0: [{from: 12, to: 18, color: '#F2A79D', p: appear(f, d * 0.4)}]}} />}
			picture={
				<>
					{fix ? <Slip t={'"5"'} x={interpolate(go, [0, 1], [30, 262])} y={110} opacity={1 - tween(f, d * 0.42, d * 0.46)} /> : <Slip t={'"five"'} x={interpolate(go, [0, 1], [14, 96]) - back * 78} y={112 + back * 84} rot={back * -14} />}
					<div style={{position: 'absolute', left: 250 + shake, top: 66, width: 170, height: 150, borderRadius: 26, background: topic.accent, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 48, fontWeight: 700, whiteSpace: 'nowrap'}}>int( )</div>
					<div style={{position: 'absolute', left: 422, top: 124, width: 46, height: 34, background: topic.accent, borderRadius: '0 10px 10px 0'}} />
					{fix ? (
						<div style={{position: 'absolute', left: interpolate(outP, [0, 1], [400, 490]), top: 78, fontSize: 104, lineHeight: 1.2, fontWeight: 800, color: BLUE, opacity: Math.min(1, outP * 2)}}>5</div>
					) : (
						<>
							<div style={{position: 'absolute', left: 496, top: 80, fontSize: 100, fontWeight: 800, lineHeight: 1.2, color: colors.bad, transform: `scale(${pop(f, fps, d * 0.27)})`}}>✗</div>
							<div style={{position: 'absolute', left: 252, top: 232, width: 370, fontSize: 40, fontWeight: 700, opacity: appear(f, d * 0.56)}}>
								only digits: <span style={{color: BLUE, fontWeight: 800}}>0 to 9</span>
							</div>
						</>
					)}
				</>
			}
			out={
				fix ? (
					<ErrorPanel trace={['Traceback (most recent call last):', '  File "goats.py", line 1, in <module>', '    goats = int("five")', '            ^^^^^^^^^^^']} last="ValueError: invalid literal for int() with base 10: 'five'" lastSize={44} traceP={0.4} lastP={0.4} ok={['5']} okP={appear(f, d * 0.6)} />
				) : (
					<ErrorPanel
						trace={['Traceback (most recent call last):', '  File "goats.py", line 1, in <module>', '    goats = int("five")', '            ^^^^^^^^^^^']}
						last="ValueError: invalid literal for int() with base 10: 'five'"
						traceP={appear(f, d * 0.24)}
						lastP={appear(f, d * 0.28)}
						hot={{from: 52, to: 58, p: appear(f, d * 0.56)}}
						lastSize={44}
					/>
				)
			}
		/>
	);
};

/* ------------------------------------------------------------------ */
/* 3. NameError: no tin with that label                                */
/* ------------------------------------------------------------------ */

export const NameExhibit: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const d = beats[beat].dur;
	const fix = beat === 1;
	const fixed = fix && f > d * 0.46;
	const rows: CodeRow[] = fix ? [{t: 'goats = 12'}, {t: fixed ? 'print(goats)' : 'print(goat)'}] : [typeRow('goats = 12', f, d * 0.03), typeRow('print(goat)', f, d * 0.2)];
	const ghost = fix ? 1 - tween(f, d * 0.05, d * 0.4) : appear(f, d * 0.36);
	const caps = fix ? appear(f, d * 0.7) : 0;
	const wob = 0.55 + 0.2 * Math.sin(f / 6);
	return (
		<Exhibit
			f={fix ? 99 : f}
			plate="NameError"
			tone={fixed ? 'good' : 'bad'}
			code={
				<CodeView rows={rows} width={1010} height={366} size={58} title="count.py" current={fix || f > d * 0.45 ? 1 : null} tone={fixed ? 'good' : 'bad'} marks={{1: fixed ? [{from: 10, to: 11, color: '#8FD6AC'}] : [{from: 6, to: 10, color: '#F2A79D', p: fix ? 1 : appear(f, d * 0.57)}]}} />
			}
			picture={
				<>
					<div style={{position: 'absolute', left: 60, top: 40, transform: `scale(${fix ? 1 : pop(f, fps, d * 0.05)})`}}>
						<TinJar name="goats" value="12" width={200} scale={1.25} age={fix ? 99 : f - d * 0.08} />
					</div>
					{ghost > 0 ? (
						<div style={{position: 'absolute', left: 350, top: 40, opacity: ghost * (fix ? 0.6 : wob)}}>
							<div style={{width: 225, height: 146, border: `6px dashed ${colors.bad}`, borderRadius: '12px 12px 30px 30px', boxSizing: 'border-box', textAlign: 'center'}}>
								<div style={{fontSize: 56, fontWeight: 800, lineHeight: '66px', color: colors.bad}}>?</div>
								<div style={{fontFamily: mono, fontSize: 46, fontWeight: 700, color: colors.bad}}>goat</div>
							</div>
						</div>
					) : null}
					{caps > 0 ? (
						<div style={{position: 'absolute', left: 0, right: 0, top: 206, textAlign: 'center', fontFamily: mono, fontSize: 50, fontWeight: 700, opacity: caps}}>
							<span style={{background: '#F8D5D0', borderRadius: 8}}>G</span>oats ≠ <span style={{background: '#CFEBDA', borderRadius: 8}}>g</span>oats
						</div>
					) : (
						<div style={{position: 'absolute', left: 0, right: 0, top: 210, textAlign: 'center', fontSize: 42, fontWeight: 700, opacity: fix ? appear(f, 4) : appear(f, d * 0.57)}}>No tin with that label</div>
					)}
					{fixed ? <div style={{position: 'absolute', left: 390, top: 44, fontSize: 110, fontWeight: 800, color: colors.good, lineHeight: 1.2, transform: `scale(${pop(f, fps, d * 0.46)})`}}>✓</div> : null}
				</>
			}
			out={
				fixed ? (
					<ErrorPanel ok={['12']} okP={appear(f, d * 0.5)} />
				) : (
					<ErrorPanel
						trace={['Traceback (most recent call last):', '  File "count.py", line 2, in <module>', '    print(goat)', '          ^^^^']}
						last="NameError: name 'goat' is not defined. Did you mean: 'goats'?"
						traceP={fix ? 1 : appear(f, d * 0.43)}
						lastP={fix ? 1 : appear(f, d * 0.47)}
						hot={{from: 53, to: 60, p: fix ? 1 : appear(f, d * 0.78) * (0.8 + 0.2 * Math.sin(f / 4))}}
						lastSize={44}
					/>
				)
			}
		/>
	);
};

/* ------------------------------------------------------------------ */
/* 4. IndentationError: inside the kraal                               */
/* ------------------------------------------------------------------ */

export const IndentExhibit: Visual = ({beat, beatFrame: f, beats}) => {
	const d = beats[beat].dur;
	const fix = beat === 1;
	const slide = fix ? tween(f, d * 0.66, d * 0.66 + 20) : 0;
	const done = slide > 0.95;
	const rows: CodeRow[] = fix
		? [{t: 'goats = 25'}, {t: 'if goats > 20:'}, {t: 'print("Big herd")', dx: 4 * slide}]
		: [{t: 'goats = 25'}, typeRow('if goats > 20:', f, d * 0.04), typeRow('print("Big herd")', f, d * 0.3)];
	const fences: Fence[] = fix ? [{from: 2, to: 2, indent: 4, p: tween(f, d * 0.2, d * 0.55), width: 17, color: done ? colors.good : WOOD}] : [];
	const goatX = fix ? interpolate(slide, [0, 1], [34, 366]) : 34;
	const hop = fix ? Math.abs(Math.sin(slide * Math.PI * 3)) * 24 : 0;
	const gate = fix ? tween(f, d * 0.45, d * 0.6) * (1 - tween(f, d * 0.66 + 22, d * 0.66 + 32)) : 0;
	return (
		<Exhibit
			f={fix ? 99 : f}
			plate="IndentationError"
			tone={done ? 'good' : 'bad'}
			code={<CodeView rows={rows} width={1010} height={366} size={52} title="herd.py" current={fix ? 2 : f > d * 0.6 ? 2 : null} tone={done ? 'good' : 'bad'} fences={fences} />}
			picture={
				<>
					<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 92, background: '#E6EBCB'}} />
					<svg width={628} height={304} style={{position: 'absolute'}}>
						{[250, 330, 410, 490, 570].map((x) => <rect key={x} x={x} y={92} width={14} height={92} rx={5} fill={WOOD} />)}
						{[112, 146].map((y) => <rect key={y} x={246} y={y} width={346} height={12} rx={5} fill={WOOD} />)}
						<line x1={253} y1={192} x2={253 - 76 * Math.sin(gate * 1.4)} y2={192 + 66 * Math.cos(gate * 1.4)} stroke={WOOD} strokeWidth={14} strokeLinecap="round" />
						<rect x={246} y={244} width={346} height={12} rx={5} fill={WOOD} opacity={0.9} />
						{[250, 330, 410, 490, 570].map((x) => <rect key={x} x={x} y={222} width={14} height={50} rx={5} fill={WOOD} />)}
					</svg>
					<div style={{position: 'absolute', left: goatX, top: 116 - hop, fontSize: 100, lineHeight: 1.1, transform: 'scaleX(-1)'}}>🐐</div>
					<div style={{position: 'absolute', left: 20, top: 22, fontFamily: mono, fontSize: 40, fontWeight: 700}}>if … :</div>
					<div style={{position: 'absolute', right: 26, top: 22, fontSize: 42, fontWeight: 800, color: done ? colors.good : colors.bad, opacity: fix ? 1 : appear(f, d * 0.44)}}>{done ? 'inside ✓' : 'outside ✗'}</div>
				</>
			}
			out={
				done ? (
					<ErrorPanel ok={['Big herd']} okP={appear(f, d * 0.66 + 22)} />
				) : (
					<ErrorPanel
						trace={['  File "herd.py", line 3', '    print("Big herd")', '    ^']}
						last="IndentationError: expected an indented block after 'if' statement on line 2"
						traceP={fix ? 1 : appear(f, d * 0.58)}
						lastP={fix ? 1 : appear(f, d * 0.63)}
						hot={{from: 18, to: 44, p: fix ? 1 : appear(f, d * 0.76)}}
						lastSize={38}
					/>
				)
			}
		/>
	);
};

/* ------------------------------------------------------------------ */
/* 5. The float surprise                                               */
/* ------------------------------------------------------------------ */

export const FloatExhibit: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const d = beats[beat].dur;
	const fix = beat === 1;
	const digits = '0.30000000000000004';
	// "0.3" at 0.47, zeros at 0.55, the 4 at 0.64
	const n = fix ? digits.length : Math.floor(interpolate(f, [d * 0.46, d * 0.5, d * 0.55, d * 0.64, d * 0.66], [0, 3, 3, 18, 19], clamp));
	const cut = fix ? tween(f, d * 0.26, d * 0.5) : 0;
	const code = fix ? 'print(round(0.1 + 0.2, 2))' : 'print(0.1 + 0.2)';
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<CodeView rows={[typeRow(code, f, fix ? 4 : d * 0.18, fix ? 0.9 : 2.4)]} width={1700} height={166} size={60} title="surprise.py" marks={fix ? {0: [{from: 6, to: 12, color: '#CFEBDA'}, {from: 21, to: 24, color: '#CFEBDA'}]} : {}} />
			<div style={{position: 'absolute', left: 0, top: 204, transform: `scale(${fix ? 1 : pop(f, fps, 4)})`}}>
				<MuseumFrame width={1700} height={390} plate={fix ? 'round( , 2)' : 'A surprise, not an error'} tone={fix ? 'good' : 'plain'} plateSize={40}>
					<div style={{position: 'absolute', left: 0, right: 0, top: 52, textAlign: 'center', fontFamily: mono, fontWeight: 700, fontSize: 138, lineHeight: 1.1, whiteSpace: 'pre'}}>
						{n === 0 && !fix ? (
							<span style={{color: BLUE}}>{f > d * 0.2 ? '0.1' : f > d * 0.08 ? '?' : ' '}{f > d * 0.33 ? ' + 0.2' : ''}</span>
						) : fix && cut >= 1 ? (
							<span style={{color: colors.good, display: 'inline-block', transform: `scale(${1 + 0.25 * pop(f, fps, d * 0.5)})`}}>0.3</span>
						) : (
							digits.slice(0, n).split('').map((c, i) => {
								const tail = i > 2;
								const k = tail ? tween(f, d * 0.26 + (18 - i) * 1.2, d * 0.26 + (18 - i) * 1.2 + 10) * (fix ? 1 : 0) : 0;
								return <span key={i} style={{display: 'inline-block', color: i === 18 ? colors.bad : tail ? '#8A7A4A' : BLUE, background: tail ? '#FFE9A3' : undefined, transform: `translateY(${k * 130}px) rotate(${k * 30}deg)`, opacity: 1 - k}}>{c}</span>;
							})
						)}
					</div>
					<div style={{position: 'absolute', left: 0, right: 0, top: 230, textAlign: 'center', fontSize: 50, fontWeight: 700}}>
						{fix ? (
							<span style={{opacity: appear(f, d * 0.12)}}>💰 Money: 2 places are enough</span>
						) : (
							<span style={{opacity: appear(f, d * 0.72), color: topic.accent}}>a tiny bit wrong</span>
						)}
					</div>
				</MuseumFrame>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Hook: the museum wall. Try: choose an exhibit. Quiz: the crash.     */
/* ------------------------------------------------------------------ */

export const MuseumWall: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const d = beats[0].dur;
	const names = ['TypeError', 'ZeroDivisionError', 'ValueError', 'NameError', 'IndentationError', '0.1 + 0.2 = ?'];
	return (
		<div style={{position: 'relative', width: 760, height: 460, background: '#EFE3CC', borderRadius: 24, overflow: 'hidden'}}>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 34, background: '#B98A57'}} />
			{names.map((n, i) => {
				const t = d * 0.36 + i * 9;
				const p = pop(f, fps, t);
				return (
					<div key={n} style={{position: 'absolute', left: 14 + (i % 2) * 368, top: 14 + Math.floor(i / 2) * 137, transform: `scale(${pop(f, fps, 4 + i * 4)})`}}>
						<MuseumFrame width={364} height={126}>
							<div style={{height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontWeight: 700, fontSize: 33, color: i === 5 ? BLUE : colors.bad, transform: `scale(${p})`, opacity: Math.min(1, p)}}>{n}</div>
						</MuseumFrame>
					</div>
				);
			})}
		</div>
	);
};

export const PickOne: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const d = beats[0].dur;
	const ex: [string, string][] = [['ZeroDivisionError', '300 / 0'], ['ValueError', 'int("five")'], ['NameError', 'print(goat)'], ['IndentationError', 'no spaces'], ['TypeError', '"1" + 1']];
	const pick = f > d * 0.07 ? Math.floor((f - d * 0.07) / 26) % 5 : -1;
	return (
		<div style={{display: 'flex', flexWrap: 'wrap', gap: 14, width: 1000}}>
			{ex.map(([n, c], i) => (
				<div key={n} style={{transform: `scale(${pop(f, fps, 12 + i * 5) * (i === pick ? 1.03 : 1)})`, outline: i === pick ? `6px solid ${topic.accent}` : 'none', borderRadius: 16}}>
					<MuseumFrame width={322} height={138}>
						<div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontWeight: 700}}>
							<div style={{fontSize: 28, color: colors.bad}}>{n}</div>
							<div style={{fontSize: 36}}>{c}</div>
						</div>
					</MuseumFrame>
				</div>
			))}
		</div>
	);
};

export const AverageCrash: Visual = ({beatFrame: f, beats, revealAt = 0.7}) => {
	const r = (revealAt as number) * beats[0].dur;
	const shown = f >= r;
	const slide = tween(f, r + 24, r + 38);
	const rows: CodeRow[] = [typeRow('if count != 0:', f, r + 8), {t: 'average = total / count', dx: 4 * slide}];
	return (
		<div style={{display: 'flex', gap: 24, height: 230}}>
			<CodeView rows={rows} width={840} height={210} size={48} title="average.py" current={shown ? slide : 1} tone={shown ? 'good' : 'bad'} />
			<div style={{display: 'flex', gap: 16, paddingTop: 40}}>
				<TinJar name="total" value="300" width={150} />
				<TinJar name="count" value="0" width={150} age={f - 50} />
			</div>
			<div style={{width: 496, height: 210, background: '#1E2420', borderRadius: 22, padding: '20px 26px', boxSizing: 'border-box', fontFamily: mono, fontSize: 42, lineHeight: 1.4, display: 'flex', alignItems: 'center'}}>
				{shown ? <div style={{color: '#7FD18B', fontSize: 54, opacity: appear(f, r + 40)}}>No crash ✓</div> : <div style={{color: '#FF8A80', fontWeight: 700, opacity: appear(f, 60)}}>ZeroDivisionError:<br />division by zero</div>}
			</div>
		</div>
	);
};

export const visuals = {ZeroExhibit, ValueExhibit, NameExhibit, IndentExhibit, FloatExhibit, MuseumWall, PickOne, AverageCrash};
