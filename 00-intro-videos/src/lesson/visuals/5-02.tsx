import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Mark, beatClock, kf} from './1-13';
import {quizReveal, typed} from './3-01';
import {At, BLUE, Bucket, Chip, FlowArrow, KeyTag, PETER_KEY, PhotoFile, Sack, Stage, StoredObject, W} from './5-01';
import type {Crop} from './5-01';


/** Hook: shelves of sacks with one pattern of labels; someone asks for B-2. */
export const LabelRows: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const d = beats[0].dur;
	const found = appear(f, d * 0.62);
	return (
		<Stage w={760} h={460}>
			<At x={95} y={290} s={pop(f, fps, 4)}><div style={{fontSize: 190}}>🧑🏾‍🌾</div></At>
			<At x={110} y={100} s={pop(f, fps, d * 0.45)}><Chip border="#A63D57" size={44}>B-2?</Chip></At>
			{[0, 1].map((r) => (
				<React.Fragment key={r}>
					<div style={{position: 'absolute', left: 220, top: 208 + r * 222, width: 530, height: 16, borderRadius: 6, background: '#8C6430'}} />
					{[0, 1, 2].map((c) => {
						const hit = r === 1 && c === 1;
						return (
							<At key={c} x={310 + c * 175} y={122 + r * 222} s={pop(f, fps, d * 0.1 + (r * 3 + c) * 7) * (hit ? 1 + 0.1 * found : 1)} o={hit ? 1 : 1 - 0.45 * found}>
								<Sack w={150} label={`${'AB'[r]}-${c + 1}`} size={40} glow={hit ? found : 0} lo={appear(f, d * 0.22 + (r * 3 + c) * 7)} />
							</At>
						);
					})}
				</React.Fragment>
			))}
			<FlowArrow a={[180, 300]} b={[405, 345]} p={kf(f, [[d * 0.6, 0], [d * 0.7, 1]])} bend={20} />
		</Stage>
	);
};

export type Part = {t: string; label?: string; at: number};
const TINT = ['#F6DCE2', '#DCEFE3', '#DCE8F6', '#FCE9A8', '#E9E2D2'];

/** A key built part by part, a label under each part. Colours go by labelled part. */
export const KeyParts: React.FC<{y: number; parts: Part[]; f: number; T: (p: number) => number; size?: number; frameAt?: number}> = ({y, parts, f, T, size = 70, frameAt}) => {
	const cw = size * 0.5625;
	const total = parts.reduce((n, p) => n + p.t.length, 0) * cw;
	let x = (W - total) / 2;
	let k = -1;
	return (
		<>
			<div style={{position: 'absolute', left: x - 56, top: y - size * 0.8, width: total + 86, height: size * 1.6, background: '#FFFDF5', border: '5px solid #A63D57', borderRadius: `${size * 0.8}px 18px 18px ${size * 0.8}px`, boxSizing: 'border-box', opacity: appear(f, T(frameAt ?? parts[0].at) - 12)}}>
				<div style={{position: 'absolute', left: 16, top: '50%', marginTop: -11, width: 22, height: 22, borderRadius: 12, border: '4px solid #A63D57', background: colors.bg, boxSizing: 'border-box'}} />
			</div>
			{parts.map((p, i) => {
				if (p.label) k++;
				const w = p.t.length * cw;
				const left = x;
				x += w;
				const a = pop(f, 30, T(p.at));
				return (
					<React.Fragment key={i}>
						<div style={{position: 'absolute', left, top: y - size * 0.6, width: w, height: size * 1.2, fontFamily: mono, fontSize: size, fontWeight: 700, lineHeight: `${size * 1.2}px`, whiteSpace: 'pre', background: p.label ? TINT[k % 5] : undefined, borderRadius: 8, opacity: Math.min(1, a), transform: `translateY(${(1 - a) * -50}px)`}}>
							{p.t}
						</div>
						{p.label ? (
							<>
								<div style={{position: 'absolute', left: left + w / 2 - 2, top: y + size * 0.85, width: 5, height: 40, background: colors.muted, opacity: a}} />
								<At x={left + w / 2} y={y + size * 0.85 + 72} s={a}><Chip size={42} bg={TINT[k % 5]}>{p.label}</Chip></At>
							</>
						) : null}
					</React.Fragment>
				);
			})}
		</>
	);
};

/** Beats: 0 bucket and objects, 1 the key pattern. */
export const BucketKey: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = beatClock(beats, beat);
	if (beat === 0) {
		const drop = (at: number) => pop(f, fps, T(at));
		const a = drop(0.6);
		const b = drop(0.68);
		return (
			<Stage>
				<div style={{position: 'absolute', inset: 0, transform: `scale(${pop(f, fps, 2)})`}}>
					<Bucket x={450} y={110} w={800} h={500} name="coop-photos" size={56} glow={appear(f, T(0.12)) * (1 - appear(f, T(0.5)))}>
						<At x={250} y={250 - (1 - a) * 430} o={Math.min(1, a * 2)}><PhotoFile w={260} /></At>
						<At x={550} y={250 - (1 - b) * 430} o={Math.min(1, b * 2)}><PhotoFile w={260} kind="beans" /></At>
					</Bucket>
				</div>
				<At x={205} y={330} s={pop(f, fps, T(0.3))}><Chip size={46} bg={topic.soft}>small letters</Chip></At>
				<FlowArrow a={[210, 370]} b={[634, 586]} bend={-50} p={kf(f, [[T(0.32), 0], [T(0.42), 1]])} />
				<At x={1480} y={500} s={pop(f, fps, T(0.46))}><Chip size={46} bg={topic.soft}>a dash <span style={{fontFamily: mono}}>-</span></Chip></At>
				<FlowArrow a={[1370, 510]} b={[1068, 590]} bend={-30} p={kf(f, [[T(0.48), 0], [T(0.56), 1]])} />
				<At x={1480} y={230} s={pop(f, fps, T(0.72))}><Chip size={50} bg={topic.accent} color="white">object</Chip></At>
				<FlowArrow a={[1390, 240]} b={[1140, 320]} bend={30} p={kf(f, [[T(0.73), 0], [T(0.82), 1]])} />
			</Stage>
		);
	}
	const word = (t: string, at: number, bg: string) => (
		<span style={{display: 'inline-block', transform: `scale(${pop(f, fps, T(at))})`, background: bg, borderRadius: 14, padding: '6px 22px'}}>{t}</span>
	);
	const sep = (t: string, at: number) => <span style={{opacity: appear(f, T(at)), color: topic.accent, fontFamily: mono, fontWeight: 800, padding: '0 14px'}}>{t}</span>;
	return (
		<Stage>
			<At x={150} y={120} s={pop(f, fps, 3)}><PhotoFile w={250} /></At>
			<svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: appear(f, T(0.06))}} width={10} height={10}>
				<path d="M150 215 Q 110 270 188 322" fill="none" stroke="#B0713A" strokeWidth={6} />
			</svg>
			<div style={{position: 'absolute', left: 340, top: 30, fontSize: 40, fontWeight: 800, color: topic.accent, opacity: appear(f, T(0.13))}}>OUR PATTERN</div>
			<div style={{position: 'absolute', left: 340, top: 96, fontSize: 54, fontWeight: 800, whiteSpace: 'nowrap'}}>
				{word('farmers', 0.17, TINT[0])}{sep('/', 0.21)}{word('member number', 0.25, TINT[1])}{sep('/', 0.31)}{word('date', 0.34, TINT[2])}{sep('-', 0.38)}{word('crop', 0.41, TINT[3])}
			</div>
			<At x={W / 2} y={350} o={appear(f, T(0.1)) * (1 - appear(f, T(0.45)))} z={3}><div style={{fontSize: 70, fontWeight: 800, color: topic.accent}}>key</div></At>
			<KeyParts frameAt={0.08} y={350} f={f} T={T} size={76} parts={[{t: 'farmers/', label: 'area', at: 0.52}, {t: 'M004/', label: 'member', at: 0.59}, {t: '2026-12-22', label: 'date', at: 0.7}, {t: '-', at: 0.85}, {t: 'maize', label: 'crop', at: 0.86}, {t: '.jpg', label: 'type', at: 0.92}]} />
		</Stage>
	);
};

/** Year-first names sort into date order; day-first names do not. */
export const DateSort: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const T = beatClock(beats, 0);
	const panel = (x: number, title: string, names: {t: string; n: number; to: number}[], a: number, b: number, ok: boolean, foot: string, inAt: number, mark?: boolean) => {
		const p = kf(f, [[T(a), 0], [T(b), 1]]);
		return (
			<div style={{position: 'absolute', left: x, top: 0, width: 820, height: 630, boxSizing: 'border-box', background: 'white', borderRadius: 30, border: `5px solid ${p > 0.98 ? (ok ? colors.good : colors.bad) : colors.line}`, transform: `scale(${pop(f, fps, inAt)})`}}>
				<div style={{position: 'absolute', left: 36, top: 22, fontSize: 48, fontWeight: 800}}>{title}</div>
				<At x={660} y={55} o={appear(f, T(a) - 8)}><Chip size={36} bg="#E3ECF7" color={BLUE}>sort A → Z</Chip></At>
				{names.map((nm, i) => {
					const y = 170 + interpolate(p, [0, 1], [i, nm.to]) * 126;
					const seg = (from: number, to: number, at: number) => (
						<span style={{background: mark ? `rgba(252,214,92,${appear(f, T(at), 6) * (1 - appear(f, T(at + 0.11), 6))})` : undefined}}>{nm.t.slice(from, to)}</span>
					);
					return (
						<React.Fragment key={nm.t}>
							<div style={{position: 'absolute', left: 34 + (nm.to !== i ? Math.sin(p * Math.PI) * 40 * (i === 0 ? 1 : -0.4) : 0), top: y - 46, height: 92, boxSizing: 'border-box', width: 600, background: '#FFF6DC', border: '4px solid #A63D57', borderRadius: 16, fontFamily: mono, fontWeight: 700, fontSize: 46, display: 'flex', alignItems: 'center', padding: '0 24px', whiteSpace: 'pre', zIndex: i === 0 ? 2 : 1}}>
								{seg(0, 4, 0.08)}{nm.t.slice(4, 5)}{seg(5, 7, 0.2)}{nm.t.slice(7, 8)}{seg(8, 10, 0.29)}{nm.t.slice(10)}
							</div>
							<At x={724} y={y} o={appear(f, T(a) - 8)}><div style={{width: 76, height: 76, borderRadius: 40, background: BLUE, color: 'white', fontSize: 44, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{nm.n}</div></At>
						</React.Fragment>
					);
				})}
				<At x={370} y={565} o={appear(f, T(b))}><div style={{fontSize: 46, fontWeight: 800, color: ok ? colors.good : colors.bad, whiteSpace: 'nowrap'}}>{foot}</div></At>
				<Mark x={724} y={560} ok={ok} size={92} s={pop(f, fps, T(b))} />
			</div>
		);
	};
	return (
		<Stage>
			{panel(0, 'Year first', [{t: '2027-02-09-maize.jpg', n: 3, to: 2}, {t: '2026-03-15-maize.jpg', n: 1, to: 0}, {t: '2026-12-22-maize.jpg', n: 2, to: 1}], 0.42, 0.56, true, 'oldest to newest', 0, true)}
			{panel(880, 'Day first', [{t: '22-12-2026-maize.jpg', n: 2, to: 2}, {t: '09-02-2027-maize.jpg', n: 3, to: 0}, {t: '15-03-2026-maize.jpg', n: 1, to: 1}], 0.72, 0.84, false, 'dates mixed up', T(0.3))}
		</Stage>
	);
};

/** The computer is strict: capitals, spaces, dashes, the capital M. */
export const StrictKeys: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = beatClock(beats, 0);
	const big = {fontFamily: mono, fontWeight: 700, fontSize: 62, whiteSpace: 'pre'} as const;
	const dash = kf(f, [[T(0.62), 0], [T(0.7), 1]]);
	const mk = pop(f, fps, T(0.78));
	return (
		<Stage>
			{/* row 1: M is not m */}
			<At x={330} y={105} s={pop(f, fps, T(0.08))}>
				<div style={{display: 'flex', alignItems: 'center', gap: 24}}><Sack w={150} /><KeyTag text="Maize.jpg" size={56} lit={1} /></div>
			</At>
			<At x={1360} y={105} s={pop(f, fps, T(0.18))}>
				<div style={{display: 'flex', alignItems: 'center', gap: 24}}><Sack w={150} /><KeyTag text="maize.jpg" size={56} lit={1} /></div>
			</At>
			<At x={845} y={82} s={pop(f, fps, T(0.27))}><div style={{fontSize: 110, fontWeight: 900, color: colors.bad, lineHeight: 1}}>≠</div></At>
			<At x={845} y={170} s={pop(f, fps, T(0.29))}><Chip size={42} bg="#F8DEDA" color={colors.bad}>2 different objects</Chip></At>
			{/* row 2: a space is a letter */}
			<div style={{position: 'absolute', left: 0, right: 0, top: 222, height: 4, background: colors.line, opacity: appear(f, T(0.34))}} />
			<At x={330} y={325} s={pop(f, fps, T(0.36))}>
				<div style={{...big, background: 'white', border: `5px solid ${colors.bad}`, borderRadius: 18, padding: '14px 26px'}}>
					sweet<span style={{background: `rgba(192,57,43,${0.5 + 0.15 * Math.sin(f / 5)})`, borderRadius: 6}}> </span>potato
				</div>
			</At>
			<At x={330} y={412} o={appear(f, T(0.42))}><div style={{fontSize: 38, fontWeight: 700, color: colors.bad, whiteSpace: 'nowrap'}}>a space is a real letter</div></At>
			<FlowArrow a={[610, 325]} b={[880, 325]} p={kf(f, [[T(0.5), 0], [T(0.58), 1]])} />
			<At x={1190} y={325} s={pop(f, fps, T(0.56))}>
				<div style={{...big, background: 'white', border: `5px solid ${colors.good}`, borderRadius: 18, padding: '14px 26px'}}>
					sweet<span style={{display: 'inline-block', color: topic.accent, transform: `translateY(${(1 - dash) * -70}px) scale(${1 + Math.sin(dash * Math.PI) * 0.8})`, opacity: dash}}>-</span>potato
				</div>
			</At>
			<Mark x={1540} y={325} ok s={pop(f, fps, T(0.7))} size={90} />
			<At x={1190} y={412} o={appear(f, T(0.58))}><div style={{fontSize: 38, fontWeight: 700, color: colors.good, whiteSpace: 'nowrap'}}>small letters · no spaces · use -</div></At>
			{/* row 3: capital M stays */}
			<div style={{position: 'absolute', left: 0, right: 0, top: 452, height: 4, background: colors.line, opacity: appear(f, T(0.72))}} />
			<At x={520} y={550} s={mk}>
				<div style={{...big, fontSize: 52, background: '#FFF6DC', border: `5px solid ${topic.accent}`, borderRadius: 18, padding: '12px 24px'}}>
					farmers/<span style={{background: '#FCD65C', borderRadius: 6}}>M</span>004/2026-12-22-maize.jpg
				</div>
			</At>
			<FlowArrow a={[1085, 550]} b={[1190, 550]} p={kf(f, [[T(0.88), 0], [T(0.93), 1]])} />
			<At x={1440} y={550} s={pop(f, fps, T(0.88))}>
				<div style={{...big, fontSize: 46, background: 'white', border: `5px solid ${BLUE}`, borderRadius: 18, padding: '12px 22px'}}>🗄️ <span style={{background: '#FCD65C', borderRadius: 6}}>M</span>004 Peter</div>
			</At>
		</Stage>
	);
};

/** A new file with the same key replaces the old one; "-2" keeps both. */
export const SameKey: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const T = beatClock(beats, 0);
	const fall = kf(f, [[T(0.2), 0], [T(0.36), 1]]);
	const gone = kf(f, [[T(0.36), 0], [T(0.47), 1]]);
	const pour = appear(f, T(0.48)) * (1 - appear(f, T(0.66)));
	const two = pop(f, fps, T(0.74));
	const X = 460;
	return (
		<Stage>
			<Bucket x={0} y={50} w={W} h={580} name="coop-photos">
				<At x={X} y={270 + gone * 90} s={pop(f, fps, 2)} o={1 - gone} r={gone * -8}><StoredObject w={310} kind="yellow" text={PETER_KEY} /></At>
				<At x={X} y={270 - (1 - fall) * 470} o={fall > 0 ? 1 : 0}><StoredObject w={310} kind="maize" text={PETER_KEY} /></At>
				<At x={1230} y={270 - (1 - two) * 470} o={Math.min(1, two * 2)}><StoredObject w={310} kind="yellow" text="farmers/M004/2026-12-22-maize-2.jpg" tone="good" /></At>
				<At x={X - 285} y={170} o={appear(f, 6) * (1 - appear(f, T(0.36)))}><Chip size={44}>old</Chip></At>
				<At x={X + 235} y={170} s={pop(f, fps, T(0.28))}><Chip size={44} bg={BLUE} color="white">new</Chip></At>
				<At x={X - 285} y={170} s={pop(f, fps, T(0.42))}><Chip size={44} bg="#F8DEDA" color={colors.bad}>old: gone</Chip></At>
				<Mark x={X - 285} y={270} ok={false} size={90} s={pop(f, fps, T(0.44))} />
				<Mark x={1230 + 235} y={210} ok size={100} s={pop(f, fps, T(0.88))} />
				<At x={1230} y={300} o={pour} s={0.9 + pour * 0.1}>
					<div style={{position: 'relative', width: 420, height: 420}}>
						<At x={250} y={315}><Sack w={180} label="42" /></At>
						<At x={130} y={95} r={kf(f, [[T(0.48), 20], [T(0.54), 112]])}><Sack w={150} /></At>
						{Array.from({length: 26}).map((_, i) => {
							const u = (f * 0.045 + i / 26) % 1;
							return f > T(0.53) ? <div key={i} style={{position: 'absolute', left: 212 + Math.sin(i * 9) * 12 + u * 28, top: 128 + u * u * 110, width: 14, height: 18, borderRadius: 8, background: '#F2C14E', border: '2px solid #B98A1B', boxSizing: 'border-box'}} /> : null;
						})}
					</div>
				</At>
			</Bucket>
		</Stage>
	);
};

const FLOOR: {k: string; kind: Crop}[] = [
	{k: 'farmers/M002/2026-12-20-maize.jpg', kind: 'maize'},
	{k: PETER_KEY, kind: 'yellow'},
	{k: 'farmers/M006/2026-12-21-tomatoes.jpg', kind: 'tomatoes'},
	{k: 'farmers/M004/2026-12-22-beans.jpg', kind: 'beans'},
	{k: 'farmers/M001/2026-12-18-beans.jpg', kind: 'beans'},
	{k: 'farmers/M004/2026-12-22-cassava.jpg', kind: 'cassava'},
];

/** Beats: 0 prefixes, 1 metadata. */
export const PrefixMeta: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = beatClock(beats, beat);
	const PRE = 'farmers/M004/';
	if (beat === 0) {
		const l = appear(f, T(0.4));
		return (
			<Stage>
				<div style={{position: 'absolute', left: 0, top: 96, width: W, height: 544, borderRadius: 34, background: topic.soft, border: `5px solid ${topic.accent}`, boxSizing: 'border-box'}} />
				<At x={330} y={42} s={pop(f, fps, T(0.4))}>
					<div style={{fontSize: 44, fontWeight: 800, whiteSpace: 'nowrap'}}>prefix: <span style={{fontFamily: mono, background: '#FCD65C', padding: '2px 12px', borderRadius: 10}}>{PRE}</span></div>
				</At>
				<At x={1240} y={42} s={pop(f, fps, T(0.76))}>
					<div style={{fontSize: 42, fontWeight: 700, background: 'white', border: `4px solid ${colors.line}`, borderRadius: 18, padding: '4px 26px', whiteSpace: 'nowrap'}}>🖥️ shown like 📁 farmers › 📁 M004</div>
				</At>
				{FLOOR.map((o, i) => {
					const hit = o.k.startsWith(PRE);
					return (
						<At key={o.k} x={300 + (i % 3) * 550} y={236 + Math.floor(i / 3) * 266} s={pop(f, fps, i * 3) * (hit ? 1 + 0.04 * l : 1)} o={hit ? 1 : 1 - 0.65 * l}>
							<StoredObject w={185} kind={o.kind} text={o.k} two lit={hit ? PRE.length : 0} lo={l} slash={f > T(0.04) && f < T(0.36) ? 1 : 0} glow={hit ? l : 0} />
						</At>
					);
				})}
			</Stage>
		);
	}
	const sw = pop(f, fps, T(0.3));
	const swing = (1 - sw) * -70 + Math.sin(f / 14) * 1.5;
	const rows: [string, string, number][] = [['size', '2.4 MB', 0.5], ['type', 'image/jpeg', 0.63], ['date', '2026-12-22', 0.77]];
	return (
		<Stage>
			<At x={430} y={310} s={pop(f, fps, 2)}><StoredObject w={480} text={PETER_KEY} size={40} /></At>
			<div style={{position: 'absolute', left: 660, top: 130, transform: `rotate(${swing}deg)`, transformOrigin: '0 40px', opacity: Math.min(1, sw * 2)}}>
				<svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={10} height={10}><path d="M0 40 Q 110 20 226 44" fill="none" stroke="#B0713A" strokeWidth={7} /></svg>
				<div style={{position: 'absolute', left: 190, top: -40, width: 800, background: '#FFFDF5', border: `6px solid ${topic.accent}`, borderRadius: '70px 26px 26px 26px', padding: '26px 40px 30px 90px', boxSizing: 'border-box'}}>
					<div style={{position: 'absolute', left: 24, top: 66, width: 32, height: 32, borderRadius: 20, border: `5px solid ${topic.accent}`, background: colors.bg, boxSizing: 'border-box'}} />
					<div style={{fontSize: 58, fontWeight: 800, color: topic.accent}}>metadata</div>
					{rows.map(([a, b, at]) => (
						<div key={a} style={{display: 'flex', fontSize: 58, marginTop: 14, opacity: appear(f, T(at)), transform: `translateX(${(1 - appear(f, T(at))) * 40}px)`}}>
							<span style={{width: 190, fontWeight: 700, color: colors.muted}}>{a}</span>
							<span style={{fontFamily: mono, fontWeight: 700, color: BLUE}}>{b}</span>
						</div>
					))}
				</div>
			</div>
		</Stage>
	);
};

/** Answer to the try-it: the key builds itself, then a tick. props.parts */
export const KeyAnswer: Visual = ({beatFrame: f, beats, parts = [], kind = 'tomatoes', facts = []}) => {
	const {fps} = useVideoConfig();
	const T = beatClock(beats, 0);
	const P = parts as Part[];
	return (
		<Stage>
			<At x={300} y={120} s={pop(f, fps, 2)}><PhotoFile kind={kind as Crop} w={270} /></At>
			{(facts as string[]).map((t, i) => <At key={t} x={640 + i * 380} y={120} s={pop(f, fps, 6 + i * 6)}><Chip size={50} bg={TINT[i + 1]}>{t}</Chip></At>)}
			<KeyParts y={370} f={f} T={T} size={74} parts={P} />
			<Mark x={W / 2} y={600} ok size={76} s={pop(f, fps, T(0.98))} />
		</Stage>
	);
};

/** Types any key out letter by letter (reusable): props.text, props.size. */
export const TypeKey: Visual = ({beatFrame: f, beats, text = PETER_KEY, size = 44}) => (
	<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%'}}>
		<KeyTag text={typed(text as string, f, 10, beats[0].dur * 0.7) || ' '} size={size as number} />
	</div>
);

/** Quiz picture: the two labels in full, each above its answer card. */
export const TwoLabels: Visual = ({beatFrame: f, beats, share = 0.7}) => {
	const {fps} = useVideoConfig();
	const r = quizReveal(beats[0].dur, share as number);
	return (
		<Stage h={240}>
			<At x={418} y={120} s={pop(f, fps, 14)} o={1 - 0.5 * appear(f, r)}><StoredObject w={190} kind="maize" text="Peter Maize Photo.JPG" size={36} /></At>
			<At x={1281} y={120} s={pop(f, fps, 22)}><StoredObject w={190} text={PETER_KEY} size={36} tone={f > r ? 'good' : undefined} glow={appear(f, r)} /></At>
		</Stage>
	);
};

export const visuals = {TwoLabels, LabelRows, BucketKey, DateSort, StrictKeys, SameKey, PrefixMeta, KeyAnswer, TypeKey};
