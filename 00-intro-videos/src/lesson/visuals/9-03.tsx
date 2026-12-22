import React from 'react';
import {colors, mono, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {DARK, Emo, G, GOLD, GREY, Pill, Stage, Txt, popAt, tryCue} from './7-01';
import {Abs, cueClock, ease, hookCue, lerp} from './6-01';
import {quizReveal} from './7-05';
import {EnterKey, OUT, Term, YELLOW} from './2-08';
import type {TermItem} from './2-08';
import {BOX, Bin, Bubble, ImageCard, Shelf, SteelBox, Verdict, binDrop, binLid} from './9-01';
import {Hub} from './9-02';
import lessonJson from '../../lessons/9-03.json';

/* ==================================================================== */
/* 9-03 First commands. Exports for later lessons:                       */
/*  <Diary>     the logs of a box as a notebook                           */
/*  <LifeLine>  RUNNING -> STOPPED -> REMOVED, `at` 0..2                  */
/*  hl(node, on) yellow highlight for a terminal line                     */
/* ==================================================================== */

const P = '$ ';
export const hl = (node: React.ReactNode, on: number, bg = YELLOW) => <span style={{background: on > 0.5 ? bg : undefined, color: on > 0.5 ? '#1E2420' : undefined, borderRadius: 6}}>{node}</span>;

export const Diary: React.FC<{x: number; y: number; w?: number; h?: number; s?: number; title: string; lines: React.ReactNode[]; shown?: number; size?: number}> = ({x, y, w = 520, h = 230, s, title, lines, shown = 99, size = 38}) => (
	<Abs x={x} y={y} w={w} h={h} s={s} z={8} origin="0% 50%">
		<div style={{position: 'absolute', inset: 0, background: '#FFFDF5', border: '6px solid #8C5E33', borderLeftWidth: 30, borderRadius: 16, boxSizing: 'border-box', padding: '8px 22px'}}>
			<div style={{fontSize: 40, fontWeight: 800, color: '#8C5E33', whiteSpace: 'nowrap'}}>📖 {title}</div>
			{lines.slice(0, shown).map((l, i) => <div key={i} style={{fontSize: size, fontWeight: 700, borderBottom: '3px solid #D9E3EE', lineHeight: 1.35, whiteSpace: 'nowrap'}}>{l}</div>)}
		</div>
	</Abs>
);

export const LifeLine: React.FC<{y: number; at: number; o?: number; x1?: number; x2?: number}> = ({y, at, o = 1, x1 = 230, x2 = 1470}) => {
	const xs = [x1, (x1 + x2) / 2, x2];
	const cols = [colors.good, '#74808A', colors.bad];
	return (
		<g opacity={o}>
			<path d={`M${x1} ${y} H${x2}`} stroke={colors.line} strokeWidth={14} strokeLinecap="round" />
			<path d={`M${x1} ${y} H${lerp(x1, x2, at / 2)}`} stroke={GREY} strokeWidth={14} strokeLinecap="round" />
			{['RUNNING', 'STOPPED', 'REMOVED'].map((t, i) => {
				const on = at >= i - 0.02;
				return <Pill key={t} x={xs[i]} y={y} size={46} s={1 + (Math.round(at) === i && on ? 0.08 : 0)} bg={on ? cols[i] : 'white'} ink={on ? 'white' : '#8F897B'} border={on ? cols[i] : colors.line}>{t}</Pill>;
			})}
		</g>
	);
};

/* ---------------- hook ---------------- */

const StoreRoom: Visual = ({beatFrame: f, beats}) => {
	const cue = hookCue(lessonJson, beats[0].dur);
	const a = cue('what is open');
	const b = cue('what is closed');
	const c = cue('and what to throw');
	const today = cue('Today');
	const cells: [number, number, number, string][] = [
		[320, 100, a, BOX.orange],
		[585, 100, b, BOX.off],
		[320, 300, a + 10, BOX.blue],
		[585, 300, c, BOX.off],
	];
	return (
		<Stage w={760} h={460}>
			<rect x={180} y={4} width={576} height={440} rx={18} fill="#FBE8C8" stroke="#D9B77E" strokeWidth={6} />
			<Shelf x={468} y={180} w={540} />
			<Shelf x={468} y={380} w={540} />
			{cells.map(([x, y, t, col], i) => {
				const stop = col === BOX.off;
				const tag = i === 3 ? 'throw away' : stop ? 'closed' : 'open';
				return (
					<g key={i}>
						<SteelBox x={x} y={y + 16} s={popAt(f, 6 + i * 5) * 0.72} color={col} light={stop ? 'stop' : 'run'} f={f + i * 9} glow={ease(f, t, t + 8) * (1 - ease(f, t + 26, t + 36))} />
						<Pill x={x} y={y + 16} size={36} s={popAt(f, t)} bg={i === 3 ? colors.bad : stop ? '#5B6771' : colors.good}>{tag}</Pill>
					</g>
				);
			})}
			<Emo x={92} y={230} size={176} s={popAt(f, 2)}>👩🏾‍💼</Emo>
			<g transform={`translate(96 360) rotate(${Math.sin(f / 9) * 3})`}>
				<rect x={-60} y={-46} width={120} height={134} rx={12} fill="#8C5E33" />
				<rect x={-48} y={-30} width={96} height={108} rx={4} fill="white" />
				<rect x={-24} y={-58} width={48} height={24} rx={8} fill={GREY} />
				{[a, b, c].map((t, i) => (
					<g key={i} transform={`translate(-26 ${-10 + i * 33})`}>
						<path d="M22 0 H62" stroke="#B9B2A3" strokeWidth={8} strokeLinecap="round" />
						<path d="M-10 0 L-2 9 L12 -10" fill="none" stroke={colors.good} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={ease(f, t + 6, t + 12)} />
					</g>
				))}
			</g>
			<Txt x={468} y={418} size={36} o={ease(f, today, today + 12)} halo="#FBE8C8">your Docker boxes</Txt>
		</Stage>
	);
};

/* ---------------- hello-world ---------------- */

const HelloWorld: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '9-03/HelloWorld', beat, beats);
	const cmd = 'docker run hello-world';
	if (beat === 0) {
		const t = cue('Type:') + 14;
		const e = cue('Press Enter') + 14;
		const parts: [string, number, string][] = [['docker', cue('docker,'), 'the tool'], ['run', cue('run,'), 'start a box'], ['hello-world', cue('hello dash'), 'the image']];
		const items: TermItem[] = [{p: P, cmd, at: t, enterAt: e, typed: (g) => cmd.slice(0, g > parts[2][1] ? 11 + Math.floor((g - parts[2][1]) / 1.6) : g > parts[1][1] ? 7 + Math.min(4, Math.floor((g - parts[1][1]) / 3)) : Math.min(7, Math.max(0, Math.floor((g - parts[0][1]) / 3))))}];
		const CH = 78 * 0.557;
		const xs = [2, 9, 13];
		return (
			<div style={{position: 'relative', width: 1700, height: 640}}>
				<Term w={1700} h={280} items={items} f={f} fs={78} lines={2} scale={0.6 + 0.4 * popAt(f + 6, 2)} />
				<Stage h={640}>
					{parts.map(([w, a, m], i) => {
						const x0 = 28 + xs[i] * CH;
						const ww = w.length * CH;
						const p = ease(f, a + 18, a + 30);
						return (
							<g key={w} opacity={p}>
								<rect x={x0} y={176} width={ww - 6} height={9} rx={4} fill={GOLD} />
								<path d={`M${x0 + ww / 2} 186 V360`} stroke={topic.accent} strokeWidth={7} strokeDasharray="2 15" strokeLinecap="round" />
								<Pill x={x0 + ww / 2 + (i === 0 ? 10 : i === 2 ? 60 : 0)} y={i === 1 ? 490 : 400} size={48} bg="white" ink={colors.ink} border={topic.accent}>{m}</Pill>
								{i === 1 ? <path d={`M${x0 + ww / 2} 360 V450`} stroke={topic.accent} strokeWidth={7} strokeDasharray="2 15" strokeLinecap="round" /> : null}
							</g>
						);
					})}
				</Stage>
				<EnterKey items={items} f={f} x={1380} y={150} size={120} />
			</div>
		);
	}
	const b1 = beat === 1;
	const un = b1 ? cue('unable') : -999;
	const noerr = b1 ? cue('That is not') : -999;
	const shelf = b1 ? cue('not on my shelf') : -999;
	const fetch = b1 ? cue('I will fetch') : -999;
	const hello = b1 ? cue('Hello from') : -999;
	const out: {t: React.ReactNode; c?: string}[] = [];
	const uh = b1 && f > un ? 1 - ease(f, fetch + 10, fetch + 20) : 0;
	out.push({t: hl("Unable to find image 'hello-world:latest' locally", uh)});
	if (f > fetch) out.push({t: 'latest: Pulling from library/hello-world'}, {t: '...'});
	if (f > hello - 18) out.push({t: 'Status: Downloaded newer image for hello-world:latest'});
	if (f > hello - 4) out.push({t: ' '}, {t: hl('Hello from Docker!', 1, '#9BE8A8')});
	if (b1) {
		const items: TermItem[] = [{p: P, cmd, out: f > un - 6 ? out : []}];
		const p = ease(f, fetch + 4, hello - 10);
		return (
			<div style={{position: 'relative', width: 1700, height: 640}}>
				<Term w={1700} h={410} items={items} f={f} fs={37} lines={7} />
				<Stage h={640}>
					<Pill x={1360} y={150} size={48} s={popAt(f, noerr)} bg={colors.good}>not an error ✓</Pill>
					<Hub x={330} y={546} s={popAt(f, noerr + 8) * 0.42} />
					<path d="M470 560 H1080" stroke={GREY} strokeWidth={9} strokeDasharray="3 20" strokeLinecap="round" strokeDashoffset={-f} opacity={ease(f, fetch - 8, fetch + 4)} />
					<Shelf x={1260} y={598} w={330} />
					<Txt x={1580} y={530} size={42} o={ease(f, shelf - 8, shelf + 4)}>my shelf</Txt>
					<Txt x={1260} y={530} size={76} color={colors.bad} o={ease(f, shelf, shelf + 8) * (1 - ease(f, hello - 24, hello - 14))}>?</Txt>
					{p > 0 ? <ImageCard x={lerp(420, 1260, p)} y={lerp(552, 520, p) - Math.sin(p * Math.PI) * 30} s={0.78} name="hello-world" size={38} /> : null}
					<Txt x={760} y={606} size={42} o={ease(f, fetch, fetch + 10)}>fetching the image</Txt>
				</Stage>
			</div>
		);
	}
	const job = cue('had one job');
	const print = cue('print a message');
	const done = cue('When the job');
	const stop = cue('the container stops');
	const on = f < stop;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Term w={820} h={326} items={[{p: P, cmd, out: [{t: '...'}, {t: hl('Hello from Docker!', 1, '#9BE8A8')}]}, {p: P, cmd: '', at: Infinity}]} f={f + 200} fs={46} lines={4} />
			<Stage h={640}>
				<SteelBox x={1270} y={360} w={420} h={230} s={popAt(f, 4)} color={on ? BOX.orange : BOX.off} light={on ? 'run' : 'stop'} f={f} name="hello-world" size={52} />
				<Bubble x={1130} y={110} w={330} h={110} size={64} s={popAt(f, print) * (1 - ease(f, stop, stop + 10))} tail={[60, 130]} text="Hello!" />
				<Pill x={1270} y={540} size={54} s={popAt(f, 10)} bg={on ? colors.good : '#5B6771'}>{on ? '● running' : 'Exited'}</Pill>
				<Txt x={70} y={390} size={50} anchor="start" o={ease(f, job, job + 10)}>1 job: print a message</Txt>
				<Verdict x={650} y={388} ok s={popAt(f, done)} r={34} />
				<Txt x={70} y={476} size={50} anchor="start" o={ease(f, done, done + 10)}>Job done</Txt>
				<Txt x={70} y={562} size={50} anchor="start" o={ease(f, stop, stop + 10)}>→ it stops by itself</Txt>
			</Stage>
		</div>
	);
};

/* ---------------- shop1: run, ps, logs, exec, stop, rm ---------------- */

const RUN = 'docker run -d --name shop1 nginx:alpine';
const ID = '3f9a1c0d7e52b48f6d13a97c05be284f1e6a7d3c9b0f52481ce7a4d6930b8e25';
const HEAD = 'CONTAINER ID   IMAGE          ...   STATUS         PORTS     NAMES';
const ROW = ['3f9a1c0d7e52   nginx:alpine   ...   ', 'Up 2 minutes', '   80/tcp    ', 'shop1'];
const HEADA = 'CONTAINER ID   IMAGE          ...   STATUS                     PORTS     NAMES';
const ROWA = '3f9a1c0d7e52   nginx:alpine   ...   Up 2 minutes               80/tcp    shop1';
const ROWH = 'b27c91e4aa10   hello-world    ...   Exited (0) 5 minutes ago             brave_euler';

const ShopLife: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '9-03/ShopLife', beat, beats);
	const wrap = (term: React.ReactNode, svg: React.ReactNode, html?: React.ReactNode) => (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			{term}
			<Stage h={640}>{svg}</Stage>
			{html}
		</div>
	);
	const idle: TermItem = {p: P, cmd: '', at: Infinity};
	if (beat === 0) {
		const ty = cue('Type:');
		const e = beats[0].dur - 34;
		const items: TermItem[] = [{p: P, cmd: RUN, at: ty, enterAt: e, cpf: Math.max(1, (e - ty - 16) / RUN.length), out: [{t: ID, c: '#93A39A'}]}, idle];
		const open = popAt(f, e + 8);
		return wrap(
			<Term w={1700} h={240} items={items} f={f} fs={46} lines={3} />,
			<>
				<Emo x={420} y={470} size={200} s={popAt(f, 10)}>🏪</Emo>
				<Pill x={420} y={596} size={42} s={popAt(f, cue('like a shop'))} bg={colors.good}>stays open</Pill>
				<ImageCard x={860} y={460} s={popAt(f, ty) * 0.95} name="nginx:alpine" />
				<path d="M1020 460 H1110 M1090 440 L1112 460 L1090 480" stroke={topic.accent} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={ease(f, e, e + 8)} />
				<SteelBox x={1330} y={460} s={open * 1.2} light="run" f={f} name="shop1" size={50} />
			</>,
			<EnterKey items={items} f={f} x={1440} y={150} />,
		);
	}
	if (beat === 1) {
		const d = 6;
		const n = cue('Dash dash name');
		const im = n + (beats[1].dur - n) * 0.55;
		const CH = 70 * 0.557;
		const bits: [number, string, number, React.ReactNode, number, number][] = [
			[13, '-d', d, 'background', 540, 340],
			[16, '--name shop1', n, 'easy name', 900, 500],
			[29, 'nginx:alpine', im, 'the image', 1360, 340],
		];
		return wrap(
			<Term w={1700} h={180} items={[{p: P, cmd: RUN}]} f={f + 200} fs={70} lines={1} />,
			<>
				{bits.map(([c, w, t, l, x, y]) => {
					const x0 = 28 + c * CH;
					const cx = x0 + (w.length * CH) / 2;
					const p = ease(f, t, t + 12);
					return (
						<g key={w}>
							<rect x={x0 - 4} y={148} width={w.length * CH + 6} height={10} rx={5} fill={GOLD} opacity={p} />
							<path d={`M${cx} 164 L${lerp(cx, x, p)} ${lerp(164, y - 40, p)}`} stroke={topic.accent} strokeWidth={8} strokeDasharray="2 16" strokeLinecap="round" opacity={p} />
							<Pill x={x} y={y} size={54} s={popAt(f, t + 8)} bg="white" ink={colors.ink} border={topic.accent}>{l}</Pill>
						</g>
					);
				})}
				<Txt x={540} y={414} size={38} o={ease(f, d + 20, d + 32)}>your terminal stays free</Txt>
				<SteelBox x={1360} y={530} s={1.02} light="run" f={f} name="shop1" size={52} glow={ease(f, n + 6, n + 16) * (1 - ease(f, im, im + 8))} />
				<path d="M1050 505 L1190 522" stroke={topic.accent} strokeWidth={8} strokeDasharray="2 16" strokeLinecap="round" opacity={ease(f, n + 12, n + 24)} />
			</>,
		);
	}
	if (beat === 2 || beat === 3) {
		const all = beat === 3;
		const up = all ? 0 : cue('is up');
		const stopd = all ? cue('also the stopped') : 1e9;
		const hw = all ? cue('like our') : 1e9;
		const e = all ? 44 : 34;
		const items: TermItem[] = all
			? [{p: P, cmd: 'docker ps -a', at: 4, cpf: 2.2, enterAt: e, out: [{t: HEADA, c: '#C9D2CC'}, {t: ROWA}, {t: hl(ROWH, f > hw ? 1 : 0, '#C9D0D4'), c: '#AEB8B1'}]}]
			: [{p: P, cmd: 'docker ps', at: 6, cpf: 2.4, enterAt: e, out: [{t: HEAD, c: '#C9D2CC'}, {t: <>{ROW[0]}{hl(ROW[1], f > up ? 1 : 0, '#9BE8A8')}{ROW[2]}{hl(ROW[3], f > up - 20 ? 1 : 0, '#9BE8A8')}</>}]}];
		const ring = (x: number, y: number, w: number, o: number, c: string) => <rect x={x - w / 2} y={y - 136} width={w} height={240} rx={36} fill="none" stroke={c} strokeWidth={9} strokeDasharray="22 14" strokeDashoffset={-f} opacity={o} />;
		return wrap(
			<Term w={1700} h={330} items={items} f={f} fs={34.5} lines={5} />,
			<>
				<Pill x={1430} y={286} size={34} s={popAt(f, e + 14)} bg="#2C3430" ink="#D5DCD7">... = columns left out here</Pill>
				<SteelBox x={560} y={478} s={1} light="run" f={f} name="shop1" size={52} />
				<SteelBox x={1140} y={478} s={1} o={all ? 1 : 0.4} color={BOX.off} light="stop" name="hello-world" size={44} glow={all ? ease(f, hw, hw + 8) : 0} />
				<Txt x={560} y={616} size={44} color={colors.good}>Up</Txt>
				<Txt x={1140} y={616} size={44} color="#5B6771" o={all ? ease(f, stopd, stopd + 10) : 0.4}>Exited (0) = finished well</Txt>
				{all ? ring(850, 478, 1000, ease(f, e + 6, e + 20), topic.accent) : ring(560, 478, 400, ease(f, e + 6, e + 20), colors.good)}
				<Pill x={170} y={478} size={46} s={popAt(f, e + 8)} bg={all ? topic.accent : colors.good}>{all ? 'all' : 'running'}</Pill>
			</>,
			<EnterKey items={items} f={f} x={1440} y={90} />,
		);
	}
	if (beat === 4) {
		const diary = cue("shows the box's diary");
		const bad = cue('When something');
		const first = cue('read the logs');
		const e = 42;
		const N = '2026/12/22 10:12:04 [notice] 1#1: ';
		const L = ['/docker-entrypoint.sh: Configuration complete; ready for start up', `${N}using the "epoll" event method`, '...', `${N}start worker processes`, `${N}start worker process 30`];
		const k = Math.max(0, Math.floor((f - e - 6) / 9));
		const items: TermItem[] = [{p: P, cmd: 'docker logs shop1', at: 4, cpf: 1.8, enterAt: e, out: L.slice(0, k).map((t, i) => ({t: i === 4 ? hl(t, 1) : t}))}];
		return wrap(
			<Term w={1700} h={362} items={items} f={f} fs={36} lines={6} />,
			<>
				<SteelBox x={230} y={510} s={1.05} light="run" f={f} name="shop1" size={52} />
				<path d="M400 510 H470" stroke={topic.accent} strokeWidth={9} strokeLinecap="round" opacity={ease(f, diary, diary + 8)} />
				<Emo x={1210} y={500} size={130} s={popAt(f, bad)}>🤔</Emo>
				<Pill x={1470} y={440} size={42} s={popAt(f, bad + 6)} bg="white" ink={colors.bad} border={colors.bad}>not working?</Pill>
				<Pill x={1470} y={540} size={46} s={popAt(f, first)} bg={colors.good}>logs first</Pill>
			</>,
			<>
				<Diary x={480} y={394} w={600} h={232} s={popAt(f, diary)} title="shop1’s diary" lines={['ready for start up ✓', 'workers started ✓']} shown={f > diary + 34 ? 2 : f > diary + 14 ? 1 : 0} size={40} />
				<EnterKey items={items} f={f} x={1440} y={210} />
			</>,
		);
	}
	if (beat === 5) {
		const inn = cue('This takes you');
		const walk = cue('like walking');
		const ex = cue('Type exit');
		const keep = cue('The shop keeps');
		const e = inn - 6;
		const items: TermItem[] = [
			{p: P, cmd: 'docker exec -it shop1 sh', at: 4, enterAt: e, cpf: Math.max(1, (e - 18) / 24)},
			{p: '/ # ', pc: '#FFB454', cmd: 'exit', at: ex + 4, cpf: 4, enterAt: ex + 32},
			idle,
		];
		const z = ease(f, inn, inn + 30) - ease(f, ex + 34, ex + 60);
		const s = lerp(1.35, 2.1, z);
		const op = ease(f, inn + 4, inn + 26) - ease(f, ex + 44, ex + 62);
		const inside = f > e + 6 && f < ex + 32;
		const pw = lerp(150, 0, ease(f, walk - 6, walk + 24));
		return wrap(
			<Term w={800} h={290} items={items} f={f} fs={48} lines={4} />,
			<>
				<SteelBox x={1278} y={lerp(300, 296, z)} s={s} light="run" f={f} name="shop1" size={lerp(50, 28, z)} open={op}>
					<text x={-88} y={2} textAnchor="middle" dominantBaseline="central" fontSize={56}>🌐</text>
					<g transform={`translate(88 -8) rotate(${f * 3})`}><text textAnchor="middle" dominantBaseline="central" fontSize={52}>⚙️</text></g>
					<path d="M-150 64 H150" stroke="#A5673B" strokeWidth={8} />
					<text x={-pw} y={18} textAnchor="middle" dominantBaseline="central" fontSize={86} opacity={ease(f, walk - 8, walk)}>🧕🏾</text>
				</SteelBox>
				<Pill x={400} y={372} size={50} s={popAt(f, inn + 4)} bg={inside ? BOX.orange : DARK}>{inside ? 'you are INSIDE the box' : 'you are back outside'}</Pill>
				<Txt x={400} y={462} size={44} o={inside ? ease(f, inn + 14, inn + 24) : 0}><tspan fontFamily={mono} fill="#B4570B">/ #</tspan>  = the box’s own prompt</Txt>
				<Txt x={400} y={462} size={44} o={f >= ex + 32 ? 1 : 0}><tspan fontFamily={mono} fill={colors.good}>$</tspan>  = your laptop’s prompt</Txt>
				<Pill x={1270} y={575} size={50} s={popAt(f, Math.max(keep, ex + 50))} bg={colors.good}>● still running</Pill>
			</>,
			<EnterKey items={items} f={f} x={570} y={180} size={80} />,
		);
	}
	const closes = cue('closes the shop');
	const exists = cue('The box still');
	const rm = cue('Docker R M');
	const thr = cue('throws the box');
	const first = cue('Stop first');
	const items: TermItem[] = [
		{p: P, cmd: 'docker stop shop1', at: 2, cpf: 1.4, enterAt: closes, out: [{t: 'shop1'}]},
		{p: P, cmd: 'docker rm shop1', at: rm, cpf: 1.4, enterAt: Math.max(rm + 24, thr), out: [{t: 'shop1'}]},
		idle,
	];
	const off = f > closes + 6;
	const drop = ease(f, thr + 8, thr + 60);
	const d = binDrop(drop, [1080, 270], [1520, 330], 1.2);
	return wrap(
		<Term w={800} h={400} items={items} f={f} fs={48} lines={5} />,
		<>
			{drop < 1 ? <SteelBox x={d.x} y={d.y} s={d.s} r={d.r} o={d.o} color={off ? BOX.off : BOX.orange} light={off ? 'stop' : 'run'} f={f} name="shop1" size={52} /> : null}
			<Bin x={1520} y={330} s={1.15} open={binLid(drop)} />
			<Pill x={1080} y={430} size={44} s={popAt(f, exists) * (1 - ease(f, thr, thr + 8))} bg="#5B6771">stopped, still exists</Pill>
			<LifeLine y={556} at={ease(f, closes + 4, closes + 18) + ease(f, thr + 40, thr + 56)} />
			<Pill x={1080} y={270} size={50} s={popAt(f, first)} bg={topic.accent}>stop first, then rm</Pill>
		</>,
		<EnterKey items={items} f={f} x={575} y={280} size={80} />,
	);
};

/* ---------------- try, answer, quiz ---------------- */

const STEPS: [string, string][] = [
	['Start nginx in the background', 'start engine x'],
	['List it', 'List it'],
	['Read its logs', 'Read its logs'],
	['Stop it', 'Stop it'],
	['Remove it', 'Remove it'],
];
const TryList: Visual = ({beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = tryCue(lessonJson, beats[0].dur);
	return (
		<div style={{width: 1000, height: 300}}>
			{STEPS.map(([t, k], i) => {
				const p = ease(f, cue(k), cue(k) + 10);
				return (
					<div key={t} style={{display: 'flex', alignItems: 'center', gap: 22, height: 60, opacity: 0.4 + 0.6 * p}}>
						<div style={{width: 48, height: 48, boxSizing: 'border-box', borderRadius: 12, border: `5px solid ${topic.accent}`, background: p > 0.5 ? topic.accent : 'white', color: 'white', fontSize: 34, fontWeight: 800, lineHeight: '38px', textAlign: 'center'}}>{p > 0.5 ? i + 1 : ''}</div>
						<div style={{fontSize: 46, fontWeight: 700}}>{t}</div>
					</div>
				);
			})}
		</div>
	);
};
const FIVE: [string, string, string][] = [
	['docker run -d --name market nginx:alpine', 'Run.', 'start'],
	['docker ps', 'P S.', 'list'],
	['docker logs market', 'Logs.', 'read'],
	['docker stop market', 'Stop.', 'stop'],
	['docker rm market', 'And R M', 'remove'],
];
const FiveCommands: Visual = ({beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-03/FiveCommands', 0, beats);
	return (
		<Stage h={640}>
			<rect x={0} y={0} width={1700} height={600} rx={22} fill="#1E2420" />
			{FIVE.map(([c, k, m], i) => {
				const t = cue(k);
				const y = 66 + i * 117;
				return (
					<g key={c} opacity={ease(f, t - 8, t)}>
						<Pill x={150} y={y} size={46} s={popAt(f, t)} bg={[colors.good, BOX.teal, BOX.purple, '#5B6771', colors.bad][i]}>{m}</Pill>
						<text x={290} y={y} dominantBaseline="central" fontFamily={mono} fontSize={58} fill="#E8EDE9" xmlSpace="preserve"><tspan fill="#7FD18B">$ </tspan>{c.slice(0, Math.max(0, Math.floor((f - t + 4) * 2.6)))}</text>
					</g>
				);
			})}
		</Stage>
	);
};
const QuizPs: Visual = ({beatFrame: f, beats}) => {
	const rv = quizReveal(lessonJson, beats[0].dur);
	const mini = (x: number, lines: React.ReactNode[], o = 1) => (
		<g transform={`translate(${x} 0)`} opacity={o}>
			<rect width={800} height={232} rx={20} fill="#1E2420" />
			{lines.map((l, i) => <text key={i} x={28} y={42 + i * 50} dominantBaseline="central" fontFamily={mono} fontSize={36} fill={i ? OUT : '#E8EDE9'} xmlSpace="preserve">{l}</text>)}
		</g>
	);
	const r = ease(f, rv, rv + 10);
	return (
		<Stage w={1700} h={240}>
			{mini(0, ['$ docker ps', '... STATUS   PORTS   NAMES'], 1 - 0.5 * r)}
			<text x={400} y={172} textAnchor="middle" dominantBaseline="central" fontSize={42} fontWeight={800} fill="#AEB8B1" opacity={1 - 0.5 * r}>(no boxes listed)</text>
			{mini(863, r > 0 ? ['$ docker ps -a', '... STATUS       NAMES', <tspan key="a" fill="#9BE8A8">{'... Exited (0)   brave_euler'}</tspan>] : ['$ docker ps -a'])}
			{r <= 0 ? <text x={1263} y={140} textAnchor="middle" dominantBaseline="central" fontSize={90} fontWeight={800} fill={OUT}>?</text> : null}
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {StoreRoom, HelloWorld, ShopLife, TryList, FiveCommands, QuizPs};
