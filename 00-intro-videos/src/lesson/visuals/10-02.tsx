import React from 'react';
import {colors, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Emo, GREEN_SOFT, RED_SOFT, Stage, Txt, Verdict, ez} from './2-01';
import {HAND, PEN} from './3-01';
import {cueClock, hookCue, lerp} from './6-01';
import {G, Pill, popAt, quizAnswerAt} from './7-01';
import {Basket, FlowLine, PhotoCard} from './10-03';
import lessonJson from '../../lessons/10-02.json';

/* ==================================================================== */
/* Exported: <JobCard>, <JobBaskets> (WRITE THE RULE | LEARN FROM         */
/* EXAMPLES), <RuleCard>. Everything is SVG.                             */
/* ==================================================================== */

export const RuleCard: React.FC<{x: number; y: number; s?: number; glow?: number}> = ({x, y, s = 1, glow = 0}) => (
	<G x={x} y={y} s={s}>
		{glow > 0 ? <rect x={-226} y={-132} width={452} height={264} rx={26} fill="#F2B705" opacity={0.4 * glow} /> : null}
		<rect x={-205} y={-112} width={410} height={224} rx={12} fill="#FFFDF4" stroke="#C9B787" strokeWidth={6} />
		<path d="M-205 -48 H205" stroke="#E39A9A" strokeWidth={4} />
		<Txt x={0} y={-78} size={42}>RULE</Txt>
		<Txt x={0} y={-6} size={54} fill={PEN} ff={HAND}>Plant when</Txt>
		<Txt x={0} y={62} size={54} fill={PEN} ff={HAND}>3 days of rain</Txt>
	</G>
);

/* ---------------- hook ---------------- */

const FarmersHook: Visual = ({beatFrame: f, beats}) => {
	const cue = hookCue(lessonJson, beats[0].dur);
	const how = cue('Both are');
	return (
		<Stage w={760} h={460}>
			<rect x={4} y={4} width={364} height={452} rx={34} fill="#E3EFD9" />
			<rect x={392} y={4} width={364} height={452} rx={34} fill="#CBE3F2" />
			<Emo x={130} y={310} size={230 * popAt(f, 4)}>👨🏾‍🌾</Emo>
			<Emo x={630} y={310} size={230 * popAt(f, 10)}>👵🏾</Emo>
			<RuleCard x={210} y={110} s={0.68 * popAt(f, cue('One has'))} />
			<G x={530} y={100} s={popAt(f, cue('The other'))}>
				<Emo x={-50 + Math.sin(f / 20) * 12} y={0} size={110}>☁️</Emo>
				<Emo x={90 - Math.sin(f / 16) * 10} y={36} size={76}>🐜</Emo>
			</G>
			<G x={380} y={270} s={popAt(f, how) * (1 + 0.05 * Math.sin(f / 6))}>
				<circle r={76} fill="#6A4C93" stroke="white" strokeWidth={8} />
				<Txt x={0} y={4} size={108} fill="white">?</Txt>
			</G>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* TwoFarmers: the rule farmer | the learning farmer | the names          */
/* ------------------------------------------------------------------ */

const TwoFarmers: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-02/TwoFarmers', beat, beats);
	const dimL = beat === 1 ? 0.35 : 1;
	const dimR = beat === 0 ? 0.35 : 1;
	// left
	const rain0 = beat === 0 ? cue('three days') : -100;
	const plant = beat === 0 ? cue('Anybody') : -100;
	const cardAt = beat === 0 ? cue('has a rule') : -100;
	// right
	const watch = beat === 1 ? cue('She watches') : -100;
	const found = beat === 1 ? cue('her head found') : -100;
	const season = beat === 0 ? 0 : beat === 1 ? Math.max(0, Math.min(20, Math.floor(((f - watch) / (found - watch)) * 20) + 1)) : 20;
	const flip = beat === 1 && f > watch && f < found ? (((f - watch) / (found - watch)) * 20) % 1 : 1;
	const signs = beat === 1 ? [cue('clouds'), cue('the wind'), cue('ants')] : beat === 2 ? [-100, -100, -100] : [1e6, 1e6, 1e6];
	// names
	const nA = beat === 2 ? cue('an algorithm') : 1e6;
	const nR = beat === 2 ? cue('A person wrote') : 1e6;
	const nM = beat === 2 ? cue('a model') : 1e6;
	const nF = beat === 2 ? cue('The rules were') : 1e6;
	const nC = beat === 2 ? cue('Computers can') : 1e6;
	const nAI = beat === 2 ? cue('is what we') : 1e6;
	const h = 400;
	return (
		<Stage>
			<g opacity={dimL}>
				<rect x={10} y={0} width={820} height={h} rx={36} fill="#E3EFD9" stroke={beat === 0 || (beat === 2 && f >= nA && f < nM) ? topic.accent : 'none'} strokeWidth={8} />
				<Emo x={150} y={270} size={240}>👨🏾‍🌾</Emo>
				<RuleCard x={beat === 0 ? lerp(330, 550, Math.min(1, popAt(f, cardAt))) : 550} y={128} s={popAt(f, cardAt)} glow={beat === 0 ? ez(f, cue('Plant when'), cue('Plant when') + 8) * (1 - ez(f, plant, plant + 10)) : 0} />
				{[0, 1, 2].map((i) => {
					const p = popAt(f, rain0 + i * 14);
					return (
						<g key={i} transform={`translate(${356 + i * 104} 322)`}>
							<rect x={-46} y={-54} width={92} height={112} rx={16} fill="white" stroke={p > 0 ? BLUE : '#C9CFDD'} strokeWidth={5} strokeDasharray={p > 0 ? undefined : '10 8'} />
							<G x={0} y={-14} s={p}><Emo x={0} y={0} size={60}>🌧️</Emo></G>
							<Txt x={0} y={38} size={32} fill={p > 0 ? BLUE : '#B7B3C2'}>{i + 1}</Txt>
						</g>
					);
				})}
				<G x={722} y={322} s={popAt(f, plant)}>
					<rect x={-90} y={-56} width={180} height={112} rx={20} fill={GREEN_SOFT} stroke={colors.good} strokeWidth={6} />
					<Txt x={0} y={2} size={46} fill={colors.good}>Plant ✓</Txt>
				</G>
			</g>
			<g opacity={dimR}>
				<rect x={870} y={0} width={820} height={h} rx={36} fill="#CBE3F2" stroke={beat === 1 || (beat === 2 && f >= nM) ? topic.accent : 'none'} strokeWidth={8} />
				<Emo x={1010} y={270} size={240}>👵🏾</Emo>
				{['☁️', '🌬️', '🐜'].map((e, i) => (
					<G key={e} x={1200 + i * 0} y={78 + i * 116} s={popAt(f, signs[i])}><Emo x={Math.sin(f / 14 + i) * 10} y={0} size={96}>{e}</Emo></G>
				))}
				<G x={1480} y={206} s={beat === 0 ? 0 : beat === 1 ? popAt(f, 6) : 1}>
					<rect x={-150} y={-130} width={300} height={300} rx={22} fill="#D9D3C6" />
					<rect x={-150} y={-140} width={300} height={300} rx={22} fill="white" stroke={colors.ink} strokeWidth={6} />
					<g transform={`translate(0 -76) scale(1 ${0.25 + 0.75 * flip}) translate(0 76)`}>
						<Txt x={0} y={46} size={150} fill={BLUE}>{season || 1}</Txt>
					</g>
					<path d="M-150 -118 Q-150 -140 -128 -140 H128 Q150 -140 150 -118 V-72 H-150 Z" fill={colors.bad} />
					<Txt x={0} y={-104} size={42} fill="white">Season</Txt>
					{[-80, 80].map((x) => <rect key={x} x={x - 8} y={-162} width={16} height={42} rx={8} fill={colors.ink} />)}
				</G>
				{beat > 0 ? <G x={1090} y={90} s={popAt(f, beat === 1 ? found : -100) * (1 + 0.05 * Math.sin(f / 5))}><circle r={62} fill="#F2B705" opacity={0.4} /><Emo x={0} y={0} size={96}>💡</Emo></G> : null}
			</g>
			{beat === 0 ? <Pill x={420} y={500} s={popAt(f, cue('It is an'))} size={64}>An algorithm</Pill> : null}
			{beat === 0 ? null : beat === 1 ? <Pill x={1280} y={500} s={popAt(f, found)} size={58}>She found the pattern</Pill> : (
				<>
					<Pill x={420} y={466} s={popAt(f, nA)} size={64}>Algorithm</Pill>
					<Txt x={420} y={556} size={46} o={ez(f, nR, nR + 10)}>✏️ a person wrote the rules</Txt>
					<Pill x={1300} y={466} s={popAt(f, nM)} size={64}>{f >= nAI ? 'Learned model = AI' : 'Learned model'}</Pill>
					<Txt x={1300} y={556} size={46} o={ez(f, nF, nF + 10)}>🖼️ rules found from examples</Txt>
					<G x={850} y={500} s={popAt(f, nC)}>
						<circle r={78} fill="white" stroke={topic.accent} strokeWidth={8} />
						<Emo x={0} y={0} size={96}>💻</Emo>
					</G>
				</>
			)}
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* CompareTable: a rule | a learned model, row by row                    */
/* ------------------------------------------------------------------ */

const CompareTable: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-02/CompareTable', beat, beats);
	const L = beat === 0 ? [cue('exact'), cue('cheap'), cue('anyone')] : [-100, -100, -100];
	const R = beat === 1 ? [cue('we learn from'), cue('The model'), cue('it can be')] : [1e6, 1e6, 1e6];
	const leaf = beat === 1 ? cue('Is this leaf') : 1e6;
	const hard = beat === 1 ? cue('Spots, colours') : 1e6;
	const left = ['Same answer every time', 'Cheap', 'You can read it and check'];
	const right = ['Needs many examples', 'A guess, can be wrong', 'Hard to see why'];
	const k = Math.max(0, Math.floor((f - hard) / 16));
	const showLeaf = beat === 1 && f >= leaf && f < R[0] + 2;
	const Row: React.FC<{x: number; i: number; text: string; at: number; ok: boolean}> = ({x, i, text, at, ok}) => (
		<G x={x} y={190 + i * 128} s={popAt(f, at)}>
			<rect x={-390} y={-52} width={780} height={104} rx={24} fill={ok ? GREEN_SOFT : '#FBF1DC'} stroke={ok ? colors.good : '#E09F1F'} strokeWidth={5} />
			{ok ? <Verdict x={-332} y={0} ok r={30} /> : <G x={-332} y={0}><circle r={32} fill="#E09F1F" /><Txt x={0} y={2} size={46} fill="white">!</Txt></G>}
			<Txt x={-276} y={2} size={50} anchor="start">{text}</Txt>
		</G>
	);
	return (
		<Stage>
			{[430, 1270].map((x, i) => (
				<g key={x} opacity={i === 0 || beat === 1 ? 1 : 0.35}>
					<rect x={x - 410} y={10} width={820} height={530} rx={36} fill="white" opacity={0.6} stroke={topic.accent} strokeWidth={5} />
					<path d={`M${x - 410} 110 V46 Q${x - 410} 10 ${x - 374} 10 H${x + 374} Q${x + 410} 10 ${x + 410} 46 V110 Z`} fill={topic.accent} />
					<Txt x={x} y={62} size={58} fill="white">{i ? '🖼️ A learned model' : '📜 A written rule'}</Txt>
				</g>
			))}
			{left.map((t, i) => <Row key={t} x={430} i={i} text={t} at={L[i]} ok />)}
			{right.map((t, i) => <Row key={t} x={1270} i={i} text={t} at={R[i]} ok={false} />)}
			{showLeaf ? (
				<g opacity={1 - ez(f, R[0] - 8, R[0] + 2)}>
					{f < hard ? (
						<PhotoCard x={1080} y={320} s={1.9 * popAt(f, leaf)} item="sick" seed={3} />
					) : (
						[0, 1, 2, 3, 4, 5].map((i) => <PhotoCard key={i} x={960 + (i % 3) * 140} y={226 + Math.floor(i / 3) * 190} s={0.9 * popAt(f, hard + i * 5)} item={i % 3 === 1 ? 'healthy' : 'sick'} seed={i + Math.floor(k / 2)} r={(i % 3) * 5 - 5} />)
					)}
					<Txt x={1485} y={250} size={56}>Is it sick?</Txt>
					<G x={1485} y={390} s={popAt(f, hard)}>
						<Txt x={0} y={-24} size={48} fill={colors.bad}>No simple</Txt>
						<Txt x={0} y={34} size={48} fill={colors.bad}>rule</Txt>
					</G>
				</g>
			) : null}
			<Txt x={beat ? 1270 : 430} y={590} size={48} fill={topic.accent} o={ez(f, beat ? R[2] : L[2], (beat ? R[2] : L[2]) + 10)}>{beat ? 'For rules too hard to write' : 'Exact, cheap, easy to check'}</Txt>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* GoldenRule: do we know the rule? yes / no                            */
/* ------------------------------------------------------------------ */

const GoldenRule: Visual = ({beat, beatFrame: f, beats}) => {
	const topic = useTopic();
	const cue = cueClock(lessonJson, '10-02/GoldenRule', beat, beats);
	const q = cue('do we already');
	const yes = cue('If you know');
	const wr = cue('write the rule.');
	const no = cue('Learn from');
	const hard = cue('the rule is too');
	return (
		<Stage>
			<G x={850} y={82} s={popAt(f, Math.min(6, q))}>
				<rect x={-520} y={-76} width={1040} height={152} rx={76} fill={topic.accent} />
				<Txt x={0} y={3} size={70} fill="white">{f >= q ? 'Do we already know the rule?' : 'Always ask first…'}</Txt>
			</G>
			{f >= yes ? <path d={`M600 164 V${lerp(164, 300, ez(f, yes, yes + 14))}`} stroke={colors.good} strokeWidth={14} strokeLinecap="round" /> : null}
			<Pill x={600} y={232} s={popAt(f, yes + 4)} size={50} bg={colors.good}>YES</Pill>
			<G x={600} y={446} s={popAt(f, wr)}>
				<rect x={-560} y={-140} width={1060} height={280} rx={40} fill={GREEN_SOFT} stroke={colors.good} strokeWidth={9} />
				<Txt x={-500} y={-52} size={66} anchor="start">If you know the rule,</Txt>
				<Txt x={-500} y={44} size={84} anchor="start" fill={colors.good}>write the rule.</Txt>
				<Verdict x={390} y={40} ok s={popAt(f, wr + 8)} r={62} />
			</G>
			{f >= no ? <path d={`M1376 82 H1390 V${lerp(82, 330, ez(f, no, no + 14))}`} fill="none" stroke="#E09F1F" strokeLinejoin="round" strokeWidth={14} strokeLinecap="round" /> : null}
			<Pill x={1390} y={232} s={popAt(f, no + 4)} size={50} bg="#E09F1F">NO</Pill>
			<G x={1410} y={446} s={popAt(f, no + 8) * 0.999}>
				<rect x={-270} y={-116} width={540} height={232} rx={36} fill="white" stroke="#E09F1F" strokeWidth={7} />
				<Txt x={0} y={-34} size={48}>Learn from examples</Txt>
				<Txt x={0} y={40} size={42} fill={colors.muted} o={ez(f, hard, hard + 10)}>rule too hard to write</Txt>
			</G>
		</Stage>
	);
};

/* ------------------------------------------------------------------ */
/* Jobs and the two baskets                                             */
/* ------------------------------------------------------------------ */

type Job = 'fee' | 'leaf' | 'word' | 'share' | 'voice';
const JOBS: Record<Job, {text: string; rule: boolean}> = {
	fee: {text: 'Work out a fee', rule: true},
	leaf: {text: 'Sick leaf photo', rule: false},
	word: {text: 'Next word', rule: false},
	share: {text: 'Share 50 bags', rule: true},
	voice: {text: 'Voice note', rule: false},
};

/** 340 x 250, centred. */
export const JobCard: React.FC<{job: Job; x: number; y: number; s?: number; f?: number}> = ({job, x, y, s = 1, f = 0}) => {
	const topic = useTopic();
	return (
		<G x={x} y={y} s={s}>
			<rect x={-170} y={-125} width={340} height={250} rx={28} fill="white" stroke={topic.accent} strokeWidth={6} />
			{job === 'fee' ? <><Emo x={-78} y={-34} size={96}>💵</Emo><Txt x={62} y={-32} size={78} fill={BLUE}>3%</Txt></> : null}
			{job === 'leaf' ? <PhotoCard x={0} y={-36} s={0.86} item="sick" seed={3} /> : null}
			{job === 'word' ? (
				<>
					<rect x={-140} y={-100} width={280} height={64} rx={18} fill="#D9F2DF" />
					<Txt x={0} y={-67} size={36} w={600}>See you …</Txt>
					<rect x={-80} y={-22} width={160} height={56} rx={14} fill={topic.accent} />
					<Txt x={0} y={7} size={36} fill="white">later</Txt>
				</>
			) : null}
			{job === 'share' ? <><Emo x={-94} y={-34} size={84}>🌽</Emo><path d="M-34 -34 H22 M4 -52 L24 -34 L4 -16" stroke={topic.accent} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /><Emo x={90} y={-34} size={92}>👥</Emo></> : null}
			{job === 'voice' ? (
				<>
					<Emo x={-100} y={-34} size={84}>🎤</Emo>
					{Array.from({length: 9}, (_, i) => {
						const h = 18 + 34 * Math.abs(Math.sin(i * 1.3 + f / 7));
						return <rect key={i} x={-40 + i * 20} y={-34 - h} width={11} height={h * 2} rx={5} fill={topic.accent} />;
					})}
				</>
			) : null}
			<Txt x={0} y={84} size={42}>{JOBS[job].text}</Txt>
		</G>
	);
};

export const JobBaskets: React.FC<{glow?: [number, number]; inside?: [React.ReactNode, React.ReactNode]}> = ({glow = [0, 0], inside = [null, null]}) => (
	<>
		<Basket x={430} y={520} w={680} label="WRITE THE RULE" color={colors.good} glow={glow[0]} labelSize={50}>{inside[0]}</Basket>
		<Basket x={1270} y={520} w={680} label="LEARN FROM EXAMPLES" color="#B5651D" glow={glow[1]} labelSize={50}>{inside[1]}</Basket>
	</>
);

const slotOf = (jobs: Job[], i: number): [number, number] => {
	const same = jobs.map((j, k) => ({j, k})).filter((q) => JOBS[q.j].rule === JOBS[jobs[i]].rule);
	const p = same.findIndex((q) => q.k === i);
	const w = 300;
	return [(JOBS[jobs[i]].rule ? 430 : 1270) + (p - (same.length - 1) / 2) * w, 374];
};

const DropJobs: React.FC<{jobs: Job[]; beat: number; f: number; drop: number; note?: React.ReactNode}> = ({jobs, beat, f, drop, note}) => {
	const rule = JOBS[jobs[beat]].rule;
	const glow = ez(f, drop, drop + 20) * (0.7 + 0.3 * Math.sin(f / 6));
	const cards = (side: boolean) =>
		jobs.map((j, i) => {
			if (JOBS[j].rule !== side || i > beat) return null;
			const t = i < beat ? 1 : ez(f, drop, drop + 22);
			if (t < 0.5) return null;
			const [sx, sy] = slotOf(jobs, i);
			const bx = side ? 430 : 1270;
			return <JobCard key={j} job={j} f={f} x={lerp(850, sx, t) - bx} y={lerp(130, sy, t) - 520} s={lerp(1.05, 0.84, t)} />;
		});
	const t = ez(f, drop, drop + 22);
	const [sx, sy] = slotOf(jobs, beat);
	return (
		<Stage>
			<JobBaskets glow={rule ? [glow, 0] : [0, glow]} inside={[cards(true), cards(false)]} />
			{t < 0.5 ? <JobCard job={jobs[beat]} f={f} x={lerp(850, sx, t)} y={lerp(130, sy, t)} s={lerp(1.05, 0.84, t) * popAt(f, 0)} /> : null}
			{note}
		</Stage>
	);
};

const SortJobs: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '10-02/SortJobs', beat, beats);
	const drop = [cue('Write the rule'), cue('Learn from'), cue('Learn from')][beat];
	const n = [cue('amount times'), 1e6, cue('Your phone')][beat];
	return (
		<DropJobs jobs={['fee', 'leaf', 'word']} beat={beat} f={f} drop={drop} note={
			beat === 0 ? <Pill x={850} y={150} s={popAt(f, n)} size={56} bg="white" ink={BLUE} border={BLUE}>amount × 3 ÷ 100</Pill>
				: beat === 2 ? <Pill x={850} y={150} s={popAt(f, n)} size={50} bg="white" ink="#B5651D" border="#B5651D">learned from millions of messages</Pill> : null
		} />
	);
};

const TryAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const cue = cueClock(lessonJson, '10-02/TryAnswer', beat, beats);
	const drop = [cue('write the rule'), cue('learn from')][beat];
	const n = [cue('Bags divided'), cue('Every voice')][beat];
	return (
		<DropJobs jobs={['share', 'voice']} beat={beat} f={f} drop={drop} note={
			<Pill x={850} y={130} s={popAt(f, n)} size={50} bg="white" ink={beat ? '#B5651D' : BLUE} border={beat ? '#B5651D' : BLUE}>{beat ? 'every voice is different' : 'bags ÷ members, and what is left over'}</Pill>
		} />
	);
};

/* ---------------- try and quiz pictures ---------------- */

const TryJobs: Visual = ({beatFrame: f}) => (
	<Stage w={1000} h={300}>
		<g transform="scale(0.5)">
			<Basket x={430} y={500} w={680} label="WRITE THE RULE" color={colors.good} labelSize={58} />
			<Basket x={1370} y={500} w={720} label="LEARN FROM EXAMPLES" color="#B5651D" labelSize={58} />
			<JobCard job="share" x={900 + Math.sin(f / 22) * 330 - 230} y={160 + Math.sin(f / 9) * 14} s={1.2 * popAt(f, 20)} f={f} />
			<JobCard job="voice" x={900 + Math.sin(f / 22) * 330 + 230} y={160 + Math.cos(f / 9) * 14} s={1.2 * popAt(f, 28)} f={f} />
		</g>
	</Stage>
);

const PaidLate: Visual = ({beatFrame: f, beats}) => {
	const ans = quizAnswerAt(lessonJson, beats[0].dur);
	const day = (x: number, top: string, n: string, c: string, at: number) => (
		<G x={x} y={118} s={popAt(f, at)}>
			<rect x={-120} y={-104} width={240} height={208} rx={22} fill="white" stroke={c} strokeWidth={6} />
			<path d="M-120 -48 V-82 Q-120 -104 -98 -104 H98 Q120 -104 120 -82 V-48 Z" fill={c} />
			<Txt x={0} y={-74} size={38} fill="white">{top}</Txt>
			<Txt x={0} y={26} size={76} fill={BLUE}>{n}</Txt>
			<Txt x={0} y={80} size={34} fill={colors.muted}>May</Txt>
		</G>
	);
	return (
		<Stage w={1700} h={240}>
			{day(420, 'Due', '10', '#6A4C93', 14)}
			{day(820, 'Paid', '14', '#B5651D', 22)}
			<FlowLine a={[560, 122]} b={[680, 122]} p={ez(f, 30, 42)} />
			{f < ans ? <Txt x={1160} y={122} size={64}>Late?</Txt> : (
				<G x={1280} y={122} s={popAt(f, ans)}>
					<rect x={-280} y={-80} width={560} height={160} rx={28} fill={RED_SOFT} stroke={colors.bad} strokeWidth={6} />
					<Txt x={0} y={-30} size={46}>14 is after 10</Txt>
					<Txt x={0} y={36} size={58} fill={colors.bad}>LATE</Txt>
				</G>
			)}
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {FarmersHook, TwoFarmers, CompareTable, GoldenRule, SortJobs, TryAnswer, TryJobs, PaidLate};
