import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Mark, beatClock, kf} from './1-13';
import {quizReveal, typed} from './3-01';
import {At, BLUE, Bucket, Chip, CropPhoto, FlowArrow, PETER_KEY, Phone, PhotoFile, Stage} from './5-01';
import {CBtn, Input, Mouse, Shop, Web} from './5-04';

/*
 * Exports for other lessons:
 *   Padlock     drawn padlock, open 0..1
 *   PriceList   the co-op's price list as a small poster
 *   Pass        paper gate pass (key + valid until)
 *   LinkCard    a share link with a timer ring; left = 1..0, expired stamp
 *   SIGNED      a real signed address made with the practice login (22 Dec 2026, 1 hour)
 */

const PETER_URL = `http://127.0.0.1:9000/coop-photos/${PETER_KEY}`;
const LIST_URL = 'http://127.0.0.1:9000/coop-notices/2026-12-price-list.jpg';
const SIG = '1e2ef8832ef902953a0f8d44cf20a7ba11df19cf094cf75a31e761ecc2b26048';
export const SIGNED = `${PETER_URL}?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=rustfsadmin%2F20261222%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20261222T090000Z&X-Amz-Expires=3600&X-Amz-SignedHeaders=host&X-Amz-Signature=${SIG}`;

export const Padlock: React.FC<{w?: number; open?: number; color?: string}> = ({w = 120, open = 0, color = '#E0A100'}) => (
	<svg width={w} height={w * 1.25} viewBox="0 0 100 125" style={{display: 'block', overflow: 'visible'}}>
		<path d="M24 60 V36 A26 26 0 0 1 76 36 V60" fill="none" stroke="#6A7277" strokeWidth={13} strokeLinecap="round" transform={`translate(0 ${-open * 14}) rotate(${open * 28} 76 60)`} />
		<rect x={8} y={54} width={84} height={66} rx={13} fill={color} stroke="#8A6200" strokeWidth={4} />
		<circle cx={50} cy={82} r={9} fill="#4A3500" />
		<rect x={45.5} y={84} width={9} height={22} rx={4} fill="#4A3500" />
	</svg>
);

export const PriceList: React.FC<{w?: number}> = ({w = 260}) => (
	<div style={{width: w, height: w * 1.15}}>
		<div style={{width: 260, height: 299, transform: `scale(${w / 260})`, transformOrigin: '0 0', background: '#FFFDF5', border: '5px solid #7A4A1E', borderRadius: 10, boxSizing: 'border-box', padding: '10px 16px'}}>
			<div style={{fontSize: 38, fontWeight: 800, textAlign: 'center', whiteSpace: 'nowrap'}}>Price list</div>
			{[['🌽', '40'], ['🫘', '120'], ['🍅', '60']].map(([e, p]) => (
				<div key={e} style={{display: 'flex', justifyContent: 'space-between', fontSize: 50, fontWeight: 800, borderTop: '3px solid #E4DCCB', lineHeight: 1.42}}><span>{e}</span><span style={{color: BLUE}}>{p}</span></div>
			))}
		</div>
	</div>
);

/** Hook: the locked store and the open market stall. */
export const LockOrStall: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const d = beats[0].dur;
	const t = (p: number) => 20 + p * (d - 65);
	const stall = pop(f, fps, t(0.38));
	const eyes = ['👩🏾', '👨🏿', '👧🏾'];
	return (
		<Stage w={760} h={460}>
			<At x={175} y={235} s={pop(f, fps, 4)}><Shop w={320} name="STORE" /></At>
			<At x={175} y={335} s={pop(f, fps, t(0.08))} r={f > t(0.08) && f < t(0.2) ? Math.sin(f) * 3 : 0}><Padlock w={104} /></At>
			<At x={315} y={400} s={pop(f, fps, t(0.18))} z={5}><div style={{fontSize: 96, whiteSpace: 'nowrap'}}>🧑🏾‍🌾<span style={{fontSize: 64}}>🔑</span></div></At>
			<div style={{position: 'absolute', left: 0, top: 0, transform: `scale(${stall})`, transformOrigin: '580px 260px'}}>
				<svg width={760} height={460} style={{position: 'absolute', overflow: 'visible'}}>
					<rect x={446} y={100} width={12} height={330} fill="#7A4A1E" />
					<rect x={706} y={100} width={12} height={330} fill="#7A4A1E" />
					{Array.from({length: 8}).map((_, i) => <path key={i} d={`M${428 + i * 38.5} 40 h38.5 v66 q -19 26 -38.5 0 Z`} fill={i % 2 ? 'white' : '#C0392B'} stroke="#8C2A1E" strokeWidth={2} />)}
				</svg>
				<At x={582} y={250}><PriceList w={196} /></At>
			</div>
			{eyes.map((e, i) => <At key={i} x={500 + i * 84} y={415} s={pop(f, fps, t(0.63) + i * 5)} z={6}><div style={{fontSize: 80}}>{e}</div></At>)}
		</Stage>
	);
};

/** A new bucket is locked: the keeper gets in, the stranger is refused. */
export const PrivateBucket: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const T = beatClock(beats, 0);
	const keyIn = kf(f, [[T(0.16), 0], [T(0.27), 1]]);
	const openL = keyIn * (1 - appear(f, T(0.37)));
	const type0 = T(0.38);
	const denied = pop(f, fps, T(0.76));
	const shake = f > T(0.76) && f < T(0.82) ? Math.sin(f * 1.8) * 6 : 0;
	return (
		<Stage>
			<Bucket x={560} y={0} w={580} h={320} name="coop-photos" s={pop(f, fps, 2)} glow={appear(f, T(0.88))}>
				<At x={290} y={135}><PhotoFile w={220} /></At>
			</Bucket>
			<At x={1120} y={210} s={pop(f, fps, T(0.05)) * (1 + 0.15 * appear(f, T(0.88)))} z={20}><Padlock w={130} open={openL} /></At>
			<At x={interpolate(keyIn, [0, 1], [130, 200])} y={130} s={pop(f, fps, T(0.14))}><div style={{fontSize: 170}}>🧑🏾‍🌾</div></At>
			<At x={interpolate(keyIn, [0, 1], [290, 500])} y={150} s={pop(f, fps, T(0.16))} z={21}><div style={{fontSize: 100}}>🔑</div></At>
			<Mark x={400} y={60} ok size={84} s={pop(f, fps, T(0.28))} />
			<At x={215} y={270} s={pop(f, fps, T(0.18))}><Chip size={42} border={colors.good}>has the key</Chip></At>
			<At x={1450} y={130} s={pop(f, fps, type0 - 6)}><div style={{fontSize: 170}}>🕵🏾</div></At>
			<At x={1450} y={270} s={pop(f, fps, type0)}><Chip size={42} border={colors.bad}>a stranger</Chip></At>
			<div style={{position: 'absolute', left: shake, top: 0, opacity: appear(f, 4) * (0.35 + 0.65 * appear(f, type0 - 4))}}>
				<Web priv y={344} w={1700} h={292} size={40} f={f} caret={f > type0 && f < T(0.68)} url={typed(PETER_URL, f, type0 + 4, T(0.64))}>
					<At x={848} y={102} s={denied}>
						<div style={{textAlign: 'center'}}>
							<div style={{fontSize: 92, lineHeight: 1.1, fontWeight: 900, color: colors.bad, whiteSpace: 'nowrap'}}>🔒 Access Denied</div>
							<div style={{fontFamily: mono, fontSize: 40, color: colors.muted, marginTop: 6}}>&lt;Code&gt;AccessDenied&lt;/Code&gt;</div>
						</div>
					</At>
				</Web>
			</div>
		</Stage>
	);
};

/** Beats: 0 what public means, 1 copies fly away. */
export const PublicBucket: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = beatClock(beats, beat);
	if (beat === 0) {
		const load = pop(f, fps, T(0.24));
		const peter = pop(f, fps, T(0.8));
		return (
			<Stage>
				<Bucket x={0} y={20} w={460} h={400} name="coop-notices" s={pop(f, fps, 2)} glow={appear(f, T(0.56)) * (1 - appear(f, T(0.8)))}>
					<At x={230} y={185}><PriceList w={215} /></At>
				</Bucket>
				<At x={420} y={80} s={pop(f, fps, T(0.05))} z={12}><Padlock w={100} open={1} color="#5BAA76" /></At>
				<At x={230} y={490} s={pop(f, fps, T(0.05))}><Chip size={50} bg={colors.good} color="white">public</Chip></At>
				<Web x={500} y={20} w={1200} h={400} size={32} f={f} caret={f < T(0.22)} url={typed(LIST_URL, f, T(0.06), T(0.2))}>
					<At x={290} y={155} s={load}><PriceList w={228} /></At>
					<At x={800} y={100} s={pop(f, fps, T(0.35))}><Chip size={50} bg="#E3F3EA">no password</Chip></At>
					<At x={800} y={215} s={pop(f, fps, T(0.47))}><Chip size={50} bg="#E3F3EA">no time limit</Chip></At>
				</Web>
				{['👩🏾', '👨🏿', '👵🏾', '🧑🏽', '👦🏾'].map((e, i) => <At key={e} x={700 + i * 115} y={515 - Math.abs(Math.sin(f / 9 + i)) * 8} s={pop(f, fps, T(0.1) + i * 7) * (1 - appear(f, T(0.78), 8))}><div style={{fontSize: 110}}>{e}</div></At>)}
				<At x={1470} y={515} s={pop(f, fps, T(0.18)) * (1 - appear(f, T(0.78), 8))}><Chip size={46}>anyone</Chip></At>
				<At x={1090} y={530} s={peter} z={30}>
					<div style={{display: 'flex', alignItems: 'center', gap: 30, background: 'white', border: `6px solid ${colors.bad}`, borderRadius: 26, padding: '14px 34px'}}>
						<PhotoFile w={190} />
						<div style={{fontSize: 52, fontWeight: 800, whiteSpace: 'nowrap'}}>Peter's photo → <span style={{color: colors.bad, textDecoration: 'line-through'}}>public</span></div>
						<div style={{position: 'relative', width: 100, height: 100}}><Mark x={50} y={50} ok={false} size={96} s={pop(f, fps, T(0.88))} /></div>
					</div>
				</At>
			</Stage>
		);
	}
	const N = 12;
	const back = kf(f, [[T(0.6), 0], [T(0.72), 1], [T(0.82), 0]]);
	return (
		<Stage>
			<At x={850} y={310} s={pop(f, fps, 0)} z={10}><PhotoFile w={330} glow={1} /></At>
			<At x={850} y={490} s={pop(f, fps, 4)} z={11}><Chip size={48} bg={colors.bad} color="white">public</Chip></At>
			{Array.from({length: N}).map((_, i) => {
				const a = -0.88 + (i / (N - 1)) * (Math.PI + 1.76); // leaves the top free for the words
				const p = kf(f, [[T(0.28) + i * 3, 0], [T(0.48) + i * 3, 1]]);
				const q = p - back * 0.22;
				const x = 850 + Math.cos(a) * 690 * q;
				const y = 320 + Math.sin(a) * 250 * q;
				return (
					<At key={i} x={x} y={y} s={p} r={(i % 5) * 5 - 10} z={i}>
						{i % 3 === 0 ? <Phone w={92} h={140}><CropPhoto w={83} h={131} /></Phone> : <PhotoFile w={140} />}
					</At>
				);
			})}
			<At x={850} y={90} s={pop(f, fps, T(0.62))} z={30}>
				<Chip size={58} bg={topic.soft} border={topic.accent}><span style={{color: colors.bad}}>✗</span> can't call them back</Chip>
			</At>
		</Stage>
	);
};

export const Pass: React.FC<{w?: number; until?: React.ReactNode; lit?: number}> = ({w = 860, until = '17:00', lit = 0}) => {
	const topic = useTopic();
	return (
		<div style={{width: w, background: '#FFFBEF', border: `6px solid ${topic.accent}`, borderRadius: 22, boxSizing: 'border-box', padding: '20px 36px 26px', boxShadow: '0 12px 0 rgba(0,0,0,0.1)'}}>
			<div style={{fontSize: 56, fontWeight: 900, letterSpacing: 4, color: topic.accent, borderBottom: `4px dashed ${topic.accent}`, paddingBottom: 6}}>🎫 GATE PASS</div>
			<div style={{fontSize: 38, fontWeight: 700, color: colors.muted, marginTop: 14}}>Sack:</div>
			<div style={{fontFamily: mono, fontWeight: 700, fontSize: 41, whiteSpace: 'nowrap'}}>{PETER_KEY}</div>
			<div style={{fontSize: 48, fontWeight: 800, marginTop: 16, whiteSpace: 'nowrap'}}>valid until <span style={{color: BLUE, fontSize: 64, background: `rgba(252,214,92,${lit})`, borderRadius: 12, padding: '0 14px'}}>{until}</span></div>
		</div>
	);
};

/** The officer does not get the key; she gets a pass, and the pass is a link. */
export const GatePass: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = beatClock(beats, 0);
	const pass = kf(f, [[T(0.48), 0], [T(0.6), 1]]);
	const up = kf(f, [[T(0.74), 0], [T(0.82), 1]]);
	const link = pop(f, fps, T(0.85));
	const keyO = 1 - appear(f, T(0.46));
	return (
		<Stage>
			<At x={170} y={300} s={pop(f, fps, 2)}><div style={{fontSize: 250}}>👩🏾‍💼</div></At>
			<At x={170} y={490} s={pop(f, fps, 6)}><Chip size={42}>extension officer</Chip></At>
			<At x={235} y={95} s={pop(f, fps, T(0.1)) * (1 - appear(f, T(0.48), 8))}><Chip size={42} border={topic.accent}>Peter's photo, please?</Chip></At>
			<At x={1510} y={300} s={pop(f, fps, 6)}><Shop w={310} name="STORE" /></At>
			<At x={1510} y={390} s={pop(f, fps, 8)}><Padlock w={96} /></At>
			<At x={1510} y={530} s={pop(f, fps, 10)}><PhotoFile w={130} /></At>
			<At x={interpolate(kf(f, [[T(0.28), 0], [T(0.38), 1]]), [0, 1], [1300, 830])} y={290} s={pop(f, fps, T(0.26))} o={keyO}><div style={{fontSize: 230}}>🔑</div></At>
			{keyO > 0.05 ? <Mark x={830} y={290} ok={false} size={190} s={pop(f, fps, T(0.38)) * keyO} /> : null}
			<At x={interpolate(pass, [0, 1], [1400, 845])} y={interpolate(up, [0, 1], [310, 190])} s={pass * interpolate(up, [0, 1], [1, 0.92])} r={(1 - pass) * 12}><Pass lit={appear(f, T(0.62)) * (0.7 + 0.3 * Math.sin(f / 6))} /></At>
			<FlowArrow a={[845, 372]} b={[845, 462]} p={kf(f, [[T(0.8), 0], [T(0.86), 1]])} />
			<At x={845} y={545} s={link} z={8}>
				<div style={{background: 'white', border: `6px solid ${BLUE}`, borderRadius: 22, padding: '12px 30px', textAlign: 'center'}}>
					<div style={{fontSize: 56, fontWeight: 800, color: BLUE}}>🔗 share link</div>
					<div style={{fontFamily: mono, fontWeight: 700, fontSize: 36, whiteSpace: 'nowrap'}}>http://127.0.0.1:9000/coop-photos/…</div>
				</div>
			</At>
		</Stage>
	);
};

/** left: 1 = full hour, 0 = expired. */
export const LinkCard: React.FC<{left: number; w?: number; stamp?: number}> = ({left, w = 760, stamp = 0}) => {
	const dead = left <= 0.001;
	const min = Math.ceil(left * 60);
	const c = 2 * Math.PI * 92;
	const col = dead ? '#9AA0A3' : left < 0.25 ? colors.bad : BLUE;
	return (
		<div style={{position: 'relative', width: w, height: 260, background: dead ? '#E3E1DB' : 'white', border: `6px solid ${col}`, borderRadius: 26, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 30, padding: '0 30px'}}>
			<svg width={210} height={210} style={{flexShrink: 0}}>
				<circle cx={105} cy={105} r={92} fill="white" stroke={colors.line} strokeWidth={18} />
				<circle cx={105} cy={105} r={92} fill="none" stroke={col} strokeWidth={18} strokeDasharray={`${c * left} ${c}`} transform="rotate(-90 105 105)" />
				<text x={105} y={112} textAnchor="middle" fontSize={64} fontWeight={800} fill={dead ? '#9AA0A3' : colors.ink}>{min}</text>
				<text x={105} y={152} textAnchor="middle" fontSize={34} fontWeight={700} fill={colors.muted}>min</text>
			</svg>
			<div style={{opacity: dead ? 0.45 : 1}}>
				<div style={{fontSize: 52, fontWeight: 800}}>🔗 share link</div>
				<div style={{fontFamily: mono, fontWeight: 700, fontSize: 38, color: colors.muted, lineHeight: 1.25}}>…/farmers/M004/<br />2026-12-22-maize.jpg</div>
			</div>
			{stamp > 0.01 ? (
				<At x={w / 2} y={126} s={stamp} r={-11} z={9}><div style={{color: colors.bad, border: `10px solid ${colors.bad}`, borderRadius: 18, fontSize: 96, lineHeight: 1.15, fontWeight: 900, padding: '0 30px', background: 'rgba(255,255,255,0.75)'}}>EXPIRED</div></At>
			) : null}
		</div>
	);
};

/** Beats: 0 the timer, 1 the signature. */
export const ShareLink: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = beatClock(beats, beat);
	if (beat === 0) {
		const left = interpolate(f, [T(0.06), T(0.33)], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
		const dead = left <= 0;
		const who = ['👩🏾‍💼', '👨🏿', '👧🏾'];
		return (
			<Stage>
				<At x={400} y={150} s={pop(f, fps, 2)}><LinkCard left={left} stamp={dead ? pop(f, fps, T(0.34)) : 0} /></At>
				{who.map((e, i) => {
					const x = 960 + i * 270;
					const ok = !dead;
					return (
						<React.Fragment key={e}>
							<FlowArrow a={i ? [x - 180, 60] : [800, 90]} b={[x - 80, 90]} bend={i ? 14 : 0} p={kf(f, [[T(0.03 + i * 0.05), 0], [T(0.07 + i * 0.05), 1]])} o={dead ? 0.25 : 1} />
							<At x={x} y={90} s={pop(f, fps, T(0.02 + i * 0.05))}><div style={{fontSize: 130}}>{e}</div></At>
							<At x={x} y={230} s={pop(f, fps, T(0.07 + i * 0.05))}>
								{ok ? <PhotoFile w={150} /> : <div style={{width: 150, height: 116, border: `6px dashed ${colors.bad}`, borderRadius: 14, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.bad, fontSize: 80, fontWeight: 900}}>✗</div>}
							</At>
						</React.Fragment>
					);
				})}
				<At x={850} y={376} s={pop(f, fps, T(0.44))}>
					<div style={{width: 1240, boxSizing: 'border-box', background: 'white', border: `6px solid ${colors.bad}`, borderRadius: 22, padding: '10px 34px', fontSize: 60, fontWeight: 800, color: colors.bad, textAlign: 'center', whiteSpace: 'nowrap'}}><span style={{color: colors.ink}}>The server says:</span> Request has expired</div>
				</At>
				{([['7', '1 week', 'at most', 0.56], ['⏱️', 'short time', 'choose 1 hour', 0.72], ['👩🏾‍💼', 'right person', 'send only to her', 0.83]] as [string, string, string, number][]).map(([e, a, b, at], i) => (
					<At key={a} x={280 + i * 570} y={542} s={pop(f, fps, T(at))}>
						<div style={{width: 540, height: 168, boxSizing: 'border-box', background: i ? '#E3F3EA' : topic.soft, borderRadius: 26, border: `5px solid ${i ? colors.good : topic.accent}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 26px'}}>
							{i ? <div style={{fontSize: 100}}>{e}</div> : <div style={{width: 106, height: 110, borderRadius: 16, background: 'white', border: `5px solid ${topic.accent}`, borderTopWidth: 24, boxSizing: 'border-box', textAlign: 'center', fontSize: 64, lineHeight: '78px', fontWeight: 900, color: BLUE}}>{e}</div>}
							<div style={{whiteSpace: 'nowrap'}}><div style={{fontSize: 56, fontWeight: 800}}>{a}</div><div style={{fontSize: 42, fontWeight: 600}}>{b}</div></div>
						</div>
					</At>
				))}
			</Stage>
		);
	}
	// the link broken into lines of 80 letters
	const PER = 80;
	const lines = SIGNED.match(new RegExp(`.{1,${PER}}`, 'g')) as string[];
	const sigAt = SIGNED.indexOf('X-Amz-Signature');
	const hit = sigAt + 'X-Amz-Signature='.length + 21; // the letter that gets changed
	const glow = appear(f, T(0.1));
	const swap = f > T(0.36);
	const zoom = pop(f, fps, T(0.26));
	const shown = Math.floor(interpolate(f, [0, T(0.1)], [0, SIGNED.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
	const near = SIG.slice(15, 28);
	const bad = pop(f, fps, T(0.47));
	return (
		<Stage>
			<div style={{position: 'absolute', left: 0, top: 0, width: 1700, height: 278, boxSizing: 'border-box', background: 'white', border: `5px solid ${BLUE}`, borderRadius: 22, padding: '18px 30px', fontFamily: mono, fontWeight: 700, fontSize: 36.5, lineHeight: 1.29, whiteSpace: 'pre'}}>
				{lines.map((l, i) => (
					<div key={i}>
						{l.split('').map((ch, j) => {
							const n = i * PER + j;
							const inSig = n >= sigAt;
							const h = n === hit && f > T(0.26);
							return (
								<span key={j} style={{opacity: n < shown ? (inSig ? 1 : 1 - 0.6 * glow) : 0, background: h ? (swap ? '#F3B3AB' : '#FCD65C') : inSig ? `rgba(252,226,130,${glow * (0.75 + 0.25 * Math.sin(f / 7))})` : undefined, color: h && swap ? colors.bad : inSig ? topic.accent : colors.ink}}>{h && swap ? 'b' : ch}</span>
							);
						})}
					</div>
				))}
			</div>
			<At x={300} y={345} s={pop(f, fps, T(0.13)) * (1 - appear(f, T(0.44), 8))}><Chip size={50} bg="#FCE9A8">secret signature 🖋️</Chip></At>
			<At x={1040} y={360} s={zoom * (1 - appear(f, T(0.45), 8))}>
				<div style={{fontFamily: mono, fontWeight: 700, fontSize: 90, lineHeight: 1.2, background: 'white', border: `6px solid ${swap ? colors.bad : '#E0A100'}`, borderRadius: 24, padding: '2px 30px', whiteSpace: 'pre'}}>
					…{near.split('').map((c, i) => <span key={i} style={i === 6 ? {display: 'inline-block', background: swap ? colors.bad : '#FCD65C', color: swap ? 'white' : colors.ink, borderRadius: 10, transform: `scale(${1 + 0.25 * Math.sin(kf(f, [[T(0.34), 0], [T(0.42), 1]]) * Math.PI)})`} : undefined}>{i === 6 && swap ? 'b' : c}</span>)}…
				</div>
			</At>
			<At x={850} y={452} s={bad}>
				<Shell>
					<div style={{fontSize: 46, fontWeight: 700}}>The server refuses:</div>
					<div style={{fontFamily: mono, fontWeight: 700, fontSize: 86, lineHeight: 1.15, color: colors.bad}}>SignatureDoesNotMatch</div>
				</Shell>
			</At>
			<Mark x={1440} y={440} ok={false} size={130} s={pop(f, fps, T(0.6))} />
			<At x={850} y={600} s={pop(f, fps, T(0.79))}><Chip size={50} bg={colors.bad} color="white">🎫 forged pass = no entry</Chip></At>
		</Stage>
	);
};

const Shell: React.FC<{children: React.ReactNode}> = ({children}) => (
	<div style={{position: 'relative', width: 1180, height: 186, boxSizing: 'border-box', background: 'white', border: `6px solid ${colors.bad}`, borderRadius: 24, textAlign: 'center', paddingTop: 8, whiteSpace: 'nowrap'}}>{children}</div>
);

/** Try picture: the expiry boxes, Generate URL, copy. Loops during the countdown. */
export const ExpiryBoxes: Visual = ({beatFrame: f0, beats}) => {
	const talk = Math.max(200, beats[0].dur - 50 - 12 * 30);
	const L = (12 * 30) / 2;
	const live = f0 < 15 + talk;
	// during the countdown the loop plays only the clicking part
	const u = live ? (f0 - 15) / talk : 0.36 + (((f0 - 15 - talk) % L) / L) * 0.5;
	const t = (p: number) => (live ? 15 + p * talk : f0 + (p - u) * L * 2);
	const f = f0;
	const box = (l: string, v: string, at: number) => <Input label={l} value={u > at ? v : ''} w={200} size={48} lit={u > at && u < at + 0.05 ? 1 : 0} />;
	const made = u > 0.62;
	const copied = u > 0.7;
	return (
		<Stage w={1000} h={300}>
			<div style={{position: 'absolute', inset: 0, background: 'white', border: '3px solid #C6CBD2', borderRadius: 20, boxSizing: 'border-box'}}>
				<div style={{position: 'absolute', left: 28, top: 10, fontSize: 38, fontWeight: 800}}>Temporary URL Expiration</div>
				<div style={{position: 'absolute', left: 28, top: 60, display: 'flex', gap: 20}}>{box('Days', '0', 0.41)}{box('Hours', '1', 0.47)}{box('Minutes', '0', 0.52)}</div>
				<div style={{position: 'absolute', left: 694, top: 105}}><CBtn size={34} hot={u > 0.55 && !made ? 1 : 0}>Generate URL</CBtn></div>
				<div style={{position: 'absolute', left: 28, top: 206, display: 'flex', gap: 20, alignItems: 'center'}}>
					<Input value={made ? 'http://127.0.0.1:9001/coop-photos/…' : ''} w={840} size={36} />
					<div style={{fontSize: 56, borderRadius: 12, padding: '0 6px', boxShadow: made && !copied ? '0 0 0 6px #F2B705' : undefined}}>{copied ? '✅' : '📋'}</div>
				</div>
			</div>
			<Mouse f={f} pts={[[t(0.36), 200, 130], [t(0.41), 170, 145], [t(0.47), 390, 145], [t(0.52), 610, 145], [t(0.58), 830, 140], [t(0.63), 830, 140], [t(0.69), 930, 250]]} clicks={[[t(0.6), 830, 140], [t(0.695), 930, 250]]} />
		</Stage>
	);
};

/** Quiz picture: the link is sent, forwarded, and opens for the next person too. */
export const Forwarded: Visual = ({beatFrame: f, beats, share = 0.5}) => {
	const {fps} = useVideoConfig();
	const r = quizReveal(beats[0].dur, share as number);
	const fwd = kf(f, [[r + 45, 0], [r + 75, 1]]);
	const link = <div style={{fontSize: 80, background: 'white', border: `5px solid ${BLUE}`, borderRadius: 18, padding: '0 10px', lineHeight: 1.25}}>🔗</div>;
	const p = kf(f, [[24, 0], [54, 1]]);
	return (
		<Stage h={240}>
			<At x={190} y={105} s={pop(f, fps, 10)}><div style={{fontSize: 150}}>🧑🏾‍🌾</div></At>
			<At x={190} y={210} s={pop(f, fps, 10)}><div style={{fontSize: 38, fontWeight: 700}}>you</div></At>
			<At x={850} y={105} s={pop(f, fps, 18)}><div style={{fontSize: 150}}>👩🏾‍💼</div></At>
			<At x={850} y={210} s={pop(f, fps, 18)}><div style={{fontSize: 38, fontWeight: 700}}>officer</div></At>
			<At x={1510} y={105} s={pop(f, fps, 26)}><div style={{fontSize: 150}}>👨🏿</div></At>
			<At x={1510} y={210} s={pop(f, fps, 26)}><div style={{fontSize: 38, fontWeight: 700, whiteSpace: 'nowrap'}}>someone else</div></At>
			<FlowArrow a={[300, 110]} b={[600, 110]} p={p} />
			<At x={interpolate(p, [0, 1], [330, 685])} y={110} s={pop(f, fps, 22)} z={22}>{link}</At>
			{f > r ? <FlowArrow a={[960, 110]} b={[1260, 110]} p={fwd} color={colors.good} /> : <At x={1180} y={105} s={1 + 0.06 * Math.sin(f / 8)}><div style={{fontSize: 150, fontWeight: 900, color: '#A63D57', lineHeight: 1}}>?</div></At>}
			{f > r + 45 ? <At x={interpolate(fwd, [0, 1], [990, 1345])} y={110} z={22}>{link}</At> : null}
			<At x={1010} y={42} s={pop(f, fps, r + 8)} z={24}><PhotoFile w={110} /></At>
			<At x={1645} y={60} s={pop(f, fps, r + 78)} z={24}><PhotoFile w={110} /></At>
		</Stage>
	);
};

export const visuals = {LockOrStall, PrivateBucket, PublicBucket, GatePass, ShareLink, ExpiryBoxes, Forwarded};
