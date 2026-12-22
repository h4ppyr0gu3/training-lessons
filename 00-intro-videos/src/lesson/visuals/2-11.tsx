import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, clamp, clock, ease} from './1-05';
import {Cross, EnterKey, hookClock, TermBody, tryClock} from './2-08';
import type {TermItem} from './2-08';
import {At, BROWN, code, Num, Panel, Slip, typed} from './2-10';

/* 2-11 Text vs numbers in code. Text is brown, numbers are blue. */

/** Hook: two slips read 11; two beans make 2. */
export const SlipsAndBeans: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = hookClock(beats[0].dur);
	const j = ease(f, at(0.18), at(0.32));
	const b = ease(f, at(0.6), at(0.7));
	const p = (a: number) => (f >= at(a) ? pop(f, fps, at(a)) : 0);
	return (
		<>
			<At x={interpolate(j, [0, 1], [80, 118])} y={120} s={pop(f, fps, 6)}>
				<Slip t="1" size={130} style={{padding: '30px 28px'}} />
			</At>
			<At x={interpolate(j, [0, 1], [360, 250])} y={120} s={p(0.12)}>
				<Slip t="1" size={130} style={{padding: '30px 28px'}} />
			</At>
			<At x={430} y={120} o={appear(f, at(0.44))}>
				<span style={{fontSize: 90, fontWeight: 800}}>→</span>
			</At>
			<At x={600} y={120} s={p(0.46)}>
				<span style={{fontSize: 170, fontWeight: 800, color: BROWN, fontFamily: mono}}>11</span>
			</At>
			<At x={interpolate(b, [0, 1], [80, 130])} y={350} s={p(0.53)}>
				<span style={{fontSize: 130}}>🫘</span>
			</At>
			<At x={interpolate(b, [0, 1], [360, 260])} y={350} s={p(0.6)}>
				<span style={{fontSize: 130}}>🫘</span>
			</At>
			<At x={430} y={350} o={appear(f, at(0.7))}>
				<span style={{fontSize: 90, fontWeight: 800}}>→</span>
			</At>
			<At x={600} y={350} s={p(0.72)}>
				<span style={{fontSize: 170, fontWeight: 800, color: BLUE, fontFamily: mono}}>2</span>
			</At>
		</>
	);
};

/** Three beats: text + text, number + number, text + number. */
export const PlusDemo: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const at = clock(beats, beat);
	const p = (a: number) => (f >= at(a) ? pop(f, fps, at(a)) : 0);
	const src = ['print("1" + "1")', 'print(1 + 1)', 'print("1" + 1)'][beat];
	const outAt = [0.5, 0.42, 0.2][beat];
	const head = (
		<Panel x={0} y={0} w={1700} h={252} title="Python" pad={34}>
			<div style={{fontSize: 68, lineHeight: 1.15}}>{code(typed(src, f, at(beat === 0 ? 0.1 : 0.01), beat === 0 ? 3 : 2))}</div>
			<div style={{fontSize: beat === 2 ? 53 : 76, lineHeight: 1.15, fontWeight: 700, opacity: appear(f, at(outAt), 8), color: beat === 0 ? BROWN : beat === 1 ? BLUE : colors.bad}}>
				{beat === 0 ? '11' : beat === 1 ? '2' : (
					<>
						TypeError: can only <span style={{background: f > at(0.52) ? '#FCE9A8' : undefined}}>concatenate</span> str (not "int") to str
					</>
				)}
			</div>
		</Panel>
	);
	const Y = 412;
	if (beat < 2) {
		const j = ease(f, at(beat ? 0.62 : 0.68), at(beat ? 0.78 : 0.82));
		const T: React.FC<{t: string}> = ({t}) => (beat === 0 ? <Slip t={t} size={130} /> : <span style={{position: 'relative', display: 'inline-block'}}><span style={{fontSize: 170, lineHeight: 1}}>🥭</span><span style={{position: 'absolute', left: 46, top: 62}}><Num t="1" size={66} /></span></span>);
		const merged = f >= at(beat ? 0.8 : 0.84);
		return (
			<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
				{head}
				{merged && beat === 0 ? null : (
					<>
						<At x={interpolate(j, [0, 1], [480, beat ? 740 : 715])} y={Y} s={pop(f, fps, 4)}>
							<T t={'"1"'} />
						</At>
						<At x={interpolate(j, [0, 1], [1220, beat ? 960 : 985])} y={Y} s={pop(f, fps, 10)}>
							<T t={'"1"'} />
						</At>
						<At x={850} y={Y} s={pop(f, fps, 16) * (1 - j)}>
							<span style={{fontSize: 130, fontWeight: 800, color: topic.accent}}>+</span>
						</At>
					</>
				)}
				{merged && beat === 0 ? (
					<At x={850} y={Y} s={0.85 + 0.15 * p(0.84)}>
						<Slip t={'"11"'} size={150} />
					</At>
				) : null}
				{merged && beat === 1 ? (
					<>
					<At x={1100} y={Y} s={p(0.8)}>
						<span style={{fontSize: 110, fontWeight: 800}}>=</span>
					</At>
					<At x={1270} y={Y} s={p(0.8)}>
						<Num t="2" size={130} />
					</At>
					</>
				) : null}
				<At x={850} y={598} s={p(beat ? 0.8 : 0.83)}>
					<span style={{fontSize: 68, fontWeight: 800, color: beat ? BLUE : BROWN}}>{beat ? 'numbers add' : 'text joins'}</span>
				</At>
			</div>
		);
	}
	const hit = at(0.17);
	const t = ease(f, 6, hit);
	const back = ease(f, hit, hit + 16);
	const lx = 480 + t * 230 - back * 230;
	const rx = 1220 - t * 230 + back * 230;
	const flash = interpolate(f, [hit, hit + 3, at(0.29), at(0.31)], [0, 1, 1, 0], clamp);
	const quest = f >= at(0.64);
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			{head}
			<At x={lx} y={Y + 10} s={pop(f, fps, 0)} r={-10 * back}>
				<Slip t={'"1"'} size={130} />
			</At>
			<At x={rx} y={Y + 10} s={pop(f, fps, 3)} r={10 * back}>
				<Num t="1" size={130} />
			</At>
			<Cross x={780} y={Y - 60} size={140} s={flash} />
			<At x={850} y={585} s={p(0.53) * interpolate(f, [at(0.62), at(0.65)], [1, 0], clamp)}>
				<span style={{fontSize: 54, fontWeight: 800, background: '#FCE9A8', borderRadius: 18, padding: '14px 26px'}}>concatenate = join</span>
			</At>
			{quest ? (
				<>
					<At x={850} y={Y - 20} s={p(0.65)}>
						<span style={{fontSize: 130, fontWeight: 800, color: colors.bad}}>?</span>
					</At>
					<At x={480} y={575} s={p(0.76)}>
						<span style={{fontSize: 62, fontWeight: 800, color: BROWN}}>join: 11 ?</span>
					</At>
					<At x={1220} y={575} s={p(0.8)}>
						<span style={{fontSize: 62, fontWeight: 800, color: BLUE}}>add: 2 ?</span>
					</At>
					<At x={850} y={575} s={p(0.88)}>
						<span style={{fontSize: 56, fontWeight: 800, background: topic.accent, color: 'white', borderRadius: 20, padding: '10px 30px'}}>You choose</span>
					</At>
				</>
			) : null}
		</div>
	);
};

/** Two green fixes, one under the other. */
export const ChooseFix: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = clock(beats, beat);
	const p = (a: number) => (f >= at(a) ? pop(f, fps, at(a)) : 0);
	const row = (i: number, y: number) => {
		if (beat < i) return null;
		const past = beat > i;
		const add = i === 0;
		const t0 = add ? 0.24 : 0;
		const ch = past ? 1 : ease(f, at(add ? 0.38 : 0.2), at(add ? 0.54 : 0.4));
		const o = past ? 1 : p(add ? 0.88 : 0.86);
		const line = add ? 'print(int("1") + 1)' : 'print("1" + str(1))';
		const col = add ? BLUE : BROWN;
		return (
			<div style={{position: 'absolute', left: 0, top: y, width: 1700, height: 300, boxSizing: 'border-box', background: 'white', border: `6px solid ${o ? colors.good : colors.line}`, borderRadius: 28, opacity: past ? 1 : appear(f, at(t0))}}>
				<div style={{position: 'absolute', left: 34, top: 18, fontSize: 52, fontWeight: 800, color: col}}>{add ? 'To add' : 'To join'}</div>
				{/* the change */}
				<At x={200} y={175} s={past ? 1 : pop(f, fps, at(t0) + 4)}>
					{add ? <Slip t={'"1"'} size={84} /> : <Num t="1" size={84} />}
				</At>
				<At x={425} y={175} o={ch}>
					<span style={{fontFamily: mono, fontSize: 48, fontWeight: 700, textAlign: 'center', display: 'block', lineHeight: 1}}>
						{add ? 'int( )' : 'str( )'}
						<br />→
					</span>
				</At>
				<At x={480 + ch * 160} y={175} s={ch > 0.4 ? ch : 0}>
					{add ? <Num t="1" size={84} /> : <Slip t={'"1"'} size={84} />}
				</At>
				<div style={{position: 'absolute', left: 800, top: 56, fontFamily: mono, fontSize: 68, whiteSpace: 'pre'}}>{past ? code(line) : code(typed(line, f, at(add ? 0.56 : 0.42), 1.6))}</div>
				<div style={{position: 'absolute', left: 800, top: 156, fontFamily: mono, fontSize: 92, lineHeight: 1, fontWeight: 700, color: col, opacity: o ? 1 : 0, transform: `scale(${o})`, transformOrigin: 'left'}}>
					{add ? '2' : '11'} <span style={{color: colors.good}}>✓</span>
				</div>
			</div>
		);
	};
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			{beat === 0 && f < at(0.24) ? (
				<At x={850} y={270} s={pop(f, fps, 2)}>
					<span style={{fontSize: 90, fontWeight: 800}}>
						<span style={{color: BLUE}}>Add</span> or <span style={{color: BROWN}}>join</span>?
					</span>
				</At>
			) : null}
			{row(0, 0)}
			{row(1, 325)}
		</div>
	);
};

/** add.py: the input trap, then the fix with int( ). */
export const InputTrap: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = clock(beats, beat);
	const p = (a: number) => (f >= at(a) ? pop(f, fps, at(a)) : 0);
	const fix = beat === 0 ? 0 : 1;
	const w1 = beat === 1 ? Math.max(0, Math.floor((f - at(0.04)) / 2)) : 0;
	const w2 = beat === 1 ? Math.max(0, Math.floor((f - at(0.22)) / 2)) : 0;
	const line = (v: string, q: string, w: number) => (
		<div>
			{v} = <b style={{color: colors.good, background: '#DDF2E5'}}>{'int('.slice(0, w)}</b>
			{code(`input("${q}")`)}
			<b style={{color: colors.good, background: '#DDF2E5'}}>{w > 4 ? ')' : ''}</b>
		</div>
	);
	const Q = {pc: colors.ink};
	const mk = (a: number, b: number, c: number, d: number, out: string, col: string): TermItem[] => [
		{p: 'First number: ', ...Q, cmd: '1', at: at(a), enterAt: at(b)},
		{p: 'Second number: ', ...Q, cmd: '1', at: at(c), enterAt: at(d), out: [{t: <b>{out}</b>, c: col}]},
	];
	const items = beat === 0 ? mk(0.45, 0.5, 0.54, 0.6, '11', BROWN) : mk(0.5, 0.58, 0.64, 0.72, '2', BLUE);
	const running = beat === 0 ? f >= at(0.17) : f >= at(0.42);
	const FS = 46;
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			<Panel x={0} y={0} w={1010} h={330} title="add.py" s={beat === 0 ? pop(f, fps, 2) : 1}>
				<div style={{fontSize: FS, lineHeight: 1.65}}>
					{line('a', 'First number: ', fix ? w1 : 0)}
					{line('b', 'Second number: ', fix ? w2 : 0)}
					<div>print(a + b)</div>
				</div>
			</Panel>
			<Panel x={1050} y={0} w={650} h={330} title="Shell" dark s={beat === 0 ? pop(f, fps, 8) : 1}>
				{running ? <TermBody items={items} f={f} fs={54} lines={4} cmdColor={BLUE} caretColor={colors.ink} /> : null}
			</Panel>
			<EnterKey items={items} f={f} x={1480} y={225} size={80} />
			{beat === 0 ? (
				<>
					<At x={1215} y={480} s={p(0.45)}>
						<Slip t={'"1"'} size={88} />
					</At>
					<At x={1535} y={480} s={p(0.54)}>
						<Slip t={'"1"'} size={88} />
					</At>
					<At x={1375} y={480} s={p(0.6)}>
						<span style={{fontSize: 80, fontWeight: 800}}>+</span>
					</At>
					<At x={505} y={480} s={p(0.8)}>
						<span style={{fontSize: 60, fontWeight: 800, background: '#FBE3DF', border: `5px solid ${colors.bad}`, color: colors.bad, borderRadius: 24, padding: '18px 34px'}}>
							⚠️ <span style={{fontFamily: mono}}>input( )</span> gives text
						</span>
					</At>
				</>
			) : (
				<>
					<At x={1250} y={480} s={p(0.5)}>
						<Num t="1" size={100} />
					</At>
					<At x={1500} y={480} s={p(0.62)}>
						<Num t="1" size={100} />
					</At>
					<At x={1375} y={480} s={p(0.68)}>
						<span style={{fontSize: 80, fontWeight: 800}}>+</span>
					</At>
					<At x={505} y={480} s={p(0.78)}>
						<span style={{fontSize: 60, fontWeight: 800, background: '#E3F3EA', border: `5px solid ${colors.good}`, color: colors.good, borderRadius: 24, padding: '18px 34px'}}>
							✓ <span style={{fontFamily: mono}}>1 + 1 → 2</span>
						</span>
					</At>
				</>
			)}
		</div>
	);
};

/** Try: two lines to guess. */
export const GuessTwo: Visual = ({beatFrame: f, beats}) => {
	const at = tryClock(beats[0].dur);
	const row = (y: number, t: string, a: number, b: number) => {
		const on = f >= at(a) && f < at(b);
		return (
			<div style={{position: 'absolute', left: 0, top: y, width: 860, height: 126, boxSizing: 'border-box', background: 'white', border: `5px solid ${on ? '#F2C230' : colors.line}`, borderRadius: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px', fontFamily: mono, fontSize: 70, whiteSpace: 'pre'}}>
				<span>{code(t)}</span>
				<span style={{fontWeight: 700}}>?</span>
			</div>
		);
	};
	return (
		<>
			{row(6, 'print("5" + "3")', 0.24, 0.55)}
			{row(154, 'print(5 + 3)', 0.55, 0.71)}
		</>
	);
};

export const GuessAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const at = clock(beats, beat);
	const p = (a: number) => (f >= at(a) ? pop(f, fps, at(a)) : 0);
	const row = (y: number, t: string, text: boolean, a: number, j0: number, o: number) => {
		const j = ease(f, at(j0), at(j0 + 0.1));
		const a1 = text ? <Slip t={'"5"'} size={80} /> : <Num t="5" size={80} />;
		const b1 = text ? <Slip t={'"3"'} size={80} /> : <Num t="3" size={80} />;
		const g = text ? 105 : 95;
		const col = text ? BROWN : BLUE;
		return (
			<div style={{position: 'absolute', left: 0, top: y, width: 1700, height: 296, boxSizing: 'border-box', background: 'white', border: `6px solid ${f >= at(a) ? col : colors.line}`, borderRadius: 28}}>
				<div style={{position: 'absolute', left: 40, top: 34, fontFamily: mono, fontSize: 70, whiteSpace: 'pre'}}>{code(t)}</div>
				<div style={{position: 'absolute', left: 40, top: 154, fontSize: 54, fontWeight: 800, color: col, opacity: appear(f, at(a))}}>{text ? 'text → join' : 'numbers → add'}</div>
				<At x={interpolate(j, [0, 1], [860, 1010 - g + 10])} y={142} s={p(a)}>{a1}</At>
				<At x={1005} y={142} s={p(a) * (1 - j)}>
					<span style={{fontSize: 80, fontWeight: 800}}>+</span>
				</At>
				<At x={interpolate(j, [0, 1], [1150, 1010 + g - 10])} y={142} s={p(a + 0.03)}>{b1}</At>
				<At x={1280} y={142} o={j}>
					<span style={{fontSize: 80, fontWeight: 800}}>→</span>
				</At>
				<At x={1480} y={142} s={p(o)}>
					<span style={{fontFamily: mono, fontSize: 170, lineHeight: 1, fontWeight: 700, color: col}}>{text ? '53' : '8'}</span>
				</At>
			</div>
		);
	};
	return (
		<div style={{position: 'relative', width: 1700, height: 640, margin: '0 auto'}}>
			{row(0, 'print("5" + "3")', true, 0.02, 0.24, 0.37)}
			{row(322, 'print(5 + 3)', false, 0.5, 0.78, 0.9)}
		</div>
	);
};

/** Quiz: age.py; after the answer the error shows, then the fix. */
export const AgeQuiz: Visual = ({beatFrame: f, beats}) => {
	const d = beats[0].dur;
	const err = f >= d * 0.75;
	const w = Math.max(0, Math.floor((f - d * 0.845) / 2.5));
	const good = f >= d * 0.915;
	const q = (d - 231) * 0.64; // narration of the question, about
	const g = 'background' as const;
	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: 1700, height: 240}}>
			<Panel x={0} y={0} w={960} h={236} title="age.py">
				<div style={{fontSize: 52, lineHeight: 1.4}}>
					<div>
						age = <b style={{color: colors.good, [g]: '#DDF2E5'}}>{'int('.slice(0, w)}</b>
						{code('input("Your age? ")')}
						<b style={{color: colors.good, [g]: '#DDF2E5'}}>{w > 4 ? ')' : ''}</b>
					</div>
					<div>{code('print(age + 1)')}</div>
				</div>
			</Panel>
			<Panel x={1000} y={0} w={700} h={236} title="Shell" dark>
				<div style={{fontSize: 52, lineHeight: 1.4}}>
					<div>
						Your age? <span style={{color: BLUE}}>{typed('30', f, 15 + q * 0.36, 6)}</span>
					</div>
					{good ? <b style={{color: BLUE}}>31 ✓</b> : err ? <b style={{color: colors.bad}}>TypeError ✗</b> : f > 15 + q * 0.46 ? <b>?</b> : null}
				</div>
			</Panel>
		</div>
	);
};

export const visuals = {SlipsAndBeans, PlusDemo, ChooseFix, InputTrap, GuessTwo, GuessAnswer, AgeQuiz};
