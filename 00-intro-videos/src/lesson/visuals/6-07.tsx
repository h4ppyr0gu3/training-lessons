import React from 'react';
import {useVideoConfig} from 'remotion';
import {appear, colors, pop} from '../../theme';
import type {Visual} from '../registry';
import {Abs, AppBar, Arrow, BLUE, PHONE_UI as UI, Phone, PToast, Tag, Tap, cueClock, ease, hookCue, lerp, pushed, tryCountdown} from './6-01';
import {PaperSheet, Pencil, Sticky} from './6-02';
import {AiBlocks, AiProgram, B, PartIcon} from './6-03';
import type {AStep} from './6-03';
import {SpeechWaves} from './6-04';
import {HERD, HY, HerdScreen, Workspace, herdAdd} from './6-05';
import lessonJson from '../../lessons/6-07.json';

/* ================================================================== */
/* Exports for other lessons:                                           */
/*  <AddPicture p/>      the marker drawing: goat and + on green         */
/*  <HerdBefore/> <HerdAfter/>   the same app, hard and easy to use      */
/*  <BeforeAfterPhone p/>  one phone; a divider slides from before to    */
/*                         after as p goes 0..1                          */
/* ================================================================== */

const GREEN = '#2E8B57';
const ACC = '#C86B1A';

/** Goat and + on a green field, in thick marker. The goat draws itself as p goes 0..1. */
export const AddPicture: React.FC<{w: number; h: number; p?: number; r?: number}> = ({w, h, p = 1, r = 18}) => {
	const k = (a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));
	const line = (d: string, a: number, b: number, c = '#1F2A24', sw = 11) => (k(a, b) > 0 ? <path d={d} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1.2" strokeDashoffset={1 - k(a, b)} /> : null);
	return (
		<svg width={w} height={h} viewBox="0 0 300 130" preserveAspectRatio="xMidYMid slice" style={{display: 'block', borderRadius: r}}>
			<rect width={300} height={130} fill={GREEN} opacity={k(0, 0.15)} />
			{line('M50,65 H102 M76,39 V91', 0.8, 1, 'white', 16)}
			<g transform="translate(118,-14) scale(0.82)">
				{line('M56,98 Q90,86 128,94 L132,126 Q92,136 56,126 Z', 0.12, 0.4)}
				{line('M62,128 V162 M80,131 V162 M108,131 V162 M125,127 V162', 0.38, 0.55)}
				{line('M128,96 L142,64 L174,74 Q182,86 166,89 L150,90 L133,112', 0.52, 0.7)}
				{line('M145,60 Q140,40 122,38 M156,63 Q154,46 142,36', 0.66, 0.78, '#1F2A24', 9)}
				{line('M160,92 L157,108 M56,98 L42,84', 0.74, 0.82, '#1F2A24', 9)}
			</g>
		</svg>
	);
};

/** The app with tiny English words and thin buttons (tiny on purpose). */
export const HerdBefore: React.FC<{hotWords?: number; hotBtn?: number}> = ({hotWords = 0, hotBtn = 0}) => {
	const ring = (g: number): React.CSSProperties => ({boxShadow: g ? `0 0 0 ${5 * g}px #F2B705` : 'none', borderRadius: 4});
	const t: React.CSSProperties = {fontSize: 16, color: '#7B8580', lineHeight: '22px', whiteSpace: 'nowrap'};
	const box: React.CSSProperties = {height: 26, border: '1px solid #B5BBB7', fontSize: 15, color: '#A0A8A3', padding: '0 6px', lineHeight: '24px', marginBottom: 9};
	return (
		<div style={{position: 'absolute', inset: 0, background: 'white', fontFamily: UI}}>
			<div style={{background: '#8D958F', color: 'white', fontSize: 17, padding: '7px 14px'}}>Livestock Record Management</div>
			<div style={{padding: '12px 16px'}}>
				<div style={{...ring(hotWords), padding: 3}}>
					<div style={t}>Select category of livestock</div><div style={box}>Goat</div>
					<div style={t}>Identification tag number</div><div style={box}>Enter identification</div>
					<div style={t}>Approximate age in years</div><div style={{...box, marginBottom: 3}}>Enter age</div>
				</div>
				<div style={{display: 'flex', gap: 14, marginTop: 14, ...ring(hotBtn)}}>
					{['Submit record', 'Remove record'].map((b) => <div key={b} style={{height: 26, border: '1px solid #98A09B', background: '#E6E8E7', fontSize: 15, padding: '0 10px', lineHeight: '24px', whiteSpace: 'nowrap'}}>{b}</div>)}
				</div>
				<div style={{marginTop: 22, ...t}}>Total records in database: 3</div>
				{HERD.map((h) => <div key={h} style={{...t, borderBottom: '1px solid #DADFDC'}}>{h}</div>)}
			</div>
		</div>
	);
};

type AfterProps = {lang?: 'en' | 'sw' | number; tag?: string; rows?: number; push?: number; toast?: React.ReactNode; tagPic?: number; tagHot?: number};
const WORDS: [string, string][] = [['My Herd Book', 'Mifugo yangu'], ['Tag', 'Namba'], ['ADD', 'ONGEZA'], ['Saved', 'Imehifadhiwa']];
/** The same app with pictures, big buttons and few words. lang 0..1 flips the words to Swahili. */
export const HerdAfter: React.FC<AfterProps> = ({lang = 'en', tag = '12', rows = 2, push = 0, tagPic = 0, tagHot = 0}) => {
	const l = lang === 'en' ? 0 : lang === 'sw' ? 1 : lang;
	const w = (i: number) => {
		const k = Math.min(1, Math.max(0, l * WORDS.length - i));
		return <span style={{display: 'inline-block', transform: `scaleY(${Math.max(0.05, Math.abs(1 - 2 * k))})`}}>{WORDS[i][k > 0.5 ? 1 : 0]}</span>;
	};
	return (
		<div style={{position: 'absolute', inset: 0, background: 'white', fontFamily: UI, color: colors.ink}}>
			<AppBar title={w(0)} color="#6E8F4B" />
			<div style={{display: 'flex', justifyContent: 'space-between', padding: '14px 14px 0'}}>
				{['🐐', '🐄', '🐑'].map((a, i) => <div key={a} style={{width: 98, height: 98, borderRadius: 20, fontSize: 68, lineHeight: '88px', textAlign: 'center', background: i ? '#F1EEE6' : '#DDF0E4', border: `6px solid ${i ? 'transparent' : GREEN}`, boxSizing: 'border-box'}}>{a}</div>)}
			</div>
			<div style={{margin: '14px 14px 0', height: 82, border: `5px solid ${tagHot ? '#F2B705' : '#9A9F98'}`, borderRadius: 16, display: 'flex', alignItems: 'center', gap: 14, padding: '0 16px', boxSizing: 'border-box', fontWeight: 800}}>
				{tagPic > 0.01 ? <span style={{fontSize: 50, transform: `scale(${tagPic})`}}>🏷️</span> : null}<span style={{fontSize: 30, color: colors.muted}}>{w(1)}</span><span style={{fontSize: 46, color: BLUE, marginLeft: 'auto'}}>{tag}</span>
			</div>
			{[['🐐', '12'], ['🐄', 'Bella'], ['🐐', '13']].slice(0, rows).map(([a, n], i) => <div key={i} style={{margin: '0 14px', height: 66, display: 'flex', alignItems: 'center', gap: 20, borderBottom: `3px solid ${colors.line}`, fontSize: 38, fontWeight: 800}}><span style={{fontSize: 46}}>{a}</span>{n}</div>)}
			<div style={{position: 'absolute', left: 14, right: 14, bottom: 14, height: 134, borderRadius: 22, background: GREEN, transform: `scale(${1 - push * 0.07})`, overflow: 'hidden', textAlign: 'center'}}>
				<div style={{display: 'flex', justifyContent: 'center', marginTop: -4}}><AddPicture w={230} h={100} r={0} /></div>
				<div style={{color: 'white', fontSize: 32, fontWeight: 900, marginTop: -8}}>{w(2)}</div>
			</div>
		</div>
	);
};

export const BeforeAfterPhone: React.FC<{x: number; y: number; p: number; before?: React.ReactNode; after?: React.ReactNode; o?: number}> = ({x, y, p, before, after, o}) => (
	<>
		<Phone x={x} y={y} o={o}>
			{before ?? <HerdBefore />}
			{p > 0.002 ? <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`}}>{after ?? <HerdAfter />}</div> : null}
		</Phone>
		{p > 0.01 && p < 0.99 ? (
			<div style={{position: 'absolute', left: x + 13 + 344 * p - 4, top: y - 6, width: 8, height: 642, background: ACC, zIndex: 20}}>
				<div style={{position: 'absolute', left: -30, top: 290, width: 68, height: 68, borderRadius: 34, background: ACC, color: 'white', fontSize: 38, fontWeight: 900, textAlign: 'center', lineHeight: '64px'}}>‹›</div>
			</div>
		) : null}
	</>
);

/* ---------- hook: the market ------------------------------------------------ */

const Stall: React.FC<{x: number; s: number; c: string; hot: boolean; children?: React.ReactNode}> = ({x, s, c, hot, children}) => (
	<Abs x={x} y={0} w={470} h={450} s={s} origin="50% 100%">
		<div style={{position: 'absolute', left: 26, top: 60, width: 14, height: 390, background: '#7C4A26'}} /><div style={{position: 'absolute', right: 26, top: 60, width: 14, height: 390, background: '#7C4A26'}} />
		<svg width={470} height={110} style={{position: 'absolute', left: 0, top: 10}}>{Array.from({length: 6}).map((_, i) => <path key={i} d={`M${i * 78.3},0 h78.3 v62 a39,36 0 0 1 -78.3,0 Z`} fill={i % 2 ? 'white' : c} stroke="#7C4A26" strokeWidth={3} />)}</svg>
		<div style={{position: 'absolute', left: 6, top: 316, width: 458, height: 134, background: '#A5673B', border: '6px solid #7C4A26', borderRadius: 12, boxSizing: 'border-box', boxShadow: hot ? '0 0 0 10px #F2B705' : 'none'}} />
		{children}
	</Abs>
);

const Market: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = hookCue(lessonJson, beats[0].dur);
	const tSign = cue('without reading');
	const tMeat = cue('You see the meat');
	const tHear = cue('You hear');
	const tRed = cue('You know the red');
	const tApp = cue('Good apps');
	const s = (at: number) => (f < at ? 0 : pop(f, fps, at));
	return (
		<div style={{position: 'relative', width: 1700, height: 460}}>
			<Stall x={40} s={s(4)} c="#C0392B" hot={f > tMeat && f < tHear}>
				<div style={{position: 'absolute', left: 125, top: 116, width: 220, height: 50, background: 'white', border: '4px solid #7C4A26', borderRadius: 8, textAlign: 'center', fontSize: 32, fontWeight: 800, lineHeight: '42px', filter: `blur(${5 * ease(f, tSign, tSign + 14)}px)`}}>BUTCHER</div>
				<div style={{position: 'absolute', left: 48, top: 226, fontSize: 96, lineHeight: 1, whiteSpace: 'nowrap', transform: `scale(${f > tMeat && f < tHear ? 1.08 + 0.04 * Math.sin(f / 4) : 1})`}}>🥩🍖🥩</div>
			</Stall>
			<Tag x={275} y={385} mid text="👀 see" size={52} s={s(tMeat)} />
			<Abs x={560} y={190} s={s(14)} style={{fontSize: 200, lineHeight: 1.1}}>🧔🏾</Abs>
			<SpeechWaves x={760} y={310} f={f} o={f > tHear && f < tApp ? 1 : 0} size={0.9} />
			<Tag x={660} y={434} mid text="👂 hear" size={52} s={s(tHear)} />
			<Stall x={890} s={s(8)} c={GREEN} hot={f > tRed && f < tApp}>
				<div style={{position: 'absolute', left: 135, top: 160}}>
					<svg width={200} height={190} viewBox="0 0 200 190" style={{overflow: 'visible'}}><g>{[[50, 44], [100, 30], [150, 44], [76, 58], [126, 58]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={27} fill="#E8432E" stroke="#9E2318" strokeWidth={3} />)}</g><path d="M10,62 H190 L166,184 H34 Z" fill="#D62718" stroke="#8E170C" strokeWidth={5} strokeLinejoin="round" /></svg>
				</div>
			</Stall>
			<Tag x={1125} y={385} mid text="🔴 = tomatoes" size={52} s={s(tRed)} />
			<Arrow x1={1380} y1={210} x2={1450} y2={210} p={ease(f, tApp, tApp + 12)} />
			<Phone x={1470} y={10} w={220} h={390} s={s(tApp)}>
				<div style={{padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 16}}>{['🐐', '🔊', '🟢'].map((e, i) => <div key={e} style={{height: 92, borderRadius: 18, background: ['#F6C98F', '#D5E2F4', '#DDF0E4'][i], fontSize: 62, textAlign: 'center', lineHeight: '88px', transform: `scale(${s(tApp + 8 + i * 6)})`}}>{e}</div>)}</div>
			</Phone>
		</div>
	);
};

/* ---------- before ----------------------------------------------------------- */

const Before: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-07/Before', 0, beats);
	const tW = cue('Small English');
	const tB = cue('Small buttons');
	const tG = cue('Can a grand');
	const tN = cue('Not easily');
	const s = (at: number) => (f < at ? 0 : pop(f, fps, at));
	const X = 560;
	const lean = f > tG ? Math.sin((f - tG) / 14) * 12 : 0;
	return (
		<>
			<Phone x={X} y={2} dy={(1 - pop(f, fps, 0)) * 100}><HerdBefore hotWords={f > tW ? 1 : 0} hotBtn={f > tB ? 1 : 0} /></Phone>
			<Tag x={20} y={170} text="tiny English words" size={46} s={s(tW)} color={colors.bad} />
			<Arrow x1={478} y1={170} x2={X + 20} y2={170} p={ease(f, tW + 4, tW + 16)} color={colors.bad} />
			<Tag x={90} y={346} text="thin buttons" size={46} s={s(tB)} color={colors.bad} />
			<Arrow x1={420} y1={346} x2={X + 20} y2={346} p={ease(f, tB + 4, tB + 16)} color={colors.bad} />
			<Abs x={1130 - lean} y={90} s={s(tG)} style={{fontSize: 330, lineHeight: 1.1}}>👵🏾</Abs>
			<Abs x={1030 - lean} y={300} s={s(tG + 10)} z={20} style={{fontSize: 170, lineHeight: 1, transform: 'scaleX(-1)'}}>🔍</Abs>
			<Abs x={1450} y={40} s={f < tN ? s(tG + 16) : 0} style={{fontSize: 150, fontWeight: 900, color: ACC, lineHeight: 1}}>?</Abs>
			<Tag x={1295} y={540} mid text="✗ not easy" color={colors.bad} size={68} s={s(tN)} />
			{f > tN ? <Abs x={1450} y={40} s={s(tN)} style={{fontSize: 150, lineHeight: 1}}>😣</Abs> : null}
		</>
	);
};

/* ---------- rules 1 and 2 ------------------------------------------------------ */

const StepCard: React.FC<{x: number; n: number; t: string; s: number; hot: boolean; children?: React.ReactNode}> = ({x, n, t, s, hot, children}) => (
	<Abs x={x} y={60} w={370} h={510} s={s} style={{background: 'white', borderRadius: 30, border: `6px solid ${hot ? ACC : colors.line}`, boxSizing: 'border-box', overflow: 'hidden'}}>
		{children}
		<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 96, background: hot ? '#F8E3CC' : '#F6F4EE', fontSize: 48, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18}}><span style={{color: ACC}}>{n}</span>{t}</div>
	</Abs>
);

const PicsAndButtons: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-07/PicsAndButtons', beat, beats);
	const s = (at: number) => (f < at ? 0 : pop(f, fps, at));
	if (beat === 0) {
		const tD = cue('Draw a simple');
		const tP = cue('photograph it');
		const tU = cue('upload it');
		const tI = cue('and set it');
		const d = ease(f, tD - 10, tP - 4);
		const flash = f > tP + 12 && f < tP + 20 ? 1 - (f - tP - 12) / 8 : 0;
		const up = ease(f, tU + 4, tU + 20);
		const fly = ease(f, tI + 2, tI + 24);
		const div = ease(f, tI + 26, tI + 50) * 0.62;
		const X = 1300;
		return (
			<>
				<StepCard x={0} n={1} t="draw" s={s(2)} hot={f < tP}>
					<PaperSheet x={24} y={60} w={310} h={250} rot={-2}><div style={{position: 'absolute', left: 25, top: 65}}><AddPicture w={260} h={118} p={d} r={6} /></div></PaperSheet>
				</StepCard>
				{f > tD - 10 && d < 1 ? <Pencil x={130 + 110 * d + Math.sin(f / 2) * 20} y={250 + Math.cos(f / 3) * 24} s={0.9} /> : null}
				<StepCard x={420} n={2} t="photograph" s={s(tP - 6)} hot={f >= tP - 6 && f < tU}>
					<div style={{position: 'absolute', left: 84, top: 26, width: 190, height: 350, borderRadius: 26, background: '#26302B', padding: 10, boxSizing: 'border-box'}}><div style={{height: '100%', borderRadius: 18, background: '#EFEBDD', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden'}}><AddPicture w={150} h={80} r={4} /><div style={{position: 'absolute', bottom: 12, width: 52, height: 52, borderRadius: 26, background: 'white', border: '6px solid #C0392B', boxSizing: 'border-box', transform: `scale(${1 - 0.2 * pushed(f, tP + 12)})`}} /><div style={{position: 'absolute', inset: 0, background: 'white', opacity: flash}} /></div></div>
				</StepCard>
				<StepCard x={840} n={3} t="upload" s={s(tU - 6)} hot={f >= tU - 6 && f < tI}>
					<div style={{background: '#DDE8CC', fontSize: 36, fontWeight: 800, padding: '10px 24px', color: '#2F4420'}}>Media</div>
					<div style={{margin: '30px 24px', height: 160, borderRadius: 14, border: '4px dashed #8DB05F', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{transform: `translateY(${(1 - up) * -110}px)`, opacity: up}}><AddPicture w={210} h={96} /></div></div>
					<div style={{textAlign: 'center', fontSize: 38, fontWeight: 800, opacity: up}}>goat.png ✓</div>
				</StepCard>
				<Arrow x1={378} y1={300} x2={414} y2={300} p={ease(f, tP - 6, tP + 4)} w={8} /><Arrow x1={798} y1={300} x2={834} y2={300} p={ease(f, tU - 6, tU + 4)} w={8} />
				<Abs x={0} y={0} o={f < tI - 10 ? 0.45 : 1}><BeforeAfterPhone x={X} y={2} p={div} before={<><HerdBefore />{fly >= 1 ? <div style={{position: 'absolute', left: 14, right: 14, bottom: 14, height: 134, borderRadius: 22, background: GREEN, display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden'}}><AddPicture w={300} h={130} /></div> : null}</>} /></Abs>
				{fly > 0 && fly < 1 ? <div style={{position: 'absolute', left: lerp(920, X + 34, fly), top: lerp(210, 480, fly) - Math.sin(fly * Math.PI) * 60, transform: `scale(${lerp(0.7, 1, fly)})`, transformOrigin: '0 0', zIndex: 30}}><AddPicture w={300} h={130} /></div> : null}
				<Tag x={985} y={604} mid text="button → Image = goat.png" size={42} color={BLUE} s={s(tI)} />
			</>
		);
	}
	const tF = cue('Fill parent');
	const tH = cue('eighty pixels');
	const tS = cue('font size');
	const tB = cue('At the bottom');
	const w = lerp(120, 316, ease(f, tF, tF + 14));
	const h = lerp(36, 96, ease(f, tH, tH + 14));
	const fs = lerp(16, 40, ease(f, tS, tS + 14));
	const down = ease(f, tB, tB + 20);
	const X = 760;
	const by = lerp(260, 456, down);
	const rows: [string, React.ReactNode, number, number][] = [['Width', 'Fill parent', tF, tH], ['Height', <span key="h"><b style={{color: BLUE}}>80</b> pixels</span>, tH, tS], ['FontSize', <b key="f" style={{color: BLUE}}>24</b>, tS, tB]];
	return (
		<>
			<Abs x={0} y={30} w={620} h={560} style={{background: 'white', borderRadius: 26, border: '5px solid #C9D3BC', boxSizing: 'border-box', overflow: 'hidden'}}>
				<div style={{background: '#DDE8CC', fontSize: 40, fontWeight: 800, padding: '10px 28px', color: '#2F4420', display: 'flex', gap: 16, alignItems: 'center'}}>Properties · <PartIcon type="Button" size={34} />ButtonAdd</div>
				{rows.map(([n, v, a, b]) => (
					<div key={n} style={{padding: '18px 28px 0'}}>
						<div style={{fontSize: 38, fontWeight: 700, color: colors.muted}}>{n}</div>
						<div style={{height: 76, borderRadius: 12, border: `4px solid ${f > a && f < b ? '#F2B705' : '#9A9F98'}`, boxShadow: f > a && f < b ? '0 0 0 7px rgba(242,183,5,0.5)' : 'none', fontSize: 48, fontWeight: 700, padding: '0 22px', lineHeight: '66px'}}>{f > a ? v : <span style={{color: '#9A9486'}}>{n === 'FontSize' ? '14.0' : 'Automatic'}</span>}</div>
					</div>
				))}
			</Abs>
			<Phone x={X} y={2} bar="#5E7C3E">
				<AppBar title="My Herd Book" color="#6E8F4B" />
				{[['🐐', '12'], ['🐄', 'Bella']].map(([a, n], i) => <div key={i} style={{margin: '0 14px', height: 74, display: 'flex', alignItems: 'center', gap: 20, borderBottom: `3px solid ${colors.line}`, fontSize: 40, fontWeight: 800}}><span style={{fontSize: 50}}>{a}</span>{n}</div>)}
				<div style={{position: 'absolute', left: 14, top: by, width: w, height: h, background: GREEN, borderRadius: 16, color: 'white', fontSize: fs, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12}}>+ ADD</div>
			</Phone>
			{f > tH + 4 ? (
				<>
					<svg width={1} height={1} style={{position: 'absolute', left: X + 390, top: 47 + by, overflow: 'visible'}}><path d={`M0,2 H34 M17,2 V${h - 2} M0,${h - 2} H34`} stroke={BLUE} strokeWidth={8} fill="none" strokeLinecap="round" /></svg>
					<Abs x={X + 444} y={47 + by + h / 2 - 42} s={s(tH + 4)} origin="left center" style={{fontSize: 72, fontWeight: 900, color: BLUE, lineHeight: '84px', whiteSpace: 'nowrap'}}>80</Abs>
				</>
			) : null}
			{down > 0 ? (
				<svg width={1} height={1} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: down, zIndex: 12}}>
					<path d={`M${X + 330},636 A300,300 0 0 0 ${X + 30},400`} fill="none" stroke="#F2B705" strokeWidth={9} strokeDasharray="4 20" strokeLinecap="round" />
					<g transform={`translate(${lerp(1420, 1058, down)},${lerp(640, 552, down)}) rotate(-42)`}><path d="M-44,120 V0 Q-44,-52 0,-52 Q44,-52 44,0 V120" fill="rgba(141,85,54,0.72)" stroke="#6B3F27" strokeWidth={6} /><path d="M-24,12 V-12 Q-24,-36 0,-36 Q24,-36 24,-12 V12 Q0,26 -24,12 Z" fill="#F3CDB5" stroke="#6B3F27" strokeWidth={4} /></g>
				</svg>
			) : null}
			<Tag x={1230} y={230} text="👍 thumb reaches" size={46} color={colors.good} s={s(tB + 14)} />
		</>
	);
};

/* ---------- rules 3 and 4 --------------------------------------------------------- */

const ColourTalk: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-07/ColourTalk', beat, beats);
	const s = (at: number) => (f < at ? 0 : pop(f, fps, at));
	if (beat === 0) {
		const tN = cue('but never');
		const tP = cue('Some people');
		const tS = cue('Save is');
		const tD = cue('Delete is');
		const panel = (x: number, at: number, title: string, a: string, b: string) => (
			<Abs x={x} y={0} w={820} h={620} o={appear(f, at, 10)} style={{background: 'white', borderRadius: 34, border: `6px solid ${colors.line}`, boxSizing: 'border-box'}}>
				<div style={{textAlign: 'center', fontSize: 48, fontWeight: 800, marginTop: 20}}>{title}</div>
				{([[a, '✓', 'Save', tS], [b, '✗', 'Delete', tD]] as [string, string, string, number][]).map(([c, m, t, at2], i) => (
					<div key={t} style={{position: 'absolute', left: 50, right: 50, top: 124 + i * 236, height: 200, borderRadius: 34, background: c, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 44, color: 'white', boxShadow: '0 10px 0 rgba(0,0,0,0.14)'}}>
						{f >= at2 ? <><span style={{fontSize: 170, fontWeight: 900, lineHeight: 1, transform: `scale(${pop(f, fps, at2)})`}}>{m}</span><span style={{fontSize: 74, fontWeight: 800, opacity: appear(f, at2 + 4, 8)}}>{t}</span></> : null}
					</div>
				))}
			</Abs>
		);
		return (
			<>
				{panel(0, 0, '👁️ Most people see', GREEN, colors.bad)}
				{panel(880, tP, '👁️ Some people see', '#857A45', '#786B3B')}
				{f < tP ? <Abs x={880} y={150} w={820} o={appear(f, tN, 10)} style={{textAlign: 'center', fontSize: 72, fontWeight: 900, lineHeight: 1.3}}>Colour alone?<div style={{color: colors.bad, fontSize: 150}}>✗</div></Abs> : null}
				{f > tP + 14 && f < tS + 4 ? <><Abs x={1210} y={150} w={160} s={s(tP + 14)} z={9} style={{fontSize: 140, fontWeight: 900, textAlign: 'center', color: 'white', lineHeight: 1}}>?</Abs><Abs x={1210} y={390} w={160} s={s(tP + 18)} z={9} style={{fontSize: 140, fontWeight: 900, textAlign: 'center', color: 'white', lineHeight: 1}}>?</Abs></> : null}
			</>
		);
	}
	const tU = cue('Use Text');
	const tA = cue('After saving');
	const tS = cue('Saved.');
	const X = 1325;
	const at = (speak: boolean) => [{x: 24, y: 20, b: herdAdd({speak})}];
	const steps: AStep[] = [{at: -90, len: 1, blocks: at(false)}, {at: tU - 6, len: 26, blocks: at(true), from: {x: 560, y: 830}}];
	const tap = Math.max(tU + 30, tA + 2);
	const saved = f > tap + 6;
	return (
		<>
			<Workspace x={0} y={0} w={1290} h={636} py={-232}><AiBlocks f={f} steps={steps} fs={26} glow={{sp: f > tU + 20 ? 0.6 + 0.3 * Math.sin(f / 4) : 0}} /></Workspace>
			<Phone x={X} y={2} bar="#5E7C3E">
				<HerdScreen tag="12" age="2" rows={saved ? HERD.slice(0, 1) : []} push={pushed(f, tap)} />
				<PToast text="Saved ✓" s={f > tS - 4 ? pop(f, fps, tS - 4) : 0} />
			</Phone>
			{f > tU + 16 ? <Tap x={X + 185} y={HY.add + 6} f={f} at={tap} o={appear(f, tU + 16, 8) * (1 - appear(f, tS - 4, 8))} size={110} /> : null}
			{f > tS - 4 ? (
				<>
					<Abs x={985} y={230} w={298} h={136} s={s(tS - 4)} z={20} origin="100% 100%" style={{background: 'white', border: `8px solid ${ACC}`, borderRadius: 40, boxSizing: 'border-box', textAlign: 'center', fontSize: 56, fontWeight: 900, lineHeight: '118px', whiteSpace: 'nowrap'}}>🔊 Saved</Abs>
					<svg width={1} height={1} style={{position: 'absolute', left: 1322, top: 298, overflow: 'visible', zIndex: 21, transform: 'scaleX(-1)'}}><g>{[0, 1].map((i) => <path key={i} d={`M${10 + i * 18},${-24 - i * 16} Q${26 + i * 24},0 ${10 + i * 18},${24 + i * 16}`} fill="none" stroke={ACC} strokeWidth={9} strokeLinecap="round" opacity={0.4 + 0.6 * (Math.floor(f / 6) % 2 === i ? 1 : 0)} />)}</g></svg>
				</>
			) : null}
		</>
	);
};

/* ---------- rule 5 ------------------------------------------------------------------- */

const OurLanguage: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-07/OurLanguage', 0, beats);
	const tL = cue('Our language');
	const tV = cue("If the phone's");
	const tR = cue('record your');
	const tP = cue('and play it');
	const s = (at: number) => (f < at ? 0 : pop(f, fps, at));
	const flip = (i: number) => ease(f, tL + 4 + i * 11, tL + 14 + i * 11);
	const lang = WORDS.reduce((n, _, i) => n + flip(i), 0) / WORDS.length;
	const rec = f > tR && f < tP;
	const wave = Math.floor(ease(f, tR + 4, tP - 6) * 22);
	const playing = f > tP + 34;
	return (
		<>
			<Phone x={20} y={2} bar="#5E7C3E"><HerdAfter lang={lang} /></Phone>
			<Abs x={440} y={4} w={620} h={626} s={s(2)} style={{background: 'white', borderRadius: 30, border: `5px solid ${colors.line}`, boxSizing: 'border-box'}}>
				<div style={{fontSize: 42, fontWeight: 800, padding: '18px 30px 0', color: ACC}}>English → our language</div>
				{WORDS.map(([a, b], i) => (
					<div key={a} style={{margin: '20px 24px 0', height: 104, borderRadius: 20, background: '#F6F4EE', padding: '6px 24px', boxSizing: 'border-box', whiteSpace: 'nowrap'}}>
						<div style={{fontSize: 34, color: colors.muted, fontWeight: 600, lineHeight: '40px'}}>{a}</div>
						<div style={{fontSize: 46, fontWeight: 900, lineHeight: '50px', opacity: flip(i), color: colors.good}}>{b}</div>
					</div>
				))}
				<div style={{textAlign: 'center', fontSize: 34, color: colors.muted, marginTop: 14}}>(example: Swahili)</div>
			</Abs>
			{f > tV && f < tR + 4 ? (
				<Abs x={1120} y={120} w={560} s={s(tV)} style={{textAlign: 'center'}}>
					<div style={{fontSize: 190, lineHeight: 1.1}}>🤖</div>
					<div style={{fontSize: 50, fontWeight: 800, background: 'white', border: `6px solid ${colors.bad}`, borderRadius: 30, padding: '14px 10px', color: colors.bad}}>“Ime… hi… fa…?” ✗</div>
				</Abs>
			) : null}
			{f > tR ? (
				<Abs x={1100} y={4} w={600} h={626} s={s(tR)} style={{background: 'white', borderRadius: 30, border: `5px solid ${ACC}`, boxSizing: 'border-box'}}>
					<div style={{position: 'absolute', left: 30, top: 24, fontSize: 130, lineHeight: 1.1}}>🎤</div>
					{rec ? <div style={{position: 'absolute', left: 190, top: 34, fontSize: 42, fontWeight: 900, color: colors.bad, opacity: Math.floor(f / 8) % 2 ? 1 : 0.35}}>● REC</div> : null}
					<svg width={380} height={110} style={{position: 'absolute', left: 190, top: 90}}>{Array.from({length: 22}).map((_, i) => { const hh = 16 + 74 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)); return <rect key={i} x={i * 17} y={55 - hh / 2} width={10} height={hh} rx={5} fill={i < wave ? ACC : colors.line} />; })}</svg>
					<Abs x={40} y={216} w={510} s={s(tP - 6)} style={{border: `5px solid ${ACC}`, borderRadius: 18, fontSize: 44, fontWeight: 800, textAlign: 'center', padding: '8px 0', boxSizing: 'border-box'}}>🎵 saved.mp3</Abs>
					<Arrow x1={295} y1={304} x2={295} y2={352} p={ease(f, tP, tP + 10)} w={9} />
					<Abs x={40} y={366} w={510} s={s(tP + 6)} style={{fontSize: 38, fontWeight: 700, background: '#EEF4E3', borderRadius: 16, padding: '12px 20px', boxSizing: 'border-box', whiteSpace: 'nowrap'}}><b>Sound1</b> · Source: <span style={{color: ACC}}>saved.mp3</span></Abs>
					{f > tP + 16 ? <div style={{position: 'absolute', left: 90, top: 494, transform: `scale(${s(tP + 16)})`, transformOrigin: '30% 50%'}}><AiProgram blocks={[{x: 0, y: 0, b: B.call('p', 'Sound1', 'Play')}]} fs={42} /></div> : null}
				</Abs>
			) : null}
			{playing ? <><PlayBubble s={s(tP + 34)} /><SpeechWaves x={330} y={330} f={f} size={0.6} /></> : null}
		</>
	);
};
const PlayBubble: React.FC<{s: number}> = ({s}) => <Tag x={205} y={330} mid text="Imehifadhiwa" color={colors.good} size={42} s={s} />;

/* ---------- after, and the real user --------------------------------------------------- */

const AfterTest: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-07/AfterTest', beat, beats);
	const s = (at: number) => (f < at ? 0 : pop(f, fps, at));
	if (beat === 0) {
		const tF = cue('Faster for');
		const tN = cue('not only');
		const p = ease(f, 6, Math.max(24, tF - 4));
		return (
			<>
				<BeforeAfterPhone x={240} y={2} p={p} after={<HerdAfter lang="sw" rows={2} />} />
				<Tag x={110} y={60} mid text="Before" color={colors.muted} size={46} s={p < 0.98 ? 1 : 0} />
				<Tag x={110} y={60} mid text="After ✓" color={colors.good} size={46} s={p >= 0.98 ? s(tF - 4) : 0} />
				{(['👵🏾', '👩🏾‍🌾', '👨🏿‍🎓'] as string[]).map((e, i) => (
					<Abs key={e} x={760 + i * 310} y={90} w={280} s={s(i === 0 ? tF - 10 : tN - 14 + i * 9)} style={{textAlign: 'center'}}>
						<div style={{fontSize: 210, lineHeight: 1.15}}>{e}</div><div style={{fontSize: 100, lineHeight: 1.1}}>{i === 0 ? '😀' : '👍🏾'}</div>
					</Abs>
				))}
				<Tag x={1210} y={530} mid text="⚡ faster for everyone" color={colors.good} size={64} s={s(tF)} />
			</>
		);
	}
	const tSay = cue('Say only');
	const tAdd = cue('please add');
	const tH = cue('Do not help');
	const tP = cue('Do not point');
	const tW = cue('Watch where');
	const tSt = cue('they stop');
	const tFix = cue('Then fix');
	const fixed = f > tFix + 6;
	const X = lerp(1050, 640, ease(f, 14, 60));
	const rules: [string, number, string, string][] = [['Help', tH, '✗', colors.bad], ['Point', tP, '✗', colors.bad], ['Watch', tW, '👀', colors.good]];
	const thumb = f < tW ? HY.spinner - 20 : HY.age - 20;
	return (
		<>
			<Abs x={60} y={190} s={s(2)} style={{fontSize: 330, lineHeight: 1.15}}>👩🏾‍🌾</Abs>
			<Tag x={225} y={590} mid text="real user" color={colors.muted} size={46} s={s(8)} />
			<Abs x={430} y={150} s={f > tSt && !fixed ? s(tSt) : 0} style={{fontSize: 130, lineHeight: 1}}>🤔</Abs>
			<Abs x={430} y={150} s={fixed ? s(tFix + 16) : 0} style={{fontSize: 130, lineHeight: 1}}>😀</Abs>
			<Phone x={X} y={2} bar="#5E7C3E" dy={(1 - pop(f, fps, 0)) * 90}><HerdAfter lang="sw" rows={1} tag={fixed ? '12' : ''} tagPic={fixed ? pop(f, fps, tFix + 6) : 0} tagHot={f > tSt ? 1 : 0} /></Phone>
			{f > tH - 10 && f < tSt + 8 ? <Tap x={X + (f < tW ? 80 : 190)} y={thumb} f={f} at={[tH]} size={110} o={appear(f, tH - 10, 10) * (1 - appear(f, tSt, 8))} /> : null}
			<Sticky x={X + 38} y={352} w={294} h={104} size={48} text="Stopped here" s={f > tSt && !fixed ? s(tSt) : 0} />
			<Tag x={X + 185} y={400} mid text="🔧 fix: a picture" color={colors.good} size={40} s={s(tFix + 10)} />
			<Abs x={1420} y={210} s={s(12)} style={{fontSize: 300, lineHeight: 1.15}}>🧍🏿</Abs>
			<Tag x={1575} y={590} mid text="maker" color={colors.muted} size={46} s={s(14)} />
			{f > tSay && f < tH ? (
				<Abs x={1060} y={30} w={620} s={s(tSay)} origin="90% 100%" style={{background: 'white', border: `6px solid ${ACC}`, borderRadius: 40, fontSize: 52, fontWeight: 800, textAlign: 'center', padding: '20px 10px', boxSizing: 'border-box'}}>“Please add one {f > tAdd ? '🐐' : 'goat'}.”</Abs>
			) : null}
			{rules.map(([t, at, m, c], i) => (
				<Abs key={t} x={1060} y={40 + i * 140} w={390} h={116} s={s(at)} style={{background: 'white', border: `6px solid ${c}`, borderRadius: 26, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px', fontSize: 56, fontWeight: 800}}><span style={{color: c, fontWeight: 900, fontSize: 66}}>{m}</span>{t}</Abs>
			))}
		</>
	);
};

/* ---------- try it ------------------------------------------------------------------------ */

const TryRules: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cd = tryCountdown(lessonJson, beats[0].dur);
	const items: [React.ReactNode, string][] = [['🖼️', 'picture'], ['👍🏾', 'big button'], [<span key="c" style={{color: GREEN, fontWeight: 900}}>✓<span style={{color: colors.bad}}>✗</span></span>, 'colour +'], ['🔊', 'it talks'], ['💬', 'language']];
	const on = f < 40 ? -1 : f < cd.from ? Math.floor((f - 40) / 22) % 5 : 3;
	return (
		<div style={{position: 'relative', height: 300}}>
			{items.map(([e, t], i) => (
				<Abs key={t} x={i * 200} y={20} w={184} h={240} s={pop(f, fps, 24 + i * 7) * (on === i ? 1.05 : 1)} style={{background: on === i ? '#F8E3CC' : 'white', border: `6px solid ${on === i ? ACC : colors.line}`, borderRadius: 28, boxSizing: 'border-box', textAlign: 'center'}}>
					<div style={{fontSize: 92, lineHeight: '150px', whiteSpace: 'nowrap'}}>{e}</div><div style={{fontSize: 34, fontWeight: 800, whiteSpace: 'nowrap'}}>{t}</div>
				</Abs>
			))}
		</div>
	);
};

export const visuals: Record<string, Visual> = {Market, Before, PicsAndButtons, ColourTalk, OurLanguage, AfterTest, TryRules};
