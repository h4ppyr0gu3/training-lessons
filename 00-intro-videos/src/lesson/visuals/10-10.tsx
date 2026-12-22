import React from 'react';
import {random, useVideoConfig} from 'remotion';
import {appear, colors, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Leaf} from './10-03';
import {Chat, Mark} from './10-08';
import {Abs, AppBar, Arrow, BLUE, Hand, Panel, Phone, Tag, cueClock, ease, hookCue, lerp} from './6-01';
import lessonJson from '../../lessons/10-10.json';

/* Reusable: Wave (voice-note bars), FakeFace (a mask on a stranger). */

const RED_SOFT = '#FBE3DF';
const GREEN_SOFT = '#E3F3EA';

/** Voice-note bars; p 0..1 = how much is played. The same seed gives the same voice. */
export const Wave: React.FC<{w: number; h: number; n?: number; p?: number; seed?: string; color?: string; o?: number}> = ({w, h, n = 24, p = 1, seed = 'voice', color, o = 1}) => {
	const topic = useTopic();
	const step = w / n;
	return (
		<svg width={w} height={h} style={{display: 'block', opacity: o}}>
			{Array.from({length: n}).map((_, i) => {
				const a = (0.2 + 0.8 * random(`${seed}${i}`)) * h * 0.95;
				return <rect key={i} x={i * step + step * 0.18} y={(h - a) / 2} width={step * 0.62} height={a} rx={step * 0.3} fill={i / n < p ? (color ?? topic.accent) : '#C9C2B2'} />;
			})}
		</svg>
	);
};

const Note: React.FC<{p: number; w?: number; color?: string; seed?: string}> = ({p, w = 290, color, seed}) => (
	<div style={{display: 'flex', alignItems: 'center', gap: 12, background: 'white', border: `3px solid ${colors.line}`, borderRadius: 22, padding: '10px 14px', width: w, boxSizing: 'border-box'}}>
		<svg width={34} height={40}><path d="M4,3 L32,20 L4,37 Z" fill={color ?? colors.ink} /></svg>
		<Wave w={w - 86} h={58} n={16} p={p} color={color} seed={seed} />
	</div>
);

/* ---------- hook ---------------------------------------------------------- */

const NephewHook: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = hookCue(lessonJson, beats[0].dur);
	const like = cue('It sounds');
	const lines: [string, number][] = [['“I am in trouble!”', cue('I am in')], ['“Send money now.”', cue('send money')], ['“Do not tell Mum.”', cue('do not tell')]];
	const what = cue('What do you');
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<Phone x={0} y={-20} w={390} h={490} bg="#FBF9F4" s={pop(f, fps, 4)}>
				<AppBar title="❓ New number" color="#4A5A52" />
				<div style={{padding: '18px 22px'}}>
					<Note p={ease(f, 20, what)} w={318} />
					{lines.map(([t, at]) => (
						<div key={t} style={{marginTop: 16, fontSize: 35, fontWeight: 700, opacity: appear(f, at, 8), transform: `translateX(${(1 - appear(f, at, 10)) * -30}px)`, whiteSpace: 'nowrap'}}>{t}</div>
					))}
				</div>
			</Phone>
			<Abs x={490} y={200} s={pop(f, fps, 14)} style={{fontSize: 210, lineHeight: 1.2}}>{f < lines[0][1] ? '🙂' : '😟'}</Abs>
			{f >= like ? (
				<Abs x={420} y={20} w={330} s={pop(f, fps, like)} origin="60% 100%" style={{background: 'white', border: `5px solid ${f >= what ? colors.bad : colors.ink}`, borderRadius: 60, textAlign: 'center', fontSize: 48, fontWeight: 800, padding: '24px 0', boxSizing: 'border-box', color: f >= what ? colors.bad : colors.ink}}>
					{f >= what ? 'Is it him?' : '👦🏾 Nephew'}
				</Abs>
			) : null}
			{[0, 1].map((i) => <Abs key={i} x={600 - i * 4} y={146 + i * 34} o={appear(f, like + 4)} style={{width: 26 - i * 9, height: 26 - i * 9, borderRadius: 20, background: 'white', border: `4px solid ${colors.ink}`, boxSizing: 'border-box'}} />)}
		</div>
	);
};

/* ---------- beat 1: the ladder ---------------------------------------------- */

const Ladder: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '10-10/Ladder', beat, beats);
	const sure = cue('A chatbot can');
	const wrong = cue('and wrong');
	const low = cue('Names for');
	const free = cue('Use them');
	const med = free + 18;
	const high = cue('Medicine,') - 6;
	const icons: [string, string, number][] = [
		['💊', 'medicine', cue('Medicine,')],
		['🐄', 'animal care', cue('animal med')],
		['🧪', 'chemicals', cue('chemicals')],
		['💵', 'money', cue('money, loans')],
		['📝', 'loans', cue('loans or')],
		['⚖️', 'law', cue('the law')],
	];
	const always = cue('Always check');
	const step = (x: number, w: number, top: number, at: number, color: string, bg: string, name: string, children: React.ReactNode) => {
		const g = ease(f, at, at + 16);
		return g <= 0 ? null : (
			<div style={{position: 'absolute', left: x, top: 634 - (634 - top) * g, width: w, height: (634 - top) * g, boxSizing: 'border-box', background: bg, border: `6px solid ${color}`, borderRadius: '24px 24px 8px 8px', overflow: 'hidden'}}>
				<div style={{background: color, color: 'white', fontSize: 44, fontWeight: 900, padding: '4px 26px'}}>{name}</div>
				{children}
			</div>
		);
	};
	const pulse = f > high ? 14 + Math.sin(f / 6) * 8 : 0;
	return (
		<>
			<Abs x={0} y={16} s={pop(f, fps, 6)} style={{fontSize: 190, lineHeight: 1.15}}>🤖</Abs>
			{f >= sure ? (
				<Abs x={230} y={36} s={pop(f, fps, sure)} origin="0% 70%" style={{background: 'white', border: `5px solid ${colors.ink}`, borderRadius: 34, fontSize: 54, fontWeight: 800, padding: '18px 34px', whiteSpace: 'nowrap'}}>“I am sure!”</Abs>
			) : null}
			{f >= wrong ? <Mark x={640} y={52} s={pop(f, fps, wrong)} size={96} /> : null}
			{f >= wrong ? <Abs x={250} y={150} o={appear(f, wrong)} style={{fontSize: 46, fontWeight: 800, color: colors.bad, whiteSpace: 'nowrap'}}>Sure, but wrong</Abs> : null}
			{step(0, 510, 412, low, colors.good, GREEN_SOFT, 'LOW', (
				<div style={{padding: '14px 26px', fontSize: 42, fontWeight: 700, whiteSpace: 'nowrap'}}>🏪 Shop names<div style={{color: colors.good, fontWeight: 800, opacity: appear(f, free), marginTop: 8}}>✓ Use freely</div></div>
			))}
			{step(530, 510, 270, med, '#A9770B', '#FFF4CF', 'MEDIUM', (
				<div style={{padding: '30px 26px', fontSize: 42, fontWeight: 700, whiteSpace: 'nowrap'}}>🌱 What is soil pH?<div style={{color: '#8A6008', fontWeight: 800, marginTop: 24}}>Read carefully</div></div>
			))}
			<div style={{position: 'absolute', left: 1060, top: 0, width: 640, height: 634, borderRadius: 24, boxShadow: `0 0 0 ${pulse}px rgba(192,57,43,0.22)`, opacity: ease(f, high + 10, high + 20)}} />
			{step(1060, 640, 0, high, colors.bad, RED_SOFT, 'HIGH', (
				<>
					{icons.map(([e, t, at], i) => (
						<Abs key={t} x={10 + (i % 3) * 205} y={78 + Math.floor(i / 3) * 186} w={205} s={f < at ? 0 : pop(f, fps, at)} style={{textAlign: 'center'}}>
							<div style={{fontSize: 100, lineHeight: 1.2}}>{e}</div>
							<div style={{fontSize: 36, fontWeight: 800}}>{t}</div>
						</Abs>
					))}
					<Abs x={18} y={466} w={592} s={f < always ? 0 : pop(f, fps, always)} style={{background: 'white', border: `5px solid ${colors.bad}`, borderRadius: 24, textAlign: 'center', fontSize: 42, fontWeight: 800, lineHeight: 1.25, padding: '10px 0', boxSizing: 'border-box'}}>
						👩🏿‍⚕️ Always check: expert<br />or official source
					</Abs>
				</>
			))}
		</>
	);
};

/* ---------- beats 2-4: privacy ------------------------------------------------ */

const Board: React.FC<{f: number; fps: number; ask: number; no: number}> = ({f, fps, ask, no}) => (
	<>
		<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0}}>
			<rect x={470} y={330} width={34} height={300} fill="#7E5430" />
			<rect x={1196} y={330} width={34} height={300} fill="#7E5430" />
			<rect x={400} y={70} width={900} height={420} rx={16} fill="#A9713A" />
			<rect x={426} y={96} width={848} height={368} rx={8} fill="#DDB982" />
			<path d="M370 76 L850 0 L1330 76 Z" fill="#8A5A2E" />
		</svg>
		<Abs x={600} y={112} w={500} style={{textAlign: 'center', fontSize: 46, fontWeight: 900, color: '#5C3A1A'}}>MARKET NOTICES</Abs>
		<Abs x={470} y={210} style={{background: 'white', fontSize: 40, fontWeight: 700, padding: '22px 26px', transform: 'rotate(-3deg)', boxShadow: '0 5px 8px rgba(0,0,0,0.2)'}}>🐐 Goat<br />for sale</Abs>
		<Abs x={690} y={200} s={f < ask + 20 ? 0 : pop(f, fps, ask + 20)} style={{background: '#FFF6B8', fontSize: 58, fontWeight: 900, padding: '30px 34px', boxShadow: '0 5px 8px rgba(0,0,0,0.2)', transformOrigin: '50% 0', whiteSpace: 'nowrap', lineHeight: 1.3}}>📌 My PIN<br />is ****</Abs>
		<Abs x={1050} y={220} style={{background: 'white', fontSize: 40, fontWeight: 700, padding: '22px 22px', transform: 'rotate(3deg)', boxShadow: '0 5px 8px rgba(0,0,0,0.2)'}}>🌽 Maize<br />today</Abs>
		{['👩🏾', '👨🏿', '🧓🏾', '👩🏿‍🦱', '👨🏾‍🌾'].map((e, i) => (
			<Abs key={e} x={[60, 230, 1320, 1470, 700][i]} y={[400, 440, 430, 390, 500][i] + (1 - appear(f, ask + 24 + i * 6)) * 200} o={appear(f, ask + 24 + i * 6)} style={{fontSize: 150, lineHeight: 1.1}}>{e}</Abs>
		))}
		<Abs x={40} y={250} o={appear(f, ask + 50)} style={{fontSize: 46, fontWeight: 800, color: colors.bad}}>👀 Everyone<br />can read it</Abs>
		{f >= no ? <Mark x={1030} y={210} s={pop(f, fps, no)} size={130} /> : null}
		{f >= no ? <Tag x={1330} y={300} text="Do not type it" size={46} color={colors.bad} s={pop(f, fps, no + 6)} /> : null}
	</>
);

const NEVER: [string, string, string][] = [
	['🔑', 'Password', 'passwords'],
	['🔢', 'PIN', 'PINs'],
	['📩', 'SMS code', 'the code from'],
	['🪪', 'ID number', 'ID numbers'],
	['🏦', 'Bank details', 'bank details'],
	['👥', 'Other people', "other people's"],
	['🩺', 'Health details', 'health details'],
	['🏢', 'Work secrets', 'work secrets'],
];
const SAFE: [string, string, string][] = [
	['💬', 'Explain a spreadsheet', 'general questions'],
	['💡', 'Ideas to sell eggs', 'ideas,'],
	['🌍', 'Translate a sentence', 'translations'],
	['leaf', 'Photo of a sick leaf', 'a photo of'],
];

const Privacy: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-10/Privacy', beat, beats);
	if (beat === 0) {
		const type = cue('What you type');
		const leave = cue('leaves your');
		const company = cue('goes to a');
		const ask = cue('So ask');
		const no = cue('If not');
		const board = ease(f, ask - 6, ask + 10);
		const go = ease(f, leave, company + 30);
		const text = 'My PIN is ****';
		return (
			<>
				{board < 1 ? (
					<div style={{position: 'absolute', inset: 0, opacity: 1 - board}}>
						<Chat x={0} y={40} w={560} h={520} f={f} size={42} msgs={[{me: true, at: type, type: Math.max(8, leave - type - 4), text}]} />
						<Abs x={0} y={574} w={560} style={{textAlign: 'center', fontSize: 42, fontWeight: 800}}>📱 your phone</Abs>
						<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0}}>
							<path d="M590 330 C780 120 960 120 1130 280" fill="none" stroke={topic.accent} strokeWidth={9} strokeDasharray="4 26" strokeLinecap="round" strokeDashoffset={-f * 2} opacity={appear(f, leave)} />
						</svg>
						{go > 0 && go < 1 ? <Abs x={lerp(390, 1080, go)} y={200 - Math.sin(go * Math.PI) * 110 + go * 60} style={{background: topic.soft, border: `4px solid ${topic.accent}`, borderRadius: 20, fontSize: 40, fontWeight: 800, padding: '8px 20px', whiteSpace: 'nowrap'}}>✉️ {text}</Abs> : null}
						<Abs x={1090} y={100} o={appear(f, leave - 6)} style={{fontSize: 330, lineHeight: 1.15}}>🏢</Abs>
						<Abs x={1520} y={200} o={appear(f, company)} style={{fontSize: 90, lineHeight: 1.2}}>{[0, 1, 2].map((i) => <div key={i} style={{transform: `scale(${pop(f, fps, company + i * 5)})`, height: 82}}>🖥️</div>)}</Abs>
						<Abs x={1020} y={574} w={680} o={appear(f, company)} style={{textAlign: 'center', fontSize: 42, fontWeight: 800}}>a company's computers</Abs>
					</div>
				) : null}
				{board > 0 ? <div style={{position: 'absolute', inset: 0, opacity: board}}><Board f={f} fps={fps} ask={ask} no={no} /></div> : null}
			</>
		);
	}
	if (beat === 1) {
		const safe = cue('Safe:');
		return (
			<>
				<Abs x={0} y={-4} o={appear(f, 4)} style={{fontSize: 50, fontWeight: 900, color: colors.bad}}>NEVER</Abs>
				<Chat x={900} y={0} w={800} h={636} f={f} msgs={[]} />
				{NEVER.map(([e, t, c], i) => {
					const at = cue(c);
					if (f < at - 6) return null;
					const inn = ease(f, at - 6, at + 6);
					const back = ease(f, at + 6, at + 20);
					const sx = (i % 2) * 430;
					const sy = 66 + Math.floor(i / 2) * 144;
					const x = f < at + 6 ? lerp(430, 520, inn) : lerp(520, sx, back);
					const y = lerp(260, sy, back);
					return (
						<React.Fragment key={t}>
							<div style={{position: 'absolute', left: x, top: y, width: 412, height: 124, boxSizing: 'border-box', background: f < at + 6 ? 'white' : RED_SOFT, border: `5px solid ${f < at + 6 ? colors.line : colors.bad}`, borderRadius: 24, display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px', fontSize: 39, fontWeight: 800, opacity: inn, transform: `rotate(${Math.sin(back * Math.PI) * -8}deg)`, zIndex: back < 1 ? 20 : 5, whiteSpace: 'nowrap'}}>
								<span style={{fontSize: 62}}>{e}</span>{t}
							</div>
							{back >= 1 ? <Mark x={sx + 398} y={sy + 12} s={pop(f, fps, at + 20)} size={56} /> : null}
							{f >= at + 4 && f < at + 16 ? <div style={{position: 'absolute', left: 898, top: 240, width: 14, height: 170, borderRadius: 8, background: colors.bad, zIndex: 21}} /> : null}
						</React.Fragment>
					);
				})}
				{SAFE.map(([e, t, c], i) => {
					const at = cue(c, 0.75 + i * 0.06);
					const p = ease(f, at - 4, at + 14);
					if (p <= 0) return null;
					const y = 90 + i * 132;
					return (
						<React.Fragment key={t}>
							<div style={{position: 'absolute', left: 936, top: lerp(Math.min(y + 200, 510), y, p), width: 716, height: 116, boxSizing: 'border-box', background: GREEN_SOFT, border: `5px solid ${colors.good}`, borderRadius: 24, display: 'flex', alignItems: 'center', gap: 20, padding: '0 24px', fontSize: 44, fontWeight: 800, opacity: p, zIndex: 8, whiteSpace: 'nowrap'}}>
								{e === 'leaf' ? <svg width={76} height={96} viewBox="-90 -115 180 230"><Leaf kind="sick" /></svg> : <span style={{fontSize: 62, width: 76}}>{e}</span>}
								{t}
							</div>
							{p >= 1 ? <Mark ok x={1640} y={y + 58} s={pop(f, fps, at + 14)} size={66} /> : null}
						</React.Fragment>
					);
				})}
				{f < safe ? null : <Abs x={1500} y={10} o={appear(f, safe)} z={9} style={{fontSize: 40, fontWeight: 900, color: 'white'}}>SAFE ✓</Abs>}
			</>
		);
	}
	const ask = cue('Ask for a');
	const fill = cue('Then fill');
	const paper = cue('on paper');
	const move = ease(f, fill - 26, fill - 4);
	const rows: [string, string][] = [['Name', 'Amina'], ['Phone', '0700 000 123'], ['Amount', '5,000']];
	const letter = (
		<>
			<div style={{fontSize: 44, fontWeight: 900, textAlign: 'center', marginBottom: 6}}>LOAN LETTER</div>
			<div style={{fontSize: 38, fontWeight: 600, lineHeight: '56px'}}>Dear Sir or Madam, please help my small poultry business.</div>
		</>
	);
	return (
		<>
			<Chat x={0} y={0} w={800} h={634} f={f} size={38} msgs={[{me: true, at: ask - 10, type: 26, text: 'Write a short loan letter for a small poultry business. Leave blanks for my details.'}, {at: ask + 24, think: 8, type: 16, text: 'Dear Sir or Madam, …\nName: ________\nPhone: ________\nAmount: ________'}]} />
			<svg width={20} height={634} style={{position: 'absolute', left: 838, top: 0}}><line x1={10} y1={6} x2={10} y2={628} stroke={colors.muted} strokeWidth={6} strokeDasharray="18 18" opacity={move} /></svg>
			<Abs x={lerp(420, 910, move)} y={lerp(180, 0, move)} w={790} h={560} o={move} s={lerp(0.6, 1, move)} style={{background: '#FFFBEA', borderRadius: 10, boxShadow: '0 0 0 2px #E1D6B4, 10px 12px 0 #EADFC0', padding: '24px 44px', boxSizing: 'border-box'}}>
				{letter}
				{rows.map(([k, v], i) => {
					const a = fill + 8 + i * 22;
					return (
						<div key={k} style={{position: 'absolute', left: 44, top: 240 + i * 96, fontSize: 48, fontWeight: 800, lineHeight: '70px'}}>
							{k}:
							<div style={{position: 'absolute', left: 200, top: 64, width: 480, height: 4, background: colors.ink}} />
							<Hand x={214} y={0} p={ease(f, a, a + 18)} size={64}>{v}</Hand>
							{f >= a - 6 && f < a + 22 ? <div style={{position: 'absolute', left: 200 + ease(f, a, a + 18) * 300, top: 14, fontSize: 96, lineHeight: 1}}>✍🏾</div> : null}
						</div>
					);
				})}
			</Abs>
			{f >= paper ? <Tag x={910} y={604} text="✓ On your own paper or phone" size={44} color={colors.good} s={pop(f, fps, paper)} /> : null}
		</>
	);
};

/* ---------- beats 5-6: deepfakes ------------------------------------------------- */

/** A stranger (grey) who puts on a mask of a face you know; p 0..1. */
export const FakeFace: React.FC<{x: number; y: number; p: number; face?: string}> = ({x, y, p, face = '👦🏾'}) => (
	<div style={{position: 'absolute', left: x, top: y, width: 380, height: 420}}>
		<svg width={380} height={420} style={{position: 'absolute'}}>
			<circle cx={190} cy={170} r={132} fill="#6C7671" />
			<path d="M30 420 C30 320 100 296 190 296 C280 296 350 320 350 420 Z" fill="#59635E" />
			<path d="M140 160 h26 M214 160 h26 M156 226 Q190 206 224 226" stroke="#2C3430" strokeWidth={12} strokeLinecap="round" fill="none" />
		</svg>
		<div style={{position: 'absolute', left: 60 + (1 - p) * 330, top: 34 + (1 - p) * 60, width: 260, height: 272, borderRadius: 120, background: '#FFF6DC', border: '7px dashed #A9770B', boxSizing: 'border-box', textAlign: 'center', fontSize: 196, lineHeight: '262px', transform: `rotate(${(1 - p) * 14}deg)`}}>{face}</div>
	</div>
);

const SIGNS: [string, string, string][] = [
	['Hurry', 'Hurry.', '“Send it in 10 minutes!”'],
	['Secret', 'Secret.', '“Don’t tell Mum.”'],
	['Money, PIN or code', 'Money, a PIN', '“Read me the code.”'],
	['New number', 'A new number', '“This is my new number.”'],
	['Too good to be true', 'Too good', '“Send 1,000, get 10,000!”'],
];

const OddPhoto: React.FC<{hands: number; writing: number; shadows: number}> = ({hands, writing, shadows}) => {
	const skin = '#8D5A3A';
	const ringC = (p: number, x: number, y: number, rx: number, ry: number) => (p <= 0 ? null : <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={colors.bad} strokeWidth={10} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />);
	return (
		<svg width={860} height={634} viewBox="0 0 860 634">
			<rect x={4} y={4} width={852} height={626} rx={18} fill="white" stroke="#C9C2B2" strokeWidth={5} />
			<rect x={30} y={30} width={800} height={574} rx={8} fill="#CFE6F2" />
			<rect x={30} y={420} width={800} height={184} fill="#D9C08C" />
			<circle cx={120} cy={110} r={48} fill="#F6C445" />
			{/* shop with odd writing */}
			<rect x={420} y={210} width={360} height={250} fill="#C98B5A" />
			<path d="M396 214 L600 120 L804 214 Z" fill="#8A4B2E" />
			<rect x={560} y={330} width={90} height={130} fill="#6B4226" />
			<rect x={450} y={226} width={300} height={76} rx={8} fill="white" />
			<text x={600} y={284} textAnchor="middle" fontSize={56} fontWeight={900} fill={colors.ink}>SHꓛOP</text>
			{/* tree: the sun is on the left, but the shadow also goes left */}
			<rect x={330} y={330} width={26} height={130} fill="#7E5430" />
			<circle cx={343} cy={290} r={72} fill="#58A653" />
			<path d="M334 462 L352 462 L270 540 L252 540 Z" fill="#8E7A4C" />
			<ellipse cx={222} cy={556} rx={76} ry={26} fill="#8E7A4C" />
			{/* hand with six fingers */}
			<g transform="translate(640 566)">
				{[-62, -37, -12, 13, 38].map((a, i) => <rect key={i} x={a} y={[-112, -132, -140, -134, -114][i]} width={21} height={110} rx={10} fill={skin} />)}
				<rect x={-64} y={-60} width={125} height={92} rx={26} fill={skin} />
				<rect x={46} y={-60} width={25} height={84} rx={12} fill={skin} transform="rotate(38 58 10)" />
			</g>
			{ringC(hands, 645, 508, 128, 112)}
			{ringC(writing, 600, 264, 176, 62)}
			{ringC(shadows, 262, 530, 142, 76)}
		</svg>
	);
};

const Deepfake: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-10/Deepfake', beat, beats);
	if (beat === 0) {
		const kinds: [string, string, number][] = [['🎤', 'Fake voices', cue('fake voices')], ['🖼️', 'Fake photos', cue('photos and')], ['🎬', 'Fake videos', cue('videos that')]];
		const few = cue('A few seconds');
		const enough = cue('can be enough');
		const called = cue('This is called');
		const mask = cue('It is like');
		const trust = cue('someone you');
		const a = 1 - ease(f, few - 8, few + 4);
		const b = ease(f, few - 2, few + 10) * (1 - ease(f, mask - 8, mask + 2));
		const c = ease(f, mask - 2, mask + 8);
		return (
			<>
				{a > 0 ? kinds.map(([e, t, at], i) => (
					<Panel key={t} x={i * 590} y={60} w={520} h={440} style={{opacity: a, transform: `scale(${f < at ? 0 : pop(f, fps, at)})`, textAlign: 'center'}}>
						<div style={{fontSize: 210, lineHeight: 1.35}}>{e}</div>
						<div style={{fontSize: 56, fontWeight: 800, color: colors.bad}}>{t}</div>
					</Panel>
				)) : null}
				{b > 0 ? (
					<div style={{position: 'absolute', inset: 0, opacity: b}}>
						<Phone x={40} y={10} w={420} h={500} bg="#FBF9F4">
							<div style={{textAlign: 'center', fontSize: 150, lineHeight: 1.3}}>👦🏾</div>
							<div style={{padding: '0 24px'}}><Note p={ease(f, few, enough)} w={346} color={colors.good} /></div>
							<div style={{textAlign: 'center', fontSize: 40, fontWeight: 800, color: colors.good, marginTop: 20}}>Real voice note</div>
						</Phone>
						<Arrow x1={490} y1={260} x2={680} y2={260} p={ease(f, few + 14, few + 30)} />
						<Abs x={700} y={130} s={pop(f, fps, few + 20)} style={{fontSize: 250, lineHeight: 1.15}}>🤖</Abs>
						<Abs x={690} y={36} o={appear(f, few + 26)} w={310} style={{textAlign: 'center', fontSize: 44, fontWeight: 800, color: topic.accent}}>AI copies it</Abs>
						<Arrow x1={1010} y1={260} x2={1200} y2={260} p={ease(f, enough - 6, enough + 8)} color={colors.bad} />
						{f >= enough ? (
							<Phone x={1230} y={10} w={420} h={500} bg="#FBF9F4" s={pop(f, fps, enough)}>
								<div style={{textAlign: 'center', fontSize: 150, lineHeight: 1.3}}>❓</div>
								<div style={{padding: '0 24px'}}><Note p={ease(f, enough + 6, mask)} w={346} color={colors.bad} /></div>
								<div style={{textAlign: 'center', fontSize: 40, fontWeight: 800, color: colors.bad, marginTop: 20}}>Same voice, fake!</div>
							</Phone>
						) : null}
						{f >= called ? <Tag x={850} y={580} mid text="This is a DEEPFAKE" size={64} color={colors.bad} s={pop(f, fps, called)} /> : null}
					</div>
				) : null}
				{c > 0 ? (
					<div style={{position: 'absolute', inset: 0, opacity: c}}>
						<Panel x={60} y={20} w={560} h={560} color={colors.good}>
							<div style={{textAlign: 'center', fontSize: 300, lineHeight: 1.35}}>👦🏾</div>
							<div style={{textAlign: 'center', fontSize: 52, fontWeight: 800, opacity: appear(f, trust)}}>Someone you trust</div>
						</Panel>
						<Abs x={690} y={220} style={{fontSize: 150, fontWeight: 900, color: colors.bad}}>≠</Abs>
						<Panel x={860} y={20} w={780} h={560} color={colors.bad} />
						<FakeFace x={930} y={52} p={ease(f, mask + 12, trust + 6)} />
						<Abs x={1300} y={120} o={appear(f, trust + 8)} style={{fontSize: 54, fontWeight: 900, color: colors.bad, lineHeight: 1.25}}>Only a<br />mask!</Abs>
						<Abs x={860} y={486} w={780} o={appear(f, trust + 8)} style={{textAlign: 'center', fontSize: 52, fontWeight: 800}}>A stranger inside</Abs>
					</div>
				) : null}
			</>
		);
	}
	const ph = cue('In photos');
	const p = ease(f, ph - 6, ph + 8);
	const h = cue('hands,');
	const w = cue('writing');
	const s = cue('shadows');
	return (
		<>
			{SIGNS.map(([t, c], i) => {
				const at = cue(c);
				return (
					<Abs key={t} x={0} y={i * 128} w={770} h={110} o={appear(f, at, 8)} style={{boxSizing: 'border-box', background: 'white', border: `5px solid ${colors.bad}`, borderRadius: 24, display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px', fontSize: 52, fontWeight: 800, transform: `translateX(${(1 - appear(f, at, 10)) * -120}px)`, whiteSpace: 'nowrap'}}>
						<span style={{fontSize: 62, transform: `rotate(${f > at && f < at + 30 ? Math.sin((f - at) / 3) * 14 : 0}deg)`}}>🚩</span>{t}
					</Abs>
				);
			})}
			{p < 1 ? (
				<Phone x={930} y={0} w={660} h={632} bg="#FBF9F4" o={1 - p}>
					<AppBar title="❓ 0700 000 999" color="#4A5A52" />
					<div style={{padding: '14px 24px'}}>
						{SIGNS.map(([t, c, say]) => {
							const at = cue(c) + 6;
							return <div key={t} style={{marginTop: 12, background: 'white', border: `3px solid ${colors.line}`, borderRadius: '6px 22px 22px 22px', padding: '9px 22px', fontSize: 41, fontWeight: 700, width: 'fit-content', whiteSpace: 'nowrap', opacity: appear(f, at, 8), transform: `translateY(${(1 - appear(f, at, 8)) * 20}px)`}}>{say}</div>;
						})}
					</div>
				</Phone>
			) : null}
			{p > 0 ? (
				<Abs x={840} y={0} o={p}>
					<OddPhoto hands={ease(f, h, h + 12)} writing={ease(f, w, w + 12)} shadows={ease(f, s, s + 12)} />
					<Tag x={645} y={372} mid text="6 fingers" size={38} color={colors.bad} s={f < h ? 0 : pop(f, fps, h + 6)} />
					<Tag x={600} y={172} mid text="Odd letters" size={38} color={colors.bad} s={f < w ? 0 : pop(f, fps, w + 6)} />
					<Tag x={208} y={432} mid text="Wrong side" size={38} color={colors.bad} s={f < s ? 0 : pop(f, fps, s + 6)} />
				</Abs>
			) : null}
		</>
	);
};

/* ---------- beats 7-8: four steps ---------------------------------------------------- */

const FourSteps: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-10/FourSteps', beat, beats);
	if (beat === 0) {
		const hang = cue('Hang up');
		const call = cue('call the person');
		const agree = cue('Agree a');
		const real = cue('The real');
		const at = [cue('Stop. '), cue('Check. '), cue('Call back.'), cue('Code word.')];
		const done = [cue('Check. ') - 10, cue('Call back.') - 10, cue('Code word.') - 10, real + 20];
		const names = ['STOP', 'CHECK', 'CALL BACK', 'CODE WORD'];
		const sub = [<>Do not<br />hurry</>, <>Is something<br />strange?</>, <>Use the number<br />you saved</>, <>A secret<br />family word</>];
		return (
			<>
				{names.map((n, i) => {
					const on = f >= at[i] && f < done[i] ? 1 : 0;
					const lit = f >= at[i];
					return (
						<Panel key={n} x={i * 434} y={14} w={398} h={600} hot={on} color={lit ? (f >= done[i] ? colors.good : topic.accent) : colors.line} style={{opacity: lit ? 1 : 0.4, textAlign: 'center', background: lit ? 'white' : '#F1ECE1'}}>
							<div style={{position: 'absolute', left: 18, top: 14, width: 64, height: 64, borderRadius: 32, background: topic.accent, color: 'white', fontSize: 42, lineHeight: '62px', fontWeight: 900}}>{i + 1}</div>
							<div style={{height: 320, paddingTop: 60, boxSizing: 'border-box', opacity: lit ? 1 : 0.35}}>
								{i === 0 ? <div style={{fontSize: 190, lineHeight: 1.2, transform: `scale(${lit ? pop(f, fps, at[0]) : 1})`}}>✋🏾</div> : null}
								{i === 1 ? <div style={{fontSize: 180, lineHeight: 1.2, transform: `translate(${on ? Math.sin(f / 9) * 26 : 0}px, ${on ? Math.cos(f / 9) * 14 : 0}px)`}}>🔍</div> : null}
								{i === 2 ? (
									f < hang || f >= call ? (
										<div>
											<div style={{fontSize: 140, lineHeight: 1.2, transform: `rotate(${f >= call && on ? Math.sin(f / 2) * 8 : 0}deg)`}}>📞</div>
											{f >= call ? <div style={{display: 'inline-block', background: GREEN_SOFT, border: `4px solid ${colors.good}`, borderRadius: 16, fontSize: 38, fontWeight: 800, padding: '4px 18px', marginTop: 12}}>👦🏾 Nephew</div> : null}
										</div>
									) : (
										<div style={{fontSize: 170, lineHeight: 1.2, transform: `scale(${pop(f, fps, hang)})`}}>📵</div>
									)
								) : null}
								{i === 3 ? (
									<div>
										<div style={{fontSize: 150, lineHeight: 1.2}}>🤫</div>
										{f >= agree ? <div style={{display: 'inline-block', background: '#FFF6B8', border: '4px dashed #A9770B', borderRadius: 16, fontSize: 44, fontWeight: 900, padding: '2px 26px', letterSpacing: 6, marginTop: 6, transform: `scale(${pop(f, fps, agree)})`}}>● ● ● ●</div> : null}
									</div>
								) : null}
							</div>
							<div style={{fontSize: 52, fontWeight: 900, color: topic.accent, marginTop: 18}}>{n}</div>
							<div style={{fontSize: 42, fontWeight: 700, lineHeight: 1.25, marginTop: 12}}>{sub[i]}</div>
							{f >= done[i] ? <Mark ok x={358} y={34} s={pop(f, fps, done[i])} size={92} /> : null}
						</Panel>
					);
				})}
			</>
		);
	}
	const who: [string, string, number][] = [['🏦', 'Bank', cue('a bank')], ['📱', 'Mobile money', cue('a mobile money')], ['🏛️', 'Government', cue('or a government')]];
	const no = cue('does not ask');
	const real = cue('A real relative');
	const secs = Math.max(0, 120 - Math.floor(Math.max(0, f - real - 24) * 1.6));
	const b = ease(f, real - 6, real + 8);
	return (
		<>
			{b < 1 ? who.map(([e, t, at], i) => (
				<div key={t} style={{position: 'absolute', inset: 0, opacity: 1 - b}}>
					<Panel x={i * 585} y={210} w={530} h={410} style={{transform: `scale(${f < at ? 0 : pop(f, fps, at)})`, textAlign: 'center'}}>
						<div style={{fontSize: 220, lineHeight: 1.3}}>{e}</div>
						<div style={{fontSize: 52, fontWeight: 800}}>{t}</div>
					</Panel>
					{f >= at + 8 ? (
						<Abs x={i * 585 + 60} y={20} w={410} s={pop(f, fps, at + 8)} origin="50% 110%" style={{boxSizing: 'border-box', background: 'white', border: `5px solid ${f >= no ? colors.bad : colors.ink}`, borderRadius: 34, textAlign: 'center', fontSize: 56, fontWeight: 800, padding: '30px 0'}}>PIN? Code?</Abs>
					) : null}
					{f >= no ? <Mark x={i * 585 + 265} y={92} s={pop(f, fps, no + i * 6)} size={150} /> : null}
				</div>
			)) : null}
			{b > 0 ? (
				<div style={{position: 'absolute', inset: 0, opacity: b}}>
					<Abs x={120} y={170} style={{fontSize: 330, lineHeight: 1.2}}>👦🏾</Abs>
					<Abs x={380} y={20} s={pop(f, fps, real + 4)} origin="0% 100%" style={{background: 'white', border: `5px solid ${colors.good}`, borderRadius: 40, fontSize: 56, fontWeight: 800, padding: '26px 44px', whiteSpace: 'nowrap'}}>“OK. I can wait.”</Abs>
					<Panel x={690} y={210} w={420} h={340} style={{textAlign: 'center'}}>
						<div style={{fontSize: 110, lineHeight: 1.4}}>⏱️</div>
						<div style={{fontSize: 100, fontWeight: 900, color: BLUE, lineHeight: 1.2}}>{Math.floor(secs / 60)}:{String(secs % 60).padStart(2, '0')}</div>
					</Panel>
					<Abs x={1240} y={200} style={{fontSize: 260, lineHeight: 1.2, transform: `rotate(${Math.sin(f / 2.5) * 5}deg)`}}>📞</Abs>
					<Abs x={1190} y={530} w={400} style={{textAlign: 'center', fontSize: 50, fontWeight: 800}}>You call back</Abs>
				</div>
			) : null}
		</>
	);
};

/* ---------- try ------------------------------------------------------------------------ */

const FamilyLock: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	return (
		<>
			{['👨🏾', '👩🏾', '👧🏾', '👦🏾'].map((e, i) => (
				<Abs key={e} x={i * 160} y={120} s={pop(f, fps, 30 + i * 8)} style={{fontSize: 140, lineHeight: 1.2}}>{e}</Abs>
			))}
			<Abs x={90} y={10} s={pop(f, fps, 70)} style={{background: '#FFF6B8', border: '5px dashed #A9770B', borderRadius: 22, fontSize: 52, fontWeight: 900, padding: '8px 44px', letterSpacing: 10, whiteSpace: 'nowrap'}}>🤫 ● ● ● ● ●</Abs>
			<Abs x={720} y={50 + Math.sin(f / 14) * 6} s={pop(f, fps, 60)} style={{fontSize: 200, lineHeight: 1.2}}>🔒</Abs>
		</>
	);
};

export const visuals: Record<string, Visual> = {NephewHook, Ladder, Privacy, Deepfake, FourSteps, FamilyLock};
