import React from 'react';
import {colors, mono} from '../../theme';
import type {Visual} from '../registry';
import {DARK, Emo, G, GOLD, Pill, Stage, Txt, popAt} from './7-01';
import {Abs, BLUE, cueClock, ease, hookCue, lerp} from './6-01';
import {quizReveal} from './7-05';
import {EnterKey, OUT, Term} from './2-08';
import type {TermItem} from './2-08';
import {BOX, Bin, Bubble, SteelBox, Verdict, binDrop, binLid} from './9-01';
import {hl} from './9-03';
import lessonJson from '../../lessons/9-05.json';

/* ==================================================================== */
/* 9-05 Volumes. Exports for 9-06, 9-07 and later (SVG, inside <Stage>): */
/*  <Tin name x y>      a volume: store tin 330 x 240, (x, y) = centre.   */
/*       Children are drawn in its window (local y -14 .. 92).            */
/*  <Rope x1 y1 x2 y2 p flow f/>  string from a box to its tin            */
/*  <Slip x y text/>    one paper row, 290 x 48                           */
/*  <NotePaper x y lines/>  the delivery note (-e), centred               */
/*  <Ledger x y rows/>  open order book, 300 x 190                        */
/*  ty(cmd, a, b)       terminal line typed from frame a, Enter at b      */
/* ==================================================================== */

export const Tin: React.FC<{x: number; y: number; s?: number; o?: number; r?: number; name: string; size?: number; glow?: number; children?: React.ReactNode}> = ({x, y, s, o, r, name, size = 42, glow = 0, children}) => {
	const pw = name.length * size * 0.557 + 36;
	return (
		<G x={x} y={y} s={s} o={o} r={r}>
			{glow > 0.01 ? <rect x={-181} y={-134} width={362} height={266} rx={34} fill={GOLD} opacity={0.65 * glow} /> : null}
			<path d="M-160 -88 V92 Q-160 120 0 120 Q160 120 160 92 V-88 Z" fill="#8FA9B8" stroke={DARK} strokeWidth={6} />
			<path d="M-160 -88 V92 Q-160 108 -128 113 V-88 Z" fill="white" opacity={0.3} />
			<rect x={-142} y={-18} width={284} height={114} rx={12} fill="#FFFBEF" stroke={DARK} strokeWidth={4} />
			{children}
			<path d="M-168 -106 Q-168 -122 0 -122 Q168 -122 168 -106 V-84 Q168 -72 0 -72 Q-168 -72 -168 -84 Z" fill="#B9CCD6" stroke={DARK} strokeWidth={6} />
			<rect x={-pw / 2} y={-78} width={pw} height={54} rx={10} fill="white" stroke={DARK} strokeWidth={4} />
			<text y={-50} textAnchor="middle" dominantBaseline="central" fontFamily={mono} fontSize={size} fontWeight={800} fill={colors.ink}>{name}</text>
		</G>
	);
};

export const Rope: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; flow?: number; f?: number; o?: number; sag?: number}> = ({x1, y1, x2, y2, p = 1, flow = 0, f = 0, o = 1, sag = 44}) => {
	if (p <= 0.01 || o <= 0.01) return null;
	const pts = Array.from({length: 31}, (_, i) => {
		const t = (i / 30) * p;
		return `${lerp(x1, x2, t)} ${lerp(y1, y2, t) + sag * 4 * t * (1 - t)}`;
	}).join(' L');
	return (
		<g opacity={o} fill="none" strokeLinecap="round">
			<path d={`M${pts}`} stroke="#8C5E33" strokeWidth={13} />
			<path d={`M${pts}`} stroke={flow > 0 ? GOLD : '#C79A62'} strokeWidth={flow > 0 ? 7 : 5} strokeDasharray={flow > 0 ? '10 24' : '3 13'} strokeDashoffset={flow > 0 ? -f * 3 : 0} />
			<circle cx={x1} cy={y1} r={11} fill="#8C5E33" />
			{p > 0.98 ? <circle cx={x2} cy={y2} r={11} fill="#8C5E33" /> : null}
		</g>
	);
};

export const Slip: React.FC<{x: number; y: number; text: string; s?: number; o?: number; w?: number; hot?: number; size?: number}> = ({x, y, text, s, o, w = 270, hot = 0, size = 36}) => (
	<G x={x} y={y} s={s} o={o}>
		<rect x={-w / 2} y={-24} width={w} height={48} rx={6} fill={hot > 0.3 ? '#BFEBCB' : 'white'} stroke={hot > 0.3 ? colors.good : BLUE} strokeWidth={4} />
		<text textAnchor="middle" dominantBaseline="central" fontSize={size} fontWeight={800} fill={colors.ink}>{text}</text>
	</G>
);

export const NotePaper: React.FC<{x: number; y: number; lines: string[]; size?: number; s?: number; r?: number; o?: number}> = ({x, y, lines, size = 40, s, r, o}) => {
	const w = Math.max(...lines.map((l) => l.length)) * size * 0.557 + 50;
	const h = lines.length * size * 1.25 + 34;
	return (
		<G x={x} y={y} s={s} r={r} o={o}>
			<rect x={-w / 2 + 6} y={-h / 2 + 8} width={w} height={h} rx={6} fill="#000" opacity={0.18} />
			<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="#FFF3B8" stroke="#B08A1C" strokeWidth={4} />
			<rect x={-46} y={-h / 2 - 16} width={92} height={30} fill="#E9DDBE" opacity={0.95} stroke="#C9B98E" strokeWidth={2} />
			{lines.map((l, i) => (
				<text key={i} y={(i - (lines.length - 1) / 2) * size * 1.25 + 4} textAnchor="middle" dominantBaseline="central" fontFamily={mono} fontSize={size} fontWeight={800} fill={colors.ink}>{l}</text>
			))}
		</G>
	);
};

export const Ledger: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; rows?: string[]; shown?: number; title?: string}> = ({x, y, s, r, o, rows = ['Amina 50 kg', 'Juma 20 kg'], shown = 99, title = 'Orders'}) => (
	<G x={x} y={y} s={s} r={r} o={o}>
		<rect x={-150} y={-95} width={300} height={190} rx={14} fill="#7A4A1E" />
		<rect x={-122} y={-84} width={260} height={168} rx={6} fill="#FFFBEF" />
		<path d="M-136 -84 V84" stroke="#C99A5B" strokeWidth={5} strokeDasharray="10 9" />
		<text x={8} y={-56} textAnchor="middle" dominantBaseline="central" fontSize={38} fontWeight={800} fill="#7A4A1E">{title}</text>
		{rows.map((t, i) => (
			<g key={t}>
				<path d={`M-108 ${12 + i * 52} H124`} stroke="#A9C4DE" strokeWidth={3} />
				{i < shown ? <text x={-104} y={-8 + i * 52} dominantBaseline="central" fontSize={36} fontWeight={700} fill="#27408B">{t}</text> : null}
			</g>
		))}
	</G>
);

export const ty = (cmd: string, a: number, b: number, more: Partial<TermItem> = {}): TermItem => ({p: '$ ', cmd, at: a, enterAt: b, cpf: Math.max(0.25, (b - a - 7) / cmd.length), ...more});
export const idle: TermItem = {p: '$ ', cmd: '', at: Infinity};

const PATH = '/var/lib/postgresql/data';

/* ---------------- hook ---------------- */

const Carton: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; children?: React.ReactNode}> = ({x, y, s, r, o, children}) => (
	<G x={x} y={y} s={s} r={r} o={o}>
		<path d="M-130 -60 L-180 -120 M130 -60 L180 -120" stroke="#A9773F" strokeWidth={18} strokeLinecap="round" />
		{children}
		<rect x={-135} y={-60} width={270} height={165} rx={6} fill="#C99657" stroke="#8C6231" strokeWidth={6} />
		<path d="M0 -58 V104" stroke="#E3C08C" strokeWidth={26} />
	</G>
);
const BoxAndStore: Visual = ({beatFrame: f, beats}) => {
	const cue = hookCue(lessonJson, beats[0].dur);
	const thrown = cue('and the box is');
	const goes = cue('the ledger goes');
	const keep = cue('Keep the ledger');
	const lock = cue('locked');
	const two = ease(f, keep - 10, keep);
	const p = ease(f, thrown + 4, thrown + 48);
	const d = binDrop(p, [230, 270], [600, 330]);
	const q = ease(f, lock + 14, lock + 58);
	const e = binDrop(q, [445, 330], [665, 345], 0.62);
	return (
		<Stage w={760} h={460}>
			{two < 1 ? (
				<g opacity={1 - two}>
					<path d="M40 434 H730" stroke="#D8C49C" strokeWidth={12} strokeLinecap="round" />
					{p < 1 ? <Carton x={d.x} y={d.y + (p > 0 ? 0 : 50)} s={d.s * popAt(f, 2)} r={d.r} o={d.o}><Ledger x={0} y={lerp(-190, -90, ease(f, 16, 40))} s={0.72} /></Carton> : null}
					<Bin x={600} y={330} s={popAt(f, 6) * 1.1} open={binLid(p)} />
					<Verdict x={600} y={170} ok={false} s={popAt(f, goes + 14)} r={56} />
					<Txt x={250} y={330} size={46} color={colors.bad} o={ease(f, goes + 14, goes + 24)}>ledger gone</Txt>
				</g>
			) : null}
			{two > 0 ? (
				<g opacity={two}>
					<path d="M20 434 H750" stroke="#D8C49C" strokeWidth={12} strokeLinecap="round" />
					<path d="M0 160 L170 40 L340 160 Z" fill="#A5552F" stroke={DARK} strokeWidth={6} strokeLinejoin="round" />
					<rect x={24} y={158} width={292} height={272} fill="#F0D9AE" stroke={DARK} strokeWidth={6} />
					<text x={170} y={128} textAnchor="middle" dominantBaseline="central" fontSize={34} fontWeight={800} fill="white">STORE ROOM</text>
					<rect x={44} y={352} width={252} height={14} fill="#8C5E33" />
					<Ledger x={lerp(445, 170, ease(f, keep, keep + 26))} y={lerp(210, 270, ease(f, keep, keep + 26))} s={0.82} />
					<Emo x={290} y={392} size={74} s={popAt(f, lock)}>🔒</Emo>
					{q < 1 ? <Carton x={e.x} y={e.y + (q > 0 ? 0 : 38)} s={e.s} r={e.r} o={e.o} /> : null}
					<Bin x={665} y={345} open={binLid(q)} />
					<Verdict x={330} y={210} ok s={popAt(f, lock + 50)} r={50} />
				</g>
			) : null}
		</Stage>
	);
};

/* ---------------- data dies with the box ---------------- */

const LostData: Visual = ({beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-05/LostData', 0, beats);
	const only = cue('lives only');
	const rm = cue('Remove the');
	const gone = cue('and the data is gone');
	const fine = cue('That is fine');
	const not = cue('Not for the');
	const items = [ty('docker rm -f coopdb', rm - 26, rm + 12, {out: [{t: 'coopdb'}]})];
	const p = ease(f, rm + 14, rm + 64);
	const d = binDrop(p, [560, 410], [1380, 470]);
	const card = (x: number, at: number, ok: boolean, label: string, pic: React.ReactNode) => (
		<G x={x} y={420} s={popAt(f, at)}>
			<rect x={-245} y={-175} width={490} height={350} rx={28} fill="white" stroke={ok ? colors.good : colors.bad} strokeWidth={8} />
			{pic}
			<text y={134} textAnchor="middle" dominantBaseline="central" fontSize={46} fontWeight={800} fill={colors.ink}>{label}</text>
			<Verdict x={222} y={-150} ok={ok} r={48} />
		</G>
	);
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Term w={1700} h={200} items={items} f={f} fs={50} lines={2} />
			<Stage h={640}>
				{p < 1 ? (
					<SteelBox x={d.x} y={d.y} w={560} h={290} s={popAt(f, 2) * d.s} r={d.r} o={d.o} open={1} light={p > 0 ? 'stop' : 'run'} f={f} color={p > 0 ? BOX.off : BOX.orange} name="coopdb" size={48}>
						<Ledger x={0} y={34} s={1.05} shown={f > only ? 2 : f > 34 ? 1 : 0} />
					</SteelBox>
				) : null}
				<Pill x={1080} y={360} size={44} s={popAt(f, only) * (1 - ease(f, rm, rm + 8))} bg="white" ink={colors.ink} border={DARK}>only in this box</Pill>
				<Bin x={1380} y={470} s={popAt(f, 8) * 1.5} open={binLid(p)} />
				<Pill x={1380} y={270} size={50} s={popAt(f, gone + 14)} bg={colors.bad}>data gone</Pill>
				{card(290, fine, true, 'a test note', <G y={-40} r={-4}><rect x={-120} y={-95} width={240} height={180} fill="#FFE98A" stroke="#C9A92C" strokeWidth={4} /><text y={-22} textAnchor="middle" fontSize={44} fontWeight={700} fill="#27408B">hello</text><text y={34} textAnchor="middle" fontSize={38} fontWeight={700} fill="#27408B">from Amina</text></G>)}
				{card(860, not, false, 'the co-op’s orders', <Ledger x={0} y={-36} s={1.1} />)}
			</Stage>
			<EnterKey items={items} f={f} x={1420} y={84} size={92} />
		</div>
	);
};

/* ---------------- the delivery note ---------------- */

const DeliveryNote: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-05/DeliveryNote', beat, beats);
	if (beat === 0) {
		const env = cue('An environment');
		const starts = cue('when it starts');
		const e = cue('dash E');
		const n = cue('name equals');
		const v = cue('value', 0.95);
		const slide = ease(f, env, env + 34);
		const C = 120 * 0.557;
		const x0 = 850 - 6.5 * C;
		const part = (t: string, at: number, when: number, c: string) => <Txt x={x0 + at * C} y={64} size={120} anchor="start" code color={c} o={ease(f, when, when + 8)}>{t}</Txt>;
		return (
			<Stage h={640}>
				{part('-e', 0, e, colors.ink)}
				{part('NAME', 3, n, BLUE)}
				{part('=', 7, n + 6, colors.ink)}
				{part('value', 8, v, '#B4570B')}
				<Pill x={850} y={64} size={60} s={popAt(f, env)} o={1 - ease(f, e - 10, e)} bg="white" ink={colors.ink} border={DARK}>environment variable = one setting</Pill>
				<Txt x={x0 + 5 * C} y={158} size={44} color={BLUE} o={ease(f, n + 6, n + 16)}>which setting</Txt>
				<Txt x={x0 + 10.6 * C} y={158} size={44} color="#B4570B" o={ease(f, v + 6, v + 16)}>what it is</Txt>
				<SteelBox x={850} y={420} w={640} h={330} s={popAt(f, 2)} light={f > starts ? 'run' : 'stop'} f={f} color={BOX.blue} />
				<NotePaper x={lerp(-330, 850, slide)} y={425} lines={['Delivery note', 'NAME=value']} size={56} r={lerp(-24, -3, slide)} />
				<Emo x={lerp(-560, 330, slide)} y={470} size={190}>👷🏾</Emo>
				<Pill x={1460} y={330} size={46} s={popAt(f, starts)} bg={colors.good}>● starting</Pill>
			</Stage>
		);
	}
	const pw = cue('the password');
	const wo = cue('Without it');
	const no = cue('it refuses');
	const s = ease(f, pw - 6, pw + 22);
	const shake = f > no - 16 && f < no + 4 ? Math.sin(f * 1.7) * 9 : 0;
	const dead = f > no + 4;
	return (
		<Stage h={640}>
			<SteelBox x={430} y={270} w={640} h={330} light={s > 0.98 ? 'run' : 'stop'} f={f} color={BOX.blue} />
			<NotePaper x={lerp(-400, 430, s)} y={270} lines={['POSTGRES_PASSWORD', '=practice-only-123']} size={48} r={lerp(-20, -3, s)} />
			<Pill x={430} y={40} size={46} bg="white" ink={colors.ink} border={DARK}>PostgreSQL + note</Pill>
			<Pill x={430} y={502} size={50} s={popAt(f, pw + 26)} bg={colors.good}>✓ Up</Pill>
			<path d="M850 20 V530" stroke={colors.line} strokeWidth={8} strokeDasharray="4 22" strokeLinecap="round" />
			<G x={1270 + shake} y={270} o={ease(f, wo - 30, wo - 14)}>
				<SteelBox x={0} y={0} w={640} h={330} light={f > wo && !dead ? 'run' : 'stop'} f={f * 3} color={dead ? BOX.off : BOX.blue} />
				<rect x={-190} y={-70} width={380} height={140} rx={8} fill="none" stroke="white" strokeWidth={6} strokeDasharray="16 14" />
				<text textAnchor="middle" dominantBaseline="central" fontSize={56} fontWeight={800} fill="white">no note</text>
			</G>
			<Pill x={1270} y={40} size={46} o={ease(f, wo - 30, wo - 14)} bg="white" ink={colors.ink} border={DARK}>PostgreSQL, no note</Pill>
			<Pill x={1270} y={502} size={50} s={popAt(f, no + 4)} bg={colors.bad}>✗ Exited (1)</Pill>
			<G x={850} y={594} o={ease(f, no + 14, no + 24)}>
				<rect x={-800} y={-38} width={1600} height={76} rx={16} fill="#1E2420" />
				<text textAnchor="middle" dominantBaseline="central" fontFamily={mono} fontSize={37} fill="#FF9D8F">Error: Database is uninitialized and superuser password is not specified.</text>
			</G>
		</Stage>
	);
};

/* ---------------- the tin ---------------- */

const RUN1 = 'docker run -d --name coopdb -e POSTGRES_PASSWORD=practice-only-123 \\\n>   -v coopdata:/var/lib/postgresql/data postgres:16-alpine';
const RUN2 = RUN1.replace('--name coopdb', '--name coopdb2');
const TABLE = (hot = 0) => [
	{t: ' id | name  | village'},
	{t: '----+-------+---------'},
	{t: hl('  1 | Amina | Kilima ', hot, '#9BE8A8')},
	{t: hl('  2 | Juma  | Mto    ', hot, '#9BE8A8')},
	{t: '(2 rows)'},
];
const HEIGHTS = [205, 205, 372, 352, 372, 300];
const BX = 620;
const TX = 1330;
const SLIPS = ['Amina · Kilima', 'Juma · Mto'];

const TinStory: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-05/TinStory', beat, beats);
	const at = (b: number, phrase: string) => (beat === b ? cue(phrase) : beat > b ? -999 : 1e9);
	const TH = lerp(HEIGHTS[Math.max(0, beat - 1)], HEIGHTS[beat], ease(f, 0, 12));
	const cy = TH + (640 - TH) / 2 + 12;
	const end = beats[beat].dur;

	// beat 0 and 1: the command
	const dashV = at(0, 'Dash V');
	const colon = at(0, 'colon');
	const nameAt = at(1, 'Coop data is');
	const right = at(1, 'The right side');
	// beat 2
	const make = at(2, 'and make');
	const am = at(2, 'Amina from');
	const ju = at(2, 'Juma from');
	const go = at(2, 'The rows go');
	// beat 3
	const rm = at(3, 'remove the');
	const ls = at(3, 'But docker');
	const still = at(3, 'still shows');
	// beat 4
	const start = at(4, 'Start a new');
	const same = at(4, 'with the same');
	const ask = at(4, 'Ask for');
	const there = at(4, 'are still there');
	const chg = at(4, 'The box changed');
	const stay = at(4, 'The data stayed');
	// beat 5
	const del = at(5, 'Docker volume R M');
	const dies = at(5, 'deletes the store');
	const sure = at(5, 'Only do it');

	const cut = RUN1.indexOf('-v');
	const vEnd = RUN1.indexOf(' postgres:16');
	const e0 = end - 22;
	let items: TermItem[] = [idle];
	let fs = 41;
	let lines = 6;
	const seg = (g: number, a: number, b: number, i: number, j: number) => Math.floor(lerp(i, j, Math.max(0, Math.min(1, (g - a) / (b - a)))));
	if (beat === 0) items = [{p: '$ ', cmd: RUN1, at: 4, enterAt: e0, typed: (g) => RUN1.slice(0, g < dashV - 4 ? seg(g, 6, dashV - 20, 0, cut) : g < e0 - 26 ? seg(g, dashV - 4, e0 - 26, cut, vEnd) : seg(g, e0 - 26, e0 - 8, vEnd, RUN1.length))}];
	if (beat === 1) {
		const [a, b] = RUN1.split('coopdata:' + PATH);
		items = [{p: '$ ', cmd: a, at: 0, enterAt: -10, typed: () => a}];
		const hv = f < right ? ease(f, nameAt, nameAt + 6) : 0;
		items[0].cmd = (<>{a}{hl('coopdata', hv)}:{hl(PATH, ease(f, right, right + 6))}{b}</>) as unknown as string;
	}
	if (beat === 2) {
		fs = 36;
		items = [
			ty('docker exec -it coopdb psql -U postgres', 4, make - 8),
			ty('CREATE TABLE farmers (id SERIAL PRIMARY KEY, name TEXT, village TEXT);', make, am - 8, {p: 'postgres=# ', out: [{t: 'CREATE TABLE'}]}),
			ty("INSERT INTO farmers (name, village)\npostgres-#   VALUES ('Amina', 'Kilima'), ('Juma', 'Mto');", am, go - 8, {p: 'postgres=# ', out: [{t: 'INSERT 0 2'}]}),
			ty('SELECT * FROM farmers;', go, go + 24, {p: 'postgres=# ', out: TABLE()}),
		];
		if (f < go + 30) lines = 5;
	}
	if (beat === 3) items = [ty('docker rm -f coopdb', rm - 6, rm + 26, {out: [{t: 'coopdb'}]}), ty('docker volume ls', ls, still - 4, {out: [{t: 'DRIVER    VOLUME NAME'}, {t: <>local{'     '}{hl('coopdata', ease(f, still + 4, still + 10))}</>}]})];
	if (beat === 4) {
		fs = 36;
		items = [ty(RUN2, 4, ask - 18), ty('docker exec -it coopdb2 psql -U postgres -c "SELECT * FROM farmers;"', ask - 6, ask + 30, {out: TABLE(ease(f, there, there + 8))})];
	}
	if (beat === 5) items = [ty('docker rm -f coopdb2', 2, 18, {out: [{t: 'coopdb2'}]}), ty('docker volume rm coopdata', del, dies - 2, {out: [{t: 'coopdata', c: OUT}]})];

	// the picture
	const wide = beat < 2 ? 1 : beat === 2 ? 1 - ease(f, 0, 12) : 0;
	const bw = lerp(500, 600, wide);
	const bh = lerp(186, 270, wide);
	const boxDrop = beat === 3 ? ease(f, rm + 28, rm + 76) : beat === 5 ? ease(f, 20, 52) : 0;
	const boxHere = beat < 3 || (beat === 3 && boxDrop < 1) || beat === 4 || (beat === 5 && boxDrop < 1);
	const born = beat === 0 ? popAt(f, 10) : beat === 4 ? popAt(f, start + 8) : 1;
	const BIN: [number, number] = beat === 5 ? [1050, cy + 30] : [170, cy + 24];
	const b = binDrop(boxDrop, [BX, cy], BIN);
	const isNew = beat === 4 || beat === 5;
	const tinS = beat === 0 ? popAt(f, dashV + 8) : 1;
	const tinDrop = ease(f, dies, dies + 54);
	const t = binDrop(tinDrop, [TX, cy], BIN);
	const ropeP = beat === 0 ? ease(f, colon, colon + 40) : beat === 4 ? ease(f, same, same + 24) : beat < 3 ? 1 : 0;
	const ropeO = beat === 3 ? 1 - ease(f, rm + 24, rm + 36) : beat === 5 ? 1 - ease(f, 14, 22) : 1;
	const flyP = (i: number) => (beat < 2 ? 0 : ease(f, go + i * 12, go + 40 + i * 12));
	const slip = (i: number, inside: boolean) => {
		if (beat < 2) return null;
		const p = flyP(i);
		const seen = popAt(f, i ? ju : am);
		if (inside !== p >= 1) return null;
		if (inside) return <Slip key={i} x={0} y={13 + i * 54} text={SLIPS[i]} w={272} hot={ease(f, there, there + 6)} o={1 - 0.6 * tinDrop} />;
		return <Slip key={i} x={lerp(BX, TX, p)} y={lerp(cy - 22 + i * 60, cy + 13 + i * 54, p) - Math.sin(p * Math.PI) * 20} text={SLIPS[i]} w={272} s={seen} />;
	};
	const glowT = beat === 1 ? ease(f, nameAt, nameAt + 8) * (1 - ease(f, right - 6, right)) : beat === 3 ? ease(f, still, still + 8) : beat === 4 ? ease(f, stay, stay + 8) : 0;
	const glowB = beat === 1 ? ease(f, right, right + 8) : beat === 4 ? ease(f, chg, chg + 8) * (1 - ease(f, stay - 6, stay)) : 0;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<Term w={1700} h={TH} items={items} f={f} fs={fs} lines={lines} />
			<Stage h={640}>
				{ropeP > 0 ? <Rope x1={BX + bw / 2 + 4} y1={cy + 30} x2={TX - 164} y2={cy + 30} p={ropeP} o={ropeO} flow={beat === 2 && f > go ? 1 : beat === 4 && f > ask ? 1 : 0} f={f} sag={beat < 2 ? 50 : 34} /> : null}
				{boxHere ? (
					<SteelBox x={b.x} y={b.y} w={bw} h={bh} s={b.s * born} r={b.r} o={b.o} open={1} light={boxDrop > 0 ? 'stop' : beat === 0 && f < e0 ? 'stop' : 'run'} f={f} color={boxDrop > 0 ? BOX.off : isNew ? BOX.purple : BOX.orange} name={isNew ? 'coopdb2' : 'coopdb'} size={44} glow={beat === 4 ? glowB : 0}>
						{beat < 2 || (beat === 2 && f < am - 6) ? (
							<G y={beat < 2 ? 26 : 20} o={beat === 0 ? ease(f, colon, colon + 14) : 1}>
								<rect x={-248} y={-40} width={496} height={80} rx={12} fill={glowB > 0.3 ? '#FCE9A8' : 'white'} stroke="#8C5E33" strokeWidth={5} />
								<text textAnchor="middle" dominantBaseline="central" fontFamily={mono} fontSize={35} fontWeight={800} fill={colors.ink}>{PATH}</text>
							</G>
						) : beat > 2 || f > go + 56 ? <text y={26} textAnchor="middle" dominantBaseline="central" fontSize={76}>🐘</text> : null}
					</SteelBox>
				) : null}
				{tinDrop < 1 ? <Tin x={t.x} y={t.y} s={t.s * tinS} r={t.r} o={t.o} name="coopdata" glow={glowT}>{[0, 1].map((i) => slip(i, true))}</Tin> : null}
				{[0, 1].map((i) => slip(i, false))}
				{beat === 0 || beat === 1 ? (
					<>
						<Pill x={TX} y={cy + 178} size={44} s={beat === 0 ? popAt(f, dashV + 20) : 1} bg="white" ink={colors.ink} border={DARK}>store room, outside the box</Pill>
						<Txt x={BX} y={cy + 178} size={42} o={beat === 1 ? ease(f, right + 10, right + 20) : 0}>inside the box</Txt>
					</>
				) : null}
				{beat === 3 ? <><Bin x={BIN[0]} y={BIN[1]} s={popAt(f, 4) * 1.1} open={binLid(boxDrop)} /><Txt x={BX} y={cy} size={52} color={colors.muted} o={ease(f, rm + 78, rm + 90)}>container removed</Txt><Verdict x={TX + 172} y={cy - 96} ok s={popAt(f, still + 6)} r={46} /></> : null}
				{beat === 4 ? <><Pill x={190} y={cy} size={44} s={popAt(f, chg)} bg={BOX.purple}>box changed</Pill><Pill x={1012} y={cy - 74} size={42} s={popAt(f, stay)} bg={colors.good}>data stayed</Pill><Verdict x={TX + 172} y={cy - 96} ok s={popAt(f, there)} r={46} /></> : null}
				{beat === 5 ? (
					<>
						<Bin x={BIN[0]} y={BIN[1]} s={popAt(f, 4) * 1.3} open={Math.max(binLid(boxDrop), binLid(tinDrop))} />
						<Emo x={BIN[0]} y={cy + 50} size={104} s={popAt(f, dies + 40) * (1 + 0.06 * Math.sin(f / 5))}>⚠️</Emo>
						<Pill x={1440} y={cy} size={52} s={popAt(f, dies + 56)} bg={colors.bad}>gone for good</Pill>
						<Emo x={150} y={cy + 60} size={170} s={popAt(f, sure - 8)}>👩🏾‍💻</Emo>
						<Bubble x={400} y={cy - 80} w={330} h={86} size={46} s={popAt(f, sure)} tail={[-130, 78]} text="Am I sure?" color={colors.bad} />
					</>
				) : null}
			</Stage>
			<EnterKey items={items} f={f} x={1450} y={TH - 80} size={62} />
		</div>
	);
};

/* ---------------- answer and quiz ---------------- */

const CommandAnswer: Visual = ({beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '9-05/CommandAnswer', 0, beats);
	const rows: [string, string, number, string][] = [
		['docker run -d', 'in the background', cue('Run it in'), DARK],
		['--name marketdb', 'its name', cue('Give it the name'), BOX.orange],
		['-e POSTGRES_PASSWORD=practice-only-456', 'delivery note', cue('Then the delivery'), '#A67C00'],
		['-v marketdata:/var/lib/postgresql/data', 'store room : place inside', cue('Then the store'), BOX.teal],
		['postgres:16-alpine', 'the image', cue('Last, the image'), '#1B5E93'],
	];
	const H = 116;
	return (
		<div style={{position: 'relative', width: 1700, height: 640}}>
			<div style={{position: 'absolute', left: 0, top: 10, width: 1130, height: 5 * H + 28, background: '#1E2420', borderRadius: 22}} />
			{rows.map(([t, m, a, c], i) => {
				const n = Math.floor(ease(f, a - 4, a + 26) * t.length);
				const now = f > a - 4 && (i === 4 || f < rows[i + 1][2] - 4);
				return (
					<React.Fragment key={t}>
						<div style={{position: 'absolute', left: 14, top: 24 + i * H, width: 1102, height: H - 8, borderRadius: 14, background: now ? '#33413A' : 'transparent', fontFamily: mono, fontSize: 45, whiteSpace: 'pre', color: '#E8EDE9', display: 'flex', alignItems: 'center'}}>
							<span style={{color: '#7FD18B', marginLeft: 12}}>{i ? '>   ' : '$ '}</span>
							{t.slice(0, n)}
							{i < 4 && n >= t.length ? <span style={{color: '#8FA39A'}}> \</span> : null}
						</div>
						<Stage h={640}>
							<path d={`M1134 ${24 + i * H + (H - 8) / 2} h44`} stroke={c} strokeWidth={9} strokeLinecap="round" opacity={ease(f, a + 10, a + 20)} />
						</Stage>
						<Abs x={1190} y={24 + i * H + 20} o={ease(f, a + 10, a + 20)}>
							<div style={{background: c, color: 'white', fontSize: i === 3 ? 40 : 44, fontWeight: 800, borderRadius: 18, padding: '6px 22px', whiteSpace: 'nowrap', lineHeight: '56px'}}>{m}</div>
						</Abs>
					</React.Fragment>
				);
			})}
		</div>
	);
};

const QuizTin: Visual = ({beatFrame: f, beats}) => {
	const rv = quizReveal(lessonJson, beats[0].dur);
	const r = ease(f, rv, rv + 12);
	return (
		<Stage w={1700} h={240}>
			<SteelBox x={230} y={134} w={320} h={160} o={0.55} color={BOX.off} light="stop" name="coopdb" size={44} />
			<path d="M80 60 L380 210 M380 60 L80 210" stroke={colors.bad} strokeWidth={14} strokeLinecap="round" />
			<Txt x={500} y={134} size={80}>→</Txt>
			<Rope x1={960} y1={150} x2={1156} y2={150} sag={26} flow={r} f={f} />
			<SteelBox x={780} y={134} w={350} h={160} color={BOX.purple} light="run" f={f} name="coopdb2" size={44} />
			<Tin x={1310} y={122} s={0.94} name="coopdata" glow={r * (0.65 + 0.35 * Math.sin(f / 6))}>
				{r < 0.5 ? <text y={40} textAnchor="middle" dominantBaseline="central" fontSize={80} fontWeight={800} fill={colors.muted}>?</text> : SLIPS.map((t, i) => <Slip key={t} x={0} y={13 + i * 54} text={t} w={272} hot={1} />)}
			</Tin>
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {BoxAndStore, LostData, DeliveryNote, TinStory, CommandAnswer, QuizTin};
