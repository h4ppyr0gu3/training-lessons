import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Abs, AppBar, Arrow, BLUE, PBox, PButton, Phone, Tag, Tap, clamp, cueClock, ease, hookCue, lerp, pushed, typed} from './6-01';
import {HAND} from './3-01';
import {Term} from './2-08';
import {Envelope, Server, Stage, quizReveal} from './7-05';
import {At, Bucket, DbTable, FlowArrow, KeyTag, PhotoFile} from './5-01';
import lesson from '../../lessons/8-07.json';

/* ================================================================== */
/* 8-07 Front end and back end. Exports for later lessons:              */
/*  <NoticeBoard> cork board with one paper (a static site)             */
/*  <OrderBook>   open order book, lines written as p goes 0..1         */
/* ================================================================== */

export const NoticeBoard: React.FC<{w: number; h: number; children?: React.ReactNode}> = ({w, h, children}) => (
	<div style={{width: w, height: h + 70, position: 'relative'}}>
		{[0.14, 0.8].map((p) => <div key={p} style={{position: 'absolute', left: w * p, top: h - 10, width: w * 0.06, height: 80, background: '#7C4A26'}} />)}
		<div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, boxSizing: 'border-box', background: '#D9A86C', border: '14px solid #7C4A26', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
	</div>
);
const Notice: React.FC<{size?: number}> = ({size = 34}) => (
	<div style={{position: 'relative', background: '#FFFDF5', padding: '26px 22px 16px', textAlign: 'center', fontSize: size, fontWeight: 800, lineHeight: 1.25, boxShadow: '0 5px 0 rgba(0,0,0,0.18)', transform: 'rotate(-2deg)', whiteSpace: 'nowrap'}}>
		<div style={{position: 'absolute', left: '50%', top: 6, width: 22, height: 22, marginLeft: -11, borderRadius: 12, background: colors.bad}} />
		Market day:<br />Tuesday<br />🌽🫘🍅
	</div>
);

export const OrderBook: React.FC<{w: number; lines: string[]; p: number; size?: number}> = ({w, lines, p, size = 40}) => (
	<div style={{width: w, background: '#7A4A1E', borderRadius: 14, padding: 10, boxSizing: 'border-box'}}>
		<div style={{background: '#FFFBEF', borderRadius: 6, padding: '6px 16px'}}>
			{lines.map((l, i) => {
				const q = interpolate(p, [i / lines.length, (i + 1) / lines.length], [0, 1], clamp);
				return <div key={i} style={{fontFamily: HAND, fontSize: size, color: '#27408B', borderBottom: '2px solid #A9C4DE', height: size * 1.35, whiteSpace: 'nowrap'}}><span style={{clipPath: `inset(-10px ${100 - q * 100}% -10px 0)`, display: 'inline-block'}}>{l}</span></div>;
			})}
		</div>
	</div>
);

/* ---------------- hook ---------------- */

const BoardOrKeeper: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = hookCue(lesson, beats[0].dur);
	const same = cue('the same paper');
	const shop = cue('At the co-op');
	const wr = cue('writes your');
	const own = cue('gives you your own');
	const at = (t: number) => (f > t ? pop(f, fps, t) : 0);
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<Abs x={0} y={0} s={pop(f, fps, 4)}><NoticeBoard w={340} h={240}><Notice size={36} /></NoticeBoard></Abs>
			{['👩🏾', '👨🏿', '👵🏾'].map((p, i) => <At key={p} x={60 + i * 110} y={375} s={at(same + i * 7)}><div style={{fontSize: 96, lineHeight: 1}}>{p}</div></At>)}
			<div style={{position: 'absolute', left: 366, top: 10, height: 430, borderLeft: '6px dashed #CFC7B8', opacity: ease(f, shop, shop + 8)}} />
			<At x={480} y={100} s={at(shop)}><div style={{fontSize: 180, lineHeight: 1.1}}>👨🏾‍💼</div></At>
			<Abs x={580} y={30} s={at(wr - 8)}><OrderBook w={180} lines={['Amina', 'beans', '5 kg']} p={ease(f, wr, own)} size={34} /></Abs>
			<div style={{position: 'absolute', left: 390, top: 204, width: 370, height: 26, background: '#8C6430', borderRadius: 8, opacity: ease(f, shop, shop + 8)}} />
			<At x={lerp(600, 640, ease(f, own, own + 24))} y={lerp(180, 360, ease(f, own, own + 24))} s={at(own)} r={-4} z={5}>
				<div style={{background: 'white', border: '3px solid #C9C0B0', padding: '10px 18px', fontSize: 36, fontWeight: 700, lineHeight: 1.2, textAlign: 'center', whiteSpace: 'nowrap'}}>🧾 Receipt<br />for <b style={{color: BLUE}}>Amina</b></div>
			</At>
			<At x={450} y={375} s={at(shop + 8)}><div style={{fontSize: 110, lineHeight: 1}}>🧕🏾</div></At>
		</div>
	);
};

/* ---------------- static and dynamic ---------------- */

const PX = [500, 915, 1330];
const WHO: [string, string][] = [['👩🏾', 'Amina'], ['👨🏿', 'Baraka'], ['👵🏾', 'Grace']];

const StaticDynamic: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lesson, '8-07/StaticDynamic', beat, beats);
	const at = (t: number) => (f > t ? pop(f, fps, t) : 0);
	const st = beat === 0;
	const send = st ? cue('The server sends') : cue('The server makes');
	const farm = st ? cue('Our farm') : cue('and it can remember');
	const calc = st ? cue('Even the calculator') : 0;
	const runs = st ? cue('because it runs') : 0;
	const apps = st ? [] : [cue('Bus booking'), cue('mobile money'), cue('a chat group')];
	const arrive = (i: number) => send + (st ? 34 + i * 6 : 30 + i * 22);
	const kg = [2, 3, 5];
	return (
		<Stage>
			<Server x={90} y={250} w={250} f={f} name="server" s={st ? pop(f, fps, 4) : 1} />
			{st ? (
				<Abs x={60} y={0} s={pop(f, fps, 8) * 0.86} origin="0 0"><NoticeBoard w={340} h={210}><Notice size={32} /></NoticeBoard></Abs>
			) : (
				<>
					<At x={150} y={120} s={at(8)}><div style={{fontSize: 210, lineHeight: 1.1}}>👨🏾‍💼</div></At>
					<Abs x={250} y={50} s={at(farm)} z={9}><OrderBook w={200} lines={['Amina ✓', 'Baraka ✓', 'Grace ✓']} p={ease(f, farm, farm + 40)} size={36} /></Abs>
				</>
			)}
			<Tag x={215} y={600} text={st ? 'STATIC' : 'DYNAMIC'} size={52} s={at(10)} mid />
			{WHO.map(([e, n], i) => {
				const a = arrive(i);
				const p = ease(f, a - 26, a);
				const got = f > a;
				const app = f > apps[i];
				return (
					<React.Fragment key={n}>
						<Phone x={PX[i]} y={70} w={370} h={490}>
							{!got ? <div style={{textAlign: 'center', fontSize: 74, marginTop: 130, color: colors.muted}}>{'•'.repeat(1 + (Math.floor(Math.max(0, f) / 10) % 3))}</div> : null}
							{got && st ? (
								f > calc ? (
									<div style={{textAlign: 'center', padding: '10px 18px'}}>
										<div style={{fontSize: 38, fontWeight: 800, color: '#2e7d32'}}>Price calculator</div>
										<div style={{fontSize: 40, fontWeight: 700, marginTop: 20}}>Maize</div>
										<div style={{fontSize: 52, fontWeight: 800, color: BLUE, fontFamily: mono}}>50 × {kg[i]}</div>
										<div style={{background: '#2e7d32', color: 'white', borderRadius: 12, fontSize: 38, fontWeight: 800, margin: '16px 0', padding: '6px 0'}}>Calculate</div>
										<div style={{fontSize: 48, fontWeight: 800, opacity: ease(f, runs + i * 6, runs + i * 6 + 8)}}>Total: <span style={{color: BLUE}}>{50 * kg[i]}</span></div>
									</div>
								) : (
									<div>
										<div style={{background: '#2e7d32', color: 'white', fontSize: 36, fontWeight: 800, textAlign: 'center', padding: '14px 0'}}>Tumaini Co-op</div>
										<div style={{fontSize: 110, textAlign: 'center', lineHeight: 1.3}}>🌽</div>
										<div style={{fontSize: 36, fontWeight: 700, padding: '0 22px', lineHeight: 1.35}}>Maize <b style={{float: 'right', color: BLUE}}>50</b><br />Beans <b style={{float: 'right', color: BLUE}}>120</b></div>
										<div style={{fontSize: 34, padding: '4px 22px', color: colors.muted, fontStyle: 'italic'}}>example prices</div>
									</div>
								)
							) : null}
							{got && !st ? (
								<div style={{textAlign: 'center'}}>
									<div style={{background: [topic.accent, BLUE, '#B4570B'][i], color: 'white', fontSize: 42, fontWeight: 800, padding: '14px 0'}}>Hello, {n}!</div>
									{app ? (
										<div style={{transform: `scale(${pop(f, fps, apps[i])})`}}>
											<div style={{fontSize: 110, lineHeight: 1.3}}>{['🚌', '📱💰', '💬'][i]}</div>
											<div style={{fontSize: 38, fontWeight: 800, lineHeight: 1.3}}>{[<>Your seat: <span style={{color: BLUE}}>14</span></>, <>Your statement</>, <>Your messages</>][i]}</div>
											<div style={{fontSize: 34, color: colors.muted, fontWeight: 600}}>{['bus booking', 'mobile money', 'chat group'][i]}</div>
										</div>
									) : <div style={{fontSize: 120, marginTop: 40}}>{e}</div>}
								</div>
							) : null}
						</Phone>
						{f > a - 28 && f < a + 2 ? <At x={lerp(350, PX[i] + 185, p)} y={330 - 160 * Math.sin(Math.PI * p)} z={30}><div style={{fontSize: 110, lineHeight: 1, filter: st ? undefined : `hue-rotate(${i * 110}deg)`}}>📄</div></At> : null}
						<At x={PX[i] + 185} y={598}><div style={{fontSize: 44, fontWeight: 800, whiteSpace: 'nowrap'}}>{e} {n}</div></At>
						{i < 2 ? <At x={PX[i] + 392} y={300} s={at(st ? farm + i * 5 : arrive(i + 1) + 10)} z={31}><div style={{width: 80, height: 80, borderRadius: 40, background: st ? colors.good : colors.bad, color: 'white', fontSize: 60, fontWeight: 800, textAlign: 'center', lineHeight: '72px'}}>{st ? '=' : '≠'}</div></At> : null}
					</React.Fragment>
				);
			})}
			<Tag x={1100} y={32} text={st ? (f > runs ? 'the maths runs on the visitor’s phone' : 'same files for everyone') : f > farm ? 'it can remember' : 'a page for each visitor'} size={48} s={st ? (f > runs ? at(runs) : at(send)) : f > farm ? at(farm) : at(send)} mid />
		</Stage>
	);
};

/* ---------------- front and back ---------------- */

const ShopFrontBack: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lesson, '8-07/ShopFrontBack', beat, beats);
	const at = (t: number) => (f > t ? pop(f, fps, t) : 0);
	const fr = cue('The front end is');
	const langs = [cue('H T M L'), cue('C S S'), cue('and JavaScript')];
	const br = cue('in your browser');
	const bk = cue('The back end is');
	const cd = cue('Server code');
	const db = cue('A database');
	const bu = cue('And a storage');
	const hf = ease(f, fr, fr + 10) * (1 - ease(f, bk - 6, bk + 4));
	const hb = ease(f, bk, bk + 10);
	const L: [string, string, string][] = [['🧱', 'HTML', '#B4570B'], ['🎨', 'CSS', BLUE], ['⚡', 'JavaScript', '#8A6D00']];
	const card = (x: number, t: number, big: React.ReactNode, name: string, what: string, w = 300) => (
		<Abs x={x} y={170} w={w} s={at(t)} z={8}>
			<div style={{height: 440, boxSizing: 'border-box', background: 'white', border: `6px solid ${topic.accent}`, borderRadius: 26, textAlign: 'center', paddingTop: 14}}>
				<div style={{height: 230, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{big}</div>
				<div style={{fontSize: 42, fontWeight: 800, lineHeight: 1.1, color: topic.accent}}>{name}</div>
				<div style={{fontSize: 38, fontWeight: 700, lineHeight: 1.15, marginTop: 10}}>{what}</div>
			</div>
		</Abs>
	);
	return (
		<Stage>
			<svg width={1700} height={640} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
				<path d="M0 104 L60 4 H1640 L1700 104 Z" fill="#9C5A3C" stroke="#6E3B25" strokeWidth={6} strokeLinejoin="round" />
				<rect x={20} y={104} width={620} height={530} fill={hf > 0.4 ? '#FFF3C4' : '#F7E9CC'} stroke="#8C6430" strokeWidth={7} />
				<rect x={680} y={104} width={1000} height={530} fill={hb > 0.4 ? topic.soft : '#E6D7B8'} stroke="#8C6430" strokeWidth={7} />
				<rect x={638} y={104} width={44} height={530} fill="#8C6430" />
			</svg>
			<div style={{position: 'absolute', left: 60, width: 560, top: 24, textAlign: 'center', color: 'white', fontSize: 54, fontWeight: 800, opacity: ease(f, 4, 16), transform: `scale(${1 + 0.1 * hf})`}}>FRONT END</div>
			<div style={{position: 'absolute', left: 700, width: 960, top: 24, textAlign: 'center', color: 'white', fontSize: 54, fontWeight: 800, opacity: ease(f, 14, 26), transform: `scale(${1 + 0.06 * hb})`}}>BACK END{f > bk ? ' = the back office' : ''}</div>
			{/* front: customer and counter */}
			<At x={150} y={270} s={at(8)}><div style={{fontSize: 210, lineHeight: 1.1}}>🧕🏾</div></At>
			<Phone x={290} y={130} w={300} h={260} s={at(fr)}>
				<div style={{background: '#2e7d32', color: 'white', fontSize: 34, fontWeight: 800, textAlign: 'center', padding: '8px 0'}}>Tumaini Co-op</div>
				<div style={{textAlign: 'center', fontSize: 84, lineHeight: 1.25}}>🌽🫘</div>
			</Phone>
			<Tap x={430} y={300} f={f} at={fr + 50} o={ease(f, fr + 26, fr + 40) * (1 - ease(f, langs[0] - 6, langs[0]))} />
			<Tag x={440} y={418} text="in your browser" size={38} s={at(br)} color={colors.good} mid />
			{L.map(([e, n, c], i) => (
				<Abs key={n} x={[36, 226, 390][i]} y={474} w={[180, 154, 238][i]} s={at(langs[i])}>
					<div style={{background: 'white', border: `6px solid ${c}`, borderRadius: 20, textAlign: 'center', height: 136, boxSizing: 'border-box'}}>
						<div style={{fontSize: 60, lineHeight: 1.15}}>{e}</div>
						<div style={{fontSize: 40, fontWeight: 800, color: c, lineHeight: 1.1}}>{n}</div>
					</div>
				</Abs>
			))}
			{/* back: three rooms */}
			{f > bk && f < cd ? <At x={1180} y={370} s={at(bk)}><div style={{fontSize: 150, whiteSpace: 'nowrap', lineHeight: 1}}><span style={{opacity: 0.45}}>🚪 🚪 🚪</span></div></At> : null}
			{card(712, cd, <div style={{fontSize: 190, lineHeight: 1}}>👨🏾‍💼<div style={{position: 'absolute', right: 14, bottom: 0, background: '#1E2420', color: '#8FE0B0', fontFamily: mono, fontSize: 44, fontWeight: 800, borderRadius: 12, padding: '0 14px', lineHeight: 1.3}}>{'{ }'}</div></div>, 'Server code', 'the shopkeeper')}
			{card(1030, db, <OrderBook w={230} lines={['1 Amina', '2 Baraka', '3 Grace']} p={ease(f, db + 6, db + 44)} size={42} />, 'Database', 'the order book')}
			{card(1348, bu, (
				<div style={{position: 'relative', width: 250, height: 220, textAlign: 'left', flexShrink: 0}}>
					<Bucket x={15} y={56} w={220} h={170}>
						{[0, 1].map((i) => <At key={i} x={75 + i * 70} y={lerp(-60, 74, ease(f, bu + 10 + i * 12, bu + 26 + i * 12))} r={i ? 8 : -8} s={0.5} o={ease(f, bu + 8 + i * 12, bu + 14 + i * 12)}><PhotoFile kind={i ? 'maize' : 'beans'} w={190} /></At>)}
					</Bucket>
				</div>
			), 'Storage bucket', 'the store room')}
		</Stage>
	);
};

/* ---------------- an order travels ---------------- */

const KEY = 'orders/amina-sack.jpg';
const COLS = [{name: 'id', w: 56}, {name: 'name', w: 130}, {name: 'product', w: 156}, {name: 'kg', w: 70}, {name: 'photo', w: 438}];

const OrderTravels: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lesson, '8-07/OrderTravels', beat, beats);
	const fb = cue('beans');
	const fk = cue('five kilos');
	const fp = cue('with a photo.');
	const sv = cue('The server code');
	const inb = cue('in the bucket');
	const row = cue('and writes');
	const nm = cue("with the photo's name");
	const th = cue('Then it makes');
	const her = cue('just for her');
	const send = sv - 6;
	const go = ease(f, send + 4, send + 24);
	const up = ease(f, inb - 24, inb + 4);
	const kb = ease(f, inb + 8, inb + 22);
	const kd = ease(f, nm - 4, nm + 20);
	const back = ease(f, th + 8, th + 32);
	const done = f > th + 32;
	const thumb = f > fp + 6;
	return (
		<Stage>
			<Phone x={0} y={0} w={410} h={632}>
				<AppBar title={done ? 'Thank you' : 'Order form'} color="#2e7d32" />
				{done ? (
					<div style={{textAlign: 'center', padding: '30px 14px', transform: `scale(${pop(f, fps, th + 32)})`}}>
						<div style={{fontSize: 130, lineHeight: 1.2}}>✅</div>
						<div style={{fontSize: 50, fontWeight: 800, lineHeight: 1.2}}>Thank you,<br /><span style={{color: topic.accent, display: 'inline-block', transform: `scale(${1 + 0.18 * Math.sin(Math.PI * ease(f, her, her + 24))})`}}>Amina!</span></div>
						<div style={{fontSize: 36, marginTop: 18, lineHeight: 1.3}}>We saved<br />your order:<br />Beans, <b style={{color: BLUE}}>5 kg</b></div>
					</div>
				) : (
					<div style={{padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: 9}}>
						<PBox name="Name" h={56} value={typed(f, 8, 20, 'Amina')} />
						<PBox name="Product" h={56} value={typed(f, fb, 14, 'Beans')} focus={f > fb && f < fk} />
						<PBox name="Kg" h={56} value={<span style={{color: BLUE}}>{f > fk ? '5' : ''}</span>} focus={f > fk && f < fp} />
						<div style={{height: 120, border: '3px dashed #B9B2A3', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, fontWeight: 700, color: colors.muted}}>
							{thumb ? <div style={{transform: `scale(${pop(f, fps, fp + 6)})`}}><PhotoFile kind="beans" w={132} /></div> : '📷 photo'}
						</div>
						<PButton text="Send" h={66} color="#2e7d32" push={pushed(f, send)} />
					</div>
				)}
			</Phone>
			{!done ? <Tap x={205} y={588} f={f} at={send} o={ease(f, fp + 14, fp + 24) * (1 - ease(f, send + 14, send + 24))} /> : null}

			<Server x={590} y={250} w={220} f={f} glow={f > sv && f < th + 20 ? 0.7 : 0} />
			<At x={700} y={170}><div style={{fontSize: 140, lineHeight: 1.1}}>👨🏾‍💼</div></At>
			<Tag x={700} y={540} text="server code" size={42} s={pop(f, fps, 6)} mid />
			<Arrow x1={420} y1={330} x2={575} y2={330} p={go} />
			<Envelope x={lerp(330, 640, go)} y={420} w={180} to="POST" size={40} color={topic.accent} s={f > send + 2 ? 1 : 0} o={1 - ease(f, send + 26, send + 36)} />

			<Bucket x={1090} y={24} w={400} h={250} name="bucket" size={38} glow={interpolate(f, [inb, inb + 8, row, row + 10], [0, 1, 1, 0], clamp)} />
			<At x={lerp(760, 1290, up)} y={lerp(330, 118, up) - 110 * Math.sin(Math.PI * up)} s={f > inb - 30 ? pop(f, fps, inb - 30) : 0} z={14}><PhotoFile kind="beans" w={lerp(120, 170, up)} /></At>
			<Arrow x1={840} y1={280} x2={1070} y2={150} p={up} />
			<At x={lerp(1290, 1455, kd)} y={lerp(300, 506, kd)} s={kb * lerp(1, 0.8, kd)} o={1 - ease(f, nm + 16, nm + 24)} z={34}><KeyTag text={KEY} size={42} /></At>

			<DbTable x={845} y={360} title="orders" cols={COLS} size={34} rowH={74} rows={[['7', 'Amina', 'Beans', <span key="5" style={{color: BLUE}}>5</span>, <span key="k" style={{color: topic.accent, opacity: ease(f, nm + 16, nm + 24)}}>{KEY}</span>]]} rowO={() => ease(f, row, row + 16)} rowLit={() => interpolate(f, [row, row + 10, th, th + 16], [0, 0.9, 0.9, 0.3], clamp)} />
			<Tag x={1270} y={590} text="🗄️ database: the order book" size={42} s={f > row ? pop(f, fps, row) : 0} color={BLUE} mid />
			<FlowArrow a={[1440, 430]} b={[1440, 250]} p={ease(f, nm + 26, nm + 40)} color={colors.good} />

			{back > 0 && back < 1 ? <At x={lerp(690, 300, back)} y={330 - 60 * Math.sin(Math.PI * back)} z={35}><div style={{fontSize: 120, lineHeight: 1}}>📄</div></At> : null}
			<Arrow x1={575} y1={470} x2={420} y2={470} p={back} color={colors.good} />
		</Stage>
	);
};

/* ---------------- GET and POST ---------------- */

const PostcardEnvelope: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lesson, '8-07/PostcardEnvelope', beat, beats);
	const at = (t: number) => (f > t ? pop(f, fps, t) : 0);
	const g = cue('GET is');
	const det = cue('the details');
	const eye = cue('for everyone');
	const rd = cue('Use it for reading');
	const p = cue('POST is');
	const hand = cue('handed in');
	const sv = cue('Use it for forms');
	const r1 = cue('Reading, GET');
	const r2 = cue('Saving, POST');
	const G = '#B4570B';
	const X = lerp(460, 20, ease(f, p - 16, p));
	const near = ease(f, hand, hand + 24);
	const pill = (x: number, y: number, t: number, final: number, icon: string, a: string, b: string, c: string) => (
		<Abs x={x} y={y} w={760} s={at(t) * (1 + 0.08 * Math.sin(Math.PI * ease(f, final, final + 20)))}>
			<div style={{background: f > final ? c : 'white', color: f > final ? 'white' : c, border: `6px solid ${c}`, borderRadius: 30, textAlign: 'center', fontSize: 54, fontWeight: 800, padding: '12px 0', whiteSpace: 'nowrap'}}>{icon} {a} → <span style={{fontFamily: mono}}>{b}</span></div>
		</Abs>
	);
	return (
		<Stage>
			{f < g ? <><At x={400} y={260} s={pop(f, fps, 4)}><div style={{fontSize: 200, lineHeight: 1}}>📱</div></At><Arrow x1={540} y1={260} x2={1120} y2={260} p={ease(f, 10, 34)} /><Server x={1180} y={150} w={250} f={f} s={pop(f, fps, 10)} /></> : null}
			<Abs x={X} y={10} w={780} s={at(g)}>
				<div style={{height: 420, background: '#FFFDF5', border: `7px solid ${G}`, borderRadius: 18, boxSizing: 'border-box', position: 'relative'}}>
					<div style={{position: 'absolute', left: 30, top: 16, fontFamily: mono, fontSize: 84, fontWeight: 800, color: G}}>GET</div>
					<div style={{position: 'absolute', left: 206, top: 40, fontSize: 48, fontWeight: 700}}>= a postcard</div>
					<div style={{position: 'absolute', right: 26, top: 22, width: 96, height: 110, border: `5px dashed ${G}`, fontSize: 66, textAlign: 'center', lineHeight: '100px'}}>🐄</div>
					<div style={{position: 'absolute', left: 30, right: 30, top: 172, background: '#FFE08A', borderRadius: 14, padding: '12px 0', textAlign: 'center', fontFamily: mono, fontSize: 46, fontWeight: 800, whiteSpace: 'nowrap', clipPath: `inset(0 ${100 - 100 * ease(f, det, det + 30)}% 0 0)`}}>/order?name=Amina&amp;kg=5</div>
					<div style={{position: 'absolute', left: 0, right: 0, top: 286, textAlign: 'center', fontSize: 46, fontWeight: 800, color: colors.bad, transform: `scale(${at(eye)})`}}><span style={{fontSize: 90, verticalAlign: '-18%'}}>👀 👀</span> everyone can see</div>
				</div>
			</Abs>
			<Abs x={900} y={10} w={780} s={at(p)}>
				<div style={{height: 420, position: 'relative'}}>
					<div style={{position: 'absolute', left: 30, top: 16, fontFamily: mono, fontSize: 84, fontWeight: 800, color: topic.accent}}>POST</div>
					<div style={{position: 'absolute', left: 250, top: 40, fontSize: 48, fontWeight: 700, whiteSpace: 'nowrap'}}>= a sealed envelope</div>
					<Envelope x={lerp(200, 330, near)} y={270} w={360} />
					<At x={lerp(200, 330, near)} y={280} z={30}><div style={{fontSize: 100, lineHeight: 1}}>🔒</div></At>
					<Server x={560} y={150} w={200} f={f} s={at(hand - 10)} />
					<div style={{position: 'absolute', left: 60, width: 700, top: 372, height: 30, background: '#8C6430', borderRadius: 8, opacity: ease(f, hand - 10, hand)}} />
				</div>
			</Abs>
			{pill(X + 10, 485, rd, r1, '📖', 'Reading', 'GET', G)}
			{pill(910, 485, sv, r2, '💾', 'Saving', 'POST', topic.accent)}
		</Stage>
	);
};

/* ---------------- 200, 404, 500 ---------------- */

const AnswerNumbers: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lesson, '8-07/AnswerNumbers', beat, beats);
	const T = [cue('Two hundred'), cue('Four oh four'), cue('Five hundred')];
	const sub = [T[0] + 14, cue('the visitor'), cue('a problem')];
	const Q = ['"GET / HTTP/1.1" ', '"GET /goats HTTP/1.1" ', '"POST /order HTTP/1.1" '];
	const N = ['200', '404', '500'];
	const LC = ['#8FE0B0', '#FFC27A', '#FF9D91'];
	const C = [colors.good, '#B4570B', colors.bad];
	const D: [string, string, string][] = [['🌽', 'OK', 'Here is your maize.'], ['🐐❓', 'Not found', 'We don’t have that here.'], ['🛠️', 'Server error', 'Problem in the back office.']];
	const out = N.filter((_, i) => f > T[i] - 10).map((n, i) => ({
		t: <>192.168.1.57 - - [...] {Q[i]}<span style={{color: '#1E2420', background: LC[i], borderRadius: 8, fontWeight: 800, padding: '0 10px'}}>{n}</span> -</>,
	}));
	return (
		<Stage>
			<Term w={1700} h={262} f={f + 200} fs={46} lines={3} items={out.length ? [{p: '', cmd: '', out}] : [{p: '', cmd: 'The server writes down every answer:', cc: '#A9B5AD'}]} />
			{N.map((n, i) => (
				<Abs key={n} x={i * 575} y={300} w={550} s={f > T[i] ? pop(f, fps, T[i]) : 0}>
					<div style={{height: 330, boxSizing: 'border-box', background: 'white', border: `7px solid ${C[i]}`, borderRadius: 30, textAlign: 'center', paddingTop: 10}}>
						<div style={{fontSize: 100, lineHeight: 1.2, whiteSpace: 'nowrap'}}>{D[i][0]}</div>
						<div style={{fontSize: 56, fontWeight: 800, color: C[i], whiteSpace: 'nowrap', lineHeight: 1.2}}><span style={{fontFamily: mono, fontSize: 72}}>{n}</span> {D[i][1]}</div>
						<div style={{fontSize: 40, fontWeight: 700, marginTop: 14, opacity: ease(f, sub[i], sub[i] + 10), whiteSpace: 'nowrap'}}>{D[i][2]}</div>
					</div>
				</Abs>
			))}
		</Stage>
	);
};

/* ---------------- sort: static or dynamic ---------------- */

const CARDS: [string, string, 0 | 1][] = [['🌽', 'co-op price page', 0], ['🚌', 'bus booking', 1], ['🍲', 'recipe page', 0], ['📱💰', 'mobile money', 1]];
const Card: React.FC<{i: number; w?: number; h?: number; size?: number}> = ({i, w = 240, h = 210, size = 36}) => {
	const topic = useTopic();
	return (
		<div style={{width: w, height: h, boxSizing: 'border-box', background: 'white', border: `5px solid ${topic.accent}`, borderRadius: 24, textAlign: 'center', paddingTop: 10}}>
			<div style={{fontSize: h * 0.4, lineHeight: 1.2, whiteSpace: 'nowrap'}}>{CARDS[i][0]}</div>
			<div style={{fontSize: size, fontWeight: 800, lineHeight: 1.1, padding: '0 6px'}}>{CARDS[i][1]}</div>
		</div>
	);
};
const SortCards: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	return (
		<div style={{position: 'relative', width: 1010, height: 300}}>
			{CARDS.map((_, i) => <Abs key={i} x={i * 255} y={30} s={f > 60 + i * 28 ? pop(f, fps, 60 + i * 28) : 0}><Card i={i} /></Abs>)}
		</div>
	);
};
const SortAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lesson, '8-07/SortAnswer', beat, beats);
	const t = [cue('The price page'), cue('The bus booking'), cue('and the recipe'), cue('and the mobile')];
	const w0 = cue('the same for');
	const w1 = cue('made for each');
	const bin = (x: number, name: string, icon: string, note: string, at: number, c: string) => (
		<Abs x={x} y={250} w={810} s={pop(f, fps, 4)}>
			<div style={{height: 380, boxSizing: 'border-box', border: `8px solid ${c}`, borderRadius: 34, background: 'rgba(255,255,255,0.6)'}}>
				<div style={{background: c, color: 'white', fontSize: 50, fontWeight: 800, textAlign: 'center', padding: '6px 0', borderRadius: '22px 22px 0 0'}}>{icon} {name}</div>
				<div style={{position: 'absolute', left: 0, right: 0, bottom: 18, textAlign: 'center', fontSize: 42, fontWeight: 800, color: c, opacity: ease(f, at, at + 10)}}>{note}</div>
			</div>
		</Abs>
	);
	const slot = [0, 0, 1, 1];
	return (
		<Stage>
			{bin(0, 'STATIC', '📌', 'the same for everyone', w0, BLUE)}
			{bin(890, 'DYNAMIC', '👨🏾‍💼', 'made for each person', w1, '#B4570B')}
			{CARDS.map(([, , b], i) => {
				const p = ease(f, t[i] + 4, t[i] + 26);
				return <At key={i} x={lerp(220 + i * 420, (b ? 890 : 0) + 230 + slot[i] * 350, p)} y={lerp(110, 440, p) - 40 * Math.sin(Math.PI * p)} s={pop(f, fps, 2 + i * 3)} z={10}><Card i={i} w={310} h={200} size={38} /></At>;
			})}
		</Stage>
	);
};

/* ---------------- quiz ---------------- */

const QuizPhoto: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const rv = quizReveal(lesson, beats[0].dur);
	const p = ease(f, rv, rv + 22);
	const k = ease(f, rv + 40, rv + 54);
	const wob = (1 - p) * Math.sin(f / 9) * 14;
	return (
		<Stage h={240}>
			<DbTable x={40} y={40} title="orders" cols={[{name: 'name', w: 130}, {name: 'product', w: 160}, {name: 'photo', w: 438}]} size={34} rowH={66} rows={[['Amina', 'Beans', k > 0.05 ? <span key="k" style={{color: topic.accent, opacity: k}}>{KEY}</span> : '?']]} />
			<Bucket x={1290} y={6} w={320} h={232} name="bucket" size={36} />
			<At x={lerp(1010, 1450, p) + wob} y={lerp(120, 104, p) - 60 * Math.sin(Math.PI * p)} s={pop(f, fps, 24)} z={12}><PhotoFile kind="beans" w={lerp(190, 150, p)} /></At>
			<Arrow x1={800} y1={165} x2={1270} y2={165} p={k} color={colors.good} />
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {BoardOrKeeper, StaticDynamic, ShopFrontBack, OrderTravels, PostcardEnvelope, AnswerNumbers, SortCards, SortAnswer, QuizPhoto};
