import React from 'react';
import {colors, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {DARK, Emo, G, GOLD, GREY, Pill, Stage, Txt, popAt} from './7-01';
import {cueClock, ease, hookCue, lerp} from './6-01';
import {quizReveal} from './7-05';
import {EnterKey, Term} from './2-08';
import type {TermItem} from './2-08';
import {BOX, Bin, ImageCard, Lorry, Mandazi, Shelf, Stamp, SteelBox, Verdict, binDrop, binLid} from './9-01';
import lessonJson from '../../lessons/9-02.json';

/* ==================================================================== */
/* 9-02 Images and containers. Exports for 9-03 .. 9-07:                 */
/*  <LaptopStage w h>   a big laptop screen to draw shelves and boxes in  */
/*  <Hub x y s>         the registry building, "Docker Hub"               */
/* The boxes and blueprints themselves are in 9-01.                      */
/* ==================================================================== */

/** Big laptop, screen from (x, y) to (x+w, y+h); the keyboard part sticks out 34 px below. */
export const LaptopStage: React.FC<{x?: number; y?: number; w?: number; h?: number; title?: string; children?: React.ReactNode}> = ({x = 40, y = 0, w = 1620, h = 480, title = 'your laptop', children}) => (
	<g transform={`translate(${x} ${y})`}>
		<path d={`M0 ${h} H${w} L${w + 40} ${h + 28} Q${w + 40} ${h + 36} ${w + 30} ${h + 36} H-30 Q-40 ${h + 36} -40 ${h + 28} Z`} fill={GREY} />
		<rect x={7} y={7} width={w - 14} height={h - 7} rx={24} fill="#F4F8FA" stroke={DARK} strokeWidth={14} />
		{title ? <text x={w - 34} y={42} textAnchor="end" dominantBaseline="central" fontSize={36} fontWeight={800} fill={colors.muted}>💻 {title}</text> : null}
		{children}
	</g>
);

/** The registry: a depot with blueprints in its racks. About 460 x 380; (x, y) = centre. */
export const Hub: React.FC<{x: number; y: number; s?: number; open?: number; name?: string; sub?: string; subO?: number; nameO?: number}> = ({x, y, s, open = 1, name = 'Docker Hub', sub = 'registry', subO = 1, nameO = 1}) => {
	const topic = useTopic();
	return (
		<G x={x} y={y} s={s}>
			<path d="M-240 -90 L0 -186 L240 -90 Z" fill="#5E6C77" stroke={DARK} strokeWidth={6} strokeLinejoin="round" />
			<rect x={-226} y={-92} width={452} height={280} fill="#DDE3E7" stroke={DARK} strokeWidth={6} />
			<rect x={-196} y={-78} width={392} height={74} rx={12} fill={topic.accent} />
			<text y={-40} textAnchor="middle" dominantBaseline="central" fontSize={54} fontWeight={800} fill="white" opacity={nameO}>{name}</text>
			<rect x={-196} y={10} width={392} height={178} fill="#2A343B" />
			{[0, 1].map((r) => (
				<g key={r}>
					{[0, 1, 2, 3].map((c) => <ImageCard key={c} x={-141 + c * 94} y={48 + r * 84} w={78} h={56} s={popAt(open * 60, 4 + r * 6 + c * 4)} />)}
					<rect x={-196} y={80 + r * 84} width={392} height={8} fill="#A5673B" />
				</g>
			))}
			<text y={-122} textAnchor="middle" dominantBaseline="central" fontSize={36} fontWeight={800} fill="white" opacity={subO}>{sub}</text>
		</G>
	);
};

/* ---------------- hook ---------------- */

const Pan: React.FC<{x: number; y: number; s: number; eaten: number; f: number}> = ({x, y, s, eaten, f}) => (
	<G x={x} y={y} s={s}>
		<rect x={84} y={-10} width={62} height={18} rx={9} fill={DARK} />
		<ellipse rx={98} ry={50} fill="#3B444B" stroke={DARK} strokeWidth={6} />
		<ellipse ry={38} rx={84} fill="#C98A3A" />
		{[[-42, -10], [2, 4], [46, -10]].map(([a, b], i) => {
			const gone = Math.min(1, Math.max(0, eaten * 3 - i));
			return <Mandazi key={i} x={a} y={b - 8 + Math.sin(f / 5 + i * 2) * 2} s={0.62 * (1 - gone)} r={i * 14 - 14} />;
		})}
	</G>
);
const RecipeBatches: Visual = ({beatFrame: f, beats}) => {
	const cue = hookCue(lessonJson, beats[0].dur);
	const many = cue('can make many');
	const stay = cue('The recipe stays');
	const eat = cue('eaten');
	const again = cue('cooked again');
	return (
		<Stage w={760} h={460}>
			<Shelf x={380} y={196} w={720} />
			<G x={380} y={96} s={popAt(f, 6) * (1 + 0.08 * Math.sin(Math.PI * ease(f, stay, stay + 24)))}>
				{f > stay ? <rect x={-162} y={-100} width={324} height={196} rx={18} fill={GOLD} opacity={0.55 + 0.25 * Math.sin(f / 6)} /> : null}
				<path d="M0 -84 Q-70 -104 -146 -88 V84 Q-70 70 0 92 Q70 70 146 84 V-88 Q70 -104 0 -84 Z" fill="#FFFDF5" stroke="#8C5E33" strokeWidth={8} strokeLinejoin="round" />
				<path d="M0 -84 V92" stroke="#8C5E33" strokeWidth={5} />
				<text x={-73} y={-52} textAnchor="middle" fontSize={32} fontWeight={800} fill={colors.ink}>Mandazi</text>
				<Mandazi x={-73} y={16} s={0.95} />
				{[0, 1, 2, 3].map((i) => (
					<g key={i}>
						<text x={24} y={-34 + i * 32} fontSize={26} fontWeight={800} fill="#1F5FA8">{i + 1}</text>
						<path d={`M48 ${-43 + i * 32} H${[126, 112, 128, 100][i]}`} stroke="#B9B2A3" strokeWidth={7} strokeLinecap="round" />
					</g>
				))}
			</G>
			{[0, 1, 2].map((i) => {
				const e = ease(f, eat + i * 5, eat + 20 + i * 5) - ease(f, again + i * 4, again + 12 + i * 4);
				return <Pan key={i} x={120 + i * 250} y={330} s={popAt(f, many + i * 12) * 0.98} eaten={e} f={f} />;
			})}
			{[0, 1, 2].map((i) => <text key={i} x={112 + i * 250} y={420} textAnchor="middle" fontSize={36} fontWeight={800} fill={colors.ink} opacity={ease(f, many + i * 12, many + 10 + i * 12)}>batch {i + 1}</text>)}
		</Stage>
	);
};

/* ---------------- shelf and boxes ---------------- */

const IMG: [number, number] = [310, 190];
const P1: [number, number] = [840, 330];
const P2: [number, number] = [1330, 330];
const ShelfStory: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-02/ShelfStory', beat, beats);
	const NAME = 'nginx:alpine';
	const N = -999;
	const img = beat === 0 ? cue('called an image') : N;
	const pack = beat === 0 ? cue('everything packed') : N;
	const norun = beat === 0 ? cue('It does not run') : N;
	const wait = beat === 0 ? cue('It waits') : N;
	const real = beat === 1 ? cue('a real box') : beat > 1 ? N : 1e9;
	const run = beat === 1 ? cue('and running') : beat > 1 ? N : 1e9;
	const work = beat === 1 ? cue('The program inside') : 1e9;
	const cmd = beat === 1 ? cue('docker run') : 1e9;
	const two = beat === 2 ? cue('Here are two') : beat > 2 ? N : 1e9;
	const many = beat === 2 ? cue('we can make many') : beat > 2 ? N : 1e9;
	const n1 = beat === 2 ? cue('shop one') : beat > 2 ? N : 1e9;
	const n2 = beat === 2 ? cue('shop two') : beat > 2 ? N : 1e9;
	const same = beat === 2 ? cue('both made') : 1e9;
	const thr = beat === 3 ? cue('Throw one') : 1e9;
	const still = beat === 3 ? cue('the image is still') : 1e9;
	const fresh = beat === 3 ? cue('You can make') : 1e9;
	const working = ease(f, work, work + 14) - ease(f, cmd - 14, cmd - 2);
	const drop = ease(f, thr + 6, thr + 56);
	const d = binDrop(drop, P1, [1056, 385]);
	const again = Math.min(1, Math.max(0, (f - fresh) / 34));
	const arrows = ease(f, same, same + 16) * (1 - ease(f, same + 80, same + 95));
	const items: TermItem[] = [{p: '$ ', cmd: 'docker run nginx:alpine', at: cmd - 4, cpf: 1.1, enterAt: cmd + 30}];
	const gear = (
		<g>
			<text x={-70} textAnchor="middle" dominantBaseline="central" y={8} fontSize={84}>🌐</text>
			<g transform={`translate(66 8) rotate(${f * 3})`}><text textAnchor="middle" dominantBaseline="central" fontSize={84}>⚙️</text></g>
		</g>
	);
	const box1 = beat < 3 || drop < 1;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Stage h={640}>
				<LaptopStage />
				<Shelf x={310} y={290} w={440} />
				<ImageCard x={IMG[0]} y={IMG[1]} s={popAt(f + (beat ? 99 : 0), 6)} name={NAME} glow={beat === 0 ? ease(f, img, img + 10) * (1 - ease(f, pack, pack + 12)) : beat === 3 ? ease(f, still, still + 10) * (0.6 + 0.4 * Math.sin(f / 6)) : 0} />
				<Pill x={310} y={410} size={44} s={popAt(f, img)} bg="#1B5E93">IMAGE</Pill>
				{beat === 0 ? (
					<>
						{[['🌐', 'web server'], ['📚', 'its files'], ['🐧', 'small Linux']].map(([e, t], i) => {
							const p = ease(f, pack + i * 8, pack + 20 + i * 8);
							return (
								<G key={t} x={lerp(310, 900, p)} y={lerp(190, 130 + i * 100, p)} s={p} o={p}>
									<Emo x={0} y={0} size={70}>{e}</Emo>
									<text x={58} dominantBaseline="central" fontSize={46} fontWeight={800} fill={colors.ink}>{t}</text>
								</G>
							);
						})}
						<path d="M500 190 C620 190 640 130 830 130 M500 190 H830 M500 190 C620 190 640 330 830 330" transform="translate(0 0)" fill="none" stroke="#1B5E93" strokeWidth={6} strokeDasharray="3 16" strokeLinecap="round" opacity={ease(f, pack + 10, pack + 30)} />
						<Pill x={1430} y={230} size={44} s={popAt(f, pack + 26)} bg="white" ink="#1B5E93" border="#1B5E93">ready to copy</Pill>
						<Pill x={530} y={580} size={48} s={popAt(f, norun)} bg="white" ink={colors.ink} border={GREY}>💤 it does not run</Pill>
						<Pill x={1170} y={580} size={48} s={popAt(f, wait)} bg="#1B5E93">it waits on the shelf</Pill>
					</>
				) : null}
				{beat >= 1 && box1 ? (
					<>
						{beat === 1 ? <Stamp from={IMG} to={P1} p={Math.min(1, Math.max(0, (f - real + 14) / 40))} toS={1.15} label={NAME} box={{color: BOX.orange, light: f > run ? 'run' : undefined, f, open: working, children: gear}} /> : (
							<SteelBox x={d.x} y={beat === 3 ? d.y : P1[1]} s={beat === 3 ? d.s * 1.15 : 1.15} r={beat === 3 ? d.r : 0} o={beat === 3 ? d.o : 1} color={drop > 0 ? BOX.off : BOX.orange} light={drop > 0 ? 'stop' : 'run'} f={f} name={f > n1 ? 'shop1' : undefined} size={52} />
						)}
					</>
				) : null}
				{beat >= 1 ? (
					<>
						<Pill x={P1[0] - 52} y={178} size={40} s={popAt(f, beat === 1 ? real + 26 : N) * (1 - ease(f, thr, thr + 8))} bg={BOX.orange}>CONTAINER</Pill>
						{beat === 1 ? <Pill x={1310} y={300} size={50} s={popAt(f, run)} bg={colors.good}>● running</Pill> : null}
						{beat === 1 ? <Pill x={1310} y={390} size={44} s={popAt(f, work)} bg="white" ink={colors.good} border={colors.good}>the program works</Pill> : null}
					</>
				) : null}
				{beat >= 2 ? (
					<>
						<Stamp from={IMG} to={P2} p={beat > 2 ? 1 : Math.min(1, Math.max(0, (f - many) / 40))} toS={1.15} label={NAME} box={{color: BOX.green, light: 'run', f: f + 8, name: f > n2 ? 'shop2' : undefined, size: 52}} />
						<Pill x={P2[0] - 52} y={178} size={40} s={popAt(f, beat === 2 ? many + 34 : N)} bg={BOX.green}>CONTAINER</Pill>
						{arrows > 0 ? <path d="M470 130 C640 70 760 80 840 140 M470 130 C800 20 1200 30 1330 140" fill="none" stroke={GOLD} strokeWidth={10} strokeDasharray="4 20" strokeDashoffset={-f} strokeLinecap="round" opacity={arrows} /> : null}
					</>
				) : null}
				{beat === 2 ? <Txt x={850} y={584} size={62} o={ease(f, two - 6, two + 6)}>1 image <tspan fill="#1F5FA8">→ 2 containers</tspan></Txt> : null}
				{beat === 3 ? (
					<>
						{drop < 1 ? <Bin x={1056} y={385} s={popAt(f, 2) * 0.95 * (1 - ease(f, fresh - 6, fresh + 4))} open={binLid(drop)} /> : <Bin x={1056} y={385} s={0.95 * (1 - ease(f, fresh - 6, fresh + 4))} />}
						<Verdict x={468} y={98} ok s={popAt(f, still)} r={42} />
						{again > 0 ? <Stamp from={IMG} to={P1} p={again} toS={1.15} label={NAME} box={{color: BOX.purple, light: 'run', f, name: again > 0.95 ? 'new box' : undefined, code: false, size: 48}} /> : null}
						<Txt x={850} y={584} size={56} o={ease(f, thr + 30, thr + 44)}>
							{f < still ? 'One container thrown away' : f < fresh ? 'The image is still on the shelf ✓' : 'A new box from the same image ⚡'}
						</Txt>
					</>
				) : null}
			</Stage>
			{beat === 1 && f > cmd - 20 ? (
				<>
					<div style={{opacity: ease(f, cmd - 20, cmd - 10)}}><Term x={280} y={524} w={1140} h={140} items={items} f={f} fs={52} lines={1} /></div>
					<EnterKey items={items} f={f} x={1440} y={556} />
				</>
			) : null}
		</div>
	);
};

/* ---------------- the depot ---------------- */

const Depot: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-02/Depot', beat, beats);
	const N = -999;
	const reg = beat === 0 ? cue('From a registry') : N;
	const kept = beat === 0 ? cue('a depot where') : N;
	const hub = beat === 0 ? cue('Docker Hub') : N;
	const go = 8;
	const coll = beat === 1 ? cue('collects') : beat > 1 ? N : 1e9;
	const pull = beat === 1 ? cue('called a pull') : beat > 1 ? N : 1e9;
	const use = beat === 2 ? cue('it uses the copy') : 1e9;
	const no = beat === 2 ? cue('No download') : 1e9;
	const data = beat === 2 ? cue('so no data') : 1e9;
	const ride = beat === 1 ? ease(f, coll, pull + 6) : beat > 1 ? 1 : 0;
	const home = beat === 1 ? ease(f, go, coll - 4) : 1;
	// The lorry waits at the depot, loads, then drives to the laptop.
	const back = beat === 2 ? 1 : 0;
	const lx = lerp(520, 775, ride);
	const load = beat === 1 ? ease(f, go, coll) : beat > 1 ? 1 : 0;
	const drop = beat === 1 ? ease(f, pull + 8, pull + 28) : beat > 1 ? 1 : 0;
	const LY = 500;
	const shelfPt: [number, number] = [1390, 178];
	const cx = load < 1 ? lerp(270, 520, load) : drop > 0 ? lerp(lx, shelfPt[0], drop) : lx;
	const cy = load < 1 ? lerp(330, LY - 66, load) - Math.sin(load * Math.PI) * 60 : drop > 0 ? lerp(LY - 66, shelfPt[1], drop) - Math.sin(drop * Math.PI) * 60 : LY - 66;
	const cs = drop > 0 ? lerp(0.68, 1, drop) : 0.68 * Math.min(1, load * 5);
	const st = Math.min(1, Math.max(0, (f - use) / 36));
	return (
		<Stage h={640}>
			<path d="M0 578 H1700" stroke={colors.line} strokeWidth={16} strokeLinecap="round" />
			<Hub x={270} y={380} s={popAt(f + (beat ? 99 : 0), 4)} open={beat ? 1 : ease(f, kept, kept + 50)} subO={ease(f, reg, reg + 10)} nameO={ease(f, hub - 4, hub + 6)} />
			<Pill x={270} y={130} size={50} s={popAt(f, reg)}>registry = the depot</Pill>
			<g transform="translate(860 40)">
				<g transform="translate(190 0)">
					<path d="M0 430 H620 L650 458 Q650 466 640 466 H-20 Q-30 466 -30 458 Z" fill={GREY} />
					<rect x={7} y={7} width={606} height={423} rx={24} fill="#F4F8FA" stroke={DARK} strokeWidth={14} />
				</g>
			</g>
			<Shelf x={1360} y={280} w={520} />
			<Txt x={1360} y={552} size={44}>your laptop</Txt>
			{beat === 0 ? (
				<>
					<Txt x={1360} y={205} size={46} color={colors.muted} o={0.9}>empty shelf</Txt>
					<Txt x={770} y={290} size={130} o={1 - ease(f, reg, reg + 8)} color="#1F5FA8">?</Txt>
					<Pill x={770} y={330} size={40} s={popAt(f, kept + 20)} bg="white" ink="#1B5E93" border="#1B5E93">box designs</Pill>
					<path d="M640 330 H520" stroke="#1B5E93" strokeWidth={9} strokeLinecap="round" opacity={ease(f, kept + 24, kept + 34)} />
				</>
			) : (
				<>
					<Lorry x={lx - back * 255} y={LY} s={0.85} roll={ride * 700} />
					{load > 0 ? <ImageCard x={cx} y={cy} s={cs} name="nginx:alpine" glow={beat === 2 ? ease(f, 6, 16) * (0.6 + 0.4 * Math.sin(f / 6)) : 0} /> : null}
				</>
			)}
			{beat === 1 ? (
				<>
					<Pill x={810} y={300} size={62} s={popAt(f, pull)} code bg="#1B5E93">pull →</Pill>
					<Txt x={810} y={376} size={40} o={ease(f, pull + 8, pull + 18)}>uses your data bundle</Txt>
				</>
			) : null}
			{beat === 2 ? (
				<>
					<Pill x={1390} y={42} size={44} s={popAt(f, use - 10)} bg={colors.good}>already here ✓</Pill>
					{st > 0 ? <Stamp from={shelfPt} to={[1360, 400]} p={st} toS={0.72} label="nginx:alpine" box={{color: BOX.orange, light: 'run', f}} /> : null}
					<Pill x={800} y={270} size={50} s={popAt(f, no)} bg={colors.good}>no download</Pill>
					<Txt x={800} y={360} size={44} o={ease(f, data, data + 10)}>📶 0 MB of data used</Txt>
					<Pill x={470} y={618} size={36} s={popAt(f, no)} bg="white" ink={colors.ink} border={GREY}>lorry stays parked</Pill>
				</>
			) : null}
		</Stage>
	);
};

/* ---------------- try, answer, quiz ---------------- */

const TryPoint: Visual = ({beatFrame: f}) => (
	<Stage w={1000} h={300}>
		<ImageCard x={150} y={150} s={popAt(f, 30) * 0.98} name="nginx:alpine" />
		{[0, 1, 2].map((i) => <SteelBox key={i} x={428 + i * 224} y={160} s={popAt(f, 44 + i * 8) * 0.68} color={[BOX.orange, BOX.green, BOX.purple][i]} light="run" f={f + i * 7} />)}
	</Stage>
);
const PointAnswer: Visual = ({beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-02/PointAnswer', 0, beats);
	const im = cue('the image');
	const co = cue('the containers');
	const c = [cue('One,'), cue('two,'), cue('three')];
	return (
		<Stage h={640}>
			<ImageCard x={260} y={250} s={1.35} name="nginx:alpine" glow={ease(f, im, im + 8) * (1 - ease(f, co - 8, co))} />
			<Pill x={260} y={440} size={54} s={popAt(f, im)} bg="#1B5E93">image</Pill>
			<Txt x={260} y={516} size={44} o={ease(f, im + 10, im + 20)}>the recipe</Txt>
			{[0, 1, 2].map((i) => (
				<g key={i}>
					<SteelBox x={720 + i * 370} y={260} s={1.08 * (1 + 0.1 * Math.sin(Math.PI * ease(f, c[i], c[i] + 14)))} color={[BOX.orange, BOX.green, BOX.purple][i]} light="run" f={f + i * 7} glow={f > c[i] ? 0.6 : 0} name={f > c[i] ? String(i + 1) : undefined} size={64} />
				</g>
			))}
			<path d="M560 385 V400 Q560 414 574 414 H1606 Q1620 414 1620 400 V385" fill="none" stroke={BOX.orange} strokeWidth={8} opacity={ease(f, co, co + 10)} />
			<Pill x={1090} y={464} size={54} s={popAt(f, co)} bg={BOX.orange}>{f > c[2] ? 'containers × 3' : 'containers'}</Pill>
			<Txt x={1090} y={540} size={44} o={ease(f, co + 10, co + 20)}>running boxes</Txt>
		</Stage>
	);
};
const QuizImage: Visual = ({beatFrame: f, beats}) => {
	const rv = quizReveal(lessonJson, beats[0].dur);
	const loop = ease(f, 40, 100);
	const d = binDrop(loop, [880, 130], [1130, 150], 0.9);
	const r = ease(f, rv, rv + 10);
	return (
		<Stage w={1700} h={240}>
			<Shelf x={430} y={196} w={440} />
			<ImageCard x={430} y={100} name="nginx:alpine" glow={r * (0.6 + 0.4 * Math.sin(f / 6))} />
			<Txt x={646} y={100} size={90} color="#1F5FA8" o={ease(f, 90, 100) * (1 - r)}>?</Txt>
			<Verdict x={646} y={100} ok s={popAt(f, rv)} r={46} />
			{loop < 1 ? <SteelBox x={d.x} y={d.y} s={d.s} r={d.r} o={d.o} color={BOX.off} light="stop" name="shop1" /> : null}
			<Bin x={1130} y={150} s={0.9} open={binLid(loop)} />
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {RecipeBatches, ShelfStory, Depot, TryPoint, PointAnswer, QuizImage};
