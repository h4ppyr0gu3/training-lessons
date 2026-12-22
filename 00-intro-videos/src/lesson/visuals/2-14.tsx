import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, font, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, CodeView, MONO, ShellPanel, TinJar, tween, type CodeRow, type ShellRow} from './2-13';
import {ErrorPanel} from './2-12';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const WOOD = '#A9713A';
const YELLOW = '#FFD76A';

/** Drawn arrow from (x1,y1) to (x2,y2), growing with p. */
const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; color?: string; w?: number}> = ({x1, y1, x2, y2, p, color = YELLOW, w = 9}) => {
	if (p <= 0) return null;
	const x = x1 + (x2 - x1) * p;
	const y = y1 + (y2 - y1) * p;
	const deg = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
	return (
		<svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}} width={1} height={1}>
			<line x1={x1} y1={y1} x2={x} y2={y} stroke={color} strokeWidth={w} strokeLinecap="round" />
			<path d="M -26 -18 L 6 0 L -26 18 Z" fill={color} transform={`translate(${x} ${y}) rotate(${deg})`} />
		</svg>
	);
};

const Badge: React.FC<{n: number | string; x: number; y: number; s: number; color?: string}> = ({n, x, y, s, color = YELLOW}) => (
	<div style={{position: 'absolute', left: x - 30, top: y - 30, width: 60, height: 60, borderRadius: 30, background: color, color: '#1E2420', fontFamily: font, fontSize: 40, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`}}>{n}</div>
);

/* ------------------------------------------------------------------ */
/* Hook: the note on the gate becomes an error line                    */
/* ------------------------------------------------------------------ */

export const GateNote: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const d = beats[0].dur;
	const red = 1 - tween(f, d * 0.24, d * 0.32);
	const gate = tween(f, d * 0.26, d * 0.36);
	const note = pop(f, fps, d * 0.4);
	const err = tween(f, d * 0.62, d * 0.72);
	return (
		<div style={{position: 'relative', width: 760, height: 460, borderRadius: 24, overflow: 'hidden', background: '#DCEBF2'}}>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 120, background: '#C9D9A4'}} />
			<svg width={760} height={460} style={{position: 'absolute', opacity: gate}}>
				{[90, 650].map((x) => <rect key={x} x={x - 18} y={90} width={36} height={310} rx={8} fill="#7E5430" />)}
				{[140, 220, 300, 366].map((y) => <rect key={y} x={112} y={y - 13} width={516} height={26} rx={8} fill={WOOD} />)}
				<line x1={120} y1={366} x2={620} y2={140} stroke={WOOD} strokeWidth={24} />
			</svg>
			<div style={{position: 'absolute', left: 560, top: 236, fontSize: 80, opacity: gate}}>🔒</div>
			<div style={{position: 'absolute', left: 170, top: 142, width: 380, height: 168, background: '#FFFBEF', boxShadow: '0 8px 0 rgba(0,0,0,0.14)', transform: `rotate(${(1 - err) * -3}deg) scale(${note})`, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontSize: 58, fontWeight: 800, lineHeight: 1.15, opacity: 1 - err}}>Gate is<br />locked</div>
			<div style={{position: 'absolute', left: 30, top: 136, width: 700, borderRadius: 18, background: '#1E2420', padding: '20px 26px', boxSizing: 'border-box', fontFamily: mono, fontWeight: 700, whiteSpace: 'pre', opacity: err, transform: `scale(${0.85 + 0.15 * err})`}}>
				<div style={{fontSize: 36, color: '#E8EDE9', lineHeight: 1.5}}>  File "share.py", <span style={{background: f > d * 0.88 ? YELLOW : undefined, color: f > d * 0.88 ? '#1E2420' : undefined, borderRadius: 8}}>line 3</span></div>
				<div style={{fontSize: 31, color: '#FF8A80', lineHeight: 1.6}}>ZeroDivisionError: <span style={{background: f > d * 0.72 && f < d * 0.88 ? 'rgba(255,138,128,0.3)' : undefined, borderRadius: 8}}>division by zero</span></div>
			</div>
			{red > 0 ? (
				<div style={{position: 'absolute', inset: 0, background: '#1E2420', opacity: red, padding: '34px 34px', boxSizing: 'border-box', fontFamily: mono, fontWeight: 700, fontSize: 40, lineHeight: 1.5, color: '#FF8A80'}}>
					{['Traceback …', 'Error', 'line 3'].map((t, i) => <div key={t} style={{opacity: appear(f, 8 + i * 12)}}>{t}</div>)}
					<div style={{position: 'absolute', right: 50, bottom: 34, fontSize: 170, lineHeight: 1.1, transform: `scale(${pop(f, fps, 30)})`}}>😟</div>
				</div>
			) : null}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* ErrorReader: one routine, five steps, on age.py                     */
/* ------------------------------------------------------------------ */

const STEPS = ['Last line', 'Line number', 'The line', 'Fix it', 'Run again'];

export const ErrorReader: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const d = beats[beat].dur;
	const s = 40;
	const ch = s * MONO;
	const lh = 52;
	const H = 640;
	const shellTop = 262;
	const shellH = H - shellTop;
	const bodyTop = 52 + 8;
	const rowY = (i: number) => bodyTop + i * lh; // inside the shell
	const pad = 28;

	const fixed = beat === 4;
	const typing = fixed ? interpolate(f, [d * 0.09, d * 0.26], [0, 1], clamp) : 0;
	const line1 = fixed
		? typing < 0.5
			? 'age = ' + 'int('.slice(0, Math.round(typing * 2 * 4)) + 'input("Your age? ")'
			: 'age = int(input("Your age? ")' + (typing >= 0.95 ? ')' : '')
		: 'age = input("Your age? ")';
	const rows: CodeRow[] = [
		{t: line1, typed: beat === 0 ? tween(f, 6, d * 0.1) : 1},
		{t: 'print(age + 1)', typed: beat === 0 ? tween(f, d * 0.12, d * 0.19) : 1},
	];
	const current = beat === 0 ? null : beat === 1 ? (f > d * 0.38 ? 1 : null) : beat === 2 ? 1 : beat === 3 ? 1 - tween(f, d * 0.16, d * 0.28) : f > d * 0.36 ? 1 : 0;
	const marks: React.ComponentProps<typeof CodeView>['marks'] =
		beat === 2
			? {1: [{from: 10, to: 11, color: '#F2A79D', p: appear(f, d * 0.6)}]}
			: beat === 3
				? {0: [{from: 6, to: 25, color: '#F2A79D', p: appear(f, d * 0.35)}]}
				: fixed
					? {0: typing < 0.5 ? [] : [{from: 6, to: 10, color: '#8FD6AC'}, {from: 29, to: 30, color: '#8FD6AC'}]}
					: {};

	const crash = beat === 0 ? appear(f, d * 0.31) : 1;
	const typed30 = beat === 0 ? tween(f, d * 0.23, d * 0.28) : 1;
	const askP = beat === 0 ? appear(f, d * 0.2) : 1;
	const focus = beat === 0 ? tween(f, d * 0.4, d * 0.48) : 1;
	// how bright each error row is: 0 Your age, 1 Traceback, 2 File, 3 code, 4 marks, 5 last line
	const rerun = fixed && f > d * 0.31;
	const lit = (i: number) => {
		if (fixed) return 0.35;
		if (beat === 0) return i === 5 ? 1 : 1 - 0.6 * focus;
		if (beat === 1) return i === 2 ? 1 : i === 5 ? 0.75 : 0.4;
		if (beat === 2) return i === 3 || i === 4 ? 1 : 0.4;
		return i === 2 ? 0.8 : 0.4;
	};
	const last = 'TypeError: can only concatenate str (not "int") to str';
	const nameHot = beat === 0 ? appear(f, d * 0.52) * (1 - appear(f, d * 0.65)) : 0;
	const whatHot = beat === 0 ? appear(f, d * 0.66) * (1 - appear(f, d * 0.78)) : 0;
	const lineHot = beat === 1 ? appear(f, d * 0.36) : beat > 1 ? 0.6 : 0;
	const marksHot = beat === 2 ? appear(f, d * 0.31) : 0;

	const X = 1380; // where the arrows start
	const step = beat === 4 ? (f > d * 0.3 ? 4 : 3) : beat === 3 ? 2 : beat;

	return (
		<div style={{position: 'relative', width: 1700, height: H, margin: '0 auto'}}>
			<CodeView rows={rows} width={900} height={240} size={46} title="age.py" current={current} tone={fixed ? 'good' : 'now'} marks={marks} />

			{/* right: the steps, or the picture that explains */}
			<div style={{position: 'absolute', left: 930, top: 0, width: 770, height: 240}}>
				{beat === 2 && f > d * 0.7 ? (
					<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, height: '100%', background: 'white', border: `4px solid ${colors.line}`, borderRadius: 22, boxSizing: 'border-box'}}>
						<div style={{textAlign: 'center', transform: `scale(${pop(f, fps, d * 0.72)})`}}>
							<div style={{background: '#FFFBEF', border: `4px solid ${colors.line}`, borderRadius: 8, padding: '4px 20px', fontFamily: mono, fontWeight: 700, fontSize: 72, color: '#2B7A4B'}}>"30"</div>
							<div style={{fontSize: 40, fontWeight: 700}}>text</div>
						</div>
						<div style={{fontSize: 90, fontWeight: 800, color: colors.bad, transform: `scale(${pop(f, fps, d * 0.77)})`}}>+</div>
						<div style={{textAlign: 'center', transform: `scale(${pop(f, fps, d * 0.82)})`}}>
							<div style={{fontWeight: 800, fontSize: 84, lineHeight: 1.15, color: BLUE}}>1</div>
							<div style={{fontSize: 40, fontWeight: 700}}>number</div>
						</div>
						<div style={{fontSize: 100, fontWeight: 800, color: colors.bad, transform: `scale(${pop(f, fps, d * 0.88)})`}}>✗</div>
					</div>
				) : beat === 3 ? (
					<div style={{position: 'relative', height: '100%', background: 'white', border: `4px solid ${colors.line}`, borderRadius: 22, boxSizing: 'border-box', overflow: 'hidden'}}>
						<div style={{position: 'absolute', left: 40, top: 26, fontFamily: mono, fontSize: 48, fontWeight: 700, opacity: appear(f, d * 0.29)}}>input( )</div>
						<Arrow x1={270} y1={56} x2={420} y2={56} p={tween(f, d * 0.33, d * 0.4)} color={topic.accent} />
						<div style={{position: 'absolute', left: 470, top: 62, opacity: appear(f, 8)}}><TinJar name="age" value={f > d * 0.42 ? '"30"' : ' '} age={f - d * 0.42} width={210} scale={1.25} /></div>
						<div style={{position: 'absolute', left: 40, top: 104, fontSize: 44, fontWeight: 800, color: '#2B7A4B', opacity: appear(f, d * 0.42)}}>still text</div>
						<div style={{position: 'absolute', left: 40, top: 164, fontSize: 40, fontWeight: 700, color: colors.muted, opacity: appear(f, d * 0.76)}}>mistake on line 1</div>
					</div>
				) : (
					<div style={{display: 'flex', flexWrap: 'wrap', gap: 14, alignContent: 'center', height: '100%'}}>
						{STEPS.map((t, i) => {
							const on = i === step && (beat !== 0 || f > d * 0.4);
							const done = i < step;
							return (
								<div key={t} style={{display: 'flex', alignItems: 'center', gap: 12, borderRadius: 40, padding: '8px 24px 8px 10px', fontSize: 38, fontWeight: 800, background: on ? topic.accent : done ? '#E3F3EA' : 'white', color: on ? 'white' : done ? colors.good : colors.muted, border: `4px solid ${on ? topic.accent : done ? colors.good : colors.line}`, transform: `scale(${beat === 0 ? pop(f, fps, d * 0.32 + i * 4) : 1})`}}>
									<span style={{width: 48, height: 48, borderRadius: 24, background: on ? 'white' : done ? colors.good : colors.line, color: on ? topic.accent : done ? 'white' : colors.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32}}>{done ? '✓' : i + 1}</span>
									{t}
								</div>
							);
						})}
					</div>
				)}
			</div>

			{/* output */}
			<div style={{position: 'absolute', left: 0, top: shellTop, width: 1700, height: shellH, background: '#1E2420', borderRadius: 22, overflow: 'hidden', fontFamily: mono, fontSize: s, lineHeight: `${lh}px`, whiteSpace: 'pre', color: '#E8EDE9'}}>
				<div style={{height: 52, background: '#2C3430', color: '#AEB8B1', fontSize: 30, display: 'flex', alignItems: 'center', padding: '0 24px'}}>Thonny Shell</div>
				{rerun ? (
					<div style={{position: 'absolute', left: pad, top: rowY(0) + 10, fontSize: 64, lineHeight: 1.4}}>
						<div style={{opacity: appear(f, d * 0.32)}}>Your age? <span style={{color: YELLOW}}>{'30'.slice(0, Math.round(tween(f, d * 0.35, d * 0.4) * 2))}</span></div>
						<div style={{opacity: appear(f, d * 0.43), color: '#7FD18B', fontWeight: 700}}>31 <span style={{fontFamily: font}}>✓</span></div>
					</div>
				) : (
					<>
						<div style={{position: 'absolute', left: pad, top: rowY(0), opacity: askP * lit(0)}}>Your age? <span style={{color: YELLOW}}>{'30'.slice(0, Math.round(typed30 * 2))}</span></div>
						<div style={{position: 'absolute', left: pad, top: rowY(1), opacity: crash * lit(1), color: '#FF8A80'}}>Traceback (most recent call last):</div>
						<div style={{position: 'absolute', left: pad, top: rowY(2), opacity: crash * lit(2), color: '#FF8A80'}}>
							{'  '}File "age.py", <span style={{background: `rgba(255,215,106,${lineHot})`, color: lineHot > 0.5 ? '#1E2420' : undefined, fontWeight: 700, borderRadius: 8}}>line 2</span>, in {'<module>'}
						</div>
						<div style={{position: 'absolute', left: pad, top: rowY(3), opacity: crash * lit(3), color: '#FF8A80'}}>{'    '}print(age <span style={{background: beat === 2 ? `rgba(255,215,106,${appear(f, d * 0.6)})` : undefined, color: beat === 2 && f > d * 0.62 ? '#1E2420' : undefined, borderRadius: 6}}>+</span> 1)</div>
						<div style={{position: 'absolute', left: pad, top: rowY(4), opacity: crash * lit(4), color: marksHot > 0.5 ? YELLOW : '#FF8A80', fontWeight: marksHot > 0.5 ? 700 : 500}}>{'          ~~~~^~~'}</div>
						<div style={{position: 'absolute', left: pad - 10, top: rowY(5), opacity: crash * lit(5), color: '#FF8A80', fontWeight: 700, background: `rgba(192,57,43,${beat === 0 ? 0.4 * focus : 0})`, borderRadius: 10, padding: '0 10px'}}>
							<span style={{background: `rgba(255,215,106,${nameHot * 0.35})`, borderRadius: 8}}>{last.slice(0, 9)}</span>: <span style={{background: `rgba(255,215,106,${whatHot * 0.35})`, borderRadius: 8}}>{last.slice(11)}</span>
						</div>
					</>
				)}
				<div style={{position: 'absolute', left: 0, top: 0, whiteSpace: 'normal'}}>
					{beat === 0 ? (
						<>
							<Arrow x1={X + 80} y1={rowY(5) + 26} x2={pad + last.length * ch + 40} y2={rowY(5) + 26} p={tween(f, d * 0.42, d * 0.48)} />
							<Badge n={1} x={X + 110} y={rowY(5) + 22} s={pop(f, fps, d * 0.41)} />
						</>
					) : null}
					{beat === 1 ? (
						<>
							<Arrow x1={X + 110} y1={rowY(5) + 10} x2={X + 110} y2={rowY(2) + 62} p={tween(f, 4, d * 0.14)} color="#8D9991" />
							<Arrow x1={X + 80} y1={rowY(2) + 26} x2={pad + 40 * ch + 30} y2={rowY(2) + 26} p={tween(f, d * 0.15, d * 0.3)} />
							<Badge n={2} x={X + 110} y={rowY(2) + 26} s={pop(f, fps, d * 0.13)} />
						</>
					) : null}
					{beat === 2 ? (
						<>
							<Arrow x1={X + 80} y1={rowY(3) + 26} x2={pad + 18 * ch + 34} y2={rowY(3) + 26} p={tween(f, d * 0.08, d * 0.16)} />
							<Badge n={3} x={X + 110} y={rowY(3) + 26} s={pop(f, fps, d * 0.06)} />
							<Arrow x1={pad + 27 * ch} y1={rowY(4) + 26} x2={pad + 17 * ch + 34} y2={rowY(4) + 26} p={tween(f, d * 0.31, d * 0.38)} />
							<div style={{position: 'absolute', left: pad + 27 * ch + 16, top: rowY(4), width: 400, fontFamily: font, fontSize: 38, fontWeight: 700, color: YELLOW, opacity: appear(f, d * 0.36)}}>the exact place</div>
						</>
					) : null}
				</div>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* TerminalNote: three questions for "No such file or directory"       */
/* ------------------------------------------------------------------ */

const Key: React.FC<{t: string; down: number; s?: number}> = ({t, down, s = 1}) => {
	const topic = useTopic();
	return (
		<div style={{background: 'white', border: `4px solid ${topic.accent}`, borderBottomWidth: 14 - down * 9, borderRadius: 18, minWidth: 90, height: 90, boxSizing: 'border-box', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46, fontWeight: 800, transform: `translateY(${down * 9}px) scale(${s})`}}>{t}</div>
	);
};

export const TerminalNote: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const d = beats[beat].dur;
	const go = beat === 1;
	const P = 'amina@laptop:~$ ';
	const P2 = 'amina@laptop:~/programs$ ';
	const rows: ShellRow[] = [
		{t: P, input: 'python market.py', typed: go ? 1 : tween(f, 4, d * 0.15)},
		{t: "python: can't open file '/home/amina/market.py': [Errno 2] No such file or directory", kind: 'err', show: go ? 1 : appear(f, d * 0.18)},
	];
	const up1 = d * 0.52;
	const up2 = d * 0.64;
	const ent = d * 0.77;
	if (go) {
		rows.push({t: P, input: 'cd programs', typed: tween(f, d * 0.28, d * 0.4)});
		if (f > d * 0.44) rows.push({t: P2, input: f > up2 ? 'python market.py' : f > up1 ? 'cd programs' : ''});
		if (f > ent + 4) rows.push({t: 'How many kg? ', kind: 'good'});
	} else if (f > d * 0.22) rows.push({t: P});
	const press = (at: number) => interpolate(f, [at - 5, at, at + 9], [0, 1, 0], clamp);
	const cards: {q: string; pic: React.ReactNode; cmd: string; at: number}[] = [
		{q: 'Spelling right?', pic: <span style={{fontFamily: mono, fontWeight: 700, color: BLUE}}>ABC</span>, cmd: 'market.py', at: 0.52},
		{q: 'Right folder?', pic: '📁📍', cmd: 'pwd', at: 0.67},
		{q: 'File there?', pic: '📄🔎', cmd: 'ls', at: 0.84},
	];
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<ShellPanel rows={rows} width={1700} height={go ? 390 : 260} size={34} title="Terminal" />
			{go ? (
				<>
					<div style={{position: 'absolute', left: 0, top: 424, display: 'flex', alignItems: 'center', gap: 28, background: 'white', border: `5px solid ${topic.accent}`, borderRadius: 26, padding: '20px 36px', boxSizing: 'border-box', height: 190, width: 800}}>
						<div style={{textAlign: 'center', opacity: f > d * 0.42 ? 0.35 : 1}}>
							<div style={{fontSize: 80, lineHeight: 1.1}}>🏠</div>
							<div style={{fontFamily: mono, fontSize: 36, fontWeight: 700}}>amina</div>
						</div>
						<div style={{position: 'relative', flex: 1, height: 80}}>
							<Arrow x1={0} y1={40} x2={390} y2={40} p={tween(f, d * 0.3, d * 0.42)} color={topic.accent} />
							<div style={{position: 'absolute', left: interpolate(tween(f, d * 0.3, d * 0.42), [0, 1], [0, 350]), top: -50, fontSize: 64}}>🚶🏾</div>
						</div>
						<div style={{textAlign: 'center', opacity: f > d * 0.4 ? 1 : 0.5}}>
							<div style={{fontSize: 80, lineHeight: 1.1}}>📁</div>
							<div style={{fontFamily: mono, fontSize: 36, fontWeight: 700}}>programs</div>
						</div>
					</div>
					<div style={{position: 'absolute', left: 850, top: 470, display: 'flex', gap: 28, alignItems: 'flex-end', opacity: appear(f, d * 0.42)}}>
						<Key t="↑" down={press(up1)} />
						<Key t="↑" down={press(up2)} />
						<Key t="Enter ⏎" down={press(ent)} />
						<div style={{fontSize: 60, fontWeight: 800, color: colors.good, marginLeft: 16, marginBottom: 6, transform: `scale(${pop(f, fps, d * 0.86)})`, whiteSpace: 'nowrap'}}>✓ It runs</div>
					</div>
				</>
			) : (
				<div style={{position: 'absolute', left: 0, right: 0, top: 292, display: 'flex', gap: 28}}>
					{cards.map((c, i) => {
						const on = f >= d * c.at && (i === 2 || f < d * cards[i + 1].at);
						return (
							<div key={c.q} style={{flex: 1, height: 320, background: 'white', border: `5px solid ${on ? topic.accent : colors.line}`, borderRadius: 28, boxSizing: 'border-box', textAlign: 'center', padding: '24px 16px', transform: `scale(${pop(f, fps, d * (0.38 + i * 0.02)) * (on ? 1.02 : 1)})`, boxShadow: on ? `0 12px 0 ${topic.soft}` : 'none'}}>
								<div style={{fontSize: 104, lineHeight: '130px'}}>{c.pic}</div>
								<div style={{fontSize: 48, fontWeight: 800}}>{i + 1}. {c.q}</div>
								<div style={{fontFamily: mono, fontSize: 44, fontWeight: 700, color: topic.accent, opacity: appear(f, d * c.at + 4)}}>{c.cmd}</div>
							</div>
						);
					})}
				</div>
			)}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Try and answer: the missing quote                                   */
/* ------------------------------------------------------------------ */

export const BrokenLine: Visual = ({beatFrame: f, beats}) => {
	const d = beats[0].dur;
	return <CodeView rows={[{t: 'print("Hello)', typed: tween(f, d * 0.18, d * 0.36)}]} width={960} height={200} size={84} title="hello.py" />;
};

export const HelloFix: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const d = beats[beat].dur;
	const fix = beat === 1;
	const added = fix && f > d * 0.16;
	const gap = fix ? 0 : appear(f, d * 0.68);
	const s = 96;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<CodeView
				rows={[{t: added ? 'print("Hello")' : 'print("Hello)'}]}
				width={1700}
				height={250}
				size={s}
				title="hello.py"
				current={fix || f > d * 0.58 ? 0 : null}
				tone={added ? 'good' : 'bad'}
				marks={added ? {0: [{from: 12, to: 13, color: '#8FD6AC'}]} : {}}
			/>
			{gap > 0 ? (
				<div style={{position: 'absolute', left: 1130, top: 106, fontSize: 46, fontWeight: 800, color: colors.bad, opacity: gap, transform: `scale(${pop(f, fps, d * 0.68)})`}}>no closing " here</div>
			) : null}
			{gap > 0 ? <div style={{position: 'absolute', left: 4 + s * 1.75 + 12 * s * MONO - 6, top: 76, width: 12, height: 116, background: colors.bad, borderRadius: 6, opacity: 0.4 + 0.6 * Math.abs(Math.sin(f / 7))}} /> : null}
			<div style={{position: 'absolute', left: 0, top: 290}}>
				<ErrorPanel
					trace={['  File "hello.py", line 1', '    print("Hello)', '          ^']}
					last="SyntaxError: unterminated string literal (detected at line 1)"
					traceP={fix ? 1 : appear(f, 6)}
					lastP={fix ? 1 : appear(f, d * 0.1)}
					hot={{from: 42, to: 60, p: fix ? 0 : appear(f, d * 0.59)}}
					ok={['Hello']}
					okP={fix ? appear(f, d * 0.55) : 0}
					height={250}
					lastSize={46}
				/>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Quiz picture: where do you start?                                   */
/* ------------------------------------------------------------------ */

export const WhereToStart: Visual = ({beatFrame: f, beats, revealAt = 0.7}) => {
	const {fps} = useVideoConfig();
	const r = (revealAt as number) * beats[0].dur;
	const on = f >= r;
	const lines = ['Traceback (most recent call last):', '  File "share.py", line 3, in <module>', '    print(total / members)', '          ~~~~~~^~~~~~~~~', 'ZeroDivisionError: division by zero'];
	const climb = spring({frame: f - r - 70, fps, config: {damping: 18}});
	return (
		<div style={{position: 'relative', width: 1100, height: 226, background: '#1E2420', borderRadius: 20, fontFamily: mono, fontSize: 34, lineHeight: '41px', whiteSpace: 'pre', color: '#FF8A80', padding: '11px 24px', boxSizing: 'border-box'}}>
			{lines.map((t, i) => (
				<div key={i} style={{opacity: on ? (i === 4 ? 1 : i === 1 ? 0.4 + 0.6 * Math.min(1, climb) : 0.4) : appear(f, 14 + i * 4), fontWeight: on && i === 4 ? 700 : 500}}>
					{i === 1 ? <>{'  File "share.py", '}<span style={{background: `rgba(255,215,106,${on ? Math.min(1, climb) : 0})`, color: climb > 0.5 ? '#1E2420' : undefined, borderRadius: 6}}>line 3</span>{', in <module>'}</> : t}
				</div>
			))}
			<div style={{position: 'absolute', left: 0, top: 0, whiteSpace: 'normal'}}>
				{on ? (
					<>
						<Badge n={1} x={900} y={196} s={pop(f, fps, r + 6)} />
						<Arrow x1={862} y1={196} x2={740} y2={196} p={tween(f, r + 8, r + 18)} />
						<Arrow x1={900} y1={158} x2={900} y2={112} p={Math.min(1, climb)} />
						<Badge n={2} x={900} y={72} s={pop(f, fps, r + 74)} />
					</>
				) : null}
			</div>
		</div>
	);
};

export const visuals = {GateNote, ErrorReader, TerminalNote, BrokenLine, HelloFix, WhereToStart};
