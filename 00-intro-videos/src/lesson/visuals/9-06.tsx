import React from 'react';
import {colors, mono} from '../../theme';
import type {Visual} from '../registry';
import {DARK, Emo, G, GOLD, GREY, Pill, Stage, Txt, popAt} from './7-01';
import {Abs, BLUE, cueClock, ease, hookCue, lerp} from './6-01';
import {quizReveal} from './7-05';
import {EnterKey, Term, YELLOW} from './2-08';
import type {TermItem} from './2-08';
import {CHROME, HtmlPage, SiteBrowser} from './8-03';
import type {PageOpts} from './8-03';
import {BOX, ImageCard, Mandazi, SteelBox, Verdict} from './9-01';
import {hl} from './9-03';
import {PortGate} from './9-04';
import {ty} from './9-05';
import lessonJson from '../../lessons/9-06.json';

/* ==================================================================== */
/* 9-06 Your own image. Exports:                                         */
/*  <Brick x y w h text color stamp/>  one Dockerfile line as a layer;    */
/*       (x, y) = top left                                                */
/*  <EnvEnvelope x y open/>  the .env envelope, 360 x 220, centred        */
/*  COOP_FORM   the topic 08 order form page (Flask version 1)           */
/* ==================================================================== */

export const LAYERS = ['#1B5E93', '#3F7F3A', '#C2571A', '#7A3E9D', '#0F6E8C'];

export const Brick: React.FC<{x: number; y: number; w: number; h: number; text: React.ReactNode; n?: number; color: string; size?: number; s?: number; o?: number; dim?: number; glow?: number; stamp?: number; stampText?: string}> = ({x, y, w, h, text, n, color, size = 38, s = 1, o = 1, dim = 0, glow = 0, stamp = 0, stampText = 'CACHED'}) => (
	<G x={x + w / 2} y={y + h / 2} s={s} o={o}>
		{glow > 0.02 ? <rect x={-w / 2 - 9} y={-h / 2 - 9} width={w + 18} height={h + 18} rx={16} fill={GOLD} opacity={glow} /> : null}
		<rect x={-w / 2} y={-h / 2} width={w} height={h - 5} rx={10} fill={dim > 0.5 ? '#C5CCC8' : color} stroke={DARK} strokeWidth={4} />
		<rect x={-w / 2 + 6} y={h / 2 - 20} width={w - 12} height={10} rx={4} fill="#000" opacity={0.18} />
		{n ? <text x={-w / 2 + 34} y={-2} textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight={800} fill="white" opacity={0.75}>{n}</text> : null}
		<text x={-w / 2 + (n ? 66 : 24)} y={-2} dominantBaseline="central" fontFamily={mono} fontSize={size} fontWeight={700} fill={dim > 0.5 ? '#68736D' : 'white'} xmlSpace="preserve">{text}</text>
		{stamp > 0.01 ? (
			<G x={w / 2 - 105} y={-2} s={stamp} r={-5}>
				<rect x={-92} y={-25} width={184} height={50} rx={8} fill="#E8F7EC" stroke={colors.good} strokeWidth={6} />
				<text textAnchor="middle" dominantBaseline="central" fontSize={36} fontWeight={800} fill={colors.good}>{stampText}</text>
			</G>
		) : null}
	</G>
);

export const EnvEnvelope: React.FC<{x: number; y: number; s?: number; o?: number; open?: number; glow?: number}> = ({x, y, s, o, open = 0, glow = 0}) => (
	<G x={x} y={y} s={s} o={o}>
		{glow > 0.02 ? <rect x={-194} y={-124} width={388} height={248} rx={24} fill={GOLD} opacity={0.6 * glow} /> : null}
		{open > 0.5 ? <path d={`M-176 -104 L0 ${-104 - 110 * (open - 0.5) * 2} L176 -104 Z`} fill="#E8C98B" stroke="#8C6231" strokeWidth={6} strokeLinejoin="round" /> : null}
		<rect x={-180} y={-110} width={360} height={220} rx={12} fill="#F4DDA9" stroke="#8C6231" strokeWidth={6} />
		{open <= 0.5 ? <path d={`M-176 -106 L0 ${lerp(26, -100, open * 2)} L176 -106 Z`} fill="#E8C98B" stroke="#8C6231" strokeWidth={6} strokeLinejoin="round" /> : null}
		{open < 0.2 ? <circle cy={18} r={26} fill="#B3372B" stroke="#7E2118" strokeWidth={5} /> : null}
		<text y={72} textAnchor="middle" dominantBaseline="central" fontFamily={mono} fontSize={60} fontWeight={800} fill={colors.ink}>.env</text>
	</G>
);

export const COOP_FORM: PageOpts = {
	html: '<body><h1>Tumaini Farmers Co-op</h1><h2>Order form</h2><p><label>Your name <input name="name"></label></p><p><label>Phone <input name="phone"></label></p><p><label>Product <select name="product"><option>Maize</option></select></label></p><p><label>Kg <input name="kg" type="number" value="1"></label></p><p><button type="button">Send order</button></p><p><a href="#">See all orders</a></p></body>',
	css: 'h1 { font-size: 27px; margin: 6px 0; } h2 { font-size: 21px; margin: 6px 0; } p { margin: 8px 0; } input, select, button { font-size: 16px; width: auto; }',
	width: 360,
};

/** A white sheet of paper with a file name under it. */
export const FileIcon: React.FC<{x: number; y: number; s?: number; o?: number; name: React.ReactNode; icon: string; glow?: number; size?: number; color?: string}> = ({x, y, s, o, name, icon, glow = 0, size = 38, color = 'white'}) => (
	<G x={x} y={y} s={s} o={o}>
		{glow > 0.02 ? <rect x={-88} y={-108} width={176} height={210} rx={18} fill={GOLD} opacity={0.7 * glow} /> : null}
		<path d="M-70 -92 H36 L70 -58 V84 H-70 Z" fill={color} stroke={DARK} strokeWidth={5} strokeLinejoin="round" />
		<path d="M36 -92 V-58 H70" fill={GREY} stroke={DARK} strokeWidth={5} strokeLinejoin="round" />
		<text y={12} textAnchor="middle" dominantBaseline="central" fontSize={84}>{icon}</text>
		<text y={122} textAnchor="middle" dominantBaseline="central" fontFamily={mono} fontSize={size} fontWeight={800} fill={colors.ink}>{name}</text>
	</G>
);

/* ---------------- hook ---------------- */

const RecipeCard: Visual = ({beatFrame: f, beats}) => {
	const cue = hookCue(lessonJson, beats[0].dur);
	const rows: [string, string, number][] = [['🌾', 'cake flour', cue('which flour')], ['🫙', 'sunflower oil', cue('which oil')], ['🔥', 'charcoal cooker', cue('which cooker')], ['👣', 'every step', cue('every step')]];
	const dk = cue('Docker has');
	const all = ease(f, rows[3][2] + 14, rows[3][2] + 26);
	return (
		<Stage w={760} h={460}>
			<Emo x={110} y={240} size={190} s={popAt(f, 2)}>👩🏾‍🍳</Emo>
			<G x={460} y={226} s={popAt(f, 8)}>
				<rect x={-240} y={-212} width={496} height={430} rx={18} fill="#000" opacity={0.14} />
				<rect x={-250} y={-220} width={496} height={430} rx={18} fill="#FFFDF5" stroke="#8C5E33" strokeWidth={7} />
				<rect x={-250} y={-220} width={496} height={76} rx={18} fill={f > dk ? '#0F6E8C' : '#C2571A'} />
				<text y={-181} textAnchor="middle" dominantBaseline="central" fontSize={46} fontWeight={800} fill="white">{f > dk ? 'a file for that…' : 'Mandazi recipe'}</text>
				{rows.map(([e, t, a], i) => {
					const y = -96 + i * 80;
					return (
						<g key={t}>
							<text x={-218} y={y} dominantBaseline="central" fontSize={46} fontWeight={800} fill={BLUE}>{i + 1}</text>
							<path d={`M-172 ${y + 32} H222`} stroke="#D9CDB2" strokeWidth={4} />
							<G x={-140} y={y} s={popAt(f, a)}><text textAnchor="middle" dominantBaseline="central" fontSize={50}>{e}</text></G>
							<text x={-100} y={y} dominantBaseline="central" fontSize={42} fontWeight={700} fill={colors.ink} opacity={ease(f, a, a + 8)}>{t}</text>
						</g>
					);
				})}
			</G>
			<Mandazi x={110} y={390} s={1.1 * all} />
			<Verdict x={706} y={410} ok s={popAt(f, rows[3][2] + 18)} r={44} />
		</Stage>
	);
};

/* ---------------- the file ---------------- */

const RecipeFile: Visual = ({beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-06/RecipeFile', 0, beats);
	const follows = cue('Docker follows');
	const build = cue('to build an image');
	const called = cue('called Dockerfile');
	const cap = cue('with a capital');
	const no = cue('and nothing at');
	const big = ease(f, called - 6, called + 10);
	const C = 130 * 0.557;
	const x0 = 780 - 5 * C;
	return (
		<Stage h={640}>
			<g opacity={1 - big}>
				<G x={480} y={300} s={popAt(f, 2)}>
					<rect x={-440} y={-220} width={880} height={440} rx={22} fill="white" stroke={DARK} strokeWidth={7} />
					<path d="M-440 -198 Q-440 -220 -418 -220 H418 Q440 -220 440 -198 V-144 H-440 Z" fill="#E7ECEF" stroke={DARK} strokeWidth={5} />
					<text x={-410} y={-182} dominantBaseline="central" fontSize={44} fontWeight={800} fill={colors.ink}>📂 coop-app</text>
				</G>
				<FileIcon x={190} y={310} name="app.py" icon="🐍" s={popAt(f, 6)} />
				<FileIcon x={468} y={310} name="requirements.txt" icon="🛒" s={popAt(f, 10)} size={34} />
				<FileIcon x={762} y={310} name="Dockerfile" icon="📜" color="#FFF3B8" s={popAt(f, 22)} glow={ease(f, 26, 40)} />
				<path d="M940 300 H1130 M1100 270 L1134 300 L1100 330" fill="none" stroke={DARK} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={ease(f, follows, follows + 10)} />
				<Emo x={1036} y={226} size={96} s={popAt(f, follows)}>🐳</Emo>
				<ImageCard x={1420} y={300} w={460} h={300} name="coop-app" size={58} s={popAt(f, build)} />
				<Pill x={1420} y={510} size={46} s={popAt(f, build + 6)} bg="#1B5E93">IMAGE</Pill>
			</g>
			<g opacity={big}>
				<G x={850} y={250}>
					<rect x={-620} y={-130} width={1240} height={260} rx={26} fill="#FFFDF5" stroke="#8C5E33" strokeWidth={8} />
				</G>
				<rect x={x0 - 8} y={176} width={C + 14} height={148} rx={16} fill={YELLOW} opacity={ease(f, cap, cap + 8)} />
				<text x={x0} y={252} dominantBaseline="central" fontFamily={mono} fontSize={130} fontWeight={800} fill={colors.ink}>Dockerfile</text>
				<Pill x={x0 + 40} y={440} size={52} s={popAt(f, cap)}>capital D</Pill>
				<path d={`M${x0 + C / 2} 400 V332`} stroke="#0F6E8C" strokeWidth={9} strokeLinecap="round" opacity={ease(f, cap, cap + 8)} />
				<G x={x0 + 10 * C + 130} y={252} s={popAt(f, no)}>
					<text textAnchor="middle" dominantBaseline="central" fontFamily={mono} fontSize={76} fontWeight={800} fill={GREY}>.txt</text>
					<path d="M-86 34 L86 -34" stroke={colors.bad} strokeWidth={13} strokeLinecap="round" />
				</G>
				<Pill x={x0 + 10 * C + 100} y={440} size={52} s={popAt(f, no + 4)} bg={colors.bad}>nothing at the end</Pill>
			</g>
		</Stage>
	);
};

/* ---------------- seven lines ---------------- */

const LINES = ['FROM python:3.12-slim', 'WORKDIR /app', 'COPY requirements.txt .', 'RUN pip install --no-cache-dir -r requirements.txt', 'COPY . .'];
const BW = 1160;
const BH = 84;
const BY = (i: number) => 548 - i * BH;

const SevenLines: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-06/SevenLines', beat, beats);
	const at = (b: number, p: string) => (beat === b ? cue(p) : beat > b ? -999 : 1e9);
	const start = at(0, 'Start from');
	const dough = at(0, 'Like starting');
	const buy = at(3, 'Buy');
	const flask = at(3, 'so Flask');
	const label = at(5, 'Only a label');
	const gate = at(5, 'It does not');
	const what = at(6, 'What to do');
	const zero = at(6, 'listening on');
	const vis = at(6, 'so visitors');
	const born = (b: number) => (beat === b ? ease(f, 6, 24) : beat > b ? 1 : 0);
	const cy = 306;
	const X = 1452;
	const words = [f > dough ? 'like ready-made dough' : 'a small box with Python', 'work in this folder', 'the shopping list', f > flask ? 'Flask goes in' : 'buy what is on the list', 'our app files', f > gate ? 'the gate stays closed' : 'a label for people', f > vis ? 'visitors welcome' : 'run Flask'][beat];
	const item = (b: number, e: string, name: string, x: number, y: number, size = 34, when = beat === b ? 16 : -99, from: [number, number] = [0, -240]) => {
		const p = ease(f, when, when + 22);
		if (beat < b || p <= 0) return null;
		return (
			<G x={lerp(x + from[0], x, p)} y={lerp(y + from[1], y, p)} o={Math.min(1, p * 3)} s={1 + (beat === b ? 0.12 * Math.sin(Math.PI * ease(f, when + 22, when + 36)) : 0)}>
				<text y={-16} textAnchor="middle" dominantBaseline="central" fontSize={64}>{e}</text>
				<text y={36} textAnchor="middle" dominantBaseline="central" fontFamily={mono} fontSize={size} fontWeight={800} fill={colors.ink}>{name}</text>
			</G>
		);
	};
	const cmdS = born(6);
	return (
		<Stage h={640}>
			<Txt x={0} y={40} size={43} anchor="start">📜 <tspan fontFamily={mono}>Dockerfile</tspan>: build up from line 1</Txt>
			{[...LINES, 'cmd'].map((t, i) => (born(i === 5 ? 6 : i) < 1 ? <rect key={t} x={4} y={i === 5 ? 86 : BY(i) + 4} width={BW - 8} height={i === 5 ? 118 : BH - 12} rx={10} fill="none" stroke="#CFC7B4" strokeWidth={4} strokeDasharray="14 12" /> : null))}
			{LINES.map((t, i) => {
				const p = born(i);
				return p > 0 ? <Brick key={t} x={0} y={BY(i) - (1 - p) * 320} w={BW} h={BH} o={Math.min(1, p * 3)} n={i + 1} text={t} color={LAYERS[i]} glow={beat === i ? 0.8 * ease(f, 20, 28) : 0} /> : null;
			})}
			{/* the label, tied to the stack */}
			<G x={820} y={BY(4) + 34} s={popAt(f, beat === 5 ? 8 : beat > 5 ? -99 : 1e9)} r={-2}>
				<path d="M-250 0 L-216 -38 H250 V38 H-216 Z" fill="#FFF3B8" stroke="#B08A1C" strokeWidth={5} strokeLinejoin="round" />
				<circle cx={-214} r={8} fill={colors.bg} stroke="#B08A1C" strokeWidth={4} />
				<text x={14} textAnchor="middle" dominantBaseline="central" fontFamily={mono} fontSize={42} fontWeight={800} fill={colors.ink}><tspan fill={GREY}>6 </tspan>EXPOSE 5000</text>
			</G>
			{cmdS > 0 ? (
				<G x={BW / 2} y={BY(5) + 6 - (1 - cmdS) * 200} o={cmdS}>
					<rect x={-BW / 2} y={-52} width={BW} height={126} rx={14} fill="#1E2420" stroke={GOLD} strokeWidth={6} />
					<text x={-BW / 2 + 34} y={-14} textAnchor="middle" dominantBaseline="central" fontSize={38} fontWeight={800} fill={GOLD}>7</text>
					<text x={-BW / 2 + 66} y={-14} dominantBaseline="central" fontFamily={mono} fontSize={40} fontWeight={700} fill="white" xmlSpace="preserve">{'CMD ["flask", "--app", "app", "run",'}</text>
					<text x={-BW / 2 + 66} y={36} dominantBaseline="central" fontFamily={mono} fontSize={40} fontWeight={700} fill="white" xmlSpace="preserve">{'     '}<tspan fill={f > zero ? GOLD : 'white'}>{'"--host=0.0.0.0"'}</tspan>{', "--port=5000"]'}</text>
				</G>
			) : null}
			{/* the box being filled */}
			<Txt x={X} y={40} size={43}>{words}</Txt>
			<G x={X} y={cy} s={beat === 0 ? popAt(f, start - 10) : 1}>
				<rect x={-218} y={-196} width={436} height={392} rx={10} fill="#FFF3D9" stroke={BOX.teal} strokeWidth={16} />
				<rect x={-218} y={-196} width={436} height={392} rx={10} fill="none" stroke="#000" strokeOpacity={0.25} strokeWidth={6} />
				{beat >= 1 ? <G s={beat === 1 ? popAt(f, 14) : 1} y={62}><path d="M-196 -96 H-70 L-52 -78 H196 V116 H-196 Z" fill="#F6C65B" stroke="#A87606" strokeWidth={5} strokeLinejoin="round" /><text x={-184} y={-56} dominantBaseline="central" fontFamily={mono} fontSize={36} fontWeight={800} fill={colors.ink}>/app</text></G> : null}
			</G>
			{item(0, '🐍', 'Python 3.12', X - 92, cy - 126, 34, beat === 0 ? start + 6 : -99)}
			{beat === 0 ? <Emo x={X} y={cy + 80} size={150} s={popAt(f, dough)}>🥣</Emo> : null}
			{item(3, '🧪', 'Flask', X + 122, cy - 126, 34, beat === 3 ? flask - 6 : -99, [140, -120])}
			{item(2, '🛒', 'the list', X - 104, cy + 84)}
			{beat === 3 && f < flask + 10 ? <Emo x={X + 122} y={cy - 126} size={90} s={popAt(f, buy) * (1 - ease(f, flask - 6, flask + 2))}>🏪</Emo> : null}
			{item(4, '📄', 'app.py', X + 90, cy + 84)}
			<G x={X} y={cy + 196} s={popAt(f, beat === 5 ? label : beat > 5 ? -99 : 1e9)}>
				<rect x={-150} y={-30} width={300} height={60} rx={8} fill="#FFF3B8" stroke="#B08A1C" strokeWidth={5} />
				<text textAnchor="middle" dominantBaseline="central" fontSize={38} fontWeight={800} fill={colors.ink}>door 5000</text>
			</G>
			{beat === 5 ? <Emo x={X} y={cy + 288} size={96} s={popAt(f, gate)}>🔒</Emo> : null}
			{beat === 6 ? (
				<>
					<circle cx={X + 200} cy={cy - 196} r={26} fill={f > what ? '#2FC45C' : '#A7AEAA'} stroke={DARK} strokeWidth={5} />
					<Emo x={X - 40} y={cy + 286} size={104} s={popAt(f, zero)}>🧑🏾‍💼</Emo>
					<Pill x={X + 132} y={cy + 288} size={42} s={popAt(f, zero)} code bg={DARK}>0.0.0.0</Pill>
					{[0, 1].map((i) => <Emo key={i} x={X - 232 + i * 88} y={cy + 290 + 60 * (1 - ease(f, vis + i * 8, vis + 26 + i * 8))} size={96} s={popAt(f, vis + i * 8)}>{i ? '👩🏿' : '👨🏾'}</Emo>)}
				</>
			) : null}
		</Stage>
	);
};

/* ---------------- build and run ---------------- */

const STEP = [
	'[1/5] FROM docker.io/library/python:3.12-slim',
	'[2/5] WORKDIR /app',
	'[3/5] COPY requirements.txt .',
	'[4/5] RUN pip install --no-cache-dir -r requirements.txt',
	'[5/5] COPY . .',
];
const SHORT = ['FROM python', 'WORKDIR', 'COPY list', 'RUN pip', 'COPY . .'];

const BuildRun: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-06/BuildRun', beat, beats);
	if (beat === 0) {
		const dot = cue('then a dot');
		const means = cue('The dot means');
		const go = cue('Docker builds');
		const end = beats[0].dur;
		const st = (i: number) => go + ((end - go - 30) * i) / 5;
		const cmd = 'docker build -t coop-app .';
		const it = ty(cmd, 10, go - 6, {typed: (g) => cmd.slice(0, g < dot ? Math.floor(Math.min(1, (g - 10) / (dot - 30)) * (cmd.length - 1)) : cmd.length)});
		it.out = STEP.filter((_, i) => f >= st(i)).map((t) => ({t: ' => ' + t}));
		if (f > end - 22) it.out.push({t: ' => => naming to docker.io/library/coop-app:latest'});
		return (
			<div style={{position: 'relative', width: 1700, height: 640}}>
				<Term w={1200} h={480} items={[it]} f={f} fs={34} lines={9}>
					<div style={{position: 'absolute', left: 28 + 27 * 34 * 0.557, top: 66, width: 26, height: 52, border: `5px solid ${GOLD}`, borderRadius: 10, boxSizing: 'border-box', opacity: ease(f, means, means + 6) * (1 - ease(f, go, go + 8))}} />
				</Term>
				<Stage h={640}>
					<Pill x={620} y={250} size={50} s={popAt(f, means) * (1 - ease(f, go - 6, go))} bg={GOLD} ink={colors.ink}>. = this folder 📂</Pill>
					{SHORT.map((t, i) => {
						const p = ease(f, st(i), st(i) + 14);
						return (
							<React.Fragment key={t}>
								<rect x={1262} y={408 - i * 92} width={416} height={80} rx={10} fill="none" stroke={GREY} strokeWidth={4} strokeDasharray="12 10" />
								{p > 0 ? <Brick x={1260} y={406 - i * 92 - (1 - p) * 120} w={420} h={90} n={i + 1} text={t} color={LAYERS[i]} size={42} glow={f < st(i) + 26 ? p : 0} o={p} /> : null}
							</React.Fragment>
						);
					})}
					<Pill x={1470} y={562} size={46} s={popAt(f, end - 26)} bg="#1B5E93">image: coop-app ✓</Pill>
				</Stage>
				<EnterKey items={[it]} f={f} x={980} y={64} size={80} />
			</div>
		);
	}
	const colon = cue('colon');
	const open = cue('Open local');
	const form = cue('The order form');
	const url = 'http://localhost:5000';
	const items: TermItem[] = [ty('docker run -p 5000:5000 coop-app', 4, open - 10)];
	const W = 760;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Term w={880} h={150} items={items} f={f} fs={41} lines={1} />
			<div style={{position: 'absolute', left: 0, top: 210, width: 1700, height: 430, transform: 'scale(0.86)', transformOrigin: '0 100%'}}>
				<PortGate f={f} gx={110} bx={540} bw={420} name="coop-app" counter="5000" door="5000" title="the laptop" stage={1040} boxS={popAt(f, open - 6)} open={ease(f, colon, colon + 14)} arrow={ease(f, open - 4, open + 12)} dot={ease(f, form - 28, form)} />
			</div>
			<div style={{position: 'absolute', left: 1700 - W, top: 0}}>
				<SiteBrowser w={W} h={630} url={url.slice(0, Math.floor(ease(f, open, form - 26) * url.length))} tabs={[f > form ? 'Tumaini Co-op Orders' : 'New tab']}>
					<div style={{opacity: ease(f, form, form + 6)}}><HtmlPage {...COOP_FORM} scale={(W - 6) / 360} height={630 - CHROME.TOP - 6} /></div>
				</SiteBrowser>
			</div>
		</div>
	);
};

/* ---------------- cached ---------------- */

const CachedBuild: Visual = ({beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-06/CachedBuild', 0, beats);
	const again = cue('and build again');
	const low = cue('The lower');
	const only = cue('Only the top');
	const fast = cue('Fast,');
	const word = f < 20 ? 'Send order' : f < 26 ? 'Send ' : 'Send ' + 'my order'.slice(0, Math.floor((f - 26) / 2.2));
	const it = ty('docker build -t coop-app .', again - 6, low - 12);
	const st = (i: number) => (i === 4 ? only + 24 : low + i * 7);
	it.out = STEP.filter((_, i) => f >= st(i)).map((t, i) => ({t: i > 0 && i < 4 ? <> ={'>'} {hl('CACHED', 1, '#9BE8A8')} {t}</> : ' => ' + t}));
	const lift = ease(f, only, only + 16) - ease(f, only + 28, only + 46);
	const fresh = f > only + 20;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 1230, height: 150, background: 'white', border: `5px solid ${DARK}`, borderRadius: 20, boxSizing: 'border-box', overflow: 'hidden'}}>
				<div style={{background: '#E7ECEF', fontSize: 36, fontWeight: 800, padding: '4px 22px'}}>📝 app.py</div>
				<div style={{fontFamily: mono, fontSize: 42, padding: '14px 22px', whiteSpace: 'pre'}}>{'<button type="submit">'}{hl(word, 1)}{'</button>'}</div>
			</div>
			<div style={{position: 'absolute', left: 0, top: 176}}><Term w={1230} h={400} items={[it]} f={f} fs={32} lines={7} /></div>
			<Stage h={640}>
				{SHORT.map((t, i) => {
					const top = i === 4;
					const y = 446 - i * 92 - (top ? lift * 96 : 0);
					return <Brick key={t} x={1250 + (top ? lift * 24 : 0)} y={y} w={450} h={90} text={t} color={top && fresh ? BOX.orange : LAYERS[i]} size={36} stamp={top ? popAt(f, only + 50) * 0.92 : popAt(f, low + i * 7) * 0.92} stampText={top ? 'NEW' : i === 0 ? 'reused' : 'CACHED'} />;
				})}
				<Pill x={1420} y={612} size={42} s={popAt(f, fast)} bg={colors.good}>⚡ fast, no bundle used</Pill>
			</Stage>
			<EnterKey items={[it]} f={f} x={960} y={236} size={72} />
		</div>
	);
};

/* ---------------- no passwords ---------------- */

const NoSecrets: Visual = ({beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-06/NoSecrets', 0, beats);
	const never = cue('Never write');
	const stays = cue('It stays');
	const every = cue('and everyone');
	const sep = cue('Passwords go');
	const drop = ease(f, never, never + 18);
	const bad = f > never + 24;
	const out = ease(f, sep, sep + 24);
	const shake = f > never + 24 && f < never + 42 ? Math.sin(f * 1.8) * 7 : 0;
	return (
		<Stage h={640}>
			{['FROM python', 'WORKDIR /app', 'COPY requirements.txt .', 'RUN pip install', 'COPY . .'].map((t, i) => <Brick key={t} x={0} y={470 - i * 84} w={640} h={82} text={t} color={LAYERS[i]} size={40} />)}
			{drop > 0 ? <G x={shake} y={0} o={drop * (1 - out)}><Brick x={0} y={50 - (1 - drop) * 100} w={640} h={82} text="ENV DB_PASSWORD=..." color={bad ? colors.bad : '#A67C00'} size={42} glow={bad ? 0.4 : 0} /></G> : null}
			<Verdict x={640} y={60} ok={out > 0.5} s={popAt(f, never + 24)} r={52} />
			<Txt x={320} y={594} size={44} o={ease(f, stays, stays + 10)}>{out > 0.5 ? 'image: no secrets inside' : 'the image keeps it'}</Txt>
			<g opacity={1 - out}>
				{[0, 1, 2].map((i) => {
					const p = ease(f, every - 8 + i * 8, every + 20 + i * 8);
					const y = 100 + i * 190;
					return p > 0 ? (
						<g key={i}>
							<ImageCard x={lerp(560, 980, p)} y={lerp(280, y, p)} w={230} h={146} name="coop-app" size={38} s={p} />
							<Emo x={1210} y={y} size={124} s={popAt(f, every + 20 + i * 8)}>{['🧑🏾', '👩🏿', '👨🏾'][i]}</Emo>
							<Pill x={1470} y={y} size={42} s={popAt(f, every + 34 + i * 8)} bg={colors.bad}>👀 reads it</Pill>
						</g>
					) : null;
				})}
			</g>
			<g opacity={out}>
				<path d="M840 452 H1660 M900 452 V600 M1600 452 V600" stroke="#8C5E33" strokeWidth={22} strokeLinecap="round" />
				<EnvEnvelope x={lerp(1500, 1190, out)} y={328} s={1} glow={ease(f, sep + 24, sep + 34)} />
				<Emo x={1510} y={376} size={140}>💻</Emo>
				<Pill x={1250} y={110} size={48} s={popAt(f, sep + 20)} bg={colors.good}>stays on our laptop</Pill>
			</g>
		</Stage>
	);
};

/* ---------------- strips ---------------- */

const STRIPS = ['FROM python:3.12-slim', 'WORKDIR /app', 'COPY requirements.txt .', 'RUN pip install --no-cache-dir -r requirements.txt', 'COPY . .', 'EXPOSE 5000', 'CMD ["flask", "--app", "app", "run", ...]'];
const MIX = [3, 4, 0, 6, 2, 5, 1]; // which line is on strip A, B, C ...
const Strip: React.FC<{y: number; x?: number; w: number; h: number; line: number; letter: string; size: number; ok?: number; s?: number; z?: number}> = ({y, x = 0, w, h, line, letter, size, ok = 0, s = 1, z}) => (
	<Abs x={x} y={y} w={w} h={h} s={s} z={z}>
		<div style={{position: 'absolute', inset: 0, background: ok > 0.5 ? '#E3F3EA' : '#FFFDF5', border: `4px solid ${ok > 0.5 ? colors.good : '#8C5E33'}`, borderRadius: 10, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 14, paddingLeft: 12, whiteSpace: 'pre', fontFamily: mono, fontWeight: 700, fontSize: size, color: colors.ink}}>
			<span style={{background: '#0F6E8C', color: 'white', borderRadius: 8, width: size * 1.25, flexShrink: 0, textAlign: 'center', fontWeight: 800}}>{letter}</span>
			{STRIPS[line]}
		</div>
	</Abs>
);
const MixedStrips: Visual = ({beatFrame: f}) => (
	<>{MIX.map((l, i) => <Strip key={l} y={i * 61} w={1000} h={55} line={l} letter={'ABCDEFG'[i]} size={32} s={popAt(f, 20 + i * 5)} />)}</>
);
const SortedStrips: Visual = ({beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-06/SortedStrips', 0, beats);
	const t = [cue('First, the box'), cue('and the folder'), cue('Then the list'), cue('before the shopping'), cue('Then our app'), cue('Then the label'), cue('And last')];
	const why = ['the box to start from', 'the folder', 'the shopping list', 'the shopping', 'our app files', 'the label', 'when the box starts'];
	const H = 88;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			{MIX.map((l, i) => {
				// strips still waiting close up below the ones already placed
				const placed = STRIPS.map((_, k) => ease(f, t[k], t[k] + 18));
				let y = 0;
				const place = placed[l];
				let wait = 0;
				MIX.forEach((m, j) => { if (j < i) wait += 1 - placed[m]; });
				const done = placed.reduce((a, b) => a + b, 0);
				y = lerp((done + wait) * H, l * H, place);
				return <Strip key={l} y={y} x={Math.sin(place * Math.PI) * 50} w={1120} h={H - 10} line={l} letter={'ABCDEFG'[i]} size={37} ok={place} z={place > 0 && place < 1 ? 9 : 1} />;
			})}
			<Stage h={640}>
				{why.map((w, i) => <G key={w} x={1160} y={i * H + 39} o={ease(f, t[i] + 10, t[i] + 20)}><text dominantBaseline="central" fontSize={46} fontWeight={800} fill={colors.good}>{i + 1}  {w}</text></G>)}
			</Stage>
		</div>
	);
};

/* ---------------- quiz ---------------- */

const QuizExpose: Visual = ({beatFrame: f, beats}) => {
	const rv = quizReveal(lessonJson, beats[0].dur);
	const r = ease(f, rv + 60, rv + 80);
	const a = ease(f, rv + 76, rv + 96);
	return (
		<div style={{position: 'relative', width: 1700, height: 240, left: 220}}>
			<div style={{position: 'absolute', left: 0, top: 0, transform: 'scale(0.56)', transformOrigin: '0 0'}}>
				<PortGate f={f} stage={2000} gx={820} bx={1430} bw={470} counter="5000" door="5000" open={r} arrow={a} dot={a >= 1 ? ((f - rv) % 70) / 70 : 0} />
			</div>
			<Stage w={1700} h={240}>
				<Pill x={1005} y={172} size={34} bg="#FFF3B8" ink={colors.ink} border="#B08A1C" code>EXPOSE 5000</Pill>
				<Emo x={330} y={176} size={116}>🚶🏾‍♀️</Emo>
				<Pill x={250} y={62} size={52} s={popAt(f, rv + 46)} code bg={BLUE}>-p 5000:5000</Pill>
			</Stage>
		</div>
	);
};

export const visuals: Record<string, Visual> = {RecipeCard, RecipeFile, SevenLines, BuildRun, CachedBuild, NoSecrets, MixedStrips, SortedStrips, QuizExpose};
