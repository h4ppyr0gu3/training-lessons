import React from 'react';
import {colors, font, mono, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, cueClock, ease, hookCue, lerp} from './6-01';
import {DARK, Emo, G, GOLD, GREY, Link, NetHouse, NetLaptop, NetPhone, NetPrinter, NetRouter, bendPts, Pill, popAt, quizAnswerAt, Stage, tryCue, Txt} from './7-01';
import type {Pt} from './7-01';
import lessonJson from '../../lessons/7-02.json';

/* ==================================================================== */
/* 7-02 Addresses. Exports for other lessons:                            */
/*  <Shell x y w h title fs rows f/>  dark terminal window (HTML); each   */
/*     row appears at its frame and may be typed; parts can light up      */
/*  <Letter x y to from piece/>       big envelope with address lines     */
/*  <Cross>, <Check>                  red cross, green tick (SVG)         */
/* ==================================================================== */

export type Seg = {t: string; c?: string; /** frame the part lights up */ hot?: number; line?: boolean};
export type ShellRow = {
	/** Frame the row appears (or typing starts). */
	at: number;
	/** Prompt before a typed command. */
	prompt?: string;
	/** Typed over `len` frames. */
	cmd?: string;
	len?: number;
	segs?: Seg[];
};
export const Shell: React.FC<{x: number; y: number; w: number; h: number; title: string; fs?: number; rows: ShellRow[]; f: number; o?: number}> = ({x, y, w, h, title, fs = 34, rows, f, o = 1}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: '#1E2420', borderRadius: 20, overflow: 'hidden', boxShadow: '0 12px 0 rgba(0,0,0,0.08)', opacity: o}}>
		<div style={{height: 50, display: 'flex', gap: 11, padding: '0 22px', background: '#2C3430', alignItems: 'center'}}>
			{['#E5534B', '#E2B93B', '#57AB5A'].map((c) => <div key={c} style={{width: 18, height: 18, borderRadius: 9, background: c}} />)}
			<div style={{color: '#FFFFFF', fontSize: 34, fontWeight: 800, marginLeft: 12, fontFamily: font}}>{title}</div>
		</div>
		<div style={{padding: '12px 26px', fontFamily: mono, fontSize: fs, lineHeight: 1.3, whiteSpace: 'pre', color: '#D3DBD6'}}>
			{rows.map((r, i) => {
				if (f < r.at) return null;
				if (r.cmd !== undefined) {
					const len = r.len ?? r.cmd.length * 2.2;
					const n = Math.min(r.cmd.length, Math.ceil(((f - r.at) / Math.max(1, len)) * r.cmd.length));
					const last = !rows.some((q, j) => j > i && f >= q.at);
					return (
						<div key={i} style={{color: 'white', fontWeight: 700}}>
							<span style={{color: '#7FD18B'}}>{r.prompt ?? '> '}</span>
							{r.cmd.slice(0, n)}
							{last && (n < r.cmd.length || Math.floor(f / 14) % 2 === 0) ? <span style={{background: '#E8EDE9'}}> </span> : null}
						</div>
					);
				}
				return (
					<div key={i} style={{minHeight: fs * 1.3}}>
						{r.segs?.map((g, j) => {
							const h1 = g.hot === undefined ? 0 : ease(f, g.hot, g.hot + 10);
							return <span key={j} style={{color: h1 > 0.5 && !g.line ? '#1E2420' : g.c, background: h1 > 0 && !g.line ? `rgba(255,210,77,${h1})` : undefined, borderRadius: 6, boxShadow: g.line && h1 > 0 ? `0 5px 0 rgba(255,210,77,${h1})` : undefined, fontWeight: h1 > 0.5 ? 700 : 400}}>{g.t}</span>;
						})}
					</div>
				);
			})}
		</div>
	</div>
);

export const Cross: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 60}) => (
	<G x={x} y={y} s={s}>
		<path d={`M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}`} stroke="white" strokeWidth={r * 0.55} strokeLinecap="round" />
		<path d={`M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}`} stroke={colors.bad} strokeWidth={r * 0.32} strokeLinecap="round" />
	</G>
);
export const Check: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<G x={x} y={y} s={s}>
		<circle r={36} fill={colors.good} stroke="white" strokeWidth={5} />
		<path d="M-16 1 L-5 13 L17 -12" fill="none" stroke="white" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
	</G>
);

/** Big envelope front. Each line shows as its p goes 0..1. 520 x 300, (x, y) = centre. */
export const Letter: React.FC<{x: number; y: number; s?: number; o?: number; r?: number; lines: {k: string; v: string; p: number; hot?: number}[]; w?: number; stamp?: boolean}> = ({x, y, s, o, r, lines, w = 560, stamp = true}) => {
	const topic = useTopic();
	const h = 90 + lines.length * 74;
	return (
		<G x={x} y={y} s={s} o={o} r={r}>
			<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill="#FFFDF5" stroke={topic.accent} strokeWidth={7} />
			{stamp ? (
				<g transform={`translate(${w / 2 - 56} ${-h / 2 + 52})`}>
					<rect x={-32} y={-36} width={64} height={72} fill={topic.soft} stroke={topic.accent} strokeWidth={4} strokeDasharray="7 5" />
					<text textAnchor="middle" dominantBaseline="central" fontSize={38}>🐘</text>
				</g>
			) : null}
			{lines.map((l, i) => {
				const ly = -h / 2 + 82 + i * 74;
				return (
					<g key={i} opacity={Math.min(1, l.p * 1.5)}>
						{l.hot ? <rect x={-w / 2 + 18} y={ly - 32} width={w - 36} height={64} rx={12} fill={GOLD} opacity={0.35 * l.hot} /> : null}
						<text x={-w / 2 + 32} y={ly} fontSize={34} fontWeight={800} fill={colors.muted} dominantBaseline="central">{l.k}</text>
						<text x={-w / 2 + 170} y={ly} fontSize={42} fontWeight={800} fill={BLUE} fontFamily={mono} dominantBaseline="central">{l.v.slice(0, Math.ceil(l.p * l.v.length))}</text>
					</g>
				);
			})}
		</G>
	);
};

/* ---------------- hook: a letter needs an address ---------------- */

const Postman: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => {
	const topic = useTopic();
	return (
		<G x={x} y={y} s={s}>
			<path d="M-110 180 Q-108 70 -44 58 H44 Q108 70 110 180 Z" fill={topic.accent} />
			<path d="M-70 62 L74 180" stroke="#7C4A26" strokeWidth={17} />
			<rect x={34} y={112} width={104} height={74} rx={10} fill="#A5673B" stroke="#7C4A26" strokeWidth={5} />
			<text x={86} y={150} fontSize={46} textAnchor="middle" dominantBaseline="central">✉️</text>
			<g transform={`rotate(${r} 0 40)`}>
				<text fontSize={170} textAnchor="middle" dominantBaseline="central" y={-20}>👨🏾</text>
				<path d="M-74 -66 Q-70 -122 0 -124 Q70 -122 74 -66 Z" fill={topic.accent} stroke={DARK} strokeWidth={5} />
				<path d="M-86 -62 Q0 -86 86 -62 Q0 -44 -86 -62 Z" fill={DARK} />
				<circle cy={-94} r={12} fill={GOLD} />
			</g>
		</G>
	);
};

const LetterHook: Visual = ({beatFrame: f, beats}) => {
	const cue = hookCue(lessonJson, beats[0].dur);
	const tA = cue('Your address');
	const tNo = cue('Without it');
	const tDev = cue('Computers and phones');
	const nod = f > tA + 20 && f < tNo - 2 ? Math.sin((f - tA) / 3) * 5 : f >= tNo && f < tNo + 50 ? Math.sin((f - tNo) / 4) * 12 : 0;
	const wipe = 1 - ease(f, tNo, tNo + 8) * (1 - ease(f, tDev - 10, tDev));
	const lines = ['Mary Wanjiru', 'P.O. Box 214', 'Kijiji'];
	return (
		<Stage h={460}>
			<Txt x={0} y={14} size={56} anchor="start" o={ease(f, 4, 18)}>Every house has a number</Txt>
			<G x={330} y={255} s={popAt(f, 10)}>
				<rect x={-300} y={-150} width={600} height={320} rx={16} fill="#FFFDF5" stroke={DARK} strokeWidth={6} />
				<rect x={196} y={-130} width={76} height={88} fill="#D8E9F3" stroke={GREY} strokeWidth={4} strokeDasharray="7 5" />
				<text x={234} y={-84} fontSize={48} textAnchor="middle" dominantBaseline="central">🐘</text>
				{lines.map((l, i) => {
					const p = ease(f, tA + i * 9, tA + 12 + i * 9);
					return (
						<g key={i}>
							<path d={`M-262 ${-34 + i * 72} H150`} stroke="#D9CFB8" strokeWidth={4} />
							<text x={-256} y={-60 + i * 72} fontSize={52} fontWeight={700} fill={i === 1 ? BLUE : colors.ink} dominantBaseline="central" opacity={wipe}>{l.slice(0, Math.ceil(p * l.length))}</text>
						</g>
					);
				})}
				{f < tA ? <G y={20} s={popAt(f, cue('what must I'))}><text fontSize={210} fontWeight={800} fill={colors.bad} textAnchor="middle" dominantBaseline="central">?</text></G> : null}
			</G>
			<Postman x={860} y={225} s={popAt(f, 20)} r={nod} />
			<Check x={1010} y={95} s={1.3 * popAt(f, tA + 24) * (1 - ease(f, tNo - 4, tNo + 2))} />
			{f > tNo && f < tDev - 6 ? <Cross x={1010} y={95} r={30} s={popAt(f, tNo + 4)} /> : null}
			<NetPhone x={1250} y={240} s={1.35 * popAt(f, tDev + 22)} />
			<NetLaptop x={1500} y={240} s={1.35 * popAt(f, tDev)} />
			<Pill x={1500} y={400} size={40} s={popAt(f, cue('need addresses'))} bg="white" ink={BLUE} border={BLUE}>No. ?</Pill>
			<Pill x={1250} y={400} size={40} s={popAt(f, cue('need addresses') + 6)} bg="white" ink={BLUE} border={BLUE}>No. ?</Pill>
		</Stage>
	);
};

/* ---------------- beat 1: number plates on houses ---------------- */

const HouseNumbers: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '7-02/HouseNumbers', beat, beats);
	const tN = cue('has an address');
	const tIp = cue('an I P address');
	const tM = cue('Every message');
	const tTo = cue('a to address');
	const tFr = cue('a from address');
	const tL = cue('like an envelope');
	const xs = [230, 640, 1050, 1460];
	const nums = ['192.168.1.10', '192.168.1.11', '192.168.1.12', '192.168.1.13'];
	const dev = [<NetPhone key="a" x={0} y={34} s={0.62} />, <NetLaptop key="b" x={0} y={38} s={0.62} />, <NetPrinter key="c" x={0} y={38} s={0.6} />, <NetLaptop key="d" x={0} y={38} s={0.62} />];
	const go = ease(f, tL + 4, tL + 44);
	const lx = lerp(845, 1460, go);
	const ly = lerp(118, 330, go);
	return (
		<Stage>
			<path d="M20 530 H1680" stroke="#C9B48A" strokeWidth={26} strokeLinecap="round" />
			{xs.map((x, i) => (
				<React.Fragment key={i}>
					<NetHouse x={x} y={395} s={1.45 * popAt(f, 4 + i * 6)} roof={i % 2 ? '#7C6A3B' : '#A5552F'} glow={i === 0 ? ease(f, tFr, tFr + 8) * (1 - go) : i === 3 ? ease(f, tTo, tTo + 8) : 0}>{dev[i]}</NetHouse>
					<Pill x={x} y={575} size={42} code s={popAt(f, tN + i * 6)} bg="white" ink={BLUE} border={BLUE}>{nums[i]}</Pill>
				</React.Fragment>
			))}
			<Pill x={845} y={110} size={76} s={popAt(f, tIp)} o={1 - ease(f, tM - 6, tM + 4)}>IP address</Pill>
			<Letter x={lx} y={ly} s={popAt(f, tM) * lerp(0.92, 0.18, go)} lines={[{k: 'TO', v: '192.168.1.13', p: ease(f, tTo, tTo + 16), hot: ease(f, tTo, tTo + 8) * (1 - ease(f, tFr, tFr + 8))}, {k: 'FROM', v: '192.168.1.10', p: ease(f, tFr, tFr + 16), hot: ease(f, tFr, tFr + 8)}]} />
		</Stage>
	);
};

/* ---------------- beat 2: four numbers ---------------- */

const FourNumbers: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-02/FourNumbers', beat, beats);
	const parts = ['192', '168', '1', '23'];
	const at = [cue('one nine two'), cue('one six eight'), cue('one, dot, two three'), cue('two three.')];
	const tF = cue('Four numbers');
	const tR = cue('each from zero');
	const tP = cue('It is not a price');
	const tAdd = cue("You can't add");
	const tH = cue("It's like a house");
	const xs = [325, 675, 1025, 1375];
	const small = ease(f, tP - 8, tP + 8);
	const marks = [192, 168, 1, 23];
	return (
		<Stage>
			<G y={lerp(0, -8, small)}>
				{parts.map((p, i) => {
					const on = ease(f, at[i], at[i] + 8);
					return (
						<g key={i}>
							<G x={xs[i]} y={150} s={0.9 + 0.1 * popAt(f, at[i])}>
								<rect x={-145} y={-92} width={290} height={184} rx={30} fill={on > 0.5 ? BLUE : 'white'} stroke={on > 0.5 ? BLUE : colors.line} strokeWidth={6} />
								<text textAnchor="middle" dominantBaseline="central" fontSize={138} fontWeight={800} fontFamily={mono} fill={on > 0.5 ? 'white' : '#C9C1B0'} y={6}>{p}</text>
							</G>
							{i < 3 ? <circle cx={500 + i * 350} cy={222} r={14} fill={colors.ink} opacity={0.3 + 0.7 * on} /> : null}
							<Txt x={xs[i]} y={284} size={46} color={topic.accent} o={ease(f, tF + i * 6, tF + 8 + i * 6)}>{i + 1}</Txt>
						</g>
					);
				})}
			</G>
			<G o={ease(f, tR, tR + 10) * (1 - small)}>
				<path d="M250 450 H1420" stroke={colors.line} strokeWidth={22} strokeLinecap="round" />
				<Txt x={250} y={390} size={58} color={BLUE}>0</Txt>
				<Txt x={1420} y={390} size={58} color={BLUE}>255</Txt>
				{marks.map((m, i) => <circle key={i} cx={250 + (m / 255) * 1170 * ease(f, tR + 4, tR + 34)} cy={450} r={22} fill={BLUE} stroke="white" strokeWidth={5} />)}
				<Txt x={835} y={530} size={42}>smallest 0, biggest 255</Txt>
			</G>
			<G x={280} y={455} s={popAt(f, tP)}>
				<path d="M-150 -60 H90 L150 0 L90 60 H-150 Z" fill="#FBE8A9" stroke={DARK} strokeWidth={5} strokeLinejoin="round" />
				<circle cx={104} r={10} fill={DARK} />
				<text x={-30} textAnchor="middle" dominantBaseline="central" fontSize={62} fontWeight={800} fill={colors.ink}>Price</text>
			</G>
			<Cross x={280} y={455} r={56} s={popAt(f, tP + 16)} />
			<G x={820} y={455} s={popAt(f, tAdd)}>
				<rect x={-280} y={-75} width={560} height={150} rx={24} fill="white" stroke={colors.line} strokeWidth={5} />
				<text textAnchor="middle" fontSize={44} fontWeight={700} fontFamily={mono} fill={BLUE} y={-20}>192.168.1.23</text>
				<text textAnchor="middle" fontSize={44} fontWeight={700} fontFamily={mono} fill={BLUE} y={48} xmlSpace="preserve">+ 192.168.1.10  </text>
			</G>
			<Cross x={820} y={455} r={56} s={popAt(f, tAdd + 24)} />
			<NetHouse x={1390} y={445} s={1.25 * popAt(f, tH)} />
			<Pill x={1390} y={585} size={44} code s={popAt(f, tH + 10)} bg="white" ink={BLUE} border={BLUE}>192.168.1.23</Pill>
			<Check x={1520} y={360} s={1.1 * popAt(f, tH + 18)} />
		</Stage>
	);
};

/* ---------------- beat 3: the router lends numbers ---------------- */

const RouterLends: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-02/RouterLends', beat, beats);
	const tJ = 8;
	const tL = cue('the router lends');
	const tC = cue('like a chief');
	const tT = cue('Tomorrow it may');
	const tN = cue("That's normal");
	const day2 = f >= tT;
	const xs = [760, 1120, 1480];
	const n1 = ['.10', '.11', '.12'];
	const n2 = ['.12', '.10', '.11'];
	const R: Pt = [300, 250];
	const flash = day2 ? 1 - ease(f, tT, tT + 14) : 0;
	return (
		<Stage>
			{xs.map((x, i) => <Link key={i} pts={bendPts([R[0] + 110, 130], [x, 92], 30 + i * 34)} air f={f} p={ease(f, tJ + 14 + i * 8, tJ + 34 + i * 8)} o={0.6} />)}
			<NetRouter x={R[0]} y={R[1]} s={2.1 * popAt(f, 0)} f={f} />
			<Txt x={R[0]} y={R[1] + 175} size={42}>router · 192.168.1.1</Txt>
			<NetPhone x={xs[0]} y={190} s={1.35 * popAt(f, tJ)} />
			<NetLaptop x={xs[1]} y={200} s={1.4 * popAt(f, tJ + 8)} />
			<NetLaptop x={xs[2]} y={200} s={1.4 * popAt(f, tJ + 16)} />
			{xs.map((x, i) => {
				const a = day2 ? tT + 12 + i * 7 : tL + 4 + i * 12;
				const p = ease(f, a, a + 20);
				if (p <= 0) return null;
				return (
					<G key={i} x={lerp(R[0], x, p)} y={lerp(R[1] + 40, 400, p) - Math.sin(p * Math.PI) * 70} s={lerp(0.4, 1, p)}>
						<rect x={-168} y={-48} width={336} height={96} rx={18} fill={day2 ? '#FFF3C4' : 'white'} stroke={day2 ? GOLD : BLUE} strokeWidth={6} />
						<text textAnchor="middle" dominantBaseline="central" fontSize={43} fontWeight={800} fontFamily={mono} y={2} fill={colors.muted}>
							192.168.1<tspan fill={BLUE} fontSize={50}>{(day2 ? n2 : n1)[i]}</tspan>
						</text>
					</G>
				);
			})}
			{!day2 ? (
				<G x={1120} y={535} s={popAt(f, tC)}>
					<rect x={-520} y={-58} width={1040} height={116} rx={24} fill="#F6EBD0" stroke="#C9B48A" strokeWidth={5} />
					<text x={-450} dominantBaseline="central" textAnchor="middle" fontSize={84}>👴🏿</text>
					{[0, 1, 2].map((i) => (
						<G key={i} x={-280 + i * 290} s={popAt(f, tC + 14 + i * 9)}>
							<text dominantBaseline="central" textAnchor="middle" fontSize={70}>🛖</text>
							<text x={46} dominantBaseline="central" fontSize={44} fontWeight={800} fill={BLUE}>plot {i + 1}</text>
						</G>
					))}
				</G>
			) : null}
			<Pill x={300} y={560} size={52} s={popAt(f, tL)} o={day2 ? 0 : 1} bg="white" ink={topic.accent} border={topic.accent}>📅 Today</Pill>
			<Pill x={300} y={560} size={52} s={popAt(f, tT)} bg="#FFF3C4" ink={colors.ink} border={GOLD}>📅 Tomorrow</Pill>
			<Pill x={1120} y={540} size={52} s={popAt(f, tN)} bg="#E3F3EA" ink={colors.good} border={colors.good}>new numbers: that is normal ✓</Pill>
			<rect x={-110} y={-40} width={1920} height={700} fill={colors.bg} opacity={flash * 0.6} />
		</Stage>
	);
};

/* ---------------- beat 4: ipconfig and ip addr ---------------- */

const FindAddress: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '7-02/FindAddress', beat, beats);
	const tW = cue('type I P config');
	const tX = cue('type I P, space');
	const tF = cue('Find your');
	const tG = cue('The default gateway');
	const ow = tW + 34;
	const ox = tX + 44;
	const arrow = (x: number, y: number, s: number, t: string) => <Pill x={x} y={y} size={40} s={s} bg={GOLD} ink={colors.ink} border={GOLD}>{t}</Pill>;
	return (
		<>
			<Shell x={0} y={0} w={1700} h={332} title="Windows" fs={36} f={f} rows={[
				{at: tW, cmd: 'ipconfig', len: 26},
				{at: ow, segs: [{t: 'Wireless LAN adapter Wi-Fi:'}]},
				{at: ow + 5, segs: [{t: '   IPv4 Address. . . . . . . . . . . : '}, {t: '192.168.1.23', hot: tF, c: 'white'}]},
				{at: ow + 10, segs: [{t: '   Subnet Mask . . . . . . . . . . . : 255.255.255.0'}]},
				{at: ow + 15, segs: [{t: '   Default Gateway . . . . . . . . . : '}, {t: '192.168.1.1', hot: tG, c: 'white'}]},
			]} />
			<Shell x={0} y={356} w={1700} h={264} title="Linux" fs={34} f={f} rows={[
				{at: tX, cmd: 'ip addr', prompt: '$ ', len: 34},
				{at: ox, segs: [{t: '2: wlp2s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 ... state UP ...'}]},
				{at: ox + 6, segs: [{t: '    inet '}, {t: '192.168.1.23', hot: tF + 10, c: 'white'}, {t: '/24 brd 192.168.1.255 scope global dynamic noprefixroute wlp2s0'}]},
			]} />
			<Stage>
				{arrow(1330, 178, popAt(f, tF + 6), '← MY ADDRESS')}
				{arrow(1330, 272, popAt(f, tG + 6), '← MY ROUTER')}
				{arrow(320, 584, popAt(f, tF + 16), '↑ MY ADDRESS')}
			</Stage>
		</>
	);
};

/* ---------------- beat 5: two schools ---------------- */

const Bed: React.FC<{x: number; y: number; s?: number; glow?: number; label?: string}> = ({x, y, s = 1, glow = 0, label}) => (
	<G x={x} y={y} s={s}>
		{glow > 0 ? <rect x={-104} y={-62} width={208} height={118} rx={20} fill={GOLD} opacity={0.45 * glow} /> : null}
		<path d="M-86 -44 V44 M86 -14 V44" stroke="#7C4A26" strokeWidth={12} strokeLinecap="round" />
		<rect x={-82} y={-6} width={166} height={28} rx={8} fill="#5D94BF" />
		<rect x={-76} y={-24} width={48} height={22} rx={9} fill="white" stroke={GREY} strokeWidth={3} />
		{label ? <Txt x={0} y={78} size={34} color={BLUE} halo="none">{label}</Txt> : null}
	</G>
);

const Schools: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-02/Schools', beat, beats);
	const tB = cue('pupils have bed');
	const tD = cue('dorm three');
	const tO = cue('Other schools');
	const tP = cue('They are private');
	const tL = cue('For letters');
	const tBox = cue('one public P');
	const tC = cue('Your router is');
	const same = ease(f, tO + 10, tO + 20) * (1 - ease(f, tP + 40, tP + 54));
	const walk = ease(f, tBox + 24, tC + 24);
	const enter = ease(f, tL, tBox + 12);
	const school = (x: number, name: string, box: string, at: number) => (
		<G x={x} y={0} o={ease(f, at, at + 12)}>
			<path d="M-380 100 L0 -6 L380 100 Z" fill="#A5552F" stroke={DARK} strokeWidth={5} strokeLinejoin="round" />
			<rect x={-350} y={98} width={700} height={362} fill="#F6EBD0" stroke={DARK} strokeWidth={5} />
			<text textAnchor="middle" dominantBaseline="central" y={70} fontSize={42} fontWeight={800} fill="white">{name}</text>
			<Bed x={-215} y={190} s={popAt(f, Math.max(at, tB))} label="dorm 3, bed 11" />
			<Bed x={110} y={190} s={popAt(f, Math.max(at, tB) + 6)} glow={Math.max(same, x < 800 ? Math.max(ease(f, tD, tD + 10) * (1 - ease(f, tO, tO + 8)), ease(walk, 0.95, 1)) : 0)} label="dorm 3, bed 12" />
			<Pill x={0} y={328} size={40} s={popAt(f, tP + (x > 800 ? 8 : 0))} o={1 - ease(f, tL - 6, tL + 4)} bg="white" ink={colors.ink} border={topic.accent}>private: only inside</Pill>
			<g opacity={ease(f, tL - 10, tL)}>
				<path d="M-60 460 V380 H60 V460" fill="#8C5E33" stroke={DARK} strokeWidth={5} />
			</g>
			<Pill x={0} y={498} size={42} s={popAt(f, tBox + (x > 800 ? 6 : 0))} bg={GOLD} ink={colors.ink} border={GOLD}>{box}</Pill>
		</G>
	);
	const pts: Pt[] = [[390, 410], [240, 340], [240, 320], [348, 178]];
	const seg = walk * 3;
	const i = Math.min(2, Math.floor(seg));
	const cx = lerp(pts[i][0], pts[i + 1][0], seg - i);
	const cy = lerp(pts[i][1], pts[i + 1][1], seg - i);
	const letterX = walk > 0 ? cx + 52 : lerp(20, 390, enter);
	const letterY = walk > 0 ? cy + 10 : lerp(590, 520, enter) - Math.sin(enter * Math.PI) * 50;
	return (
		<Stage>
			{school(400, 'School A', 'P.O. Box 57', 2)}
			{school(1300, 'School B', 'P.O. Box 214', tO)}
			{same > 0.02 ? <Pill x={850} y={36} size={42} o={same} bg={GOLD} ink={colors.ink} border={GOLD}>same number</Pill> : null}
			<Emo x={cx} y={cy} size={104} s={popAt(f, tL + 4)}>🧑🏾‍💼</Emo>
			{enter > 0.02 && !(walk < 0.02 && f > tBox + 30) ? <Emo x={letterX} y={letterY} size={64}>✉️</Emo> : null}
			<G x={930} y={580} s={popAt(f, tC)}>
				<NetRouter x={-330} y={-6} s={0.72} f={f} wifi={false} />
				<rect x={-230} y={-40} width={600} height={80} rx={22} fill={topic.accent} />
				<text x={70} textAnchor="middle" dominantBaseline="central" fontSize={42} fontWeight={800} fill="white">router = the school clerk</text>
			</G>
		</Stage>
	);
};

/* ---------------- beat 6: private or public ---------------- */

const PrivatePublic: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-02/PrivatePublic', beat, beats);
	const tE = cue('are private');
	const chips = [
		{t: '192.168. …', at: cue('one nine two'), y: 260},
		{t: '10. …', at: cue('or with ten'), y: 375},
		{t: '172.16. …  to  172.31. …', at: cue('or one seven two'), y: 490},
	];
	const tO = cue('Others are');
	const bin = (x: number, w: number, t: string, icon: string, col: string, hot: number) => (
		<g>
			<rect x={x} y={90} width={w} height={500} rx={34} fill="white" stroke={col} strokeWidth={7 + 5 * hot} />
			<path d={`M${x} 180 V124 Q${x} 90 ${x + 34} 90 H${x + w - 34} Q${x + w} 90 ${x + w} 124 V180 Z`} fill={col} />
			<text x={x + w / 2} y={138} textAnchor="middle" dominantBaseline="central" fontSize={54} fontWeight={800} fill="white">{icon} {t}</text>
		</g>
	);
	return (
		<Stage>
			{bin(40, 900, 'PRIVATE (home)', '🏠', topic.accent, ease(f, tE, tE + 10))}
			{bin(1020, 640, 'PUBLIC', '🌍', '#B7791F', ease(f, tO, tO + 10))}
			{chips.map((c, i) => {
				const p = ease(f, c.at, c.at + 20);
				return p <= 0 ? null : (
					<Pill key={i} x={lerp(1500, 490, p)} y={lerp(30, c.y, p)} size={56} code bg={topic.soft} ink={BLUE} border={BLUE}><span style={{whiteSpace: 'pre'}}>{c.t}</span></Pill>
				);
			})}
			{(() => {
				const p = ease(f, tO, tO + 20);
				return p <= 0 ? null : <Pill x={lerp(300, 1340, p)} y={lerp(30, 330, p)} size={64} code bg="#FBEFD5" ink={BLUE} border="#B7791F">8.8.8.8</Pill>;
			})()}
			<Txt x={1340} y={450} size={42} o={ease(f, tO + 22, tO + 34)} halo="white">all the others, usually</Txt>
			<Check x={880} y={104} s={1.2 * popAt(f, tE)} />
		</Stage>
	);
};

/* ---------------- try and quiz pictures ---------------- */

const TryFind: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = tryCue(lessonJson, beats[0].dur);
	const cmd = (y: number, os: string, c: string, at: number) => (
		<G x={235} y={y} s={popAt(f, at)}>
			<rect x={-230} y={-62} width={460} height={124} rx={20} fill="#1E2420" />
			<text x={-206} y={-30} fontSize={32} fontWeight={800} fill="#E2B93B" dominantBaseline="central">{os}</text>
			<text x={-206} y={22} fontSize={56} fontWeight={700} fontFamily={mono} fill="white" dominantBaseline="central">{c}</text>
		</G>
	);
	return (
		<Stage w={1080} h={300}>
			{cmd(66, 'Windows', 'ipconfig', cue('Type I P'))}
			{cmd(206, 'Linux', 'ip addr', cue('or I P space'))}
			<G x={790} y={136} s={popAt(f, cue('Write down'))}>
				<rect x={-290} y={-132} width={580} height={264} rx={10} fill="#FFFEF6" stroke="#BFD3EA" strokeWidth={5} />
				{['My address:', 'My router:'].map((t, i) => (
					<g key={i}>
						<text x={-264} y={-78 + i * 80} fontSize={40} fontWeight={700} fill={colors.ink} dominantBaseline="central">{t}</text>
						<path d={`M-36 ${-60 + i * 80} H262`} stroke={topic.accent} strokeWidth={5} strokeDasharray="12 9" />
					</g>
				))}
				<text x={-264} y={82} fontSize={40} fontWeight={700} fill={colors.ink} dominantBaseline="central" opacity={ease(f, cue('Is it private'), cue('Is it private') + 10)} xmlSpace="preserve">☐ private   ☐ public</text>
			</G>
		</Stage>
	);
};

const QuizBed: Visual = ({beatFrame: f, beats}) => {
	const at = quizAnswerAt(lessonJson, beats[0].dur);
	const ok = ease(f, at, at + 14);
	return (
		<Stage h={240}>
			<rect x={70} y={0} width={700} height={236} rx={30} fill="#F6EBD0" stroke={ok > 0.5 ? colors.good : colors.line} strokeWidth={6} />
			<Bed x={420} y={96} s={1.35} glow={ok} />
			<Txt x={420} y={208} size={38} halo="none">bed number, inside the school</Txt>
			<g opacity={1 - 0.5 * ok}>
				<rect x={930} y={0} width={700} height={236} rx={30} fill="#FBEFD5" stroke={colors.line} strokeWidth={6} />
				<Emo x={1280} y={92} size={130}>📮</Emo>
				<Txt x={1280} y={206} size={38} halo="none">P.O. Box, for the whole world</Txt>
			</g>
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {LetterHook, HouseNumbers, FourNumbers, RouterLends, FindAddress, Schools, PrivatePublic, TryFind, QuizBed};
