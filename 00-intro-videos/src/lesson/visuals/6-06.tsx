import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, pop} from '../../theme';
import type {Visual} from '../registry';
import {Dialog, Menu, menuRowY} from './1-13';

import {Sack} from './5-01';
import {Abs, AppBar, AppIcon, APPS, Arrow, BLUE, HomeGrid, PHONE_UI as UI, Phone, PToast, Tag, Tap, clamp, cueClock, ease, hookCue, lerp, pushed, typed} from './6-01';
import type {AppIconT} from './6-01';
import {Pencil} from './6-02';
import {AI, FakeQR, Mouse, MENU_S} from './6-03';
import {UsbStick} from './6-04';
import {HERD, HY, HerdDesigner, HerdScreen, Restarting} from './6-05';
import lessonJson from '../../lessons/6-06.json';

/* Exports for other lessons: <Laptop>, <HandPump>, <BluetoothMark>, <SwitchUI>, HERD_ICON, HERD_HOME. */

export const HERD_ICON: AppIconT = {icon: '🐐', name: 'Herd Book', color: '#F6C98F'};
export const HERD_HOME: AppIconT[] = [HERD_ICON, ...APPS];
const APK = 'LivestockRegister.apk';

/** Laptop; children fill the screen (w - 28 wide). Lid closes as shut goes 0..1. */
export const Laptop: React.FC<{x: number; y: number; w?: number; h?: number; shut?: number; s?: number; children?: React.ReactNode}> = ({x, y, w = 420, h = 270, shut = 0, s = 1, children}) => (
	<Abs x={x} y={y} w={w} s={s} z={4}>
		<div style={{height: h, background: '#26302B', borderRadius: 18, padding: 14, boxSizing: 'border-box', transform: `scaleY(${1 - shut * 0.95})`, transformOrigin: 'bottom'}}>
			<div style={{position: 'relative', height: '100%', background: '#F4F7EF', borderRadius: 6, overflow: 'hidden', fontFamily: UI}}>{children}</div>
		</div>
		<div style={{height: 26, margin: '0 -24px', background: '#8D958F', borderRadius: '0 0 20px 20px'}} />
	</Abs>
);
const MiniAI: React.FC = () => (
	<>
		<div style={{height: 34, background: '#8DB05F', fontSize: 22, fontWeight: 900, padding: '2px 12px'}}>🐝 App Inventor</div>
		<div style={{display: 'flex', height: 240}}>{['#E8F0DC', '#FFFFFF', '#E8F0DC'].map((c, i) => <div key={i} style={{flex: i === 1 ? 2 : 1, background: c, borderRight: '2px solid #C9D3BC', display: 'flex', justifyContent: 'center'}}>{i === 1 ? <div style={{width: 90, height: 160, marginTop: 14, border: '6px solid #3A453F', borderRadius: 12, fontSize: 48, textAlign: 'center', lineHeight: '140px'}}>🐐</div> : null}</div>)}</div>
	</>
);

export const HandPump: React.FC<{x: number; y: number; k?: number; water?: number; f: number}> = ({x, y, k = 0, water = 0, f}) => (
	<svg width={420} height={450} viewBox="0 0 420 450" style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
		<path d="M20,440 Q210,404 400,440 V450 H20 Z" fill="#B98A55" />
		<rect x={110} y={396} width={200} height={34} rx={8} fill="#B9B4AC" stroke="#8C867B" strokeWidth={4} />
		<rect x={178} y={150} width={64} height={248} fill="#2C7BB6" stroke="#1D5784" strokeWidth={5} />
		<rect x={160} y={110} width={100} height={64} rx={12} fill="#2C7BB6" stroke="#1D5784" strokeWidth={5} />
		<path d="M242,206 h70 q22,0 22,22 v22" fill="none" stroke="#1D5784" strokeWidth={36} />
		<path d="M242,206 h70 q22,0 22,22 v22" fill="none" stroke="#2C7BB6" strokeWidth={26} />
		<g transform={`rotate(${lerp(-24, 14, k)} 210 116)`}><path d="M210,116 L40,96" stroke="#4B4F55" strokeWidth={20} strokeLinecap="round" /></g>
		<circle cx={210} cy={116} r={13} fill="#D9DEE2" stroke="#4B4F55" strokeWidth={4} />
		{water > 0.01 ? <path d={`M334,256 V${lerp(256, 396, water)}`} stroke="#5BB7E8" strokeWidth={22} strokeLinecap="round" strokeDasharray="30 6" strokeDashoffset={-f * 6} /> : null}
	</svg>
);

/* ---------- hook ----------------------------------------------------------- */

const Borehole: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = hookCue(lessonJson, beats[0].dur);
	const tV = cue('does the village');
	const tNo = cue('No.');
	const tC = cue('Is the water');
	const tP = cue('Does the pump');
	const tA = cue('Apps are');
	const tT = cue('We test');
	const tS = cue('then we share');
	const s = (at: number) => (f < at ? 0 : pop(f, fps, at));
	const pumping = f > tP && f < tA + 10;
	const row = (y: number, at: number, ok: number, t: string) => (
		<Abs x={1080} y={y} s={s(at)} origin="left center" style={{fontSize: 54, fontWeight: 800, whiteSpace: 'nowrap', display: 'flex', gap: 22, alignItems: 'center'}}>
			<span style={{width: 66, height: 66, borderRadius: 16, border: `6px solid ${f > ok ? colors.good : '#B5AE9F'}`, background: f > ok ? colors.good : 'white', color: 'white', lineHeight: '54px', textAlign: 'center', boxSizing: 'border-box'}}>{f > ok ? '✓' : ''}</span>{t}
		</Abs>
	);
	return (
		<div style={{position: 'relative', width: 1700, height: 460}}>
			<HandPump x={90} y={0} f={f} k={pumping ? 0.5 - 0.5 * Math.cos((f - tP) / 4) : 0} water={pumping ? 1 : 0} />
			{['👩🏾', '👦🏿', '👵🏾'].map((p, i) => <Abs key={i} x={530 + i * 110} y={lerp(230, 210, s(tV))} s={s(tV + i * 5)} style={{fontSize: 110, lineHeight: 1.1}}>{p}</Abs>)}
			<Tag x={690} y={400} mid text="✋ Wait: test first" color={colors.bad} size={48} s={s(tNo)} />
			{f > tC - 10 && f < tA ? (
				<Abs x={760} y={-10} s={s(tC - 10)}>
					<svg width={120} height={200} viewBox="0 0 120 200"><path d="M42,8 H78 V50 Q106,70 106,100 V176 Q106,192 90,192 H30 Q14,192 14,176 V100 Q14,70 42,50 Z" fill="white" stroke="#5B6660" strokeWidth={6} /><path d={`M17,${lerp(186, 104, ease(f, tC - 4, tC + 22))} H103 V176 Q103,189 90,189 H30 Q17,189 17,176 Z`} fill="#8FD0F0" /><rect x={38} y={2} width={44} height={18} rx={5} fill="#2C7BB6" /></svg>
				</Abs>
			) : null}
			{f < tA ? <>{row(110, tC, tC + 26, 'Clean water?')}{row(230, tP, tP + 28, 'Pump works?')}</> : null}
			{f >= tA ? (
				<>
					<Abs x={1050} y={90} s={s(tA)} style={{fontSize: 240, lineHeight: 1}}>📱</Abs>
					<Tag x={1170} y={390} mid text="1. test ✓" color={colors.good} size={56} s={s(tT)} />
					<Arrow x1={1310} y1={210} x2={1420} y2={210} p={ease(f, tS, tS + 14)} w={14} />
					{[0, 1, 2].map((i) => <Abs key={i} x={1450} y={10 + i * 125} s={s(tS + 8 + i * 5)} style={{fontSize: 105, lineHeight: 1}}>📱</Abs>)}
					<Tag x={1500} y={430} mid text="2. share" size={56} s={s(tS)} />
				</>
			) : null}
		</div>
	);
};

/* ---------- 1. bug hunt ------------------------------------------------------ */

const BugHunt: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-06/BugHunt', 0, beats);
	const tBug = cue('is a bug');
	const tTry = cue('Try to break');
	const tP = cue('Press ADD') + 2;
	const tFix = tP + 40;
	const tR = cue('Restart') + 2;
	const tCheck = cue('check your');
	const tStill = cue('are still');
	const X = 1270;
	const blank = 'Goat |  | age ';
	const stage = f < tP ? 0 : f < tFix ? 1 : 2;
	const rows = stage === 1 ? [blank] : f > tFix + 14 ? HERD : [];
	const restart = f > tR && f < tR + 26;
	const items: [string, number, number][] = [['ADD with empty boxes', tP + 4, tFix], ['Add 3 animals', 1e9, tFix + 16], ['Restart: still there?', 1e9, tStill], ['A friend tries it alone', 1e9, tStill + 18]];
	const cur = f < tFix + 6 ? 0 : f < tR ? 1 : f < tStill + 10 ? 2 : 3;
	const intro = f < tTry;
	return (
		<>
			<Abs x={0} y={10} w={1130} h={620} style={{background: 'white', borderRadius: 34, border: `5px solid ${colors.line}`, boxSizing: 'border-box'}}>
				<div style={{fontSize: 54, fontWeight: 900, padding: '20px 40px 0'}}>📋 Test checklist</div>
				{items.map(([t, bug, ok], i) => {
					const good = f > ok;
					const bad = f > bug && !good;
					return (
						<div key={t} style={{position: 'absolute', left: 30, right: 30, top: 118 + i * 120, height: 104, borderRadius: 22, background: !intro && cur === i ? '#F8E3CC' : '#F6F4EE', display: 'flex', alignItems: 'center', gap: 28, padding: '0 28px', fontSize: 52, fontWeight: 700, opacity: appear(f, 4 + i * 6, 10)}}>
							<span style={{width: 70, height: 70, borderRadius: 16, boxSizing: 'border-box', border: `6px solid ${good ? colors.good : bad ? colors.bad : '#B5AE9F'}`, background: good ? colors.good : 'white', color: 'white', fontSize: 52, lineHeight: '56px', textAlign: 'center', transform: `scale(${good ? pop(f, fps, ok) : 1})`}}>{good ? '✓' : ''}</span>
							{t}
							{bad ? <span style={{marginLeft: 'auto', fontSize: 72, transform: `rotate(${Math.sin(f / 2) * 12}deg)`}}>🐛</span> : null}
							{i === 0 && good ? <span style={{marginLeft: 'auto', fontSize: 42, fontWeight: 800, color: colors.good}}>🔧 fixed</span> : null}
						</div>
					);
				})}
			</Abs>
			<Phone x={X} y={2} bar="#5E7C3E">
				<HerdScreen rows={rows} push={pushed(f, tP)} tag={f > tFix + 14 ? '13' : ''} age={f > tFix + 14 ? '1' : ''} glow={{list: stage === 1 || f > tCheck ? 0.9 : 0}} />
				<PToast text="Please type the tag or name" color="#3A4146" s={f > tFix && f < tFix + 22 ? pop(f, fps, tFix) : 0} />
				<Restarting f={f} o={restart ? 1 : 0} />
			</Phone>
			{f > tTry && f < tFix + 6 ? <Tap x={X + 185} y={HY.add + 6} f={f} at={tP} size={120} o={appear(f, tTry, 10) * (1 - appear(f, tP + 10, 6))} /> : null}
			<Tag x={X + 185} y={560} mid text="🐛 blank animal!" color={colors.bad} size={44} s={stage === 1 ? pop(f, fps, tP + 6) : 0} />
			{intro ? (
				<Abs x={330} y={170} w={760} h={300} s={f < tBug - 8 ? 0 : pop(f, fps, tBug - 8)} z={30} style={{background: 'white', border: `8px solid ${colors.bad}`, borderRadius: 40, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 34, fontSize: 64, fontWeight: 900, boxShadow: '0 18px 40px rgba(0,0,0,0.25)'}}>
					<span style={{fontSize: 170, transform: `rotate(${Math.sin(f / 3) * 10}deg)`}}>🐛</span><span>bug =<br />a mistake</span>
				</Abs>
			) : null}
		</>
	);
};

/* ---------- 2. practice and harvest ------------------------------------------- */

const PracticeHarvest: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-06/PracticeHarvest', 0, beats);
	const tRun = cue('the app runs');
	const tOnly = cue('only while');
	const tApk = cue('The A P K');
	const tPack = cue('the app packed');
	const tMz = cue('like maize');
	const shut = ease(f, tOnly + 10, tOnly + 24);
	const off = shut > 0.6;
	const pack = ease(f, tPack, tPack + 24);
	const s = (at: number) => (f < at ? 0 : pop(f, fps, at));
	const card = (x: number, o: number, hot: boolean, bg: string) => <Abs x={x} y={0} w={830} h={636} o={o} style={{background: bg, borderRadius: 34, border: `6px solid ${hot ? '#C86B1A' : colors.line}`, boxSizing: 'border-box', overflow: 'hidden'}} />;
	return (
		<>
			{card(0, 1, f < tApk, '#CDE6B8')}
			<svg width={830} height={636} style={{position: 'absolute', left: 0, top: 0}}><g fill="none" stroke="white" strokeWidth={7} opacity={0.75}><path d="M415,90 V620" /><circle cx={415} cy={360} r={110} /><path d="M10,240 h110 v240 h-110 M820,240 h-110 v240 h110" /></g></svg>
			<Abs x={0} y={18} w={830} style={{textAlign: 'center', fontSize: 54, fontWeight: 900}}>⚽ Companion = practice</Abs>
			<Laptop x={60} y={210} w={360} h={250} shut={shut}><MiniAI /></Laptop>
			<Phone x={560} y={120} w={220} h={390} bar={off ? undefined : '#5E7C3E'}>
				{off ? <div style={{position: 'absolute', left: 0, right: 0, top: -32, bottom: 0, background: '#0F1412', color: 'white', textAlign: 'center', fontSize: 100, lineHeight: '360px'}}>🚫</div> : (
					<><div style={{background: '#6E8F4B', color: 'white', fontSize: 26, fontWeight: 800, padding: '6px 12px', whiteSpace: 'nowrap'}}>My Herd Book</div><div style={{fontSize: 100, textAlign: 'center', marginTop: 24}}>🐐</div><div style={{height: 48, margin: '14px 16px', borderRadius: 10, background: colors.good, color: 'white', textAlign: 'center', fontSize: 28, fontWeight: 900, lineHeight: '48px'}}>ADD</div></>
				)}
			</Phone>
			{!off ? <svg width={1} height={1} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', zIndex: 9}}><path d="M436,320 H546" stroke={BLUE} strokeWidth={14} strokeLinecap="round" strokeDasharray="3 25" strokeDashoffset={-f} /></svg> : null}
			<Tag x={415} y={574} mid text={off ? '✗ laptop off: app stops' : '✓ laptop connected: app runs'} color={off ? colors.bad : colors.good} size={44} s={f < tRun ? 0 : off ? pop(f, fps, tOnly + 20) : pop(f, fps, tRun)} />
			{card(870, 0.35 + 0.65 * appear(f, tApk, 10), f >= tApk, '#FBEFC9')}
			{f >= tApk - 2 ? (
				<>
					<Abs x={870} y={18} w={830} o={appear(f, tApk, 10)} style={{textAlign: 'center', fontSize: 54, fontWeight: 900}}>🌽 APK = the harvest</Abs>
					<Abs x={950} y={196} s={s(tApk + 6) * (1 + 0.05 * Math.sin(Math.PI * interpolate(f, [tPack + 22, tPack + 36], [0, 1], clamp)))}><Sack w={310} label="APK" size={70} lo={pack} /></Abs>
					{pack < 1 ? <div style={{position: 'absolute', left: lerp(1360, 1035, pack), top: lerp(260, 230, pack) - Math.sin(pack * Math.PI) * 130, transform: `scale(${s(tApk + 12) * lerp(1, 0.55, pack)})`, zIndex: 20}}><AppIcon a={HERD_ICON} size={150} label={false} /></div> : null}
					{f > tMz ? [0, 1, 2].map((i) => <Abs key={i} x={972 + i * 86} y={136 - Math.abs(Math.sin((f - tMz) / 9 + i)) * 12} s={s(tMz + i * 4)} z={21} style={{fontSize: 80, lineHeight: 1}}>🌽</Abs>) : null}
					<Arrow x1={1310} y1={340} x2={1420} y2={340} p={ease(f, tPack + 34, tPack + 50)} />
					<Phone x={1440} y={150} w={210} h={370} s={s(tPack + 40)}><HomeMini /></Phone>
					<Tag x={1285} y={574} mid text="✓ one file, runs alone" color={colors.good} size={44} s={s(tPack + 44)} />
				</>
			) : null}
		</>
	);
};
const HomeMini: React.FC = () => <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(#EAF3F0, #F8E9D6)', display: 'flex', justifyContent: 'center', paddingTop: 60}}><AppIcon a={HERD_ICON} size={110} hot={1} /></div>;

/* ---------- 3. properties, build ------------------------------------------------ */

const BUILD = ['Android App (.apk)', 'Android App Bundle (.aab)'];
const PPX = 940;

const MakeApk: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-06/MakeApk', beat, beats);
	if (beat === 0) {
		const c1 = 30;
		const tN = cue('Name the app');
		const tH = cue('Herd Book');
		const tI = cue('Choose a square') + 14;
		const c2 = cue('Version Code') - 6;
		const tVN = cue('Version Name');
		const tNext = cue('Next time');
		const pub = f > c2;
		const up = f > tNext + 6;
		const lab = (y: number, t: string) => <div style={{position: 'absolute', left: 300, top: y, fontSize: 28, fontWeight: 800}}>{t}</div>;
		const num = (v: string, old: string) => up ? <><span style={{color: '#9A9486', textDecoration: 'line-through', marginRight: 24}}>{old}</span><b style={{color: BLUE, fontSize: 38}}>{v}</b></> : <b style={{color: BLUE, fontSize: 36}}>{old}</b>;
		const box = (y: number, on: boolean, kids: React.ReactNode) => <div style={{position: 'absolute', left: 300, top: y, width: 420, height: 58, border: `3px solid ${on ? '#F2B705' : '#8FA3B8'}`, boxShadow: on ? '0 0 0 5px rgba(242,183,5,0.5)' : 'none', borderRadius: 8, background: 'white', fontSize: 34, fontWeight: 700, display: 'flex', alignItems: 'center', padding: '0 16px', boxSizing: 'border-box', whiteSpace: 'nowrap'}}>{kids}</div>;
		return (
			<HerdDesigner tiny={1} selected="Screen1">
				<div style={{position: 'absolute', left: PPX - 130, top: 59, width: 260, height: 40, borderRadius: 8, boxSizing: 'border-box', border: '2px solid #5E8A3C', background: 'white', fontSize: 27, fontWeight: 800, textAlign: 'center', lineHeight: '35px', color: '#2F4420', boxShadow: f < c1 + 10 && f > 8 ? '0 0 0 7px #F2B705' : 'none'}}>Project Properties</div>
				{f > c1 + 6 ? (
					<div style={{position: 'absolute', left: 440, top: 118, width: 780, height: 350, transform: `scale(${1.42 * (0.85 + 0.15 * pop(f, fps, c1 + 6))})`, transformOrigin: '50% 0%'}}>
						<Dialog x={0} y={0} w={780} h={350} title="Project Properties">
							<div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 250, background: '#E8F0DC'}}>
								{['General', 'Publishing'].map((t, i) => <div key={t} style={{height: 62, lineHeight: '62px', fontSize: 31, fontWeight: 800, padding: '0 24px', background: (i === 1) === pub ? '#A9C98A' : 'transparent'}}>{t}</div>)}
							</div>
							{pub ? (
								<>
									{lab(18, 'VersionCode')}{box(56, f < tVN || up, num('2', '1'))}
									{lab(140, 'VersionName')}{box(178, f >= tVN, f < tVN - 4 && !up ? null : num('1.1', '1.0'))}
								</>
							) : (
								<>
									{lab(18, 'AppName')}{box(56, f > tN && f < tI - 14, typed(f, tH - 6, 18, 'Herd Book'))}
									{lab(140, 'Icon')}{box(178, f >= tI - 14, f > tI ? 'goat.png' : <span style={{color: '#9A9486'}}>None…</span>)}
									{f > tI ? <div style={{position: 'absolute', left: 630, top: 130, transform: `scale(${pop(f, fps, tI)})`}}><AppIcon a={HERD_ICON} size={124} label={false} /></div> : null}
								</>
							)}
						</Dialog>
					</div>
				) : null}
				<Tag x={830} y={606} mid text="next time: a bigger number" size={50} color={BLUE} s={up ? pop(f, fps, tNext + 6) : 0} />
				<Mouse f={f} pts={[[0, 1250, 520], [c1, PPX + 20, 82], [tN + 8, 880, 280], [tI, 900, 452], [c2, 380, 252], [c2 + 40, 1240, 570]]} clicks={[c1, tI, c2]} travel={18} />
			</HerdDesigner>
		);
	}
	const c1 = cue('Click Build') + 14;
	const tA = cue('then Android');
	const c2 = tA + 34;
	const tNot = cue('Not the App');
	const tPlay = cue('that is for');
	const mx = 616;
	const S = MENU_S * 1.35;
	const rowAt = (i: number) => AI.TOP + menuRowY(BUILD, i) * S;
	const bar = ease(f, tPlay + 6, beats[1].dur - 6);
	return (
		<HerdDesigner tiny={1} selected="Screen1">
			{f > c1 ? (
				<>
					<div style={{position: 'absolute', left: mx, top: AI.TOP, transform: `scale(${S})`, transformOrigin: '0 0', zIndex: 40}}><Menu x={0} y={0} w={350} items={BUILD} active={f > tA ? 0 : -1} /></div>
					<Tag x={mx + 360 * S} y={rowAt(0)} text="✓" color={colors.good} size={56} s={f > c2 ? pop(f, fps, c2) : 0} />
					<Tag x={mx + 360 * S} y={rowAt(1) + 8} text="✗ for the Play Store" color={colors.bad} size={42} s={f > tNot ? pop(f, fps, tNot) : 0} />
				</>
			) : null}
			{f > tPlay ? (
				<Abs x={420} y={330} w={860} h={220} s={pop(f, fps, tPlay)} z={42} style={{background: 'white', borderRadius: 26, border: '5px solid #8DB05F', boxSizing: 'border-box', padding: '26px 40px', boxShadow: '0 18px 40px rgba(0,0,0,0.3)'}}>
					<div style={{fontSize: 44, fontWeight: 800}}>Building the APK… please wait</div>
					<div style={{height: 50, borderRadius: 25, background: colors.line, marginTop: 26, overflow: 'hidden'}}><div style={{width: `${bar * 100}%`, height: '100%', background: colors.good}} /></div>
				</Abs>
			) : null}
			<Mouse f={f} pts={[[0, 1000, 420], [c1, AI.build.x, AI.build.y], [c2, mx + 160, rowAt(0)], [tNot + 20, mx + 330, rowAt(1) + 90]]} clicks={[c1, c2]} travel={20} />
		</HerdDesigner>
	);
};

/* ---------- 4. onto the phone ------------------------------------------------------ */

export const SwitchUI: React.FC<{on: number; w?: number}> = ({on, w = 100}) => (
	<div style={{width: w, height: w * 0.54, borderRadius: w, background: on > 0.5 ? colors.good : '#A9AFAB', position: 'relative', flexShrink: 0}}>
		<div style={{position: 'absolute', top: w * 0.06, left: lerp(w * 0.06, w * 0.52, on), width: w * 0.42, height: w * 0.42, borderRadius: w, background: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.4)'}} />
	</div>
);

const OntoPhone: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-06/OntoPhone', beat, beats);
	const s = (at: number) => (f < at ? 0 : pop(f, fps, at));
	if (beat === 0) {
		const tDl = cue('and the A P K');
		const tOr = cue('Or download');
		const tCopy = cue('and copy it');
		const two = f >= tOr;
		const scan = !two && f < tDl;
		const p1 = ease(f, tDl, tDl + 34);
		const go = ease(f, tCopy + 8, beats[0].dur - 22);
		const cable = ease(f, tOr + 12, tOr + 34);
		const cx = (t: number) => {
			const u = 1 - t;
			return {x: u ** 3 * 830 + 3 * u * u * t * 960 + 3 * u * t * t * 960 + t ** 3 * 1192, y: u ** 3 * 420 + 3 * u * u * t * 420 + 3 * u * t * t * 560 + t ** 3 * 560};
		};
		const at = cx(go);
		return (
			<>
				<Laptop x={40} y={10} w={780} h={530}>
					<div style={{height: 42, background: '#8DB05F', fontSize: 28, fontWeight: 900, padding: '2px 16px'}}>🐝 App Inventor</div>
					<div style={{textAlign: 'center', fontSize: 38, fontWeight: 800, marginTop: 8}}>Your app is ready</div>
					<div style={{display: 'flex', justifyContent: 'center', marginTop: 8}}><div style={{border: `8px solid ${!two ? '#F2B705' : 'transparent'}`, borderRadius: 12}}><FakeQR size={270} /></div></div>
					<div style={{width: 420, margin: '10px auto 0', height: 64, borderRadius: 12, background: '#3584E4', color: 'white', textAlign: 'center', fontSize: 36, fontWeight: 800, lineHeight: '62px', boxShadow: two ? '0 0 0 8px #F2B705' : 'none', transform: `scale(${1 - 0.07 * pushed(f, tOr + 14)})`}}>Download .apk now</div>
				</Laptop>
				{two ? <Mouse f={f} pts={[[tOr - 4, 760, 520], [tOr + 14, 480, 460]]} clicks={[tOr + 14]} travel={16} o={1 - appear(f, tCopy, 8)} /> : null}
				<Phone x={1200} y={2} bg={scan ? '#1C2320' : 'white'}>
					{scan ? (
						<>
							<div style={{position: 'absolute', left: 52, top: 130}}><FakeQR size={240} /></div>
							<div style={{position: 'absolute', left: 30, top: 108, width: 284, height: 284, border: '8px solid #7DE08A', borderRadius: 24, boxSizing: 'border-box'}} />
							<div style={{position: 'absolute', left: 38, width: 268, height: 8, background: '#FF5A4F', top: 124 + (0.5 - 0.5 * Math.cos(f / 6)) * 246}} />
							<div style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center', color: 'white', fontSize: 36, fontWeight: 700}}>scanning…</div>
						</>
					) : (
						<>
							<AppBar title="📥 Downloads" color={BLUE} />
							<div style={{textAlign: 'center', paddingTop: 50}}>
								<svg width={190} height={210} viewBox="0 0 190 210">
									<defs><clipPath id="dlA"><rect x={0} y={0} width={190} height={210 * (two ? go : p1)} /></clipPath></defs>
									{['#D5DEE8', BLUE].map((c, i) => <path key={c} d="M70,10 H120 V100 H170 L95,180 L20,100 H70 Z M20,190 H170 V206 H20 Z" fill={c} clipPath={i ? 'url(#dlA)' : undefined} />)}
								</svg>
								<div style={{fontSize: 30, fontWeight: 800, marginTop: 26}}>{APK}</div>
								<div style={{fontSize: 48, fontWeight: 900, color: colors.good, marginTop: 12, transform: `scale(${(two ? go : p1) >= 1 ? 1 : 0.001})`}}>✓ here</div>
							</div>
						</>
					)}
				</Phone>
				{!two ? (
					<><Arrow x1={860} y1={260} x2={1180} y2={260} p={ease(f, 8, 24)} /><Tag x={1010} y={190} mid text="1. scan" size={56} s={s(8)} /></>
				) : (
					<>
						<Tag x={1010} y={190} mid text="2. USB cable" size={46} s={s(tOr + 10)} />
						<svg width={1} height={1} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', zIndex: 3}}><path d="M830,420 C960,420 960,560 1192,560" fill="none" stroke="#3A4146" strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray="1 1.1" strokeDashoffset={1 - cable} /></svg>
						{go > 0 && go < 1 ? <div style={{position: 'absolute', left: at.x, top: at.y - 6, transform: 'translate(-50%,-50%)', background: 'white', border: '5px solid #C86B1A', borderRadius: 18, padding: '10px 24px', fontSize: 40, fontWeight: 800, zIndex: 20}}>📦 .apk</div> : null}
					</>
				)}
			</>
		);
	}
	const tSet = cue('tap Settings') + 14;
	const tAl = cue('allow this') + 10;
	const tIn = cue('and tap Install') + 16;
	const tAft = cue('Afterwards');
	const tOff = cue('turn that switch') + 12;
	const X = 150;
	const sc = f < tSet + 6 ? 0 : f < tAl + 16 ? 1 : f < tIn + 8 ? 2 : f < tAft - 2 ? 3 : 4;
	const on = sc === 1 ? ease(f, tAl, tAl + 6) : 1 - ease(f, tOff, tOff + 6);
	const btn = (l: number, w: number, t: string, primary: boolean, at: number) => <div style={{position: 'absolute', left: l, bottom: 28, width: w, height: 78, borderRadius: 16, background: primary ? BLUE : '#E6E2D8', color: primary ? 'white' : colors.ink, fontSize: 34, fontWeight: 800, textAlign: 'center', lineHeight: '76px', transform: `scale(${1 - 0.08 * pushed(f, at)})`}}>{t}</div>;
	const steps: [string, number][] = [['Tap Settings', tSet], ['Allow from this source', tAl], ['Tap Install', tIn], ['Switch it OFF again', tOff]];
	const sw = (
		<>
			<AppBar title="Install unknown apps" color="#3A4146" />
			<div style={{padding: '34px 22px'}}>
				<div style={{fontSize: 40, fontWeight: 800}}>📁 Files</div>
				<div style={{marginTop: 34, display: 'flex', alignItems: 'center', gap: 16, background: '#EFF3F7', borderRadius: 18, padding: '24px 16px'}}><div style={{fontSize: 34, fontWeight: 800, lineHeight: 1.2, flex: 1}}>Allow from this source</div><SwitchUI on={on} w={104} /></div>
				{sc === 4 && on < 0.5 ? <div style={{fontSize: 110, color: colors.good, fontWeight: 900, textAlign: 'center', transform: `scale(${pop(f, fps, tOff + 4)})`}}>✓</div> : null}
			</div>
		</>
	);
	const tp = [[X + 265, 560, tSet], [X + 310, 268, tAl], [X + 265, 560, tIn], [X + 310, 268, tOff]].find((t) => f < t[2] + 8 && f > t[2] - 22);
	return (
		<>
			<Phone x={X} y={2} w={400}>
				{sc === 0 ? (
					<div style={{padding: '30px 24px', textAlign: 'center'}}>
						<div style={{fontSize: 110, lineHeight: 1.15}}>⚠️</div>
						<div style={{fontSize: 35, fontWeight: 700, lineHeight: 1.3, marginTop: 14}}>For your security, your phone cannot install <b>unknown apps</b> from this source.</div>
						{btn(20, 150, 'Cancel', false, -99)}{btn(186, 168, 'Settings', true, tSet)}
					</div>
				) : sc === 1 || sc === 4 ? sw : sc === 2 ? (
					<div style={{padding: '50px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
						<AppIcon a={HERD_ICON} size={150} label={false} />
						<div style={{fontSize: 46, fontWeight: 900, marginTop: 20}}>Herd Book</div>
						<div style={{fontSize: 34, fontWeight: 600, marginTop: 20, textAlign: 'center'}}>Do you want to install this app?</div>
						{btn(20, 150, 'Cancel', false, -99)}{btn(186, 168, 'Install', true, tIn)}
					</div>
				) : <HomeGrid icons={HERD_HOME} s={[pop(f, fps, tIn + 10)]} hot={[1]} />}
			</Phone>
			{tp ? <Tap x={tp[0]} y={tp[1]} f={f} at={tp[2]} o={appear(f, tp[2] - 22, 8)} size={110} /> : null}
			<Abs x={680} y={0} o={appear(f, 4, 10)} style={{fontSize: 50, fontWeight: 800, whiteSpace: 'nowrap'}}>Only for <span style={{color: '#C86B1A'}}>your own app</span>:</Abs>
			{steps.map(([t, at], i) => {
				const done = f > at + 4;
				const now = !done && (i === 0 || f > steps[i - 1][1] + 4);
				return (
					<div key={t} style={{position: 'absolute', left: 680, top: 92 + i * 134, width: 980, height: 114, borderRadius: 26, boxSizing: 'border-box', background: now ? '#F8E3CC' : 'white', border: `6px solid ${done ? colors.good : now ? '#C86B1A' : colors.line}`, display: 'flex', alignItems: 'center', gap: 28, padding: '0 28px', fontSize: 56, fontWeight: 800, opacity: done || now ? 1 : 0.5}}>
						<span style={{width: 74, height: 74, borderRadius: 37, background: done ? colors.good : '#C86B1A', color: 'white', textAlign: 'center', lineHeight: '74px', fontSize: 46}}>{done ? '✓' : i + 1}</span>{t}
					</div>
				);
			})}
		</>
	);
};

/* ---------- 5. share, keep --------------------------------------------------------- */

export const BluetoothMark: React.FC<{size: number}> = ({size}) => (
	<svg width={size} height={size} viewBox="0 0 100 100"><rect x={14} y={2} width={72} height={96} rx={36} fill="#1F6FD0" /><path d="M32,34 L66,66 L50,82 V18 L66,34 L32,66" fill="none" stroke="white" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" /></svg>
);
const CableMark: React.FC<{size: number}> = ({size}) => (
	<svg width={size} height={size} viewBox="0 0 100 100"><path d="M24,40 V62 Q24,84 50,84 Q76,84 76,62 V40" fill="none" stroke="#3A4146" strokeWidth={9} /><rect x={12} y={12} width={24} height={30} rx={5} fill="#3A4146" /><rect x={16} y={2} width={16} height={14} fill="#B9C0C6" /><rect x={66} y={18} width={20} height={24} rx={5} fill="#3A4146" /><rect x={70} y={8} width={12} height={12} fill="#B9C0C6" /></svg>
);
const QuickMark: React.FC<{size: number}> = ({size}) => (
	<svg width={size} height={size} viewBox="0 0 100 100"><circle cx={50} cy={50} r={47} fill="#8A4FA3" /><path d="M24,58 Q34,28 66,36 M58,24 L70,37 L55,48 M76,46 Q66,74 34,66 M42,78 L30,65 L45,54" fill="none" stroke="white" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const ShareKeep: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '6-06/ShareKeep', beat, beats);
	const s = (at: number) => (f < at ? 0 : pop(f, fps, at));
	if (beat === 0) {
		const ways: [number, string, React.ReactNode, number, number][] = [
			[cue('use a U S B cable'), 'USB cable', <CableMark key="c" size={120} />, 0, 0],
			[cue('Bluetooth'), 'Bluetooth', <BluetoothMark key="b" size={120} />, 1, 0],
			[cue('Quick Share'), 'Quick Share', <QuickMark key="q" size={120} />, 0, 1],
			[cue('or a U S B'), 'USB stick', <div key="u" style={{position: 'relative', width: 120, height: 120}}><UsbStick x={60} y={0} w={90} /></div>, 1, 1],
		];
		const tNo = cue('No internet');
		return (
			<>
				<Phone x={715} y={52} w={270} h={480} glow={0.4 + 0.3 * Math.sin(f / 6)}>
					<div style={{position: 'absolute', inset: 0, top: -32, background: 'linear-gradient(#EAF3F0, #F8E9D6)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 90}}><AppIcon a={HERD_ICON} size={150} label={false} /><div style={{fontSize: 34, fontWeight: 800, marginTop: 20}}>Herd Book</div><div style={{fontSize: 40, fontWeight: 900, marginTop: 12, color: '#C86B1A'}}>.apk</div></div>
				</Phone>
				{ways.map(([at, n, icon, r, d]) => {
					const y = d ? 320 : 10;
					const cy = y + 125;
					const p = ease(f, at + 4, at + 18);
					const fly = ease(f, at + 14, at + 34);
					const xx = r ? [1000, 1430] : [700, 270];
					const ix = r ? 1090 : 350;
					return (
						<React.Fragment key={n}>
							<Abs x={ix} y={y} w={260} s={s(at)} z={14} style={{textAlign: 'center'}}><div style={{display: 'flex', justifyContent: 'center', height: 124}}>{icon}</div></Abs>
							<Abs x={ix - 20} y={cy + 34} w={300} o={appear(f, at, 8)} style={{textAlign: 'center', fontSize: 46, fontWeight: 800, whiteSpace: 'nowrap'}}>{n}</Abs>
							<Arrow x1={xx[0]} y1={cy + 14} x2={xx[1]} y2={cy + 14} p={p} />
							<Phone x={r ? 1450 : 100} y={y} w={150} h={256} s={s(at)}><div style={{position: 'absolute', inset: 0, top: -32, background: '#EAF3F0', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>{fly >= 1 ? <AppIcon a={HERD_ICON} size={86} label={false} hot={0.6} /> : null}</div></Phone>
							{fly > 0 && fly < 1 ? <div style={{position: 'absolute', left: lerp(xx[0], xx[1], fly) - 40, top: cy - 26, zIndex: 25}}><AppIcon a={HERD_ICON} size={80} label={false} /></div> : null}
						</React.Fragment>
					);
				})}
				<Tag x={850} y={592} mid text="🌐 ✗ no internet needed" color={colors.good} size={52} s={s(tNo)} />
			</>
		);
	}
	const tRec = cue('It is the recipe');
	const tCh = cue('you can change');
	const tApk = cue('The A P K');
	const tNo = cue('it cannot');
	const ed = ease(f, tCh + 4, tCh + 30);
	return (
		<>
			<Abs x={90} y={20} w={560} h={600} s={pop(f, fps, 0)} style={{background: '#FFFEF6', borderRadius: 20, border: '6px solid #5E8A3C', boxSizing: 'border-box', boxShadow: '0 12px 26px rgba(0,0,0,0.2)'}}>
				<div style={{background: '#5E8A3C', color: 'white', fontSize: 66, fontWeight: 900, padding: '8px 34px'}}>🧩 .aia</div>
				<div style={{padding: '18px 40px', fontSize: 54, fontWeight: 800}}>
					<div style={{color: '#5E8A3C', opacity: appear(f, tRec, 8)}}>Recipe</div>
					{['2 cups maize flour', '4 cups water'].map((t) => <div key={t} style={{fontSize: 46, fontWeight: 600, borderBottom: '3px solid #BFD3EA', lineHeight: 1.8}}>{t}</div>)}
					<div style={{fontSize: 46, fontWeight: 800, borderBottom: '3px solid #BFD3EA', lineHeight: 1.8, height: 83, color: '#C86B1A', whiteSpace: 'nowrap'}}>{'+ beans'.slice(0, Math.round(ed * 7))}</div>
				</div>
			</Abs>
			<Pencil x={135 + ed * 175} y={462} s={1.1} o={f > tCh - 6 && f < tApk ? 1 : 0} />
			<Tag x={370} y={552} mid text="✓ you can change it" color={colors.good} size={46} s={s(tCh + 14)} />
			<Abs x={1050} y={20} w={560} h={600} s={s(tApk)} style={{background: 'white', borderRadius: 20, border: '6px solid #C86B1A', boxSizing: 'border-box', textAlign: 'center', boxShadow: '0 12px 26px rgba(0,0,0,0.2)', overflow: 'hidden'}}>
				<div style={{background: '#C86B1A', color: 'white', fontSize: 66, fontWeight: 900, padding: '8px 34px', textAlign: 'left'}}>📦 .apk</div>
				<div style={{fontSize: 250, lineHeight: 1.25}}>🍲</div>
				<div style={{fontSize: 54, fontWeight: 800}}>Cooked food</div>
			</Abs>
			<Arrow x1={690} y1={220} x2={1010} y2={220} p={ease(f, tApk + 4, tApk + 20)} color={colors.good} w={14} />
			<Tag x={850} y={150} mid text="Build ✓" color={colors.good} size={54} s={s(tApk + 8)} />
			<Arrow x1={1010} y1={420} x2={690} y2={420} p={ease(f, tNo, tNo + 16)} color={colors.bad} w={14} />
			<Abs x={785} y={345} w={130} s={s(tNo + 14)} z={30} style={{fontSize: 150, lineHeight: 1, fontWeight: 900, color: colors.bad, textAlign: 'center'}}>✗</Abs>
			<Tag x={850} y={530} mid text="no way back" color={colors.bad} size={46} s={s(tNo + 18)} />
		</>
	);
};

/* ---------- try it ------------------------------------------------------------------ */

const TryIcon: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	const icons = [APPS[1], HERD_ICON, APPS[3], APPS[4]];
	return (
		<div style={{position: 'relative', height: 300}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 960, height: 280, borderRadius: 40, border: '12px solid #26302B', boxSizing: 'border-box', background: 'linear-gradient(90deg,#EAF3F0,#F8E9D6)', display: 'flex', alignItems: 'center', justifyContent: 'space-around', fontFamily: UI}}>
				{icons.map((a, i) => <AppIcon key={a.name} a={a} size={150} s={pop(f, fps, 24 + i * 6) * (i === 1 ? 1 + 0.05 * Math.sin(f / 6) : 0.9)} hot={i === 1 ? 0.8 + 0.5 * Math.sin(f / 6) : 0} />)}
			</div>
		</div>
	);
};

export const visuals: Record<string, Visual> = {Borehole, BugHunt, PracticeHarvest, MakeApk, OntoPhone, ShareKeep, TryIcon};
