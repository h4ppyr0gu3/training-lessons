import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Abs, Arrow, BLUE, Phone, Tag, clamp, cueClock, ease, hookCue, lerp, typed} from './6-01';
import {Term} from './2-08';
import {Envelope, Server, Stage, quizReveal} from './7-05';
import lessonJson from '../../lessons/7-07.json';

/* ================================================================== */
/* 7-07 Speed. Exports <Road>, <Vehicle> and <Stopwatch>.              */
/* ================================================================== */

const ORANGE = '#B4570B';

/** A road seen from above, with `lanes` lanes. */
export const Road: React.FC<{x: number; y: number; w: number; h: number; lanes?: number; glow?: number}> = ({x, y, w, h, lanes = 1, glow = 0}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: '#69737A', borderRadius: 12, boxShadow: `0 0 0 ${9 * glow}px #F2C230`}}>
		{Array.from({length: lanes - 1}).map((_, i) => (
			<div key={i} style={{position: 'absolute', left: 16, right: 16, top: ((i + 1) * h) / lanes - 3, height: 6, backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.8) 0 40px, transparent 40px 76px)'}} />
		))}
	</div>
);

/** An emoji vehicle driving to the right. (x, y) = middle of its wheels. */
export const Vehicle: React.FC<{kind: 'lorry' | 'boda'; x: number; y: number; size?: number; f?: number; moving?: boolean; o?: number}> = ({kind, x, y, size = 150, f = 0, moving, o = 1}) => (
	<div style={{position: 'absolute', left: x - size * 0.62, top: y - size * 1.08 + (moving ? Math.abs(Math.sin(f / 2.5)) * -4 : 0), fontSize: size, lineHeight: 1.15, transform: 'scaleX(-1)', opacity: o, zIndex: 12}}>{kind === 'lorry' ? '🚚' : '🏍️'}</div>
);

/** Stopwatch: p 0..1 is how far the hand has swept (grows an arc). */
export const Stopwatch: React.FC<{x: number; y: number; size?: number; p: number; color?: string; s?: number}> = ({x, y, size = 150, p, color = BLUE, s = 1}) => {
	const c = 2 * Math.PI * 27;
	return (
		<svg width={size} height={size * 1.15} viewBox="-50 -65 100 115" style={{position: 'absolute', left: x - size / 2, top: y - size / 2, transform: `scale(${s})`, overflow: 'visible', zIndex: 14}}>
			<rect x={-8} y={-62} width={16} height={14} rx={3} fill="#3A4650" />
			<circle r={44} fill="white" stroke="#3A4650" strokeWidth={8} />
			<circle r={27} fill="none" stroke={color} strokeWidth={18} strokeDasharray={`${c * Math.min(0.999, p)} ${c}`} transform="rotate(-90)" opacity={0.45} />
			<line x1={0} y1={0} x2={0} y2={-34} stroke={color} strokeWidth={6} strokeLinecap="round" transform={`rotate(${p * 360})`} />
			<circle r={6} fill="#3A4650" />
		</svg>
	);
};

/* ---------------- hook ---------------- */

const LorryOrBoda: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = hookCue(lessonJson, beats[0].dur);
	const a = cue('A lorry');
	const b = cue('A boda boda');
	const which = cue('Which is faster');
	const lx = interpolate(f, [a, Math.max(a + 1, beats[0].dur - 10)], [130, 330], clamp);
	const bx = interpolate(f, [b, b + 56], [110, 610], clamp);
	const pulse = f > which ? 1 + 0.08 * Math.sin((f - which) / 4) : 1;
	const row = (y: number) => <Road x={0} y={y} w={640} h={34} />;
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			{row(170)}
			{row(400)}
			<div style={{position: 'absolute', left: 650, top: 84, fontSize: 106, lineHeight: 1.15}}>🏘️</div>
			<div style={{position: 'absolute', left: 650, top: 314, fontSize: 106, lineHeight: 1.15}}>🏘️</div>
			<div style={{position: 'absolute', left: 655, top: 212, fontSize: 38, fontWeight: 800}}>town</div>
			<Vehicle kind="lorry" x={lx} y={190} size={150 * (f >= a ? pulse : 1)} f={f} moving={f > a} />
			<Vehicle kind="boda" x={bx} y={420} size={118 * (f >= b ? pulse : 1)} f={f} moving={f > b && f < b + 56} />
			<Tag x={8} y={24} text="🌽 1,000 bags" s={f > a ? pop(f, fps, a) : 0} size={40} />
			<Tag x={440} y={24} text="3 hours" s={f > cue('but takes') ? pop(f, fps, cue('but takes')) : 0} size={40} color={ORANGE} />
			<Tag x={8} y={266} text="🌽 1 bag" s={f > cue('but carries') ? pop(f, fps, cue('but carries')) : 0} size={40} />
			<Tag x={400} y={266} text="20 minutes" s={f > b + 8 ? pop(f, fps, b + 8) : 0} size={40} color={ORANGE} />
		</div>
	);
};

/* ---------------- bandwidth ---------------- */

const Bottle: React.FC<{x: number; neck: number; level: number; flow: boolean; fill: number; f: number}> = ({x, neck, level, flow, fill, f}) => {
	const id = `b${x}`;
	const body = `M-105,0 H105 V190 Q105,235 ${neck / 2 + 6},262 V310 H${-neck / 2 - 6} V262 Q-105,235 -105,190 Z`;
	const top = 310 * (1 - level);
	return (
		<svg width={10} height={10} style={{position: 'absolute', left: x, top: 14, overflow: 'visible', zIndex: 5}}>
			<defs><clipPath id={id}><path d={body} /></clipPath></defs>
			<path d={body} fill="#F3FAFD" />
			<g clipPath={`url(#${id})`}>
				<rect x={-110} y={top} width={220} height={320} fill="#5BB3E0" />
				<ellipse cx={0} cy={top} rx={110} ry={7 + Math.sin(f / 4) * 2} fill="#8CCDEE" />
			</g>
			<path d={body} fill="none" stroke="#3A4650" strokeWidth={8} strokeLinejoin="round" />
			{flow ? <rect x={-neck / 2 + 3} y={308} width={neck - 6} height={240 - fill * 90} fill="#5BB3E0" opacity={0.9} /> : null}
			<path d="M-140,440 L-112,580 H112 L140,440 Z" fill="#E4DCCB" />
			<clipPath id={`${id}p`}><path d="M-140,440 L-112,580 H112 L140,440 Z" /></clipPath>
			<rect x={-140} y={580 - fill * 112} width={280} height={130} fill="#5BB3E0" clipPath={`url(#${id}p)`} />
			<path d="M-140,440 L-112,580 H112 L140,440" fill="none" stroke="#7C4A26" strokeWidth={9} strokeLinejoin="round" />
		</svg>
	);
};

const Bandwidth: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '7-07/Bandwidth', beat, beats);
	if (beat === 0) {
		const lo = cue('The size');
		const wi = cue('The width');
		const sp = 9;
		const X0 = 250;
		const X1 = 1440;
		const lane = (y: number, off: number, key: string) =>
			Array.from({length: 5}).map((_, i) => {
				const x = ((f * sp + i * 250 + off) % 1250) + X0 - 30;
				return f * sp + i * 250 + off < 0 ? null : <div key={`${key}${i}`} style={{position: 'absolute', left: x, top: y, fontSize: 52, lineHeight: 1.15, opacity: interpolate(x, [X0 - 30, X0 + 20, X1 - 70, X1 - 40], [0, 1, 1, 0], clamp), zIndex: 8}}>📦</div>;
			});
		const wg = ease(f, wi, wi + 10);
		const per = Math.max(0, Math.floor((f * sp + 60) / 250));
		const count = (y: number, n: number) => (
			<div style={{position: 'absolute', left: 1470, top: y, width: 230, textAlign: 'center', fontSize: 40, fontWeight: 700, lineHeight: 1.05}}>🏘️ arrived<div style={{fontFamily: mono, fontSize: 84, fontWeight: 800, color: BLUE}}>{n}</div></div>
		);
		return (
			<Stage>
				<Road x={X0} y={0} w={X1 - X0} h={280} lanes={4} glow={wg} />
				{[0, 1, 2, 3].map((k) => lane(5 + k * 70, [0, 90, 30, 140][k], `w${k}`))}
				<Road x={X0} y={330} w={X1 - X0} h={70} glow={wg} />
				{lane(335, 0, 'n')}
				<div style={{position: 'absolute', left: 0, width: 220, top: 92, fontSize: 46, fontWeight: 800, textAlign: 'right', lineHeight: 1.1}}>wide road</div>
				<div style={{position: 'absolute', left: 0, width: 230, top: 342, fontSize: 39, fontWeight: 800, textAlign: 'right', whiteSpace: 'nowrap'}}>narrow road</div>
				{count(66, per * 4)}
				{count(300, per)}
				<Abs x={0} y={440} w={1700} h={190} s={f > lo ? 0.9 + 0.1 * pop(f, fps, lo) : 0} o={ease(f, lo, lo + 8)}>
					<Vehicle kind="lorry" x={420} y={180} size={170} f={f} moving />
					<div style={{position: 'absolute', left: 540, top: 30, fontSize: 60, lineHeight: 1.05, width: 330}}>📦📦📦📦 📦📦📦📦</div>
					<div style={{position: 'absolute', left: 900, top: 58, fontSize: 48, fontWeight: 800, color: colors.good}}>big lorry = more at once</div>
				</Abs>
			</Stage>
		);
	}
	const go = cue('Pour') + 14;
	const emp = cue('The wide one');
	const more = cue('That\'s more');
	const end = emp + 40;
	const wide = interpolate(f, [go, end], [1, 0], clamp);
	const nar = interpolate(f, [go, go + (end - go) * 4], [1, 0], clamp);
	return (
		<Stage>
			<Bottle x={480} neck={130} level={wide} fill={1 - wide} flow={f > go && wide > 0} f={f} />
			<Bottle x={1220} neck={34} level={nar} fill={1 - nar} flow={f > go && nar > 0} f={f} />
			<div style={{position: 'absolute', left: 20, width: 320, top: 110, fontSize: 48, fontWeight: 800, textAlign: 'center'}}>wide bottle</div>
			<div style={{position: 'absolute', left: 1360, width: 330, top: 110, fontSize: 48, fontWeight: 800, textAlign: 'center'}}>narrow bottle</div>
			<Tag x={180} y={230} text="empty ✓" s={f > end ? pop(f, fps, end) : 0} size={48} color={colors.good} mid />
			<Tag x={1525} y={230} text="still pouring" s={f > end ? pop(f, fps, end + 6) : 0} size={42} color={ORANGE} mid />
			<Tag x={850} y={400} text="more bandwidth" s={f > more ? pop(f, fps, more) : 0} size={52} mid />
			<Arrow x1={840} y1={450} x2={650} y2={510} p={ease(f, more + 4, more + 18)} />
		</Stage>
	);
};

/* ---------------- latency ---------------- */

const Latency: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '7-07/Latency', beat, beats);
	const far = cue('How far');
	const stops = cue('how many stops');
	const png = cue('You measured');
	const tim = cue('the time number');
	const ms = cue('in milliseconds');
	const T0 = 12;
	const V = (1345 - 200) / Math.max(60, png - T0 - 40);
	const S = [480, 750, 1020, 1240];
	/** position of the packet, waiting a little at each stop */
	const pos = (x1: number, st: number[]) => {
		let t = f - T0;
		let x = 200;
		for (const s of [...st, x1]) {
			const need = (s - x) / V;
			if (t < need) return x + Math.max(0, t) * V;
			t -= need;
			x = s;
			if (s !== x1) {
				if (t < 7) return x;
				t -= 7;
			}
		}
		return x1;
	};
	const sx = pos(560, []);
	const lx = pos(1345, S);
	const st = interpolate(f, [T0, T0 + 360 / V], [0, 0.22], clamp);
	const lt = interpolate(f, [T0, T0 + 1145 / V + 28], [0, 0.22 * (1145 / 360) + 0.1], clamp);
	const row = (y: number, x1: number, x: number, w: number, name: string, stp: number[], col: string, res: string) => (
		<>
			<div style={{position: 'absolute', left: 20, top: y - 62, fontSize: 108, lineHeight: 1.15}}>📱</div>
			<Road x={150} y={y - 22} w={x1 - 150 + 20} h={44} glow={ease(f, far, far + 8) * (1 - ease(f, stops - 4, stops))} />
			{stp.map((s, i) => (
				<div key={s} style={{position: 'absolute', left: s - 34, top: y - 34, width: 68, height: 68, borderRadius: 34, background: 'white', border: `7px solid ${ORANGE}`, boxSizing: 'border-box', transform: `scale(${1 + 0.35 * Math.sin(Math.PI * ease(f, stops + i * 4, stops + 16 + i * 4))})`, zIndex: 7, textAlign: 'center', fontSize: 36, fontWeight: 800, lineHeight: '52px', color: ORANGE}}>{i + 1}</div>
			))}
			<Envelope x={x} y={y} w={110} />
			<div style={{position: 'absolute', left: x1 + 22, top: y - 62, fontSize: 108, lineHeight: 1.15}}>🖥️</div>
			<Stopwatch x={x1 + 236} y={y - 2} size={130} p={w} color={col} />
			<div style={{position: 'absolute', left: 170, top: y - 88, fontSize: 44, fontWeight: 800, whiteSpace: 'nowrap'}}>{name}</div>
			<Tag x={x1 + 236} y={y + 108} text={res} s={x >= x1 ? 1 : 0} size={38} color={col} mid />
		</>
	);
	const p = ease(f, png - 4, png + 10);
	const gl = ease(f, tim, tim + 8);
	return (
		<Stage>
			{row(92, 560, sx, st, 'near', [], colors.good, 'low latency')}
			{row(296, 1345, lx, lt, 'far, with 4 stops', S, colors.bad, 'high latency')}
			<Abs x={0} y={458 + (1 - p) * 60} w={1700} h={180} o={p}>
				<Term w={1160} h={176} f={999} fs={40} lines={2} items={[{p: 'PS C:\\Users\\Amina> ', cmd: 'ping 192.168.1.100', out: [{t: <>Reply from 192.168.1.100: bytes=32 <span style={{background: `rgba(252,233,168,${gl})`, color: gl > 0.5 ? '#1E2420' : undefined, borderRadius: 6, fontWeight: 800}}>time=4ms</span> TTL=64</>}]}]} />
				<div style={{position: 'absolute', left: 1200, top: 26, fontSize: 48, fontWeight: 800, opacity: gl, lineHeight: 1.2, whiteSpace: 'nowrap', transform: `scale(${f > tim ? 0.8 + 0.2 * pop(f, fps, tim) : 0.8})`, transformOrigin: 'left center'}}>
					<span style={{fontFamily: mono, color: BLUE}}>4ms</span> there and back
					<div style={{fontSize: 40, opacity: ease(f, ms, ms + 10)}}>ms = milliseconds</div>
				</div>
			</Abs>
		</Stage>
	);
};

/* ---------------- which one do you need ---------------- */

const WhichNeed: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-07/WhichNeed', beat, beats);
	const card: React.CSSProperties = {position: 'absolute', top: 0, width: 820, height: 630, background: 'white', borderRadius: 30, border: `5px solid ${colors.line}`, boxSizing: 'border-box', overflow: 'hidden'};
	if (beat === 0) {
		const v = cue('A video call');
		const now = cue('your voice');
		const bw = cue('needs bandwidth');
		const lat = cue('needs low');
		const d = interpolate(f, [6, Math.max(8, v + 60)], [0, 1], clamp);
		const cyc = f > now - 20 ? ((f - now + 20) % 44) / 44 : -1;
		const n = Math.floor((f - now + 20) / 44) % 2;
		const caller = (x: number, face: string, lit: boolean) => (
			<Phone x={x} y={86} w={210} h={330} bg="#DCEBDD" glow={lit ? 0.8 : 0}>
				<div style={{fontSize: 130, textAlign: 'center', marginTop: 40, lineHeight: 1.2}}>{face}</div>
			</Phone>
		);
		return (
			<Stage>
				<div style={{...card, left: 0, borderColor: f < v ? topic.accent : colors.line}}>
					<div style={{fontSize: 52, fontWeight: 800, textAlign: 'center', marginTop: 14}}>🎬 Big download</div>
					<Road x={30} y={290} w={750} h={130} lanes={2} />
					<Vehicle kind="lorry" x={lerp(150, 620, d)} y={372} size={210} f={f} moving={d < 1} />
					<div style={{position: 'absolute', left: lerp(150, 620, d) - 70, top: 118, background: BLUE, color: 'white', borderRadius: 14, padding: '4px 18px', fontSize: 40, fontWeight: 800}}>🎬 film</div>
					<Tag x={405} y={530} text="needs BANDWIDTH" s={f > bw ? pop(f, fps, bw) : 0} size={56} mid />
				</div>
				<div style={{...card, left: 880, borderColor: f >= v ? topic.accent : colors.line, opacity: 0.35 + 0.65 * ease(f, v - 6, v + 6)}}>
					<div style={{fontSize: 52, fontWeight: 800, textAlign: 'center', marginTop: 14}}>📹 Video call</div>
					{caller(24, '👩🏾', cyc >= 0 && n === 0)}
					{caller(576, '👵🏾', cyc >= 0 && n === 1)}
					<Road x={246} y={330} w={318} h={40} />
					{cyc >= 0 ? (
						<div style={{position: 'absolute', left: 0, top: 0, width: 810, height: 400, opacity: Math.min(1, 6 * Math.min(cyc, 1 - cyc) + 0.1)}}>
							<div style={{position: 'absolute', left: (n ? lerp(500, 310, Math.min(1, cyc * 1.6)) : lerp(310, 500, Math.min(1, cyc * 1.6))) - 52, top: 254, fontSize: 90, lineHeight: 1.15, transform: n ? undefined : 'scaleX(-1)'}}>🏍️</div>
							<div style={{position: 'absolute', left: (n ? lerp(500, 310, Math.min(1, cyc * 1.6)) : lerp(310, 500, Math.min(1, cyc * 1.6))) - 72, top: 180, width: 144, textAlign: 'center', background: '#FFF3C4', border: '4px solid #E0B93A', borderRadius: 22, fontSize: 40, fontWeight: 800}}>{n ? 'Fine!' : 'Hello!'}</div>
						</div>
					) : null}
					<Tag x={405} y={500} text="needs LOW LATENCY" s={f > lat ? pop(f, fps, lat) : 0} size={56} color={colors.good} mid />
					<div style={{position: 'absolute', left: 0, right: 0, top: 552, textAlign: 'center', fontSize: 40, fontWeight: 700, opacity: ease(f, now, now + 10)}}>your voice must arrive now</div>
				</div>
			</Stage>
		);
	}
	const hi = cue('high latency');
	const ev = cue('even with');
	const t = ((f % 130) / 130);
	const A = [330, 520];
	const Q = [850, 30];
	const B = [1370, 520];
	const seg = (p: number) => (p < 0.5 ? [lerp(A[0], Q[0], p * 2), lerp(A[1], Q[1], p * 2)] : [lerp(Q[0], B[0], p * 2 - 1), lerp(Q[1], B[1], p * 2 - 1)]);
	const [ex, ey] = seg(t);
	const dr = ease(f, 2, 26);
	return (
		<Stage>
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 640, borderRadius: 30, background: 'linear-gradient(#1D3550 0%, #6FA7CB 60%, #CDE6F2 84%, #8DB36A 84%)', overflow: 'hidden'}}>
				{Array.from({length: 26}).map((_, i) => (
					<div key={i} style={{position: 'absolute', left: (i * 397) % 1690, top: (i * 83) % 230, width: 6, height: 6, borderRadius: 3, background: 'white', opacity: 0.4 + 0.4 * Math.sin(f / 12 + i)}} />
				))}
			</div>
			<div style={{position: 'absolute', left: 150, top: 440, fontSize: 150, lineHeight: 1.15}}>🏠</div>
			<div style={{position: 'absolute', left: 770, top: 0, fontSize: 140, lineHeight: 1.15, zIndex: 9}}>🛰️</div>
			<Server x={1400} y={440} w={180} f={f} />
			<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0}}>
				<path d={`M${A.join(',')} L850,110 L${B.join(',')}`} fill="none" stroke="#FFE27A" strokeWidth={8} strokeDasharray="22 16" strokeDashoffset={-f} opacity={dr} strokeLinejoin="round" />
			</svg>
			<Envelope x={ex} y={Math.max(ey, 90)} w={120} />
			<Stopwatch x={850} y={390} size={170} p={(f % 130) / 130} color={colors.bad} />
			<Tag x={850} y={530} text="far up and back" s={pop(f, fps, 12)} size={46} color="#1D3550" mid />
			<Tag x={320} y={70} text="high latency" s={f > hi ? pop(f, fps, hi) : 0} size={56} color={colors.bad} mid />
			<Tag x={1370} y={70} text="lots of bandwidth" s={f > ev ? pop(f, fps, ev + 6) : 0} size={56} color={colors.good} mid />
		</Stage>
	);
};

/* ---------------- loading bars ---------------- */

const LoadingBars: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '7-07/LoadingBars', beat, beats);
	const a = cue('loads like');
	const b = cue('On a fast');
	const c = cue('it fills');
	const s = cue('Same page');
	const e = beats[beat].dur;
	const slow = Math.floor(interpolate(f, [a - 30, Math.max(a, e)], [0, 0.72], clamp) * 40) / 40;
	const fast = ease(f, b + 14, Math.max(b + 50, c + 26));
	const page = (x: number, p: number, name: string, col: string, lanes: number) => {
		const blk = (from: number) => ease(p * 100, from * 100, from * 100 + 7);
		const line = (i: number, w: number, from: number) => <div key={i} style={{height: 20, width: w * blk(from), background: '#C9C2B2', borderRadius: 10, marginTop: 15}} />;
		return (
			<div style={{position: 'absolute', left: x, top: 0, width: 820}}>
				<div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20, fontSize: 48, fontWeight: 800, color: col, height: 62}}>{name}{p >= 0.999 ? ' ✓' : ''}</div>
				<div style={{position: 'relative', height: 452, background: 'white', borderRadius: 24, border: `5px solid ${colors.line}`, overflow: 'hidden', boxSizing: 'border-box'}}>
					<div style={{height: 60, background: '#E9E4D8', display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', fontSize: 34, fontFamily: mono, fontWeight: 700}}>🌐 tumaini-coop.example</div>
					<div style={{height: 34, background: '#D9D2C2'}}><div style={{height: 34, width: `${p * 100}%`, background: col, borderRadius: '0 17px 17px 0'}} /></div>
					<div style={{padding: '14px 28px'}}>
						<div style={{fontSize: 50, fontWeight: 800, opacity: blk(0.12), color: colors.good}}>Tumaini Co-op</div>
						<div style={{display: 'flex', gap: 30, marginTop: 10}}>
							<div style={{position: 'relative', width: 300, height: 220, borderRadius: 16, background: '#F3EDE0', overflow: 'hidden', flexShrink: 0}}>
								<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: `${ease(p, 0.22, 0.6) * 100}%`, overflow: 'hidden', background: '#CFE6BC'}}><div style={{fontSize: 160, textAlign: 'center', lineHeight: '220px'}}>🌽</div></div>
							</div>
							<div style={{flex: 1}}>{[380, 340, 390, 300, 360].map((w, i) => line(i, w, 0.3 + i * 0.13))}</div>
						</div>
					</div>
				</div>
				<Road x={0} y={540} w={820} h={lanes === 3 ? 96 : 34} lanes={lanes} />
				{p < 1 && p > 0
					? Array.from({length: lanes * 3}).map((_, i) => {
							const u = ((f * (lanes === 3 ? 16 : 5) + i * (lanes === 3 ? 97 : 270)) % 800) + 5;
							return <div key={i} style={{position: 'absolute', left: u, top: 540 + (lanes === 3 ? (i % 3) * 32 + 5 : 5), width: 34, height: 23, background: '#FFFDF5', border: `3px solid ${BLUE}`, boxSizing: 'border-box', borderRadius: 4}} />;
						})
					: null}
			</div>
		);
	};
	return (
		<Stage>
			{page(0, slow, 'Slow link', ORANGE, 1)}
			{page(880, fast, 'Fast link', colors.good, 3)}
			<Tag x={850} y={300} text="same page" s={f > s ? pop(f, fps, s) : 0} size={48} mid />
			<Tag x={850} y={588} text="different road" s={f > s + 14 ? pop(f, fps, s + 18) : 0} size={48} mid />
		</Stage>
	);
};

/* ---------------- bits and bytes ---------------- */

const BitsBytes: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-07/BitsBytes', beat, beats);
	if (beat === 0) {
		const mb = cue('megabits');
		const sb = cue('Small b');
		const bu = cue('Bundles');
		const my = cue('megabytes');
		const bb = cue('Big B');
		const card = (x: number, s: number, head: string, pre: string, letter: string, post: string, hot: number, words: string, wo: number, tag: string, ts: number, icon: string, col: string) => (
			<Abs x={x} y={10} w={810} h={600} s={s}>
				<div style={{height: 600, boxSizing: 'border-box', background: 'white', borderRadius: 34, border: `6px solid ${col}`, textAlign: 'center', padding: 24, boxShadow: `0 12px 0 ${topic.soft}`}}>
					<div style={{fontSize: 54, fontWeight: 800}}>{icon} {head}</div>
					<div style={{fontFamily: mono, fontSize: 200, fontWeight: 800, lineHeight: 1.25, marginTop: 14}}>
						{pre}<span style={{display: 'inline-block', color: hot > 0.1 ? 'white' : undefined, background: hot > 0.1 ? col : undefined, borderRadius: 24, padding: '0 10px', transform: `scale(${1 + 0.08 * hot * Math.sin(f / 6)})`}}>{letter}</span>{post}
					</div>
					<div style={{fontSize: 48, fontWeight: 700, opacity: wo, marginTop: 6}}>{words}</div>
					<div style={{display: 'inline-block', marginTop: 24, background: col, color: 'white', borderRadius: 20, padding: '6px 30px', fontSize: 56, fontWeight: 800, transform: `scale(${ts})`}}>{tag}</div>
				</div>
			</Abs>
		);
		return (
			<Stage>
				{card(20, pop(f, fps, 2), 'Internet speed', 'M', 'b', 'ps', ease(f, sb, sb + 6), 'megabits per second', ease(f, mb, mb + 10), 'small b = bits', f > sb ? pop(f, fps, sb) : 0, '📶', BLUE)}
				{card(870, f > bu ? pop(f, fps, bu) : 0, 'Data bundle', 'M', 'B', '', ease(f, bb, bb + 6), 'megabytes', ease(f, my, my + 10), 'big B = bytes', f > bb ? pop(f, fps, bb) : 0, '📱', ORANGE)}
			</Stage>
		);
	}
	const mk = cue('make one byte');
	const so = cue('So a speed');
	const ab = cue('moves about');
	const pk = ease(f, mk + 4, mk + 24);
	const SZ = 116;
	const loop = f > ab ? ((f - ab) % 30) / 30 : 0;
	return (
		<Stage>
			{Array.from({length: 8}).map((_, i) => {
				const s = pop(f, fps, 1 + i);
				const x = lerp(60 + i * 200, 720 + (i % 4) * 65, pk);
				const y = lerp(60, 30 + Math.floor(i / 4) * 100, pk);
				return <div key={i} style={{position: 'absolute', left: x, top: y, width: lerp(SZ, 62, pk), height: lerp(SZ, 92, pk), borderRadius: 16, background: '#5C9BD8', border: `5px solid ${BLUE}`, boxSizing: 'border-box', color: 'white', fontSize: lerp(46, 26, pk), fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`, opacity: 1 - ease(pk, 0.92, 1)}}>bit</div>;
			})}
			<Abs x={700} y={10} w={300} h={230} s={f > mk + 21 ? 0.8 + 0.2 * pop(f, fps, mk + 21) : 0} z={8}>
				<div style={{height: 230, borderRadius: 30, background: ORANGE, color: 'white', textAlign: 'center', boxSizing: 'border-box', border: '8px solid #7E3B06', fontSize: 74, fontWeight: 800, lineHeight: '214px'}}>1 byte</div>
			</Abs>
			<div style={{position: 'absolute', left: 60, width: 600, top: 80, fontSize: 80, fontWeight: 800, textAlign: 'right', opacity: ease(f, mk + 21, mk + 31)}}><span style={{color: BLUE}}>8 bits</span> =</div>
			<div style={{position: 'absolute', left: 60, top: 300, width: 1580, height: 310, boxSizing: 'border-box', background: 'white', border: `6px solid ${topic.accent}`, borderRadius: 34, opacity: ease(f, so, so + 10)}}>
				<div style={{position: 'absolute', left: 60, top: 50, width: 440, textAlign: 'center', fontFamily: mono, fontSize: 104, fontWeight: 800, color: BLUE, whiteSpace: 'nowrap', lineHeight: 1.1}}>8 Mbps<div style={{fontFamily: 'Ubuntu Sans, Ubuntu', fontSize: 42, color: colors.ink, fontWeight: 700, marginTop: 14}}>megabits per second</div></div>
				<Arrow x1={560} y1={145} x2={860} y2={145} p={ease(f, ab - 4, ab + 12)} w={14} />
				<div style={{position: 'absolute', left: 880, top: 50, width: 640, textAlign: 'center', fontSize: 76, fontWeight: 800, opacity: ease(f, ab + 6, ab + 16), lineHeight: 1.2, whiteSpace: 'nowrap'}}>about <span style={{color: ORANGE, fontFamily: mono, fontSize: 104}}>1 MB</span><div style={{fontSize: 48, marginTop: 8}}>each second</div></div>
				{loop > 0 ? <div style={{position: 'absolute', left: lerp(560, 780, loop), top: 188, width: 66, height: 66, borderRadius: 14, background: ORANGE, color: 'white', fontSize: 34, fontWeight: 800, textAlign: 'center', lineHeight: '66px', opacity: Math.sin(loop * Math.PI)}}>MB</div> : null}
			</div>
		</Stage>
	);
};

/* ---------------- what eats data ---------------- */

const EATERS: [string, string, number][] = [
	['🎬', 'Film, long video', 1130],
	['📹', 'Video call', 760],
	['⬇️', 'App updates', 640],
	['🎵', 'Music online', 390],
	['📷', 'Photos', 250],
	['📰', 'News website', 160],
	['🎤', 'Voice note', 70],
	['💬', 'Text message', 14],
];

const DataEaters: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-07/DataEaters', beat, beats);
	const first = beat === 0;
	const vi = first ? cue('Video is') : -99;
	const ph = first ? cue('many photos') : -99;
	const snd = first ? cue('plus sound') : -99;
	const ca = first ? cue('Then video calls') : -99;
	const up = first ? cue('and app updates') : -99;
	const tx = first ? cue('Text messages') : -99;
	const mid = up + 14;
	const step = Math.max(2, (tx - mid) / 5);
	const at = [vi, ca, up, mid, mid + step, mid + step * 2, mid + step * 3, tx];
	const wifi = first ? 99999 : cue('Do updates');
	const off = first ? 99999 : cue('and turn off');
	const sw = ease(f, off + 24, off + 34);
	const RH = 79;
	return (
		<Stage>
			{EATERS.map(([e, l, w], i) => {
				const p = ease(f, at[i], at[i] + (i === 0 ? 26 : 16));
				const hot = (first && f > at[i] && f < at[i] + 40) || (!first && ((i === 2 && f > wifi && f < off) || (i === 0 && f >= off)));
				const lo = first ? ease(f, 4 + i * 3, 14 + i * 3) : 1;
				return (
					<div key={l} style={{position: 'absolute', left: 0, top: i * RH, height: RH, width: 1700, opacity: lo}}>
						<div style={{position: 'absolute', left: 0, top: 10, width: 440, fontSize: 42, fontWeight: hot ? 800 : 600, whiteSpace: 'nowrap', display: 'flex', gap: 16, alignItems: 'center'}}><span style={{width: 56, textAlign: 'center'}}>{e}</span>{l}</div>
						<div style={{position: 'absolute', left: 450, top: 8, width: w * p, height: 60, borderRadius: '6px 16px 16px 6px', background: i === 0 ? colors.bad : i < 3 ? ORANGE : topic.accent, boxShadow: hot ? '0 0 0 8px #F2C230' : 'none', overflow: 'hidden'}}>
							{i === 0
								? Array.from({length: 13}).map((_, k) => (
										<div key={k} style={{position: 'absolute', left: 14 + k * 72, top: 6, width: 62, height: 48, borderRadius: 6, background: '#FFF6E6', fontSize: 34, textAlign: 'center', lineHeight: '48px', transform: `scale(${f > ph + k * 2 ? pop(f, fps, ph + k * 2) : 0})`}}><span style={{display: 'inline-block', transform: 'scaleX(-1)', marginLeft: -20 + k * 3}}>🏃🏾</span></div>
									))
								: null}
							{i === 0 && f > snd ? <div style={{position: 'absolute', left: 960, top: 2, color: 'white', fontSize: 44, fontWeight: 800, whiteSpace: 'nowrap', transform: `scale(${pop(f, fps, snd)})`, transformOrigin: 'left center'}}>+ 🔊</div> : null}
						</div>
					</div>
				);
			})}
			<Tag x={500} y={7 * RH + 38} text="tiny" s={first && f > tx + 8 ? pop(f, fps, tx + 8) : first ? 0 : 1} size={40} color={colors.good} />
			{first ? null : (
				<>
					<Abs x={1090} y={246} w={610} s={f > wifi ? pop(f, fps, wifi) : 0} z={20}>
						<div style={{background: 'white', border: `6px solid ${colors.good}`, borderRadius: 26, padding: '16px 26px', fontSize: 44, fontWeight: 800, lineHeight: 1.2, height: 170, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 24}}><span style={{fontSize: 84}}>📶</span>Updates: on Wi-Fi you trust</div>
					</Abs>
					<Abs x={1090} y={440} w={610} s={f > off ? pop(f, fps, off) : 0} z={20}>
						<div style={{background: 'white', border: `6px solid ${colors.good}`, borderRadius: 26, padding: '16px 26px', fontSize: 44, fontWeight: 800, lineHeight: 1.2, height: 180, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 20}}>
							<div style={{flex: 1}}>Video auto-download</div>
							<div style={{textAlign: 'center'}}>
								<div style={{width: 130, height: 68, borderRadius: 34, background: sw > 0.5 ? '#B5AE9F' : colors.good, position: 'relative'}}><div style={{position: 'absolute', top: 7, left: lerp(69, 7, sw), width: 54, height: 54, borderRadius: 27, background: 'white'}} /></div>
								<div style={{fontSize: 40}}>{sw > 0.5 ? 'OFF ✓' : 'ON'}</div>
							</div>
						</div>
					</Abs>
				</>
			)}
		</Stage>
	);
};

/* ---------------- try and quiz pictures ---------------- */

const DataUsage: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cd = beats[0].dur - 25 - 300;
	const at = (p: number) => 15 + p * (cd - 25);
	const t = at(0.18);
	const l = at(0.34);
	const list = [300, 230, 170];
	return (
		<div style={{position: 'relative', width: 1000, height: 300}}>
			<div style={{position: 'absolute', left: 0, top: 10, width: 440, height: 270, background: 'white', border: `5px solid ${topic.accent}`, borderRadius: 26, boxSizing: 'border-box', padding: 22}}>
				<div style={{fontSize: 44, fontWeight: 800}}>⚙️ Settings</div>
				<div style={{marginTop: 24, height: 80, borderRadius: 40, border: '4px solid #B9B2A3', display: 'flex', alignItems: 'center', padding: '0 22px', fontSize: 40, fontWeight: 700, whiteSpace: 'nowrap'}}>🔍&nbsp;{typed(f, t, 34, 'data usage')}{Math.floor(f / 12) % 2 ? '' : '|'}</div>
				<div style={{fontSize: 36, color: colors.muted, marginTop: 14, textAlign: 'center'}}>search here</div>
			</div>
			<Arrow x1={455} y1={145} x2={520} y2={145} p={ease(f, l - 10, l)} />
			{list.map((w, i) => (
				<div key={i} style={{position: 'absolute', left: 540, top: 16 + i * 92, display: 'flex', alignItems: 'center', gap: 16, opacity: ease(f, l + i * 10, l + 8 + i * 10)}}>
					<div style={{width: 74, height: 74, borderRadius: 18, background: '#E9E4D8', fontSize: 50, fontWeight: 800, textAlign: 'center', lineHeight: '74px', color: topic.accent, transform: `scale(${f > l ? pop(f, fps, l + i * 10) : 0})`}}>?</div>
					<div style={{width: w * ease(f, l + 6 + i * 10, l + 26 + i * 10), height: 44, borderRadius: 12, background: [colors.bad, ORANGE, topic.accent][i]}} />
				</div>
			))}
		</div>
	);
};

const QuizSpeed: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const rv = quizReveal(lessonJson, beats[0].dur);
	const o = ease(f, rv, rv + 14);
	const box = (x: number, on: number, dim: number, kids: React.ReactNode, cap: string, d: number) => (
		<Abs x={x} y={0} w={690} h={234} s={pop(f, fps, d)} o={1 - 0.55 * dim}>
			<div style={{height: 234, background: 'white', borderRadius: 26, border: `6px solid ${on > 0.5 ? colors.good : topic.accent}`, boxSizing: 'border-box', boxShadow: `0 0 0 ${10 * on}px #CFEAD9`}} />
			{kids}
			{o > 0.02 ? <div style={{position: 'absolute', left: 280, top: 78, width: 390, textAlign: 'center', fontSize: 46, fontWeight: 800, lineHeight: 1.15, opacity: o, color: on ? colors.good : colors.muted}}>{cap}</div> : null}
		</Abs>
	);
	return (
		<Stage h={240}>
			{box(80, o, 0, <Vehicle kind="lorry" x={lerp(345, 150, o)} y={190} size={170} f={f} moving />, 'how much', 12)}
			{box(930, 0, o, <Stopwatch x={lerp(345, 150, o)} y={116} size={160} p={(f % 90) / 90} />, 'how long', 20)}
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {LorryOrBoda, Bandwidth, Latency, WhichNeed, LoadingBars, BitsBytes, DataEaters, DataUsage, QuizSpeed};
