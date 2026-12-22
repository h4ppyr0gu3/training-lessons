import React from 'react';
import {colors, mono, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, cueClock, ease, hookCue, lerp} from './6-01';
import {along, bendPts, DARK, Emo, Envelope, G, GOLD, GREY, Link, NetBus, NetDataCentre, NetHouse, NetIsp, NetLaptop, NetMast, NetRouter, NetServer, Pill, popAt, quizAnswerAt, Stage, tryCue, Txt} from './7-01';
import type {Pt} from './7-01';
import {Check, Cross, Letter, Shell} from './7-02';
import lessonJson from '../../lessons/7-04.json';

/* 7-04 Routers. RouteMap (junctions), Ping and Trace terminals. */

/* ---------------- hook: the stage worker ---------------- */

const StageHook: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = hookCue(lessonJson, beats[0].dur);
	const tMap = cue("doesn't know");
	const tOnly = cue('He only knows');
	const tPut = cue('put it on');
	const tStage = cue('Stage by stage');
	const load = ease(f, tPut, tPut + 26);
	const stops: Pt[] = [[720, 210], [1040, 210], [1330, 210], [1560, 210]];
	const end = beats[0].dur - 40;
	const step = (end - tStage) / 3;
	const seg = [0, 1, 2].reduce((a, i) => a + ease(f, tStage + i * step, tStage + (i + 0.75) * step), 0);
	const i = Math.min(2, Math.floor(seg));
	const bx = lerp(stops[i][0], stops[i + 1][0], seg - i);
	return (
		<Stage h={460}>
			<Txt x={0} y={14} size={56} anchor="start" o={ease(f, 4, 18)}>The stage worker knows the next stop</Txt>
			<path d="M560 262 H1690 M560 440 H980" stroke="#C9B48A" strokeWidth={16} strokeLinecap="round" />
			<G x={150} y={270} s={popAt(f, 6)}>
				<path d="M-104 180 Q-100 74 -42 62 H42 Q100 74 104 180 Z" fill="#E8791E" />
				<path d="M-58 68 V180 M58 68 V180" stroke="#FFE14D" strokeWidth={18} />
				<text fontSize={165} textAnchor="middle" dominantBaseline="central" y={-16}>👨🏿</text>
			</G>
			<G x={370} y={150} s={popAt(f, tMap)} o={1 - ease(f, tOnly - 4, tOnly + 8)}>
				<text fontSize={150} textAnchor="middle" dominantBaseline="central">🗺️</text>
				<Cross x={0} y={0} r={48} s={popAt(f, tMap + 14)} />
			</G>
			{stops.slice(1).map((q, k) => {
				const on = seg >= k + 0.98 ? 1 : 0;
				return (
					<G key={k} x={q[0]} y={262} s={popAt(f, 24 + k * 6)}>
						<circle r={22} fill={on ? colors.good : 'white'} stroke={on ? colors.good : topic.accent} strokeWidth={7} />
						<Txt x={0} y={56} size={40} color={on ? colors.good : colors.ink}>{['stage 1', 'stage 2', 'Kijiji'][k]}</Txt>
					</G>
				);
			})}
			<Emo x={1668} y={320} size={74} s={popAt(f, 42)}>🏘️</Emo>
			<NetBus x={720} y={385} s={0.95 * popAt(f, 18)} sign="↓ south: TOWN" />
			<NetBus x={bx} y={209} s={0.95 * popAt(f, 12)} sign={seg < 0.02 ? '↑ north: KIJIJI' : undefined} />
			<G x={load >= 1 ? bx : lerp(400, 720, load)} y={lerp(350, seg < 0.02 ? 80 : 128, load) - Math.sin(load * Math.PI) * 12} s={popAt(f, 14) * (seg < 0.02 ? lerp(1, 0.75, load) : 1)}>
				<rect x={-46} y={-38} width={92} height={76} rx={8} fill="#C98F55" stroke="#7C4A26" strokeWidth={5} />
				<path d="M0 -38 V38" stroke="#F3DDB0" strokeWidth={14} />
			</G>
			<Pill x={400} y={420} size={38} s={popAt(f, 18)} o={1 - ease(f, tPut, tPut + 8)} bg="white" ink={colors.ink} border="#7C4A26">TO: Kijiji</Pill>
		</Stage>
	);
};

/* ---------------- RouteMap: junctions, hop by hop ---------------- */

const JX: {t: string; p: Pt; pic: (f: number) => React.ReactNode}[] = [
	{t: 'Home', p: [150, 420], pic: () => <NetHouse x={0} y={-104} s={0.72} />},
	{t: 'Kijiji Mast', p: [480, 250], pic: (f) => <NetMast x={0} y={-120} s={0.68} f={f} />},
	{t: 'ISP Town', p: [830, 420], pic: () => <NetIsp x={0} y={-104} s={0.7} />},
	{t: 'City A', p: [1150, 190], pic: () => <Emo x={0} y={-88} size={124}>🏙️</Emo>},
	{t: 'City B', p: [1150, 545], pic: () => <Emo x={0} y={-88} size={124}>🏙️</Emo>},
	{t: 'Data Centre', p: [1520, 400], pic: (f) => <NetDataCentre x={0} y={-108} s={0.66} f={f} />},
];
const LINKS: [number, number][] = [[0, 1], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5]];

const RouteMap: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-04/RouteMap', beat, beats);
	const first = beat === 0;
	const tWork = cue('the stage workers are');
	const tFirst = cue('Your Wi-Fi router');
	const tRead = cue('Each router reads');
	const tSend = cue('sends the packet');
	const hops = [cue('Hop to the mast'), cue('Hop to the I S P'), cue('Hop to the city'), cue('Hop to the data')];
	const path = [0, 1, 2, 3, 5];
	const tNo = cue('No router knows');
	const tNext = cue('only the next');
	const sIcon = (i: number) => (first ? popAt(f, 2 + i * 4) : 1);
	const sRouter = (i: number) => (first ? popAt(f, tWork + 6 + i * 5) : 1);
	const drawn = (k: number) => (first ? ease(f, 14 + k * 4, 34 + k * 4) : 1);
	// where the envelope is
	let q: Pt = JX[0].p;
	let at = 0;
	let moving = -1;
	if (!first)
		hops.forEach((h, k) => {
			const p = ease(f, h, h + 26);
			if (p > 0) {
				q = along([JX[path[k]].p, JX[path[k + 1]].p], p);
				moving = p < 1 ? k : -1;
				at = p >= 1 ? path[k + 1] : path[k];
			}
		});
	const quiet = first ? 0 : ease(f, tNo, tNo + 14);
	const pulse = (h: number) => Math.max(0, 1 - Math.abs(f - h - 34) / 22);
	return (
		<Stage>
			{LINKS.map(([a, b], k) => {
				const used = !first && path.some((n, j) => j > 0 && path[j - 1] === a && n === b && f > hops[j - 1]);
				return <Link key={k} pts={[JX[a].p, JX[b].p]} p={drawn(k)} color={used ? topic.accent : '#B9B2A3'} w={used ? 16 : 12} o={quiet && !(a === 2 && b === 3) ? 1 - 0.75 * quiet : 1} glow={moving >= 0 && path[moving] === a && path[moving + 1] === b ? 1 : 0} f={f} />;
			})}
			{JX.map((j, i) => {
				const flash = first ? (i === 0 ? ease(f, tFirst, tFirst + 8) * (1 - ease(f, tSend, tSend + 10)) : 0) : path.indexOf(i) > 0 ? pulse(hops[path.indexOf(i) - 1]) : 0;
				const dim = quiet && i !== 2 && i !== 3 ? 1 - 0.75 * quiet : 1;
				return (
					<g key={i} opacity={dim}>
						<G x={j.p[0]} y={j.p[1]} s={sIcon(i)}>{j.pic(f)}</G>
						<NetRouter x={j.p[0]} y={j.p[1] - 6} s={0.72 * sRouter(i)} f={f} wifi={false} glow={flash} />
						<Txt x={j.p[0]} y={j.p[1] + 66} size={38} o={Math.min(1, sIcon(i))}>{j.t}</Txt>
					</g>
				);
			})}
			{first ? (
				<>
					<Pill x={815} y={36} size={40} s={popAt(f, tWork)} o={1 - ease(f, tRead - 6, tRead + 4)}>🧑🏾 stage worker = router</Pill>
					<Pill x={150} y={545} size={40} s={popAt(f, tFirst)} o={1 - ease(f, tRead - 6, tRead + 2)} bg={GOLD} ink={colors.ink} border={GOLD}>the first one</Pill>
					<Letter x={470} y={520} s={0.92 * popAt(f, tRead)} w={520} stamp={false} lines={[{k: 'TO', v: '203.0.113.5', p: 1, hot: ease(f, tRead + 14, tRead + 24)}]} />
					<Emo x={675} y={575} size={90} s={popAt(f, tRead + 10)}>🔍</Emo>
					{f > tRead - 10 ? <Envelope x={lerp(JX[0].p[0], JX[1].p[0], ease(f, tSend + 6, tSend + 36))} y={lerp(JX[0].p[1], JX[1].p[1], ease(f, tSend + 6, tSend + 36)) - 20} s={0.9 * popAt(f, tRead - 10)} /> : null}
					<Pill x={250} y={140} size={40} s={popAt(f, tSend + 4)} bg="white" ink={BLUE} border={BLUE}>1 hop →</Pill>
				</>
			) : (
				<>
					<g opacity={1 - 0.6 * quiet}><Envelope x={q[0]} y={q[1] - 20 - (moving >= 0 ? 26 : 0)} s={0.95} /></g>
					{hops.map((h, k) => (f > h + 24 ? <G key={k} x={JX[path[k + 1]].p[0] + 88} y={JX[path[k + 1]].p[1] - 34} s={popAt(f, h + 24)} o={quiet ? (path[k + 1] === 2 || path[k + 1] === 3 ? 1 : 0.25) : 1}><circle r={30} fill={GOLD} /><text textAnchor="middle" dominantBaseline="central" y={2} fontSize={38} fontWeight={800} fill={colors.ink}>{k + 1}</text></G> : null))}
					<G x={620} y={60} s={popAt(f, tNo + 8)}>
						<rect x={-330} y={-50} width={660} height={100} rx={26} fill="white" stroke={DARK} strokeWidth={5} />
						<path d="M120 48 L190 190 L180 48" fill="white" stroke={DARK} strokeWidth={5} strokeLinejoin="round" />
						<path d="M124 46 H178" stroke="white" strokeWidth={8} />
						<text textAnchor="middle" dominantBaseline="central" fontSize={44} fontWeight={800} fill={colors.ink}>{f < tNext ? 'I don’t know the whole road.' : 'I only know: next, City A.'}</text>
					</G>
				</>
			)}
		</Stage>
	);
};

/* ---------------- Ping ---------------- */

const ADDR = '192.168.1.100';

const Ping: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '7-04/Ping', beat, beats);
	if (beat === 0) {
		const tA = cue('are you there');
		const tW = cue('On Windows');
		const tL = cue('On Linux');
		const tC = cue('add dash C');
		const tS = cue('so it sends');
		const wave = (i: number) => ((f / 34 + i / 3) % 1);
		return (
			<>
				<Shell x={0} y={370} w={820} h={200} title="Windows" fs={46} f={f} o={popAt(f, tW - 10) ? Math.min(1, popAt(f, tW - 10)) : 0} rows={[{at: tW + 6, cmd: `ping ${ADDR}`, len: 50}]} />
				<Shell x={880} y={370} w={820} h={200} title="Linux" fs={46} f={f} o={popAt(f, tL - 10) ? Math.min(1, popAt(f, tL - 10)) : 0} rows={[{at: tL, cmd: `ping -c 4 ${ADDR}`, prompt: '$ ', len: Math.max(30, tS - tL - 6)}]} />
				<Stage>
					<NetHouse x={260} y={190} s={1.6 * popAt(f, 2)}><NetLaptop x={0} y={38} s={0.62} /></NetHouse>
					<NetHouse x={1440} y={190} s={1.6 * popAt(f, 8)} roof="#7C6A3B"><NetLaptop x={0} y={38} s={0.62} /></NetHouse>
					{[0, 1, 2].map((i) => (f > tA - 10 ? <path key={i} d={`M${470 + wave(i) * 720} 150 q26 45 0 90`} fill="none" stroke={topic.accent} strokeWidth={11} strokeLinecap="round" opacity={Math.sin(wave(i) * Math.PI) * 0.9} /> : null))}
					<Pill x={850} y={90} size={60} s={popAt(f, tA - 6)} bg="white" ink={colors.ink} border={topic.accent}>📣 Are you there?</Pill>
					{[0, 1, 2, 3].map((i) => <Emo key={i} x={1010 + i * 105} y={618} size={78} s={popAt(f, tS + i * 8)}>📣</Emo>)}
					<Emo x={1440} y={618} size={82} s={popAt(f, cue('and stops'))}>✋🏾</Emo>
					<Pill x={1590} y={618} size={38} s={popAt(f, cue('and stops') + 4)} bg="white" ink={colors.ink} border={colors.line}>stop</Pill>
					<Pill x={410} y={618} size={38} s={popAt(f, tC)} bg="white" ink={colors.ink} border={colors.line}>Windows stops after 4 by itself</Pill>
				</Stage>
			</>
		);
	}
	if (beat === 1) {
		const tR = cue('Each reply');
		const tT = cue('Time equals');
		const tTrip = cue('the trip there');
		const tMs = cue('A millisecond');
		const tSum = cue('The summary');
		const times = [4, 3, 5, 3];
		const reply = (t: number, i: number) => ({
			at: tR + 6 + i * 9,
			segs: [{t: `Reply from ${ADDR}:`, c: '#8EC5FF'}, {t: ' bytes=32 '}, {t: `time=${t}ms`, hot: i === 0 ? tT : undefined, c: 'white'}, {t: ' TTL=64'}],
		});
		const trip = ease(f, tTrip, tTrip + 24) - ease(f, tTrip + 28, tTrip + 52);
		const y = lerp(150, 400, trip);
		return (
			<>
				<Shell x={0} y={20} w={1110} h={490} title="Windows" fs={33.5} f={f} rows={[
					{at: 0, cmd: `ping ${ADDR}`, len: 1},
					{at: 0, segs: [{t: `Pinging ${ADDR} with 32 bytes of data:`}]},
					...times.map(reply),
					{at: tR + 44, segs: [{t: ' '}]},
					{at: tR + 48, segs: [{t: `Ping statistics for ${ADDR}:`}]},
					{at: tR + 52, segs: [{t: '    Packets: '}, {t: 'Sent = 4, Received = 4, Lost = 0', hot: tSum, c: 'white'}, {t: ' (0% loss),'}]},
				]} />
				<Stage>
					<Link pts={[[1400, 90], [1400, 440]]} f={f} glow={trip > 0 ? 1 : 0} />
					<NetLaptop x={1400} y={76} s={0.95} />
					<NetLaptop x={1400} y={440} s={0.95} glow={Math.max(0, 1 - Math.abs(f - tR - 14) / 20)} />
					<Txt x={1530} y={76} size={38} anchor="start">you</Txt>
					<Txt x={1530} y={440} size={38} anchor="start">they</Txt>
					<Pill x={1590} y={360} size={36} s={popAt(f, tR + 8)} bg="#E3F3EA" ink={colors.good} border={colors.good}>Yes! ✓</Pill>
					{f > tTrip && f < tTrip + 54 ? <Envelope x={1400} y={y} s={0.85} /> : null}
					<Pill x={1210} y={260} size={56} s={popAt(f, tT + 10)} bg="#FFF3C4" ink={BLUE} border={GOLD}>4 ms</Pill>
					<Txt x={1450} y={240} size={36} anchor="start" o={ease(f, tTrip, tTrip + 12)}>there</Txt>
					<Txt x={1450} y={288} size={36} anchor="start" o={ease(f, tTrip + 28, tTrip + 38)}>and back</Txt>
					<G x={850} y={586} s={popAt(f, tMs)} o={1 - ease(f, tSum - 4, tSum + 6)}>
						<rect x={-840} y={-30} width={940} height={60} rx={12} fill="white" stroke={topic.accent} strokeWidth={5} />
						{Array.from({length: 46}).map((_, i) => <path key={i} d={`M${-820 + i * 20} -28 V28`} stroke={topic.soft} strokeWidth={4} />)}
						<rect x={-838} y={-28} width={7} height={56} fill={colors.bad} />
						<Txt x={130} y={0} size={42} anchor="start">1 second = 1,000 ms</Txt>
					</G>
					{['4 sent', '4 received', '0 lost'].map((t, i) => <Pill key={t} x={330 + i * 400} y={588} size={48} s={popAt(f, tSum + 12 + i * 12)} bg="#E3F3EA" ink={colors.good} border={colors.good}>{t}</Pill>)}
				</Stage>
			</>
		);
	}
	const tMany = cue('Many are set');
	const tWrong = cue('Or the address');
	const tWifi = cue('or your Wi-Fi');
	const why = [
		{at: tMany, e: '🤫', t: 'set not to answer'},
		{at: tWrong, e: '✍🏾', t: 'wrong address'},
		{at: tWifi, e: '📶', t: 'your Wi-Fi is off'},
	];
	return (
		<>
			<Shell x={0} y={20} w={985} h={372} title="Windows" fs={36} f={f} rows={[
				{at: 0, cmd: `ping ${ADDR}`, len: 1},
				{at: 0, segs: [{t: `Pinging ${ADDR} with 32 bytes of data:`}]},
				...[0, 1, 2, 3].map((i) => ({at: 6 + i * 12, segs: [{t: 'Request timed out.', c: '#A7B0AA'}]})),
			]} />
			<Stage>
				<Pill x={1105} y={90} size={40} s={popAt(f, 6)} bg="white" ink={colors.ink} border={topic.accent}>📣 …?</Pill>
				<NetHouse x={1400} y={210} s={1.85 * popAt(f, 0)} shut={ease(f, 16, 36)} />
				<Pill x={1400} y={26} size={40} s={popAt(f, cue("doesn't always"))} bg="#FFF3C4" ink={colors.ink} border={GOLD}>not always off</Pill>
				{why.map((w, i) => (
					<G key={i} x={290 + i * 560} y={505} s={popAt(f, w.at)}>
						<rect x={-260} y={-84} width={520} height={168} rx={30} fill="white" stroke={topic.accent} strokeWidth={6} />
						<text x={-182} dominantBaseline="central" textAnchor="middle" fontSize={96}>{w.e}</text>
						{i === 2 ? <Cross x={-150} y={32} r={20} /> : null}
						<text x={-112} dominantBaseline="central" fontSize={40} fontWeight={800} fill={colors.ink}>{w.t}</text>
					</G>
				))}
			</Stage>
		</>
	);
};

/* ---------------- Trace: each hop writes one line ---------------- */

const Trace: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '7-04/Trace', beat, beats);
	const tType = cue('type trace R T');
	const tLin = cue('or traceroute');
	const tEach = cue('Each line is');
	const tOne = cue('Line one');
	const tStar = cue('Three stars');
	const tThru = cue('The packet still');
	const hop = [tEach, lerp(tOne, tStar, 0.62), tStar, tThru, tThru + 30];
	const N: {p: Pt; n?: string; t: string}[] = [
		{p: [130, 90], t: ''},
		{p: [560, 110], n: '1', t: 'your router'},
		{p: [170, 285], n: '2', t: 'ISP'},
		{p: [570, 330], n: '3', t: 'quiet router'},
		{p: [170, 490], n: '4', t: ''},
		{p: [570, 520], n: '12', t: 'Wikipedia'},
	];
	let q: Pt = N[0].p;
	hop.forEach((h, k) => {
		const p = ease(f, h - 12, h + 6);
		if (p > 0) q = along([N[k].p, N[k + 1].p], p);
	});
	const row = (n: string, a: string, b: string, c: string, ip: string, at: number, hot?: number) => ({
		at,
		segs: [{t: `${n.padStart(3)}  ${a}  ${b}  ${c}  ${ip}`, hot, c: 'white'}],
	});
	return (
		<>
			<Shell x={715} y={0} w={985} h={540} title="Windows" fs={33} f={f} rows={[
				{at: tType, cmd: 'tracert -d wikipedia.org', len: Math.max(30, tLin - tType - 30)},
				{at: tLin - 10, segs: [{t: 'Tracing route to wikipedia.org [185.15.58.224]'}]},
				{at: tLin - 6, segs: [{t: 'over a maximum of 30 hops:'}]},
				{at: tLin - 6, segs: [{t: ' '}]},
				row('1', '   2 ms', '   1 ms', '   2 ms', '192.168.1.1', hop[0] + 6, tOne),
				row('2', '  25 ms', '  31 ms', '  22 ms', '10.20.0.1', hop[1] + 6),
				row('3', '   *   ', '   *   ', '   *   ', 'Request timed out.', hop[2] + 6, tStar + 14),
				row('4', '  40 ms', '  38 ms', '  41 ms', '198.51.100.7', hop[3] + 6),
				{at: hop[4] - 8, segs: [{t: '  ...'}]},
				row('12', '  95 ms', '  97 ms', '  94 ms', '185.15.58.224', hop[4] + 6),
			]} />
			<Stage>
				{N.slice(1).map((n, k) => <Link key={k} pts={[N[k].p, n.p]} p={ease(f, 4 + k * 4, 24 + k * 4)} color="#B9B2A3" w={14} glow={Math.max(0, 1 - Math.abs(f - hop[k]) / 16)} f={f} />)}
				<circle cx={370} cy={505} r={9} fill={DARK} /><circle cx={400} cy={507} r={9} fill={DARK} /><circle cx={340} cy={503} r={9} fill={DARK} />
				<NetLaptop x={N[0].p[0]} y={N[0].p[1]} s={1.05 * popAt(f, 2)} />
				{N.slice(1, 5).map((n, k) => (
					<React.Fragment key={k}>
						<NetRouter x={n.p[0]} y={n.p[1]} s={0.95 * popAt(f, 8 + k * 5)} f={f} wifi={k === 0} glow={Math.max(0, 1 - Math.abs(f - hop[k] - 10) / 26)} />
						{n.t ? <Txt x={n.p[0]} y={n.p[1] + 84} size={36} o={ease(f, hop[k], hop[k] + 10)}>{n.t}</Txt> : null}
					</React.Fragment>
				))}
				<Emo x={N[3].p[0] + 92} y={N[3].p[1] - 38} size={78} s={popAt(f, tStar + 10)}>🤫</Emo>
				<NetServer x={N[5].p[0]} y={N[5].p[1] - 10} s={0.8 * popAt(f, 30)} f={f} glow={Math.max(0, 1 - Math.abs(f - hop[4] - 10) / 40)} />
				<Txt x={N[5].p[0]} y={N[5].p[1] + 90} size={36} o={ease(f, 34, 46)}>{N[5].t}</Txt>
				{N.slice(1).map((n, k) => (
					<G key={k} x={n.p[0] - 92} y={n.p[1] - 24} s={popAt(f, hop[k] + 6)}>
						<circle r={32} fill={GOLD} stroke="white" strokeWidth={5} />
						<text textAnchor="middle" dominantBaseline="central" y={2} fontSize={36} fontWeight={800} fill={colors.ink}>{n.n}</text>
					</G>
				))}
				<Envelope x={q[0]} y={q[1] - 6} s={0.8 * popAt(f, tEach - 24)} />
				<Pill x={1230} y={588} size={40} code s={popAt(f, tLin)} bg="#1E2420" ink="white" border="#1E2420"><span style={{color: '#E2B93B'}}>Linux: </span>traceroute wikipedia.org</Pill>
			</Stage>
		</>
	);
};

/* ---------------- try and quiz pictures ---------------- */

const Key: React.FC<{x: number; y: number; w: number; t: string; down: number}> = ({x, y, w, t, down}) => (
	<G x={x} y={y + 7 * down}>
		<rect x={-w / 2} y={-44} width={w} height={96 - 8 * down} rx={16} fill="#B9B0A0" />
		<rect x={-w / 2} y={-44} width={w} height={84} rx={16} fill="white" stroke="#B9B0A0" strokeWidth={4} />
		<text textAnchor="middle" dominantBaseline="central" fontSize={46} fontWeight={800} fill={colors.ink}>{t}</text>
	</G>
);

const TryPing: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = tryCue(lessonJson, beats[0].dur);
	const tL = cue('On Linux');
	const tK = cue('or press');
	const tR = cue('Read the time');
	const cmd = (y: number, os: string, c: string, at: number) => (
		<G x={330} y={y} s={popAt(f, at)}>
			<rect x={-325} y={-62} width={650} height={124} rx={20} fill="#1E2420" />
			<text x={-300} y={-30} fontSize={32} fontWeight={800} fill="#E2B93B" dominantBaseline="central">{os}</text>
			<text x={-300} y={22} fontSize={50} fontWeight={700} fontFamily={mono} fill="white" dominantBaseline="central">{c}</text>
		</G>
	);
	const d = f > tK + 14 && f < tK + 34 ? 1 : 0;
	return (
		<Stage w={1080} h={300}>
			{cmd(66, 'Windows', 'ping 192.168.1.1', cue('ping your router'))}
			{cmd(206, 'Linux', 'ping -c 4 192.168.1.1', tL)}
			<G x={870} y={66} s={popAt(f, tR)}>
				<rect x={-190} y={-60} width={380} height={120} rx={20} fill="white" stroke={topic.accent} strokeWidth={5} />
				<text textAnchor="middle" dominantBaseline="central" fontSize={48} fontWeight={800} fontFamily={mono} fill={BLUE}>time = ? ms</text>
			</G>
			<G x={850} y={200} s={popAt(f, tK)}>
				<Key x={-120} y={0} w={130} t="Ctrl" down={d} />
				<Txt x={-28} y={0} size={46} halo="none">+</Txt>
				<Key x={48} y={0} w={92} t="C" down={d} />
				<Txt x={106} y={0} size={36} anchor="start">= stop</Txt>
			</G>
		</Stage>
	);
};

const QuizNear: Visual = ({beatFrame: f, beats}) => {
	const at = quizAnswerAt(lessonJson, beats[0].dur);
	const show = ease(f, at, at + 26);
	const go = (f % 60) / 60;
	const side = (x: number, far: boolean) => {
		const hx = lerp(x + 180, far ? x + 290 : x - 60, show);
		const a: Pt = [x - 210, 128];
		const pts = bendPts(a, [hx, 128], far ? 60 * show : 0);
		const speed = lerp(1, far ? 0.45 : 1, show);
		return (
			<g>
				<rect x={x - 350} y={0} width={700} height={236} rx={30} fill="white" stroke={!far && show > 0.5 ? colors.good : colors.line} strokeWidth={6} />
				<Link pts={pts} color="#C9B48A" w={14} />
				<NetLaptop x={x - 260} y={128} s={0.72} />
				<Envelope x={along(pts, (go * speed * 2) % 1)[0]} y={along(pts, (go * speed * 2) % 1)[1] - 14} s={0.5} o={show < 0.02 ? 0 : 1} />
				<NetHouse x={hx} y={118} s={lerp(0.72, far ? 0.48 : 0.9, show)} />
				{show < 0.5 ? <Txt x={x - 10} y={74} size={64} color={GREY} halo="white">?</Txt> : <Txt x={far ? x + 40 : x + 190} y={far ? 190 : 118} size={46} color={far ? colors.muted : colors.good} halo="white">{far ? 'far' : 'near'}</Txt>}
			</g>
		);
	};
	return (
		<Stage h={240}>
			{side(420, true)}
			{side(1280, false)}
			<Check x={1595} y={40} s={0.9 * popAt(f, at + 20)} />
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {StageHook, RouteMap, Ping, Trace, TryPing, QuizNear};
