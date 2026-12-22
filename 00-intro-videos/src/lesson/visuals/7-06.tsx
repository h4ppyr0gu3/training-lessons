import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Abs, Arrow, BLUE, Phone, Tag, Tap, clamp, cueClock, ease, hookCue, lerp} from './6-01';
import {EnterKey, OUT, Term, YELLOW} from './2-08';
import type {TermItem} from './2-08';
import {Keycap, tap} from './1-05';
import {Envelope, Stage, quizReveal} from './7-05';
import lessonJson from '../../lessons/7-06.json';

/* ================================================================== */
/* 7-06 Ports. Exports <Door> (numbered door that opens) and           */
/* <Building> (roof with an address) for later lessons.                */
/* ================================================================== */

/** A numbered door. open 0..1 swings the leaf and shows `icon`; `label` sits under it. */
export const Door: React.FC<{x: number; y: number; n: React.ReactNode; w?: number; h?: number; open?: number; icon?: React.ReactNode; label?: React.ReactNode; glow?: number; s?: number; dim?: number; size?: number; labelO?: number}> = ({x, y, n, w = 170, h = 210, open = 0, icon, label, glow = 0, s = 1, dim = 0, size = 48, labelO = 1}) => {
	const topic = useTopic();
	return (
		<Abs x={x} y={y} w={w} s={s} o={1 - dim * 0.55} z={6}>
			<div style={{textAlign: 'center', fontFamily: mono, fontSize: size, fontWeight: 800, color: glow > 0.5 ? 'white' : BLUE, background: glow > 0.5 ? BLUE : 'white', border: `4px solid ${BLUE}`, borderRadius: 14, lineHeight: 1.15, marginBottom: 10}}>{n}</div>
			<div style={{position: 'relative', height: h, background: '#FFF6D6', border: '8px solid #7C4A26', borderBottomWidth: 4, boxSizing: 'border-box', borderRadius: '12px 12px 0 0', boxShadow: `0 0 0 ${10 * glow}px #F2C230`}}>
				<div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: w * 0.5, transform: `scale(${0.6 + 0.4 * open})`, opacity: open}}>{icon}</div>
				<div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: '100%', background: '#B07344', transformOrigin: 'left center', transform: `scaleX(${1 - 0.88 * open}) skewY(${open * 5}deg)`, borderRight: '4px solid #7C4A26', boxSizing: 'border-box'}}>
					<div style={{position: 'absolute', right: 12, top: '48%', width: 16, height: 16, borderRadius: 8, background: '#F2C230'}} />
				</div>
			</div>
			{label ? <div style={{textAlign: 'center', fontSize: 36, fontWeight: 800, marginTop: 8, marginLeft: -24, marginRight: -24, whiteSpace: 'nowrap', opacity: labelO, lineHeight: 1.1}}>{label}</div> : null}
		</Abs>
	);
};

/** House shape with an address on the roof. */
export const Building: React.FC<{x: number; y: number; w: number; h: number; roof?: number; title: React.ReactNode; glow?: number; s?: number; size?: number; children?: React.ReactNode}> = ({x, y, w, h, roof = 100, title, glow = 0, s = 1, size = 58, children}) => {
	const topic = useTopic();
	return (
		<Abs x={x} y={y} w={w} h={h} s={s} origin="50% 100%">
			<svg width={w} height={h} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
				<path d={`M${-16},${roof} L${w * 0.09},4 H${w * 0.91} L${w + 16},${roof} Z`} fill={glow > 0.5 ? BLUE : topic.accent} stroke={glow > 0.02 ? '#F2C230' : 'none'} strokeWidth={12 * glow} strokeLinejoin="round" />
				<rect x={0} y={roof} width={w} height={h - roof} fill="#F1E3C8" stroke="#D8C49C" strokeWidth={5} />
			</svg>
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: roof, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: size, fontWeight: 800, whiteSpace: 'nowrap'}}>{title}</div>
			{children}
		</Abs>
	);
};

/* ---------------- hook ---------------- */

const DistrictOffice: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = hookCue(lessonJson, beats[0].dur);
	const addr = cue('with one address');
	const t = [cue('births'), cue('land'), cue('permits')];
	const need = cue('You need the building');
	const dn = cue('and the door');
	const D = [['1', '👶🏾', 'Births'], ['2', '🌍', 'Land'], ['3', '📜', 'Permits']];
	const q = [['🧕🏾', '👨🏿'], ['👵🏾', '👨🏾‍🌾'], ['👩🏿']];
	const b = f > need ? 0.5 + 0.5 * Math.sin((f - need) / 5) : 0;
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<Building x={20} y={0} w={720} h={450} roof={104} s={pop(f, fps, 4)} size={46} glow={f > dn ? 0 : Math.max(ease(f, addr, addr + 8) - ease(f, addr + 30, addr + 40), b)} title={<div style={{textAlign: 'center', lineHeight: 1.1}}>DISTRICT OFFICE<div style={{fontSize: 36, opacity: ease(f, addr, addr + 10)}}>📍 one address</div></div>}>
				{D.map(([n, i, l], k) => (
					<Door key={n} x={50 + k * 225} y={118} w={165} h={128} n={n} icon={i} label={l} open={ease(f, t[k], t[k] + 14)} labelO={ease(f, t[k], t[k] + 8)} glow={k === 1 ? ease(f, dn, dn + 8) : 0} s={f > cue('Inside') ? pop(f, fps, cue('Inside') + k * 5) : 0} />
				))}
				{q.map((people, k) =>
					people.map((p, j) => (
						<div key={`${k}${j}`} style={{position: 'absolute', left: 62 + k * 225 + j * 76 + (1 - ease(f, t[k] + 4, t[k] + 30)) * 500, top: 368, fontSize: 60, lineHeight: 1.1, opacity: ease(f, t[k] + 4, t[k] + 14), zIndex: 9}}>{p}</div>
					)),
				)}
			</Building>
		</div>
	);
};

/* ---------------- client and server ---------------- */

const ClientServer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '7-06/ClientServer', beat, beats);
	const br = cue('like your phone');
	const an = cue('The server answers');
	const sv = cue('A server is just');
	const wait = cue('that waits');
	const small = cue('Even a small');
	const m = ease(f, br - 4, br + 14);
	const ask = ease(f, 10, 34);
	const reply = ease(f, an + 6, an + 32);
	const loop = f > wait ? ((f - wait) % 60) / 60 : 0;
	const bubble = (x: number, y: number, txt: string, s: number, col: string) => <Tag x={x} y={y} text={txt} s={s} size={46} color={col} mid />;
	return (
		<Stage>
			<Abs x={60} y={90} w={340} h={350} o={1 - m}>
				<div style={{fontSize: 250, textAlign: 'center', lineHeight: 1.2}}>🧕🏾</div>
			</Abs>
			<Phone x={95} y={0} w={270} h={440} o={m} s={0.8 + 0.2 * m}>
				<div style={{margin: 12, height: 52, border: `3px solid ${BLUE}`, borderRadius: 26, fontSize: 30, fontWeight: 700, textAlign: 'center', lineHeight: '46px'}}>🌐 browser</div>
				<div style={{textAlign: 'center', fontSize: 120, opacity: reply > 0.95 ? 1 : 0.15}}>📄</div>
				<div style={{textAlign: 'center', fontSize: 36, fontWeight: 800, color: colors.good, opacity: reply > 0.95 ? 1 : 0}}>page ✓</div>
			</Phone>
			<Abs x={1300} y={90} w={340} h={350} o={1 - m}>
				<div style={{fontSize: 250, textAlign: 'center', lineHeight: 1.2}}>👨🏿‍💼</div>
			</Abs>
			<Abs x={1210} y={40} w={460} h={380} o={m} s={(0.8 + 0.2 * m) * (1 + 0.06 * Math.sin(Math.PI * ease(f, small, small + 24)))}>
				<div style={{height: 290, background: '#1E2420', borderRadius: '24px 24px 0 0', border: '14px solid #3A4650', boxSizing: 'border-box', padding: 20, color: OUT, fontFamily: mono, fontSize: 36, lineHeight: 1.35, textAlign: 'center'}}>
					{f < sv ? <span style={{fontSize: 110}}>⚙️</span> : (
						<>
							<div style={{color: 'white', fontWeight: 800}}>server program</div>
							<div style={{fontSize: 84, lineHeight: 1.2, transform: `rotate(${f * 1.4}deg)`, width: 100, margin: '0 auto'}}>⚙️</div>
							<div style={{opacity: ease(f, wait, wait + 10)}}>waiting{'.'.repeat(1 + (Math.floor(f / 10) % 3))}</div>
						</>
					)}
				</div>
				<div style={{height: 34, margin: '0 -26px', background: '#566572', borderRadius: '6px 6px 26px 26px'}} />
			</Abs>
			<Tag x={230} y={505} text="CLIENT" s={pop(f, fps, 4)} size={56} mid />
			<div style={{position: 'absolute', left: 30, width: 400, top: 556, textAlign: 'center', fontSize: 42, fontWeight: 700}}>asks</div>
			<Tag x={1440} y={505} text="SERVER" s={f > an - 4 ? pop(f, fps, an - 4) : 0} size={56} color={colors.good} mid />
			<div style={{position: 'absolute', left: 1190, width: 500, top: 556, textAlign: 'center', fontSize: 42, fontWeight: 700, opacity: ease(f, an, an + 10)}}>{f > small ? 'even a small laptop 💻' : 'answers'}</div>
			<Arrow x1={440} y1={130} x2={1150} y2={130} p={ask} />
			{bubble(795, 65, m < 0.5 ? 'How much are the tomatoes?' : 'Can I have the page?', f > 14 ? pop(f, fps, 14) : 0, BLUE)}
			<Arrow x1={1150} y1={300} x2={440} y2={300} p={reply} color={colors.good} />
			{bubble(795, 235, 'Yes, here it is!', f > an + 6 ? pop(f, fps, an + 10) : 0, colors.good)}
			{loop > 0 ? <Envelope x={lerp(500, 1130, loop)} y={410} w={150} to="?" size={44} o={Math.sin(loop * Math.PI)} /> : null}
			<div style={{position: 'absolute', left: 440, width: 710, top: 470, textAlign: 'center', fontSize: 48, fontWeight: 800, lineHeight: 1.2, opacity: ease(f, sv, sv + 12)}}>
				server = computer + a program<br />that waits for questions
			</div>
		</Stage>
	);
};

/* ---------------- the building with seven doors ---------------- */

const DOORS: [string, React.ReactNode, string][] = [
	['22', '⌨️', 'SSH'],
	['80', '🌐', 'web'],
	['443', '🔒', 'secure web'],
	['5432', '🗃️', 'database'],
	['8000', '📄', ''],
	['9000', '🪣', 'bucket'],
	['9001', '🧑🏾‍💻', 'console'],
];
const DX = (i: number) => 60 + i * 235;

const DoorBuilding: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lessonJson, '7-06/DoorBuilding', beat, beats);
	const open = [0, 0, 0, 0, 0, 0, 0];
	const lab = [0, 0, 0, 0, 0, 0, 0];
	const glow = [0, 0, 0, 0, 0, 0, 0];
	const pops = [1, 1, 1, 1, 1, 1, 1];
	let roof = 0;
	let head: React.ReactNode = null;
	const extra: React.ReactNode[] = [];
	const hot = (i: number, a: number, b: number) => {
		glow[i] = interpolate(f, [a, a + 8, b, b + 8], [0, 1, 1, 0], clamp);
		open[i] = ease(f, a + 4, a + 18);
		lab[i] = ease(f, a, a + 10);
	};
	const line = (key: string, a: number, b: number, node: React.ReactNode) => (
		<div key={key} style={{position: 'absolute', left: 0, right: 0, top: 6, textAlign: 'center', fontSize: 54, fontWeight: 800, whiteSpace: 'nowrap', opacity: interpolate(f, [a, a + 8, b - 6, Math.max(b, a + 9)], [0, 1, 1, 0], clamp)}}>{node}</div>
	);
	const num = (t: string) => <span style={{fontFamily: mono, color: BLUE, fontSize: 64}}>{t}</span>;
	const END = 99999;
	if (beat === 0) {
		const ip = cue('The I P address');
		const port = cue('The port');
		const w = cue('We write');
		const b1 = cue('building, colon');
		const b2 = cue('door.', 0.95);
		const d2 = Math.max(b1 + 14, Math.min(b2, beats[0].dur - 20));
		pops.forEach((_, i) => (pops[i] = pop(f, fps, 10 + i * 6)));
		roof = Math.max(interpolate(f, [ip, ip + 8, port - 8, port], [0, 1, 1, 0], clamp), interpolate(f, [b1, b1 + 6], [0, 1], clamp) - ease(f, d2 - 8, d2));
		glow[4] = ease(f, port, port + 8);
		open[4] = ease(f, port + 16, port + 32);
		const go = ease(f, ip + 4, ip + 32);
		const dn = ease(f, port - 4, port + 18);
		extra.push(<Envelope key="e" x={lerp(lerp(120, 500, go), DX(4) + 135, dn)} y={lerp(170, 470, dn)} w={150} o={interpolate(f, [ip, ip + 6, port + 26, port + 36], [0, 1, 1, 0], clamp)} />);
		const p1 = ease(f, w, w + 10);
		const s1 = ease(f, b1, b1 + 8);
		const s2 = ease(f, d2, d2 + 8);
		head = (
			<>
				{line('a', 6, w, f < ip ? '1 computer 💻  many servers' : f < port ? <>IP address {num('192.168.1.100')} = the building</> : <>port {num('8000')} = the door</>)}
				<div style={{position: 'absolute', left: 0, right: 0, top: -12, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', opacity: p1, fontFamily: mono, fontSize: 72, fontWeight: 800, lineHeight: 1.1, whiteSpace: 'nowrap'}}>
					<div style={{color: BLUE, textAlign: 'center', transform: `translateX(${-14 * s1}px)`}}>192.168.1.100<div style={{fontFamily: 'Ubuntu Sans, Ubuntu', fontSize: 38, color: 'white', background: BLUE, borderRadius: 12, opacity: s1}}>building</div></div>
					<div style={{color: colors.bad, transform: `scale(${1 + 0.4 * s1})`, margin: '0 14px'}}>:</div>
					<div style={{color: '#B4570B', textAlign: 'center', transform: `translateX(${14 * s1}px)`}}>8000<div style={{fontFamily: 'Ubuntu Sans, Ubuntu', fontSize: 38, color: 'white', background: '#B4570B', borderRadius: 12, opacity: s2}}>door</div></div>
				</div>
			</>
		);
	}
	if (beat === 1) {
		const a = cue('Eighty');
		const b = cue('Four four');
		const c = cue('The browser');
		const lock = cue('with the padlock');
		hot(1, a, b - 8);
		hot(2, b, c - 8);
		const self = f > c ? 0.5 + 0.5 * Math.cos((f - c) / 6) : 0;
		glow[1] = Math.max(glow[1], self);
		glow[2] = Math.max(glow[2], self);
		pops[2] = 1 + 0.12 * Math.sin(Math.PI * ease(f, lock, lock + 16));
		const e = (k: string, i: number, t: number) => {
			const p = ease(f, t, t + 20);
			return <Envelope key={k} x={lerp(120, DX(i) + 85, p)} y={lerp(170, 440, p)} w={140} o={interpolate(f, [t, t + 5, t + 20, t + 28], [0, 1, 1, 0], clamp)} />;
		};
		extra.push(e('1', 1, a - 4), e('2', 2, b - 4));
		head = (
			<>
				{line('0', 2, a, 'Some doors everyone knows')}
				{line('1', a, b, <>{num('80')} = web pages</>)}
				{line('2', b, c, <>{num('443')} = secure web 🔒</>)}
				<div style={{position: 'absolute', left: 250, width: 1200, top: 0, height: 80, boxSizing: 'border-box', background: 'white', border: `5px solid ${BLUE}`, borderRadius: 42, display: 'flex', alignItems: 'center', padding: '0 34px', fontFamily: mono, fontSize: 50, fontWeight: 800, opacity: ease(f, c, c + 10), whiteSpace: 'nowrap'}}>
					🔒&nbsp;wikipedia.org<span style={{color: '#B4570B', opacity: ease(f, c + 14, c + 26)}}>:443</span>
					<span style={{fontFamily: 'Ubuntu Sans, Ubuntu', fontSize: 38, marginLeft: 'auto', color: colors.muted, opacity: ease(f, c + 14, c + 26)}}>added by the browser</span>
				</div>
			</>
		);
	}
	if (beat === 2) {
		const a = cue('Twenty-two');
		const b = cue('Five four');
		const c = cue('Nine thousand:');
		const s3 = cue('the S three');
		const d = cue('People use');
		const d1 = cue('nine thousand and one');
		open[1] = open[2] = lab[1] = lab[2] = 1;
		hot(0, a, b - 8);
		hot(3, b, c - 8);
		hot(5, c, d - 8);
		hot(6, d, END);
		head = (
			<>
				{line('1', a, b, <>{num('22')} = SSH: type commands on a far computer</>)}
				{line('2', b, c, <>{num('5432')} = PostgreSQL database</>)}
				{line('3', c, d, <>{num('9000')} = storage bucket{f > s3 ? ': S3, for programs ⚙️' : ''}</>)}
				{line('4', d, END, <>{num('9001')} = console, for people 🧑🏾</>)}
			</>
		);
		const br = ease(f, d1 - 14, d1);
		const x0 = DX(5) - 60;
		if (br > 0) extra.push(
			<div key="b" style={{position: 'absolute', left: x0 + 60, top: 236, width: 405, opacity: br, zIndex: 20, textAlign: 'center'}}>
				<div style={{fontSize: 38, fontWeight: 800, color: '#B4570B', lineHeight: 1}}>RustFS</div>
				<div style={{height: 14, border: '6px solid #B4570B', borderBottom: 'none', borderRadius: '10px 10px 0 0', marginTop: 4}} />
			</div>,
		);
	}
	return (
		<Stage>
			{head}
			<Building x={25} y={118} w={1650} h={522} roof={106} title={<span style={{fontFamily: mono}}>192.168.1.100</span>} glow={roof} s={beat === 0 ? pop(f, fps, 0) : 1}>
				{DOORS.map(([n, ic, l], i) => (
					<Door key={n} x={DX(i) - 25} y={182} n={n} icon={ic} label={l || ' '} open={open[i]} labelO={lab[i]} glow={glow[i]} s={pops[i]} h={214} dim={beat > 0 && i === 4 ? 1 : 0} />
				))}
			</Building>
			{extra}
		</Stage>
	);
};

/* ---------------- the laptop as a server ---------------- */

const PS = 'PS C:\\Users\\Amina\\share> ';
const CMD = 'python -m http.server 8000';
const SERVING = 'Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...';

const LaptopServer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-06/LaptopServer', beat, beats);
	if (beat === 0) {
		const fo = cue('In a folder');
		const t = cue('type python');
		const li = cue('On Linux');
		const ent = li - 8;
		const items: TermItem[] = [{p: PS, cmd: CMD, at: t + 6, cpf: Math.max(0.6, (ent - t - 22) / CMD.length), enterAt: ent, out: [{t: SERVING}]}];
		const f1 = f > fo ? pop(f, fps, fo) : 0;
		const on = ease(f, ent + 6, ent + 20);
		return (
			<Stage>
				<Term w={1700} h={236} items={items} f={f} fs={46} lines={3} scale={0.7 + 0.3 * pop(f, fps, 2)} />
				<EnterKey items={items} f={f} x={1450} y={130} />
				<Abs x={20} y={280} w={560} h={330} s={f1}>
					<div style={{position: 'absolute', left: 0, top: 0, width: 210, height: 60, background: '#E3A93B', borderRadius: '18px 18px 0 0'}} />
					<div style={{position: 'absolute', left: 0, right: 0, top: 40, bottom: 0, background: '#F6C65B', borderRadius: '0 22px 22px 22px', padding: '14px 28px', boxSizing: 'border-box'}}>
						<div style={{fontSize: 46, fontWeight: 800}}>share</div>
						<div style={{display: 'flex', alignItems: 'center', gap: 20, background: 'white', borderRadius: 16, padding: '4px 20px', marginTop: 6}}>
							<span style={{fontSize: 84}}>📄</span>
							<span style={{fontFamily: mono, fontSize: 48, fontWeight: 800}}>prices.txt</span>
						</div>
						<div style={{fontSize: 36, fontWeight: 700, marginTop: 10, textAlign: 'center'}}>only files to share ✓</div>
					</div>
				</Abs>
				<Building x={690} y={262} w={360} h={370} roof={76} size={44} title="your laptop 💻" s={pop(f, fps, 8)}>
					<Door x={92} y={84} w={176} h={140} n="8000" icon="📄" open={on} glow={on} label={on > 0.5 ? 'door open' : 'door shut'} />
				</Building>
				<Abs x={1130} y={330} w={570} o={ease(f, li, li + 10)}>
					<div style={{background: 'white', border: `5px solid ${topic.accent}`, borderRadius: 26, padding: '20px 26px', textAlign: 'center'}}>
						<div style={{fontSize: 44, fontWeight: 800}}>🐧 On Linux</div>
						<div style={{fontFamily: mono, fontSize: 33, fontWeight: 700, whiteSpace: 'nowrap', marginTop: 12}}>
							<span style={{background: YELLOW, color: colors.bad, fontWeight: 800}}>python3</span> -m http.server 8000
						</div>
					</div>
				</Abs>
			</Stage>
		);
	}
	const b1 = beat === 1;
	const addr = 'http://192.168.1.23:8000';
	const a = b1 ? cue('opens') : -999;
	const col = b1 ? cue('eight thousand') : -999;
	const show = b1 ? cue('The terminal shows') : -999;
	const who = b1 ? cue('who asked') : -999;
	const ok = b1 ? cue('and two hundred') : -999;
	const load = col + 14;
	const tp = load + 16;
	const file = tp + 10;
	const press = b1 ? 99999 : 14;
	const shut = b1 ? 0 : ease(f, press + 12, press + 30);
	const typedAddr = addr.slice(0, Math.round(interpolate(f, [a, Math.max(a + 1, col + 8)], [0, addr.length], clamp)));
	const hl = (on: number, t: string) => <span style={{background: `rgba(252,233,168,${on})`, color: on > 0.5 ? '#1E2420' : undefined, borderRadius: 6}}>{t}</span>;
	const whoOn = b1 ? ease(f, who, who + 8) : 0;
	const okOn = b1 ? ease(f, ok, ok + 8) : 0;
	const out: {t: React.ReactNode; c?: string}[] = [{t: SERVING}];
	if (f > load) out.push({t: '192.168.1.57 - - [...] "GET / HTTP/1.1" 200 -'});
	if (f > file) out.push({t: <>{hl(whoOn, '192.168.1.57')} - - [...] "GET /prices.txt HTTP/1.1" {hl(okOn, '200')} -</>});
	if (!b1 && f > press + 12) out.push({t: 'Keyboard interrupt received, exiting.', c: YELLOW});
	const items: TermItem[] = [{p: PS, cmd: CMD, out}];
	if (!b1 && f > press + 20) items.push({p: PS, cmd: '', at: Infinity});
	const down = tap(f, press, 12);
	const send = ease(f, load - 12, load + 4);
	const back = ease(f, file, file + 16);
	return (
		<Stage>
			<Phone x={10} y={0} w={440} h={600}>
				<div style={{margin: '6px 8px 10px', height: 58, borderRadius: 29, border: `3px solid ${BLUE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 27, fontWeight: 700, whiteSpace: 'nowrap'}}>{typedAddr}</div>
				{shut > 0.6 ? (
					<div style={{textAlign: 'center', marginTop: 70}}><div style={{fontSize: 120, lineHeight: 1.2}}>🚪</div><div style={{fontSize: 38, fontWeight: 800, color: colors.bad}}>door closed</div></div>
				) : f > file ? (
					<div style={{fontFamily: mono, fontSize: 34, fontWeight: 700, padding: '10px 18px', lineHeight: 1.4, opacity: ease(f, file, file + 10)}}>
						Tumaini Co-op example prices (use your local prices)<br /><span style={{color: BLUE}}>Maize: 50 per kg<br />Beans: 120 per kg</span>
					</div>
				) : f > load ? (
					<div style={{padding: '6px 18px'}}>
						<div style={{fontSize: 36, fontWeight: 800}}>Directory listing for /</div>
						<div style={{fontSize: 40, color: '#1A5FD0', textDecoration: 'underline', marginTop: 24}}>prices.txt</div>
					</div>
				) : null}
			</Phone>
			{b1 ? <Tap x={130} y={205} f={f} at={tp} o={f > load ? ease(f, load, load + 6) * (1 - ease(f, file + 2, file + 8)) : 0} size={90} /> : null}
			<Term x={480} w={1220} h={346} items={items} f={f + 200} fs={35} lines={6} />
			<Tag x={230} y={618} text="CLIENT asks" s={1} size={42} mid />
			<Building x={1230} y={352} w={420} h={286} roof={66} size={40} title={<span style={{fontFamily: mono}}>192.168.1.23</span>}>
				<Door x={30} y={78} w={150} h={126} n="8000" size={42} icon="📄" open={1 - shut} glow={shut > 0.3 ? 0 : 0.6} />
				<div style={{position: 'absolute', left: 200, top: 110, width: 210, textAlign: 'center', fontSize: 40, fontWeight: 800, color: shut > 0.5 ? colors.bad : colors.good, lineHeight: 1.15}}>{shut > 0.5 ? <>door<br />closed</> : <>SERVER<br />answers</>}</div>
			</Building>
			{b1 ? (
				<>
					<Arrow x1={470} y1={430} x2={1215} y2={430} p={send} />
					<Arrow x1={1215} y1={600} x2={470} y2={600} p={back} color={colors.good} />
					<div style={{position: 'absolute', left: 470, width: 740, top: 446, textAlign: 'center', fontSize: 44, fontWeight: 800, lineHeight: 1.45, whiteSpace: 'nowrap'}}>
						{f < show ? <div style={{marginTop: 28}}>📶 same Wi-Fi</div> : null}
						<div style={{opacity: whoOn}}><span style={{fontFamily: mono, color: BLUE}}>192.168.1.57</span> = who asked 📱</div>
						<div style={{opacity: okOn}}><span style={{fontFamily: mono, color: BLUE}}>200</span> = OK ✓</div>
					</div>
				</>
			) : (
				<div style={{position: 'absolute', left: 560, top: 420, display: 'flex', gap: 26, alignItems: 'center', fontSize: 70, fontWeight: 800}}>
					<Keycap label="Ctrl" size={150} w={220} down={down} glow={down > 0.4} style={{fontSize: 60}} /> + <Keycap label="C" size={150} down={down} glow={down > 0.4} />
				</div>
			)}
		</Stage>
	);
};

/* ---------------- match the doors ---------------- */

const JOBS: [string, string][] = [['🗃️', 'database'], ['🌐', 'web'], ['🪣', 'storage bucket'], ['⌨️', 'SSH'], ['🔒', 'secure web']];
const NUMS = ['80', '443', '22', '5432', '9000'];
const SPOKEN = ['Eighty', 'Four four', 'Twenty-two', 'Five four', 'Nine thousand'];
const ANSWER = [1, 4, 3, 0, 2];
const LINES = ['#1F5FA8', '#2E8B57', '#B4570B', '#7A3E9D', '#C0392B'];

const TryMatch: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	return (
		<div style={{position: 'relative', width: 1040, height: 300}}>
			{NUMS.map((n, i) => (
				<div key={n} style={{position: 'absolute', left: i * 206, top: 0, width: 184, height: 84, borderRadius: 16, background: '#B07344', border: '6px solid #7C4A26', boxSizing: 'border-box', color: 'white', fontFamily: mono, fontSize: 56, fontWeight: 800, textAlign: 'center', lineHeight: '70px', transform: `scale(${pop(f, fps, 30 + i * 8)})`}}>{n}</div>
			))}
			{JOBS.map(([e, l], i) => (
				<div key={l} style={{position: 'absolute', left: i * 206, top: 140, width: 184, height: 156, borderRadius: 18, background: 'white', border: `5px solid ${topic.accent}`, boxSizing: 'border-box', textAlign: 'center', transform: `scale(${pop(f, fps, 80 + i * 8)})`}}>
					<div style={{fontSize: 64, lineHeight: 1.2}}>{e}</div>
					<div style={{fontSize: 34, fontWeight: 800, lineHeight: 1}}>{l}</div>
				</div>
			))}
		</div>
	);
};

const MatchAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-06/MatchAnswer', beat, beats);
	const cx = (i: number) => 170 + i * 340;
	return (
		<Stage>
			{NUMS.map((n, i) => {
				const t = cue(SPOKEN[i]);
				return <Door key={n} x={cx(i) - 100} y={0} w={200} h={150} n={n} size={60} open={ease(f, t, t + 12)} icon={JOBS[ANSWER[i]][0]} glow={interpolate(f, [t, t + 6, t + 26, t + 34], [0, 1, 1, 0], clamp)} />;
			})}
			{NUMS.map((n, i) => {
				const t = cue(SPOKEN[i]);
				return <Arrow key={n} x1={cx(i)} y1={244} x2={cx(ANSWER[i])} y2={414} p={ease(f, t + 4, t + 20)} color={LINES[i]} w={12} />;
			})}
			{JOBS.map(([e, l], j) => {
				const i = ANSWER.indexOf(j);
				const t = cue(SPOKEN[i]) + 18;
				const on = f > t;
				return (
					<div key={l} style={{position: 'absolute', left: cx(j) - 155, top: 424, width: 310, height: 200, boxSizing: 'border-box', borderRadius: 24, background: on ? '#E3F3EA' : 'white', border: `6px solid ${on ? LINES[i] : topic.accent}`, textAlign: 'center', transform: `scale(${on ? 0.92 + 0.08 * pop(f, fps, t) : 1})`}}>
						<div style={{fontSize: 90, lineHeight: 1.25}}>{e}</div>
						<div style={{fontSize: 38, fontWeight: 800, whiteSpace: 'nowrap'}}>{l}</div>
					</div>
				);
			})}
		</Stage>
	);
};

const QuizDoor: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const rv = quizReveal(lessonJson, beats[0].dur);
	const o = ease(f, rv, rv + 16);
	return (
		<Stage h={240}>
			<Building x={330} y={0} w={620} h={236} roof={74} size={52} title={<span style={{fontFamily: mono}}>192.168.1.100</span>} s={pop(f, fps, 14)}>
				{['80', '443', '5432'].map((n, i) => (
					<Door key={n} x={40 + i * 200} y={86} w={140} h={84} size={42} n={n} icon={i === 2 ? '🗃️' : ''} open={i === 2 ? o : 0} glow={i === 2 ? o : 0} />
				))}
			</Building>
			{o > 0.02 ? (
				<>
					<Tag x={1010} y={50} text="= the building" s={o} size={44} color={BLUE} />
					<Tag x={1010} y={150} text=": 5432 = the door" s={o} size={44} color="#B4570B" />
				</>
			) : (
				<div style={{position: 'absolute', left: 1010, top: 70, fontFamily: mono, fontSize: 76, fontWeight: 800, transform: `scale(${1 + 0.05 * Math.sin(f / 8)})`, color: '#B4570B'}}>: 5432 ?</div>
			)}
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {DistrictOffice, ClientServer, DoorBuilding, LaptopServer, TryMatch, MatchAnswer, QuizDoor};
