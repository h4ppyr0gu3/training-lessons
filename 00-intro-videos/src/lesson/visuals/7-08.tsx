import React from 'react';
import {colors, mono, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {cueClock, ease, hookCue, lerp} from './6-01';
import {along, DARK, Emo, Envelope, G, GOLD, GREY, Link, NetLaptop, NetPhone, NetPrinter, NetRouter, Pill, popAt, quizAnswerAt, Stage, tryCue, Txt} from './7-01';
import type {Pt} from './7-01';
import {Check} from './7-02';
import lessonJson from '../../lessons/7-08.json';

/* 7-08 Switches, routers and access points.
 * Exports NetSwitch and NetAP, also used by 7-09. */

/** Flat metal box with a row of sockets. 300 x 90, (x, y) = centre. lit = sockets with a green light. */
export const NetSwitch: React.FC<{x: number; y: number; s?: number; o?: number; sockets?: number; lit?: number[]; hot?: number; numbers?: boolean; f?: number; dead?: number; glow?: number}> = ({x, y, s = 1, o, sockets = 6, lit = [], hot, numbers, f = 0, dead = 0, glow = 0}) => {
	const w = sockets * 46 + 24;
	return (
		<G x={x} y={y} s={s} o={o}>
			{glow > 0.01 ? <rect x={-w / 2 - 22} y={-66} width={w + 44} height={132} rx={36} fill={GOLD} opacity={0.35 * glow} /> : null}
			<rect x={-w / 2} y={-45} width={w} height={90} rx={12} fill={dead > 0.5 ? '#7C8894' : '#24506E'} />
			<rect x={-w / 2} y={-45} width={w} height={16} rx={8} fill="#fff" opacity={0.16} />
			{Array.from({length: sockets}).map((_, i) => {
				const cx = -w / 2 + 35 + i * 46;
				const on = lit.includes(i) && dead < 0.5;
				return (
					<g key={i}>
						<rect x={cx - 18} y={-10} width={36} height={34} rx={4} fill={hot === i ? GOLD : '#0F2230'} stroke="#8FB3C9" strokeWidth={3} />
						<circle cx={cx} cy={-22} r={6} fill={on ? (Math.sin(f / 4 + i * 1.9) > -0.4 ? '#7FE08E' : '#3C7A52') : '#48535C'} />
						{numbers ? <text x={cx} y={8} textAnchor="middle" dominantBaseline="central" fontSize={26} fontWeight={800} fill={hot === i ? colors.ink : 'white'}>{i + 1}</text> : null}
					</g>
				);
			})}
		</G>
	);
};
/** x of socket i on a switch drawn at x with scale s. */
export const socketX = (x: number, i: number, sockets = 6, s = 1) => x + s * (-(sockets * 46 + 24) / 2 + 35 + i * 46);

/** Round ceiling access point sending Wi-Fi down. 170 x 60. */
export const NetAP: React.FC<{x: number; y: number; s?: number; o?: number; f?: number; glow?: number}> = ({x, y, s, o, f = 0, glow = 0}) => {
	const topic = useTopic();
	return (
		<G x={x} y={y} s={s} o={o}>
			{glow > 0.01 ? <circle r={110} fill={GOLD} opacity={0.32 * glow} /> : null}
			<path d="M-85 -8 Q-85 -34 -58 -34 H58 Q85 -34 85 -8 Q60 26 0 26 Q-60 26 -85 -8 Z" fill="white" stroke={DARK} strokeWidth={6} />
			<circle cy={6} r={8} fill={topic.accent} />
			{[26, 48, 70].map((r, i) => <path key={r} d={`M${-r * 0.75} ${34 + r * 0.5} A${r} ${r} 0 0 0 ${r * 0.75} ${34 + r * 0.5}`} fill="none" stroke={topic.accent} strokeWidth={8} strokeLinecap="round" opacity={0.3 + 0.7 * Math.max(0, Math.sin(f / 7 - i * 0.9))} />)}
		</G>
	);
};

const Cloud: React.FC<{x: number; y: number; s?: number; o?: number; t?: string}> = ({x, y, s, o, t = 'internet'}) => (
	<G x={x} y={y} s={s} o={o}>
		<path d="M-110 50 Q-160 48 -156 4 Q-152 -34 -108 -34 Q-92 -88 -30 -80 Q12 -112 58 -76 Q112 -84 122 -34 Q164 -26 158 14 Q152 52 108 50 Z" fill="white" stroke={DARK} strokeWidth={6} />
		<text textAnchor="middle" dominantBaseline="central" y={-6} fontSize={46} fontWeight={800} fill={colors.ink}>{t}</text>
	</G>
);

/* ---------------- hook: the letter boxes ---------------- */

const NAMES = ['Peter', 'Amina', 'Joseph', 'Mary', 'Grace', 'Samuel'];
const PigeonHoles: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = hookCue(lessonJson, beats[0].dur);
	const tL = cue('A letter for');
	const tG = cue("goes into Grace's");
	const tN = cue('nobody else');
	const tS = cue('Inside a network');
	const tC = cue('It is called');
	const cell = (i: number): Pt => [560 + (i % 3) * 230, 110 + Math.floor(i / 3) * 190];
	const p = ease(f, tG, tG + 26);
	const [gx, gy] = cell(4);
	return (
		<Stage h={460}>
			<Emo x={150} y={200} size={190} s={popAt(f, 6)}>👩🏾‍💼</Emo>
			<Txt x={150} y={340} size={38} o={ease(f, 10, 22)}>secretary</Txt>
			<G x={0} y={0} s={1} o={ease(f, 8, 22)}>
				<rect x={430} y={4} width={720} height={400} rx={18} fill="#8C5E33" />
				{NAMES.map((n, i) => {
					const [x, y] = cell(i);
					const hot = i === 4 ? ease(f, tG + 20, tG + 30) : 0;
					return (
						<g key={n}>
							<rect x={x - 102} y={y - 84} width={204} height={168} rx={10} fill={hot > 0.5 ? '#FFF3C4' : '#4F331C'} stroke={hot > 0.5 ? GOLD : '#6E4A2C'} strokeWidth={6} />
							<rect x={x - 84} y={y + 32} width={168} height={46} rx={8} fill="white" />
							<text x={x} y={y + 56} textAnchor="middle" dominantBaseline="central" fontSize={36} fontWeight={800} fill={colors.ink}>{n}</text>
						</g>
					);
				})}
			</G>
			{f > tL ? (
				<>
					<Envelope x={lerp(300, gx, p)} y={lerp(250, gy - 26, p) - 60 * Math.sin(p * Math.PI)} s={1.05 * popAt(f, tL)} />
					<Pill x={300} y={400} size={38} s={popAt(f, tL + 4)} o={1 - ease(f, tG, tG + 8)} bg="white" ink={colors.ink} border={topic.accent}>TO: Grace</Pill>
				</>
			) : null}
			<Pill x={790} y={436} size={38} s={popAt(f, tN)} bg="#E3F3EA" ink={colors.good} border={colors.good}>one box only ✓</Pill>
			<NetSwitch x={1440} y={190} s={1.45 * popAt(f, tS)} lit={[0, 1, 3, 4]} hot={4} f={f} />
			<Txt x={1440} y={310} size={60} color={topic.accent} o={ease(f, tC, tC + 12)}>switch</Txt>
		</Stage>
	);
};

/* ---------------- SwitchTable: learns, then sends to one socket ---------------- */

const DEV: {n: string; x: number; mac: string; sock: number}[] = [
	{n: 'Amina', x: 130, mac: '…9B:07', sock: 0},
	{n: 'John', x: 400, mac: '…2C:51', sock: 1},
	{n: 'Grace', x: 670, mac: '…E4:18', sock: 2},
	{n: 'printer', x: 940, mac: '…70:3A', sock: 3},
];
const SX = 535;
const SwitchTable: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-08/SwitchTable', beat, beats);
	const b0 = beat === 0;
	const tEach = cue('Each computer');
	const tLan = cue('Now they are');
	const tMac = cue('called a MAC');
	const tReads = cue('the switch reads');
	const tRem = cue('and remembers');
	const tPrint = cue('Now Amina prints');
	const tLook = cue('looks at its list');
	const tSend = cue('sends the job');
	const tIf = cue('If a number is not');
	const pts = (d: (typeof DEV)[number]): Pt[] => [[d.x, 400], [d.x, 300 - d.sock * 0], [socketX(SX, d.sock, 6, 1.5), 225], [socketX(SX, d.sock, 6, 1.5), 150]];
	const rows = beat === 0 ? 0 : beat === 1 ? 1 : 3;
	const listOn = b0 ? 0 : beat === 1 ? ease(f, tReads - 8, tReads + 6) : 1;
	// envelope
	const up = beat === 1 ? ease(f, tReads - 40, tReads) : ease(f, tPrint + 14, tLook);
	const down = beat === 2 ? ease(f, tSend, tSend + 32) : 0;
	const pos = down > 0 ? along([...pts(DEV[3])].reverse(), down) : along(pts(DEV[0]), up);
	const learnt = DEV.map((d, i) => (beat === 2 ? true : beat === 1 ? i === 0 && f > tRem : false));
	return (
		<Stage>
			{DEV.map((d, i) => <Link key={i} pts={pts(d)} p={b0 ? ease(f, tEach + i * 9, tEach + 24 + i * 9) : 1} w={11} color={beat === 2 && i === 3 && down > 0 ? topic.accent : '#6B7883'} glow={beat === 2 && i === 3 && down > 0 ? 1 : 0} f={f} />)}
			<NetSwitch x={SX} y={105} s={1.5 * (b0 ? popAt(f, 4) : 1)} numbers lit={b0 ? DEV.filter((_, i) => f > tEach + 24 + i * 9).map((d) => d.sock) : [0, 1, 2, 3]} hot={beat === 2 && f > tLook + 14 ? 3 : beat === 1 && f > tRem ? 0 : undefined} f={f} />
			<Txt x={SX} y={12} size={44} color={topic.accent} o={b0 ? ease(f, 8, 20) : 1}>switch</Txt>
			{DEV.map((d, i) => {
				const s = b0 ? popAt(f, 10 + i * 6) : 1;
				return (
					<React.Fragment key={d.n}>
						{i < 3 ? <NetLaptop x={d.x} y={450} s={0.95 * s} /> : <NetPrinter x={d.x} y={450} s={0.95 * s} paper={beat === 2 ? ease(f, tSend + 34, tSend + 60) : 0} />}
						<Txt x={d.x} y={i < 3 ? 552 : 566} size={38} o={s}>{d.n}</Txt>
						{!b0 ? <Txt x={d.x} y={i < 3 ? 598 : 612} size={34} code color={topic.accent} o={beat === 1 ? ease(f, tMac + i * 5, tMac + 12 + i * 5) : 1}>{d.mac}</Txt> : null}
					</React.Fragment>
				);
			})}
			{b0 ? (
				<G x={0} y={0} o={ease(f, tLan, tLan + 14)}>
					<rect x={6} y={-22} width={1060} height={612} rx={44} fill="none" stroke={topic.accent} strokeWidth={7} strokeDasharray="22 16" />
					<Pill x={1330} y={250} size={64}>1 LAN</Pill>
					<Txt x={1330} y={340} size={42}>Local Area Network</Txt>
				</G>
			) : (
				<G x={1395} y={0} o={listOn}>
					<rect x={-270} y={20} width={540} height={400} rx={22} fill="white" stroke={topic.accent} strokeWidth={6} />
					<path d="M-270 104 V42 Q-270 20 -248 20 H248 Q270 20 270 42 V104 Z" fill={topic.accent} />
					<text y={62} textAnchor="middle" dominantBaseline="central" fontSize={42} fontWeight={800} fill="white">the switch’s list</text>
					<text x={-235} y={138} dominantBaseline="central" fontSize={34} fontWeight={800} fill={colors.muted}>MAC address</text>
					<text x={235} y={138} textAnchor="end" dominantBaseline="central" fontSize={34} fontWeight={800} fill={colors.muted}>socket</text>
					{DEV.map((d, i) => {
						const hot = beat === 2 && i === 3 && f > tLook + 10;
						return learnt[i] ? (
							<g key={i} transform={`translate(0 ${196 + i * 58})`}>
								{hot ? <rect x={-256} y={-28} width={512} height={56} rx={12} fill="#FFF3C4" stroke={GOLD} strokeWidth={4} /> : null}
								<text x={-235} dominantBaseline="central" fontSize={40} fontWeight={700} fontFamily={mono} fill={colors.ink}>{d.mac}</text>
								<text x={205} textAnchor="middle" dominantBaseline="central" fontSize={44} fontWeight={800} fill={topic.accent}>{d.sock + 1}</text>
							</g>
						) : null;
					})}
				</G>
			)}
			{beat === 1 ? (
				<>
					<Pill x={1395} y={490} size={38} code s={popAt(f, tMac + 10)} bg="white" ink={colors.ink} border={topic.accent}>A4:5E:60:12:9B:07</Pill>
					<Txt x={1395} y={552} size={36} o={ease(f, tMac + 14, tMac + 26)}>Amina’s full MAC address</Txt>
				</>
			) : null}
			{beat === 2 ? <Pill x={1395} y={505} size={38} s={popAt(f, tIf)} bg="#FFF3C4" ink={colors.ink} border={GOLD}>Not on the list? Ask all, learn.</Pill> : null}
			{(beat === 1 && f > tReads - 44 && f < tRem + 14) || (beat === 2 && f > tPrint + 10 && down < 1) ? <Envelope x={pos[0]} y={pos[1]} s={0.85} /> : null}
		</Stage>
	);
};

/* ---------------- InsideOutside: switch, router, access point ---------------- */

const InsideOutside: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-08/InsideOutside', beat, beats);
	const sw: Pt = [560, 230];
	const rt: Pt = [1010, 230];
	const net: Pt = [1510, 210];
	const l1: Pt = [150, 490];
	const l2: Pt = [430, 490];
	const ap: Pt = [780, 420];
	const tMac = cue('It reads MAC');
	const tIp = cue('It reads IP');
	const tDesk = cue('So a file');
	const tOut = cue('A message for');
	const tNoCable = cue('They have no');
	const tAp = cue('An access point');
	const tWifi = cue('and gives');
	const b1 = beat >= 1 ? (beat === 1 ? popAt(f, 4) : 1) : 0;
	const local = beat === 0 ? ease(f, 50, 100) : beat === 1 ? ease(f, tDesk, tDesk + 46) : 0;
	const lp: Pt[] = [l1, [l1[0], 330], [socketX(sw[0], 0, 6, 1.1), 330], [socketX(sw[0], 0, 6, 1.1), sw[1] + 20], [socketX(sw[0], 1, 6, 1.1), sw[1] + 20], [socketX(sw[0], 1, 6, 1.1), 380], [l2[0], 380], l2];
	const out = beat === 1 ? ease(f, tOut, tOut + 60) : 0;
	const c1: Pt[] = [l1, [l1[0], 330], [socketX(sw[0], 0, 6, 1.1), 330], [socketX(sw[0], 0, 6, 1.1), sw[1] + 20]];
	const c2: Pt[] = [l2, [l2[0], 380], [socketX(sw[0], 1, 6, 1.1), 380], [socketX(sw[0], 1, 6, 1.1), sw[1] + 20]];
	const op: Pt[] = [...c1, [sw[0], sw[1]], rt, net];
	const lanP = along(lp, local);
	const outP = along(op, out);
	const capo: Pt[] = [ap, [ap[0], 340], [socketX(sw[0], 5, 6, 1.1), 340], [socketX(sw[0], 5, 6, 1.1), sw[1] + 20]];
	const pA = beat === 2 ? popAt(f, tAp) : 0;
	return (
		<Stage>
			<rect x={16} y={64} width={beat === 0 ? 860 : 960} height={540} rx={44} fill={topic.soft} opacity={0.55} stroke={topic.accent} strokeWidth={6} strokeDasharray="22 16" />
			<Txt x={60} y={108} size={42} anchor="start" color={topic.accent} halo="none">our LAN</Txt>
			<Link pts={c1} f={f} glow={local > 0 && local < 1 ? 1 : 0} />
			<Link pts={c2} f={f} glow={local > 0 && local < 1 ? 1 : 0} />
			<Link pts={[[sw[0] + 160, sw[1]], rt]} p={b1 ? (beat === 1 ? ease(f, 8, 26) : 1) : 0} w={11} f={f} glow={out > 0.3 && out < 1 ? 1 : 0} />
			<Link pts={[rt, net]} p={b1 ? (beat === 1 ? ease(f, 18, 38) : 1) : 0} w={11} f={f} glow={out > 0.6 && out < 1 ? 1 : 0} />
			<Link pts={capo} p={beat === 2 ? ease(f, tAp + 8, tAp + 30) : 0} f={f} />
			<NetSwitch x={sw[0]} y={sw[1]} s={1.1} lit={beat === 2 ? [0, 1, 5] : [0, 1]} f={f} />
			<Txt x={sw[0]} y={150} size={42}>switch</Txt>
			<NetLaptop x={l1[0]} y={l1[1]} s={0.95} />
			<NetLaptop x={l2[0]} y={l2[1]} s={0.95} />
			<Cloud x={net[0]} y={net[1]} s={b1} />
			<NetRouter x={rt[0]} y={rt[1] - 10} s={1.05 * b1} f={f} wifi={false} />
			{b1 ? <Txt x={rt[0]} y={134} size={42} o={b1}>router</Txt> : null}
			<Pill x={560} y={beat === 0 ? 24 : 24} size={38} s={beat === 0 ? popAt(f, tMac) : 1} bg="white" ink={colors.ink} border={topic.accent}>reads MAC: …9B:07</Pill>
			<Pill x={1190} y={24} size={38} s={beat === 0 ? 0 : beat === 1 ? popAt(f, tIp) : 1} bg="white" ink={colors.ink} border={topic.accent}>reads IP: 203.0.113.5</Pill>
			{beat === 0 ? (
				<>
					<Emo x={1290} y={250} size={200} s={popAt(f, 16)}>🏫</Emo>
					<Txt x={1290} y={400} size={52} o={ease(f, 20, 34)}>inside one place</Txt>
				</>
			) : null}
			{beat === 1 ? (
				<>
					<Pill x={1370} y={420} size={40} s={popAt(f, tDesk + 6)} bg="#E3F3EA" ink={colors.good} border={colors.good}>next desk: switch only</Pill>
					<Pill x={1370} y={510} size={40} s={popAt(f, tOut + 6)}>WhatsApp: out by the router</Pill>
				</>
			) : null}
			{beat === 2 ? (
				<>
					<NetAP x={ap[0]} y={ap[1]} s={0.95 * pA} f={f} />
					<Txt x={ap[0] + 92} y={ap[1] - 26} size={34} anchor="start" o={pA}>access</Txt>
					<Txt x={ap[0] + 92} y={ap[1] + 14} size={34} anchor="start" o={pA}>point</Txt>
					{[0, 1, 2].map((i) => <NetPhone key={i} x={665 + i * 135} y={552} s={0.52 * popAt(f, 4 + i * 6)} glow={ease(f, tWifi + i * 6, tWifi + 10 + i * 6)} />)}
					<Pill x={1370} y={420} size={40} s={popAt(f, tNoCable)} o={1 - ease(f, tAp - 4, tAp + 6)} bg="#FBE4E1" ink={colors.bad} border={colors.bad}>phones: no cable</Pill>
					<Pill x={1370} y={500} size={44} s={popAt(f, tWifi)}>cable in → Wi-Fi out</Pill>
				</>
			) : null}
			{local > 0 && local < 1 ? <Envelope x={lanP[0]} y={lanP[1]} s={0.75} /> : null}
			{out > 0 && out < 1 ? <Envelope x={outP[0]} y={outP[1]} s={0.75} /> : null}
		</Stage>
	);
};

/* ---------------- HomeBox: three in one ---------------- */

const HomeBox: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-08/HomeBox', beat, beats);
	const t = [cue('router, switch'), cue('switch and access'), cue('access point. In')];
	const tIn = cue('Inside, it does');
	const tS = cue('In a school');
	const parts = [
		{n: 'router', d: 'to the internet', el: <NetRouter x={0} y={-10} s={1.05} f={f} wifi={false} />},
		{n: 'switch', d: 'cables', el: <NetSwitch x={0} y={0} s={0.82} sockets={6} lit={[0, 2]} f={f} />},
		{n: 'access point', d: 'Wi-Fi', el: <NetAP x={0} y={-24} s={0.95} f={f} />},
	];
	const open = ease(f, tIn, tIn + 24);
	return (
		<Stage>
			<G x={lerp(850, 200, open)} y={270} s={popAt(f, 4) * lerp(1.9, 1.35, open)}><NetRouter x={0} y={0} f={f} /></G>
			<Txt x={lerp(850, 200, open)} y={410} size={46}>home Wi-Fi box</Txt>
			<Txt x={455} y={270} size={110} color={topic.accent} o={open}>=</Txt>
			{parts.map((p, i) => (
				<G key={p.n} x={735 + i * 385} y={260} s={popAt(f, t[i])}>
					<rect x={-172} y={-150} width={344} height={310} rx={30} fill="white" stroke={topic.accent} strokeWidth={6} />
					<g transform="translate(0 -40)">{p.el}</g>
					<text y={76} textAnchor="middle" dominantBaseline="central" fontSize={46} fontWeight={800} fill={topic.accent}>{p.n}</text>
					<text y={126} textAnchor="middle" dominantBaseline="central" fontSize={38} fontWeight={700} fill={colors.ink}>{p.d}</text>
				</G>
			))}
			{[927, 1312].map((x, i) => <Txt key={x} x={x} y={260} size={64} color={topic.accent} o={ease(f, t[i + 1], t[i + 1] + 8)}>+</Txt>)}
			<Pill x={1120} y={520} size={46} s={popAt(f, tS)} bg="#FFF3C4" ink={colors.ink} border={GOLD}>🏫 school or office: often 3 separate boxes</Pill>
		</Stage>
	);
};

/* ---------------- try, answer, quiz ---------------- */

const TryOrder: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = tryCue(lessonJson, beats[0].dur);
	const at = [cue('Router, access'), cue('access point, switch'), cue('switch. Draw')];
	const el = [<NetRouter key="r" x={0} y={-6} s={0.72} f={f} wifi={false} />, <NetAP key="a" x={0} y={-10} s={0.72} f={f} />, <NetSwitch key="s" x={0} y={4} s={0.62} lit={[0, 1]} f={f} />];
	return (
		<Stage w={1080} h={300}>
			<NetPhone x={60} y={120} s={0.95 * popAt(f, 6)} />
			<Txt x={60} y={236} size={36} o={ease(f, 6, 16)}>phone</Txt>
			{['router', 'access point', 'switch'].map((n, i) => (
				<G key={n} x={245 + i * 228} y={130} s={popAt(f, at[i])}>
					<rect x={-108} y={-100} width={216} height={200} rx={24} fill="white" stroke={topic.accent} strokeWidth={5} strokeDasharray="14 10" />
					<g transform="translate(0 -22)">{el[i]}</g>
					<text y={70} textAnchor="middle" dominantBaseline="central" fontSize={34} fontWeight={800} fill={colors.ink}>{n}</text>
				</G>
			))}
			<Cloud x={950} y={130} s={0.56 * popAt(f, 12)} />
		</Stage>
	);
};

const OrderAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-08/OrderAnswer', beat, beats);
	const t = [cue('First the access'), cue('Then the switch'), cue('Then the router'), cue('out to the internet')];
	const X = [130, 480, 850, 1210, 1550];
	const y = 270;
	const go = t.map((a) => ease(f, a, a + 24));
	const n = go.filter((g) => g > 0).length;
	const k = Math.max(0, n - 1);
	const ex = n ? lerp(X[k], X[k + 1], go[k]) : X[0];
	return (
		<Stage>
			{X.slice(1).map((x, i) => <Link key={i} pts={[[X[i] + 40, y], [x, y]]} air={i === 0} w={i === 0 ? 14 : 12} p={ease(f, 4 + i * 4, 20 + i * 4)} glow={go[i] > 0 && go[i] < 1 ? 1 : 0} color={go[i] >= 1 ? colors.good : undefined} f={f} />)}
			<NetPhone x={X[0]} y={y} s={1.2 * popAt(f, 2)} />
			<NetAP x={X[1]} y={y} s={1.15 * popAt(f, 6)} f={f} glow={go[0] >= 1 && n < 2 ? 1 : 0} />
			<NetSwitch x={X[2]} y={y} s={0.85 * popAt(f, 10)} lit={[0, 1, 2]} f={f} glow={go[1] >= 1 && n < 3 ? 1 : 0} />
			<NetRouter x={X[3]} y={y - 20} s={1.15 * popAt(f, 14)} f={f} wifi={false} glow={go[2] >= 1 && n < 4 ? 1 : 0} />
			<Cloud x={X[4]} y={y} s={0.9 * popAt(f, 18)} />
			{['phone', 'access point', 'switch', 'router'].map((w, i) => <Txt key={w} x={X[i]} y={y + 150} size={44} o={ease(f, 8 + i * 4, 20 + i * 4)}>{w}</Txt>)}
			{[1, 2, 3].map((i) => (
				<G key={i} x={X[i]} y={y - 150} s={popAt(f, t[i - 1] + 18)}>
					<circle r={40} fill={colors.good} />
					<text textAnchor="middle" dominantBaseline="central" y={2} fontSize={50} fontWeight={800} fill="white">{i}</text>
				</G>
			))}
			<Txt x={305} y={y + 60} size={38} color={topic.accent} o={ease(f, t[0], t[0] + 12)}>Wi-Fi</Txt>
			<Txt x={665} y={y + 60} size={38} color={topic.accent} o={ease(f, t[1], t[1] + 12)}>cable</Txt>
			{go[3] < 1 ? <Envelope x={ex} y={y - 8} s={0.9} /> : <Check x={X[4]} y={y - 120} s={1.2 * popAt(f, t[3] + 24)} />}
		</Stage>
	);
};

const QuizDesk: Visual = ({beatFrame: f, beats}) => {
	const at = quizAnswerAt(lessonJson, beats[0].dur);
	const show = f > at;
	const p = show ? ((f - at) % 70) / 60 : 0;
	const pts: Pt[] = [[380, 150], [740, 150], [1100, 150]];
	const q = along(pts, Math.min(1, p));
	return (
		<Stage h={240}>
			<Link pts={pts} w={12} f={f} glow={show ? 1 : 0} />
			<NetLaptop x={330} y={130} s={1.15 * popAt(f, 4)} />
			<NetLaptop x={1150} y={130} s={1.15 * popAt(f, 8)} />
			{show ? <NetSwitch x={740} y={150} s={popAt(f, at)} lit={[0, 1]} f={f} /> : (
				<G x={740} y={150} s={popAt(f, 12)}>
					<rect x={-110} y={-58} width={220} height={116} rx={20} fill="white" stroke={GREY} strokeWidth={6} strokeDasharray="14 10" />
					<text textAnchor="middle" dominantBaseline="central" y={2} fontSize={80} fontWeight={800} fill={GREY}>?</text>
				</G>
			)}
			{show && p <= 1 ? <Envelope x={q[0]} y={q[1] - (q[0] > 610 && q[0] < 870 ? 76 : 0)} s={0.6} /> : null}
			<Check x={920} y={70} s={popAt(f, at + 10)} />
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {PigeonHoles, SwitchTable, InsideOutside, HomeBox, TryOrder, OrderAnswer, QuizDesk};
