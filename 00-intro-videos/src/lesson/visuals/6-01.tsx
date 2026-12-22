import React from 'react';
import {Easing, interpolate, useVideoConfig} from 'remotion';
import {appear, colors, font, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import type {Lesson} from '../types';
import {HAND} from './3-01';
import lessonJson from '../../lessons/6-01.json';

/* ================================================================== */
/* PHONE KIT (exported; used by 6-02 to 6-07)                           */
/*                                                                     */
/*  <Phone x y w h>        phone body; children fill the screen          */
/*    <AppBar title/>      coloured title bar of the app                 */
/*    <PLabel> <PBox> <PButton> <PSpinner> <PToast>  parts, in a column  */
/*  <HomeGrid icons s/>    home screen with app icons                    */
/*  <Tap x y f at/>        finger that presses, with a ripple            */
/*  <DataBox/>             the box of saved data behind the phone        */
/*  <Panel>, <Tag>, <Arrow>  card, name tag and straight arrow           */
/*  cueClock / hookCue / quizReveal: frame at which a phrase is spoken   */
/* ================================================================== */

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const BLUE = '#1F5FA8';
export const PHONE_UI = '"Ubuntu Sans", "Ubuntu", "Noto Color Emoji", sans-serif';
export const ease = (f: number, a: number, b: number) =>
	interpolate(f, [a, Math.max(a + 0.01, b)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** The part of `text` typed at frame f, spread over `len` frames from `at`. */
export const typed = (f: number, at: number, len: number, text: string) =>
	text.slice(0, Math.round(interpolate(f, [at, at + Math.max(1, len)], [0, text.length], clamp)));

/* ---------- timing ---------------------------------------------------- */

const spoken = (t: string) => t.replace(/\{[^|{}]*\|([^{}]*)\}/g, '$1');
const weight = (s: string) => {
	let n = 0;
	for (const c of s) n += /[.?!:]/.test(c) ? 5 : c === ',' ? 3 : 1;
	return n;
};
const place = (text: string, len: number, from: number) => {
	const t = spoken(text);
	const total = Math.max(1, weight(t));
	return (phrase: string, fallback = 0.5) => {
		const i = t.toLowerCase().indexOf(phrase.toLowerCase());
		return from + (i < 0 ? fallback : weight(t.slice(0, i)) / total) * len;
	};
};
/** cue(phrase) = beat frame when the phrase (as SPOKEN) starts; `fallback` 0..1 if it is gone. */
export const cueClock = (lesson: unknown, visual: string, beat: number, beats: {dur: number}[]) => {
	const sc = (lesson as Lesson).scenes.find((s) => s.kind === 'show' && s.visual === visual);
	const text = sc && sc.kind === 'show' ? (sc.beats[beat]?.narration ?? '') : '';
	return place(text, Math.max(30, (beats[beat]?.dur ?? 200) - 18), 6);
};
/** The same for a hook picture, whose dur is the whole scene. */
export const hookCue = (lesson: unknown, dur: number) => {
	const h = (lesson as Lesson).scenes.find((s) => s.kind === 'hook');
	return place(h && h.kind === 'hook' ? h.narration : '', Math.max(30, dur - 65), 20);
};
/** Frame at which the countdown of a try scene starts (scene picture). */
export const tryCountdown = (lesson: unknown, dur: number) => {
	const t = (lesson as Lesson).scenes.find((s) => s.kind === 'try');
	const secs = t && t.kind === 'try' ? t.seconds : 10;
	return {from: dur - 25 - secs * 30, dur: secs * 30};
};

/* ---------- small helpers --------------------------------------------- */

export const Abs: React.FC<{x: number; y: number; w?: number; h?: number; o?: number; s?: number; z?: number; origin?: string; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, h, o = 1, s = 1, z, origin, children, style}) =>
	o <= 0.005 || s <= 0.005 ? null : (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, transform: s === 1 ? undefined : `scale(${s})`, transformOrigin: origin, zIndex: z, ...style}}>{children}</div>
	);

export const Panel: React.FC<{x: number; y: number; w: number; h: number; hot?: number; color?: string; children?: React.ReactNode; style?: React.CSSProperties}> = ({x, y, w, h, hot = 0, color, children, style}) => {
	const topic = useTopic();
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', background: 'white', borderRadius: 30, border: `5px solid ${color ?? (hot > 0.02 ? topic.accent : colors.line)}`, boxShadow: `0 0 0 ${10 * hot}px ${topic.soft}, 0 10px 0 ${topic.soft}`, ...style}}>
			{children}
		</div>
	);
};

/** Name tag that pops in. (x, y) is its left centre, or its centre with `mid`. */
export const Tag: React.FC<{x: number; y: number; text: string; s?: number; size?: number; color?: string; ink?: string; mid?: boolean}> = ({x, y, text, s = 1, size = 44, color, ink = 'white', mid}) => {
	const topic = useTopic();
	return s <= 0.01 ? null : (
		<div style={{position: 'absolute', left: x, top: y, transform: `translate(${mid ? '-50%' : '0'}, -50%) scale(${s})`, transformOrigin: mid ? 'center' : 'left center', background: color ?? topic.accent, color: ink, fontSize: size, fontWeight: 800, padding: `${size * 0.14}px ${size * 0.5}px`, borderRadius: size * 0.4, whiteSpace: 'nowrap', zIndex: 30}}>
			{text}
		</div>
	);
};

/** Straight arrow that draws itself (p 0..1). */
export const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number}> = ({x1, y1, x2, y2, p = 1, color, w = 10}) => {
	const topic = useTopic();
	if (p <= 0.01) return null;
	const c = color ?? topic.accent;
	const x = lerp(x1, x2, p);
	const y = lerp(y1, y2, p);
	const a = Math.atan2(y2 - y1, x2 - x1);
	const L = w * 2.9 * Math.min(1, p * 2);
	const k = (d: number) => `${x - Math.cos(a + d) * L},${y - Math.sin(a + d) * L}`;
	return (
		<svg width={1} height={1} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', zIndex: 12}}>
			<path d={`M${x1},${y1} L${x - Math.cos(a) * w * 0.6},${y - Math.sin(a) * w * 0.6} M${k(0.55)} L${x},${y} L${k(-0.55)}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
};

/** A finger that comes in, presses at each time in `at`, and rests. (x, y) = the fingertip. */
export const Tap: React.FC<{x: number; y: number; f: number; at: number | number[]; o?: number; size?: number}> = ({x, y, f, at, o = 1, size = 100}) => {
	const list = Array.isArray(at) ? at : [at];
	const press = Math.max(0, ...list.map((t) => interpolate(f, [t - 7, t, t + 8], [0, 1, 0], clamp)));
	if (o <= 0.01) return null;
	return (
		<>
			{list.map((t, i) => {
				const p = (f - t) / 22;
				if (p < 0 || p > 1) return null;
				const r = 14 + p * 70;
				return <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', border: '7px solid #F2B705', background: 'rgba(255,214,10,0.3)', boxSizing: 'border-box', opacity: 1 - p, zIndex: 39}} />;
			})}
			<div style={{position: 'absolute', left: x - size * 0.42, top: y - size * 0.08 + (1 - press) * 22, fontSize: size, lineHeight: 1.15, opacity: o, transform: `scale(${1 - press * 0.1})`, transformOrigin: '40% 0%', zIndex: 40}}>👆🏾</div>
		</>
	);
};

/** How far a button is pushed at frame f when tapped at `at`. */
export const pushed = (f: number, at: number) => interpolate(f, [at - 5, at, at + 9], [0, 1, 0], clamp);

/* ---------- the phone -------------------------------------------------- */

export const PHONE_PAD = 13;
export const STATUS_H = 32;

export const Phone: React.FC<{x: number; y: number; w?: number; h?: number; bg?: string; glow?: number; bar?: string; s?: number; dy?: number; o?: number; z?: number; children?: React.ReactNode}> = ({x, y, w = 370, h = 630, bg = 'white', glow = 0, bar, s = 1, dy = 0, o = 1, z = 5, children}) => {
	const topic = useTopic();
	return (
		<div style={{position: 'absolute', left: x, top: y + dy, width: w, height: h, boxSizing: 'border-box', background: '#26302B', borderRadius: 46, padding: PHONE_PAD, boxShadow: '0 20px 34px rgba(0,0,0,0.24)', transform: `scale(${s})`, opacity: o, zIndex: z, fontFamily: PHONE_UI}}>
			<div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 34, overflow: 'hidden', background: bg, color: colors.ink}}>
				<div style={{height: STATUS_H, boxSizing: 'border-box', padding: '4px 22px 0', display: 'flex', justifyContent: 'space-between', fontSize: 18, fontWeight: 700, background: bar ?? 'transparent', color: bar ? 'white' : colors.muted}}>
					<span>9:41</span>
					<svg width={52} height={20} viewBox="0 0 52 20">
						<path d="M1,17 h3 v-4 h-3 Z M7,17 h3 v-8 h-3 Z M13,17 h3 v-13 h-3 Z" fill="currentColor" />
						<rect x={26} y={5} width={20} height={11} rx={3} fill="none" stroke="currentColor" strokeWidth={2} />
						<rect x={28.5} y={7.5} width={12} height={6} fill="currentColor" />
						<rect x={47} y={8} width={3} height={5} fill="currentColor" />
					</svg>
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: STATUS_H, bottom: 0}}>{children}</div>
			</div>
			{glow > 0.01 ? <div style={{position: 'absolute', inset: PHONE_PAD - 4, borderRadius: 38, border: `10px solid ${topic.accent}`, boxShadow: `0 0 34px ${topic.accent}`, opacity: glow, zIndex: 8}} /> : null}
		</div>
	);
};

export const AppBar: React.FC<{title: React.ReactNode; color?: string}> = ({title, color}) => {
	const topic = useTopic();
	return <div style={{background: color ?? topic.accent, color: 'white', fontSize: 31, fontWeight: 800, height: 62, display: 'flex', alignItems: 'center', padding: '0 20px', whiteSpace: 'nowrap'}}>{title}</div>;
};

type PartProps = {glow?: number; o?: number; h?: number};
const ring = (g = 0) => (g > 0.01 ? `0 0 0 ${7 * g}px #F2B705` : 'none');

export const PLabel: React.FC<PartProps & {text: React.ReactNode; size?: number; color?: string; center?: boolean}> = ({text, size = 34, color = colors.ink, center, glow, o = 1, h}) => (
	<div style={{fontSize: size, fontWeight: 800, color, textAlign: center ? 'center' : 'left', opacity: o, height: h, lineHeight: 1.2, borderRadius: 10, boxShadow: ring(glow), whiteSpace: 'nowrap'}}>{text}</div>
);
export const PBox: React.FC<PartProps & {value?: React.ReactNode; hint?: string; focus?: boolean; caret?: boolean; name?: string}> = ({value, hint, focus, caret, name, glow, o = 1, h = 58}) => {
	const topic = useTopic();
	return (
		<div style={{opacity: o}}>
			{name ? <div style={{fontSize: 23, fontWeight: 700, color: colors.muted, marginBottom: 3}}>{name}</div> : null}
			<div style={{height: h, boxSizing: 'border-box', border: `3px solid ${focus ? topic.accent : '#B9B2A3'}`, borderRadius: 12, display: 'flex', alignItems: 'center', padding: '0 14px', fontSize: 29, fontWeight: 600, boxShadow: ring(glow), whiteSpace: 'nowrap', overflow: 'hidden', background: 'white'}}>
				{value ? value : <span style={{color: '#9A9486'}}>{hint ?? ''}</span>}
				{caret ? <span style={{width: 3, height: 32, background: colors.ink, marginLeft: 3}} /> : null}
			</div>
		</div>
	);
};
export const PButton: React.FC<PartProps & {text: React.ReactNode; push?: number; color?: string}> = ({text, push = 0, color, glow, o = 1, h = 76}) => {
	const topic = useTopic();
	return (
		<div style={{height: h, borderRadius: 18, background: color ?? topic.accent, color: 'white', fontSize: 33, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: o, transform: `scale(${1 - push * 0.08})`, filter: push > 0.02 ? `brightness(${1 - push * 0.18})` : undefined, boxShadow: ring(glow), whiteSpace: 'nowrap'}}>{text}</div>
	);
};
export const PSpinner: React.FC<PartProps & {value: string; name?: string}> = ({value, name, glow, o = 1, h = 58}) => (
	<div style={{opacity: o}}>
		{name ? <div style={{fontSize: 23, fontWeight: 700, color: colors.muted, marginBottom: 3}}>{name}</div> : null}
		<div style={{height: h, boxSizing: 'border-box', borderRadius: 12, background: '#ECE6DA', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', fontSize: 29, fontWeight: 700, boxShadow: ring(glow)}}>
			<span>{value}</span>
			<svg width={22} height={14}><path d="M1,1 H21 L11,13 Z" fill={colors.ink} /></svg>
		</div>
	</div>
);
/** Notifier pop-up at the bottom of the screen. */
export const PToast: React.FC<{text: React.ReactNode; s: number; color?: string; bottom?: number}> = ({text, s, color = colors.good, bottom = 26}) =>
	s <= 0.01 ? null : (
		<div style={{position: 'absolute', left: 22, right: 22, bottom, background: color, color: 'white', borderRadius: 16, padding: '13px 0', textAlign: 'center', fontSize: 32, fontWeight: 800, transform: `translateY(${(1 - s) * 40}px)`, opacity: Math.min(1, s), zIndex: 9}}>{text}</div>
	);

export type AppIconT = {icon: string; name: string; color: string};
export const APPS: AppIconT[] = [
	{icon: '💵', name: 'Money', color: '#CBE8D3'},
	{icon: '🧮', name: 'Calculator', color: '#D5E2F4'},
	{icon: '🔦', name: 'Torch', color: '#FBE8A9'},
	{icon: '📷', name: 'Camera', color: '#E3DAF3'},
	{icon: '💬', name: 'WhatsApp', color: '#C6EBCB'},
];
export const AppIcon: React.FC<{a: AppIconT; size: number; s?: number; hot?: number; label?: boolean}> = ({a, size, s = 1, hot = 0, label = true}) => (
	<div style={{width: size, textAlign: 'center', transform: `scale(${s})`}}>
		<div style={{width: size, height: size, borderRadius: size * 0.24, background: a.color, fontSize: size * 0.6, lineHeight: `${size}px`, boxShadow: hot > 0.02 ? `0 0 0 ${8 * hot}px #F2B705` : '0 4px 0 rgba(0,0,0,0.12)'}}>{a.icon}</div>
		{label ? <div style={{fontSize: size * 0.2, fontWeight: 700, marginTop: 8, whiteSpace: 'nowrap', marginLeft: -20, marginRight: -20}}>{a.name}</div> : null}
	</div>
);
/** Two-column home screen; s[i] is the pop-in scale of icon i. */
export const HomeGrid: React.FC<{icons?: AppIconT[]; s?: number[]; hot?: number[]}> = ({icons = APPS, s = [], hot = []}) => (
	<div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#EAF3F0, #F8E9D6)', padding: '20px 38px', display: 'grid', gridTemplateColumns: '1fr 1fr', justifyItems: 'center', rowGap: 16, alignContent: 'start'}}>
		{icons.map((a, i) => (
			<AppIcon key={a.name} a={a} size={112} s={s[i] ?? 1} hot={hot[i] ?? 0} />
		))}
	</div>
);

/** The box of saved data: a wooden drawer labelled "data", holding lines of text. */
export const DataBox: React.FC<{x: number; y: number; w?: number; h?: number; lines: React.ReactNode[]; label?: string; shown?: number; s?: number; z?: number}> = ({x, y, w = 420, h = 330, lines, label = 'data', shown = 99, s = 1, z = 3}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', background: '#A5673B', borderRadius: 22, border: '6px solid #7C4A26', padding: 16, zIndex: z, transform: `scale(${s})`}}>
		<div style={{color: 'white', fontSize: 42, fontWeight: 800, textAlign: 'right', lineHeight: 1.05, marginBottom: 12, paddingRight: 14}}>💾 {label}</div>
		<div style={{background: '#FFFDF5', borderRadius: 12, height: h - 106, padding: '10px 18px', boxSizing: 'border-box', textAlign: 'right'}}>
			{lines.slice(0, shown).map((l, i) => (
				<div key={i} style={{fontSize: 35, fontWeight: 700, lineHeight: 1.45, borderBottom: '2px solid #D9E3EE', whiteSpace: 'nowrap'}}>{l}</div>
			))}
		</div>
	</div>
);

/* ---------- pictures of this lesson ------------------------------------ */

/** Exercise-book page; children are placed on 62 px lines. */
export const NotePage: React.FC<{x: number; y: number; w: number; h: number; rot?: number; children?: React.ReactNode}> = ({x, y, w, h, rot = 0, children}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)`, background: '#FFFEF6', borderRadius: 10, boxShadow: '0 10px 22px rgba(0,0,0,0.2)', overflow: 'hidden'}}>
		{Array.from({length: Math.floor(h / 62)}).map((_, i) => (
			<div key={i} style={{position: 'absolute', left: 0, right: 0, top: 62 * (i + 1), height: 2, background: '#BFD3EA'}} />
		))}
		<div style={{position: 'absolute', left: 62, top: 0, bottom: 0, width: 3, background: '#E59A94'}} />
		{children}
	</div>
);

/** Handwritten line, revealed from the left as p goes 0..1. */
export const Hand: React.FC<{x: number; y: number; p: number; size?: number; color?: string; children: React.ReactNode}> = ({x, y, p, size = 58, color = '#27408B', children}) =>
	p <= 0 ? null : (
		<div style={{position: 'absolute', left: x, top: y, fontFamily: `${HAND}, "Noto Color Emoji"`, fontSize: size, lineHeight: 1.1, color, whiteSpace: 'nowrap', clipPath: `inset(-20% ${(1 - p) * 100}% -20% -5%)`, fontWeight: 700}}>{children}</div>
	);

const NotebookHook: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = hookCue(lessonJson, beats[0].dur);
	const tQ = cue('How many are left');
	const tMust = cue('You must count');
	const tPhone = cue('Now look');
	const tCount = cue('It can count');
	const bob = f > tQ && f < tPhone ? Math.sin((f - tQ) / 6) * 6 : 0;
	const pin = pop(f, fps, tPhone);
	return (
		<div style={{position: 'relative', width: 1700, height: 460}}>
			<NotePage x={70} y={14} w={700} h={430} rot={-1.5}>
				<Hand x={90} y={72} p={ease(f, cue('Monday'), cue('Tuesday') - 6)}>Monday: 12 goats</Hand>
				<Hand x={90} y={196} p={ease(f, cue('Tuesday'), tQ - 4)}>Tuesday: sold 2</Hand>
				<Hand x={90} y={320} p={ease(f, tQ, tQ + 24)} color={colors.bad}>How many left?</Hand>
			</NotePage>
			<Abs x={575} y={250 + bob} s={pop(f, fps, tQ + 16)} o={1} style={{fontSize: 190, fontWeight: 900, color: colors.bad, lineHeight: 1}}>?</Abs>
			<Abs x={700} y={30} s={pop(f, fps, tMust)} o={f < tMust ? 0 : 1} style={{fontSize: 130}}>🤔</Abs>
			<Arrow x1={870} y1={240} x2={1000} y2={240} p={ease(f, tPhone - 4, tPhone + 16)} />
			{f >= tPhone ? (
				<Phone x={1070} y={-20} w={520} h={490} s={pin}>
					<AppBar title="🐐 My goats" />
					<div style={{padding: '16px 26px', fontSize: 36, fontWeight: 700}}>
						<div style={{display: 'flex', justifyContent: 'space-between'}}><span>Monday</span><span style={{color: BLUE}}>12</span></div>
						<div style={{display: 'flex', justifyContent: 'space-between', borderBottom: `4px solid ${colors.line}`, paddingBottom: 8}}><span>Sold</span><span style={{color: BLUE}}>− 2</span></div>
						<div style={{marginTop: 24, height: 150, borderRadius: 20, background: '#EAF1FA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 62, fontWeight: 900, color: BLUE, transform: `scale(${f < tCount ? 0.9 : 0.9 + 0.1 * pop(f, fps, tCount + 10)})`}}>
							{f < tCount + 10 ? <Gear size={100} rot={f * 5} /> : '10 goats left'}
						</div>
					</div>
				</Phone>
			) : null}
		</div>
	);
};

export const Gear: React.FC<{size: number; rot?: number; color?: string}> = ({size, rot = 0, color}) => {
	const topic = useTopic();
	return (
		<svg width={size} height={size} viewBox="-50 -50 100 100" style={{display: 'block'}}>
			<g transform={`rotate(${rot})`} fill={color ?? topic.accent}>
				{Array.from({length: 8}).map((_, i) => (
					<rect key={i} x={-9} y={-48} width={18} height={24} rx={4} transform={`rotate(${i * 45})`} />
				))}
				<circle r={35} />
				<circle r={14} fill="white" />
			</g>
		</svg>
	);
};

const HomeScreen: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '6-01/HomeScreen', beat, beats);
	const t = [cue('Mobile money'), cue('The calculator'), cue('The torch'), cue('The camera'), cue('WhatsApp')];
	const small = cue('Each one is a small');
	const call = cue('We call');
	const use = ['send money', 'add numbers', 'give light', 'take photos', 'talk to people'];
	const s = t.map((a) => (f < a ? 0 : pop(f, fps, a)));
	return (
		<>
			<Phone x={170} y={2} dy={(1 - pop(f, fps, 0)) * 120}>
				<HomeGrid s={s} hot={t.map((a, i) => (f >= a && f < (t[i + 1] ?? small) ? 1 : 0))} />
			</Phone>
			{APPS.map((a, i) => (
				<Abs key={a.name} x={660 + (1 - Math.min(1, s[i])) * -160} y={6 + i * 100} o={Math.min(1, s[i])} style={{display: 'flex', alignItems: 'center', gap: 28}}>
					<AppIcon a={a} size={84} label={false} />
					<div style={{fontSize: 48, fontWeight: 800, width: 290}}>{a.name}</div>
					<div style={{fontSize: 42, fontWeight: 600, color: colors.muted}}>{use[i]}</div>
				</Abs>
			))}
			<Abs x={1370} y={0} h={488} w={40} o={appear(f, small, 12)} style={{border: `8px solid ${topic.accent}`, borderLeft: 'none', borderRadius: '0 26px 26px 0', boxSizing: 'border-box'}} />
			<Abs x={1440} y={176} o={appear(f, small + 6, 12)} style={{fontSize: 46, fontWeight: 800, lineHeight: 1.2}}>small<br />programs</Abs>
			<Abs x={660} y={520} s={f < call ? 0 : pop(f, fps, call)} origin="left center" style={{background: topic.accent, color: 'white', borderRadius: 26, fontSize: 64, fontWeight: 800, padding: '14px 40px'}}>Each one is an app</Abs>
		</>
	);
};

const InThinkOut: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '6-01/InThinkOut', beat, beats);
	const X = [0, 610, 1220];
	const W = 480;
	const money = beat === 0;
	const intro = money ? [cue('Something goes in'), cue('The app thinks'), cue('Something comes out')] : [-60, -60, -60];
	const ex = money ? [cue('you type the number'), cue('The app checks'), cue('Then it shows')] : [cue('Five plus'), cue('The app adds'), cue('Eight comes')];
	const amount = cue('and the amount');
	const done = money ? cue('That is the thinking') : ex[2] - 8;
	const names = ['IN', 'THINK', 'OUT'];
	const on = (i: number) => {
		const a = f >= intro[i] && f < intro[i] + 34 ? 1 : 0;
		const end = i < 2 ? ex[i + 1] : 1e9;
		return Math.max(a, f >= ex[i] - 4 && f < end ? 1 : 0);
	};
	const rot = f > (money ? intro[1] : ex[1]) ? f * 3 : 0;
	const num: React.CSSProperties = {color: BLUE, fontWeight: 900, whiteSpace: 'nowrap'};
	const fly = (at: number) => ({o: appear(f, at, 10), dx: (1 - ease(f, at, at + 22)) * -260});
	const a1 = fly(ex[0]);
	const a2 = fly(money ? amount : ex[0]);
	return (
		<>
			{names.map((n, i) => {
				const s = f < intro[i] ? 0 : pop(f, fps, intro[i]);
				return (
					<React.Fragment key={n}>
						<div style={{transform: `scale(${Math.max(0.001, s)})`, transformOrigin: `${X[i] + W / 2}px 300px`, position: 'absolute', left: 0, top: 0, width: 1700, height: 600, opacity: Math.min(1, s)}}>
							<Panel x={X[i]} y={100} w={W} h={420} hot={on(i)}>
								<div style={{textAlign: 'center', fontSize: 60, fontWeight: 900, color: topic.accent, marginTop: 12}}>{n}</div>
							</Panel>
						</div>
						{i > 0 ? <Arrow x1={X[i] - 114} y1={310} x2={X[i] - 16} y2={310} p={ease(f, intro[i] - 10, intro[i] + 6)} w={14} /> : null}
					</React.Fragment>
				);
			})}
			<Abs x={0} y={0} w={1200} o={appear(f, money ? cue('In mobile money') : 2, 12)} style={{fontSize: 48, fontWeight: 800, lineHeight: 1.3}}>{money ? '💵 Mobile money' : '🧮 Calculator'}</Abs>
			{money ? (
				<>
					<Abs x={40 + a1.dx} y={220} w={400} o={a1.o} style={{textAlign: 'center'}}>
						<div style={{fontSize: 34, fontWeight: 700, color: colors.muted}}>📱 number</div>
						<div style={{...num, fontSize: 52}}>0700 000 123</div>
					</Abs>
					<Abs x={40 + a2.dx} y={364} w={400} o={a2.o} style={{textAlign: 'center'}}>
						<div style={{fontSize: 34, fontWeight: 700, color: colors.muted}}>amount</div>
						<div style={{...num, fontSize: 62}}>5,000</div>
					</Abs>
				</>
			) : (
				<Abs x={40 + a1.dx} y={290} w={400} o={a1.o} style={{textAlign: 'center', ...num, fontSize: 110, lineHeight: 1.1}}>5 + 3</Abs>
			)}
			<Abs x={X[1] + W / 2 - 80} y={210} o={appear(f, money ? intro[1] : 0, 8)}><Gear size={160} rot={rot} /></Abs>
			<Abs x={X[1]} y={400} w={W} o={appear(f, ex[1], 10)} style={{textAlign: 'center', fontSize: 44, fontWeight: 800}}>
				{money ? 'Enough money?' : 'add'} {f >= done ? <span style={{color: colors.good, fontWeight: 900}}>✓</span> : null}
			</Abs>
			{f >= ex[2] ? (
				<Abs x={X[2]} y={money ? 214 : 270} w={W} s={pop(f, fps, ex[2] + (money ? 14 : 0))} style={{textAlign: 'center', ...(money ? {fontSize: 68, fontWeight: 900, color: colors.good} : {...num, fontSize: 150, lineHeight: 1})}}>
					{money ? (
						<>
							<div style={{width: 150, height: 150, borderRadius: 75, background: colors.good, color: 'white', fontSize: 100, lineHeight: '150px', margin: '0 auto 10px'}}>✓</div>
							Sent
						</>
					) : 8}
				</Abs>
			) : null}
		</>
	);
};

const Names = ['Amina', 'Joseph', 'Grace', 'Vet'];
const PHX = 640;

const PartsOfApp: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '6-01/PartsOfApp', beat, beats);
	const tScreen = beat === 0 ? cue('First, screens') : 0;
	const tPage = beat === 0 ? cue('like a page') : 0;
	const press = beat === 1 ? cue('to make something') : -99;
	const words = beat === 1 ? [cue('Send'), cue('Call'), cue('Save.')] : [];
	const savePress = beat === 1 ? words[2] + 4 : -99;
	const form = (filled: number) => (
		<>
			<AppBar title="🐄 My animals" />
			<div style={{padding: '14px 24px', display: 'flex', flexDirection: 'column', gap: 12}}>
				<PBox name="Animal" value={typed(filled, 0, 30, 'Cow: Neema')} h={54} />
				<PBox name="Date" value={typed(filled, 30, 25, '22 Dec 2026')} h={54} />
				<PBox name="Note" value={typed(filled, 55, 25, 'Vaccinated')} h={54} />
				<div style={{marginTop: 4}}>
					<PButton text="SAVE" push={Math.max(pushed(f, press), pushed(f, savePress))} glow={beat === 1 ? 0.7 + 0.3 * Math.sin(f / 5) : 0} />
				</div>
			</div>
		</>
	);
	const n = (i: number, name: string) => (
		<Abs key={name} x={0} y={26 + i * 74} style={{display: 'flex', alignItems: 'center', gap: 20, fontSize: 48, fontWeight: 800, whiteSpace: 'nowrap', opacity: i <= beat ? 1 : 0.22}}>
			<span style={{width: 58, height: 58, borderRadius: 29, background: topic.accent, color: 'white', textAlign: 'center', lineHeight: '58px', fontSize: 38}}>{i + 1}</span>{name}
		</Abs>
	);
	const list = <div style={{position: 'absolute', left: 0, top: 150}}>{['Screens', 'Buttons', 'Data'].map((x, i) => n(i, x))}</div>;

	if (beat === 0) {
		return (
			<>
				{list}
				<Phone x={PHX} y={2} glow={appear(f, tScreen, 12) * (0.75 + 0.25 * Math.sin(f / 7))} dy={(1 - pop(f, fps, 0)) * 80}>{form(f - 12)}</Phone>
				<Arrow x1={1110} y1={90} x2={1026} y2={90} p={ease(f, tScreen + 4, tScreen + 18)} />
				<Tag x={1130} y={90} text="Screen" s={f < tScreen ? 0 : pop(f, fps, tScreen + 4)} size={60} />
				<Abs x={1130} y={150} o={appear(f, cue('what you see'), 10)} style={{fontSize: 44, fontWeight: 700}}>👀 what you see</Abs>
				<Abs x={0} y={0} o={appear(f, tPage, 12)}>
					<NotePage x={1130} y={240 + (1 - pop(f, fps, tPage)) * 60} w={440} h={330} rot={2}>
						<Hand x={84} y={10} p={ease(f, tPage, tPage + 14)} size={50}>Cow: Neema</Hand>
						<Hand x={84} y={72} p={ease(f, tPage + 10, tPage + 24)} size={50}>22 Dec 2026</Hand>
						<Hand x={84} y={134} p={ease(f, tPage + 20, tPage + 34)} size={50}>Vaccinated</Hand>
					</NotePage>
				</Abs>
			</>
		);
	}
	if (beat === 1) {
		const btns = [
			{t: 'Send', i: '✉️', c: '#2C7BB6'},
			{t: 'Call', i: '📞', c: colors.good},
			{t: 'Save', i: '💾', c: topic.accent},
		];
		return (
			<>
				{list}
				<Phone x={PHX} y={2}>{form(999)}<PToast text="✓ Saved" s={f < savePress + 8 ? 0 : pop(f, fps, savePress + 8)} bottom={14} /></Phone>
				<Tap x={PHX + 185} y={452} f={f} at={[press, savePress]} o={appear(f, 8, 12)} size={120} />
				{btns.map((b, i) => {
					const s = f < words[i] ? 0 : pop(f, fps, words[i]);
					return (
						<Abs key={b.t} x={1180} y={70 + i * 170} w={380} h={130} s={s * (1 - 0.08 * pushed(f, words[i] + 16))} style={{background: b.c, borderRadius: 32, color: 'white', fontSize: 64, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, boxShadow: '0 10px 0 rgba(0,0,0,0.16)'}}>
							<span>{b.i}</span>{b.t}
						</Abs>
					);
				})}
			</>
		);
	}
	// data it remembers
	const tClose = cue('Close the contacts');
	const tOpen = cue('open it again');
	const tStill = cue('The names are');
	const tFront = cue('A screen in front');
	const tData = cue('Data saved behind');
	const contactsApp: AppIconT[] = [{icon: '👥', name: 'Contacts', color: '#D5E2F4'}, ...APPS.slice(0, 5)];
	const tShut = tClose + 22;
	const k = f < tClose - 14 ? -1 : f < tShut ? 1 - ease(f, tShut - 10, tShut) : ease(f, tOpen + 14, tOpen + 26);
	const contacts = (
		<>
			<AppBar title="👥 Contacts" color={BLUE} />
			{Names.map((x, i) => (
				<div key={x} style={{display: 'flex', alignItems: 'center', gap: 18, height: 92, padding: '0 22px', borderBottom: `3px solid ${colors.line}`, fontSize: 36, fontWeight: 700, background: f > tStill && f < tStill + 60 ? '#E3F3EA' : 'white'}}>
					<span style={{width: 58, height: 58, borderRadius: 29, background: ['#F4C9A6', '#BFD8EE', '#CFE6C8', '#E6D2EE'][i], textAlign: 'center', lineHeight: '58px', fontSize: 34}}>{x[0]}</span>{x}
				</div>
			))}
		</>
	);
	const slide = ease(f, tData, tData + 26);
	return (
		<>
			{list}
			<DataBox x={lerp(PHX - 30, PHX + 410, slide)} y={150} w={470} h={380} z={3} lines={Names.map((x) => <span key={x}>{x} <span style={{color: BLUE}}>☎</span></span>)} s={slide > 0 ? 1 : 0.001} />
			<Phone x={PHX} y={2} glow={f > tFront && f < tData ? 1 : 0}>
				{k < 0 ? <>{form(999)}<PToast text="✓ Saved" s={1} bottom={14} /></> : (
					<>
						<HomeGrid icons={contactsApp} hot={[f > tOpen && k < 1 ? 1 : 0]} />
						<div style={{position: 'absolute', inset: 0, background: 'white', transform: `scale(${Math.max(0.001, k)})`, transformOrigin: '28% 18%', overflow: 'hidden', borderRadius: (1 - k) * 60}}>{contacts}</div>
					</>
				)}
			</Phone>
			{f > tOpen - 16 && f < tOpen + 30 ? <Tap x={PHX + 115} y={130} f={f} at={tOpen + 10} o={appear(f, tOpen - 14, 10)} /> : null}
			<Tag x={1070} y={70} text="closed" s={f > tShut && f < tOpen + 12 ? pop(f, fps, tShut) : 0} color={colors.muted} size={52} />
			<Tag x={1070} y={70} text="✓ still there" s={f > tStill && f < tFront ? pop(f, fps, tStill) : 0} color={colors.good} size={56} />
			<Tag x={1070} y={70} text="screen in front" s={f > tFront ? pop(f, fps, tFront) : 0} size={52} />
			<Tag x={1130} y={590} text="data behind" s={f > tData + 18 ? pop(f, fps, tData + 18) : 0} color="#7C4A26" size={52} />
		</>
	);
};

const TryApps: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cd = tryCountdown(lessonJson, beats[0].dur);
	return (
		<div style={{position: 'relative', height: 300}}>
			{[0, 1, 2].map((i) => {
				const at = cd.from + (cd.dur * (i + 1)) / 3 - 40;
				const s = f < at ? 0 : pop(f, fps, at);
				return (
					<Abs key={i} x={i * 210} y={16} w={170} h={170} s={pop(f, fps, 20 + i * 8)} style={{borderRadius: 42, border: `8px ${s > 0 ? 'solid' : 'dashed'} ${s > 0 ? colors.good : '#B5AE9F'}`, boxSizing: 'border-box', background: s > 0 ? '#E3F3EA' : 'transparent', color: s > 0 ? colors.good : '#B5AE9F', fontSize: 100, fontWeight: 900, textAlign: 'center', lineHeight: '150px'}}>
						{s > 0 ? '✓' : i + 1}
					</Abs>
				);
			})}
			<Abs x={0} y={216} style={{fontSize: 42, fontWeight: 700, whiteSpace: 'nowrap', fontFamily: font}}>What goes in? What comes out? What does it remember?</Abs>
		</div>
	);
};

export const visuals: Record<string, Visual> = {NotebookHook, HomeScreen, InThinkOut, PartsOfApp, TryApps};
