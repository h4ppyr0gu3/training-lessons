import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, BROWN, Keycap, Mark, Pointer, Ripple, YELLOW, clamp, narr, press, typed} from './1-09';

/* 1.10 Capitals and searching */

/** A name with a visible box for a hidden trailing space. */
export const NameText: React.FC<{name: string; size?: number}> = ({name, size = 44}) => {
	const trail = name.endsWith(' ');
	return (
		<span style={{fontFamily: mono, whiteSpace: 'pre'}}>
			{trail ? name.trimEnd() : name}
			{trail ? (
				<span
					style={{
						display: 'inline-block',
						width: size * 0.5,
						height: size * 0.7,
						marginLeft: 4,
						border: `3px dashed ${colors.bad}`,
						borderRadius: 4,
						verticalAlign: 'middle',
						boxSizing: 'border-box',
					}}
				/>
			) : null}
		</span>
	);
};

/* ------------------------------------------------------------------ */
/* BigSmall: beat 0 "A ≠ a" with goat and sheep.                       */
/* beat 1: passwords (capitals matter) vs email (usually don't).        */
/* ------------------------------------------------------------------ */

export const BigSmall: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const T = narr(beats[beat].dur);
	if (beat === 0) {
		const a = pop(beatFrame, fps, T(0.02));
		const b = pop(beatFrame, fps, T(0.18));
		const ne = pop(beatFrame, fps, T(0.4));
		const animals = appear(beatFrame, T(0.55));
		const letter = (l: string, s: number) => (
			<div
				style={{
					width: 260,
					height: 300,
					background: 'white',
					border: `6px solid ${colors.line}`,
					borderRadius: 34,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					fontFamily: mono,
					fontSize: 230,
					fontWeight: 700,
					color: BROWN,
					transform: `scale(${s})`,
				}}
			>
				{l}
			</div>
		);
		return (
			<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 60, height: '100%'}}>
				{letter('A', a)}
				<div style={{fontSize: 200, fontWeight: 800, color: colors.bad, transform: `scale(${ne})`}}>≠</div>
				{letter('a', b)}
				<div
					style={{
						marginLeft: 70,
						display: 'flex',
						alignItems: 'center',
						gap: 26,
						opacity: animals,
						transform: `translateX(${(1 - animals) * 60}px)`,
						background: 'white',
						borderRadius: 34,
						padding: '30px 40px',
						border: `5px solid ${colors.line}`,
					}}
				>
					<div style={{textAlign: 'center'}}>
						<div style={{fontSize: 150}}>🐐</div>
						<div style={{fontSize: 38, fontWeight: 700}}>goat</div>
					</div>
					<div style={{fontSize: 110, fontWeight: 800, color: colors.bad}}>≠</div>
					<div style={{textAlign: 'center'}}>
						<div style={{fontSize: 150}}>🐑</div>
						<div style={{fontSize: 38, fontWeight: 700}}>sheep</div>
					</div>
				</div>
			</div>
		);
	}

	// beat 1: passwords then email
	const pw = (txt: string, at: number, good: boolean, y: number) => {
		const shown = typed(txt, beatFrame, at, 3);
		const doneAt = at + txt.length * 3 + 8;
		const done = beatFrame >= doneAt;
		const shake = !good && done ? Math.sin((beatFrame - doneAt) * 1.6) * interpolate(beatFrame, [doneAt, doneAt + 20], [14, 0], clamp) : 0;
		return (
			<div style={{position: 'absolute', left: 0, top: y, display: 'flex', alignItems: 'center', gap: 26, opacity: appear(beatFrame, at - 10)}}>
				<div
					style={{
						width: 420,
						height: 100,
						background: 'white',
						border: `5px solid ${done ? (good ? colors.good : colors.bad) : colors.line}`,
						borderRadius: 18,
						display: 'flex',
						alignItems: 'center',
						paddingLeft: 26,
						fontFamily: mono,
						fontSize: 60,
						boxSizing: 'border-box',
					}}
				>
					<span style={{background: shown.length > 0 ? `rgba(246,195,67,${appear(beatFrame, T(0.22))})` : undefined, borderRadius: 6}}>
						{shown.slice(0, 1)}
					</span>
					{shown.slice(1)}
				</div>
				<div style={{fontSize: 100, transform: `translateX(${shake}px)`}}>{done && good ? '🔓' : '🔒'}</div>
				<Mark good={good} frame={beatFrame} at={doneAt} size={72} />
			</div>
		);
	};
	const emailAt = T(0.55);
	const fly = spring({frame: beatFrame - T(0.68), fps, config: {damping: 16}});
	const env = pop(beatFrame, fps, T(0.72));
	const email = (txt: string, y: number) => (
		<div style={{position: 'absolute', left: 0, top: y, fontFamily: mono, fontSize: 46, background: 'white', border: `4px solid ${colors.line}`, borderRadius: 16, padding: '14px 22px'}}>
			<span style={{background: 'rgba(246,195,67,0.8)', borderRadius: 6}}>{txt[0]}</span>
			{txt.slice(1)}
		</div>
	);
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: 780}}>
				<div style={{fontSize: 46, fontWeight: 800, marginBottom: 20}}>🔑 Passwords</div>
				<div style={{position: 'relative', height: 300}}>
					{pw('Market5', T(0.08), true, 20)}
					{pw('market5', T(0.25), false, 170)}
				</div>
				<div style={{fontSize: 44, fontWeight: 800, color: colors.bad, opacity: appear(beatFrame, T(0.42))}}>Capitals matter: YES</div>
			</div>
			<div style={{position: 'absolute', left: 860, top: 0, width: 6, height: 560, background: colors.line}} />
			<div style={{position: 'absolute', left: 920, top: 0, width: 780, opacity: appear(beatFrame, emailAt - 10)}}>
				<div style={{fontSize: 46, fontWeight: 800, marginBottom: 20}}>✉️ Email address</div>
				<div style={{position: 'relative', height: 300}}>
					{email('Amina@example.com', 20)}
					{email('amina@example.com', 170)}
					{[45, 195].map((y, i) => (
						<svg key={i} width={300} height={300} style={{position: 'absolute', left: 500, top: 0, overflow: 'visible'}}>
							<path
								d={`M 0 ${y} C 80 ${y}, 80 150, ${60 + 100 * fly} 150`}
								stroke={colors.good}
								strokeWidth={6}
								fill="none"
								opacity={fly}
								strokeDasharray="12 8"
							/>
						</svg>
					))}
					<div style={{position: 'absolute', left: 640, top: 90, fontSize: 110, transform: `scale(${env})`}}>📩</div>
				</div>
				<div style={{fontSize: 44, fontWeight: 800, color: colors.good, opacity: appear(beatFrame, T(0.72))}}>Capitals matter: usually NO</div>
				<div style={{fontSize: 40, fontWeight: 700, marginTop: 14, opacity: appear(beatFrame, T(0.88))}}>
					Still, type <span style={{fontFamily: mono, color: BROWN}}>small letters</span> ✓
				</div>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* WriterFind: Writer page with names, Find bar, Find All, Match Case. */
/* ------------------------------------------------------------------ */

const NAMES = ['John', 'JOHN', 'john ', 'Joan', 'Mary', 'josephine', 'Peter'];

export const WriterFind: Visual = ({beat, beatFrame, beats}) => {
	const topic = useTopic();
	const T = narr(beats[beat].dur);
	const keysAt = T(0.04);
	const barA = appear(beatFrame, T(0.12), 10);
	const typeAt = T(0.2);
	const find1 = T(0.38);
	const tick = T(0.68);
	const find2 = T(0.84);
	const query = typed('john', beatFrame, typeAt, 5);
	const matchCase = beatFrame >= tick;
	const hits = (n: string) => {
		if (beatFrame >= find2) return n.trimEnd() === 'john';
		if (beatFrame >= find1 && beatFrame < tick + 4) return n.trimEnd().toLowerCase() === 'john';
		if (beatFrame >= tick + 4 && beatFrame < find2) return false;
		return false;
	};
	const count = beatFrame >= find2 ? 1 : beatFrame >= find1 && beatFrame < tick + 4 ? 3 : null;

	// pointer path: rest → Find All → Match Case → Find All
	const P = {rest: [900, 420], findAll: [470, 556], match: [672, 556]};
	const path: [number, number[]][] = [
		[0, P.rest],
		[find1 - 14, P.findAll],
		[tick - 20, P.findAll],
		[tick - 2, P.match],
		[find2 - 18, P.match],
		[find2 - 2, P.findAll],
	];
	const px = interpolate(beatFrame, path.map((p) => p[0]), path.map((p) => p[1][0]), clamp);
	const py = interpolate(beatFrame, path.map((p) => p[0]), path.map((p) => p[1][1]), clamp);

	const winW = 1180;
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			<div
				style={{
					position: 'absolute',
					left: 0,
					top: 0,
					width: winW,
					height: 610,
					background: '#E9E6DF',
					borderRadius: 16,
					overflow: 'hidden',
					border: `3px solid ${colors.line}`,
				}}
			>
				<div style={{height: 50, background: '#2F3B35', color: '#E6ECE8', fontSize: 26, display: 'flex', alignItems: 'center', padding: '0 20px', gap: 14}}>
					<span style={{color: '#7FB8FF', fontSize: 30}}>▤</span> names.odt – LibreOffice Writer
				</div>
				{/* page */}
				<div style={{position: 'absolute', left: 170, top: 70, width: 780, height: 450, background: 'white', boxShadow: '0 4px 10px rgba(0,0,0,0.08)', padding: '24px 60px', boxSizing: 'border-box'}}>
					{NAMES.map((n) => {
						const h = hits(n);
						return (
							<div key={n} style={{height: 56, display: 'flex', alignItems: 'center', fontSize: 44, color: colors.ink}}>
								<span style={{background: h ? YELLOW : 'transparent', borderRadius: 6, padding: '0 6px', outline: h ? `3px solid #C99A12` : 'none'}}>
									<NameText name={n} />
								</span>
							</div>
						);
					})}
				</div>
				{/* find bar */}
				<div
					style={{
						position: 'absolute',
						left: 0,
						right: 0,
						bottom: 0,
						height: 90,
						background: '#F7F5F0',
						borderTop: `3px solid ${colors.line}`,
						display: 'flex',
						alignItems: 'center',
						gap: 24,
						padding: '0 24px',
						transform: `translateY(${(1 - barA) * 90}px)`,
						fontSize: 32,
					}}
				>
					<span style={{fontSize: 34}}>🔍</span>
					<div style={{width: 300, height: 58, background: 'white', border: `3px solid ${topic.accent}`, borderRadius: 8, display: 'flex', alignItems: 'center', paddingLeft: 14, fontFamily: mono, fontSize: 40}}>
						{query}
						<span style={{opacity: Math.floor(beatFrame / 9) % 2 && beatFrame < find1 ? 1 : 0, color: topic.accent}}>|</span>
					</div>
					<div style={{padding: '10px 22px', background: 'white', border: `3px solid ${colors.line}`, borderRadius: 10, fontWeight: 700}}>Find All</div>
					<div style={{display: 'flex', alignItems: 'center', gap: 12, fontWeight: 700}}>
						<div
							style={{
								width: 40,
								height: 40,
								border: `3px solid ${matchCase ? topic.accent : '#8E877A'}`,
								background: matchCase ? topic.accent : 'white',
								borderRadius: 6,
								color: 'white',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								fontSize: 30,
							}}
						>
							{matchCase ? '✓' : ''}
						</div>
						Match Case
					</div>
				</div>
				<Ripple x={P.findAll[0]} y={P.findAll[1]} frame={beatFrame} at={find1} />
				<Ripple x={P.match[0]} y={P.match[1]} frame={beatFrame} at={tick} />
				<Ripple x={P.findAll[0]} y={P.findAll[1]} frame={beatFrame} at={find2} />
				<Pointer x={px} y={py} opacity={appear(beatFrame, T(0.3))} />
			</div>
			{/* side: keys + count */}
			<div style={{position: 'absolute', left: winW + 40, top: 10, width: 1700 - winW - 40, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
				<div style={{display: 'flex', alignItems: 'center', gap: 12, opacity: appear(beatFrame, keysAt - 6)}}>
					<Keycap label="Ctrl" size={36} pressed={interpolate(beatFrame, [keysAt, keysAt + 4, keysAt + 26, keysAt + 30], [0, 1, 1, 0], clamp)} />
					<span style={{fontSize: 44, fontWeight: 800}}>+</span>
					<Keycap label="F" size={36} pressed={press(beatFrame, keysAt + 10)} />
				</div>
				<div
					style={{
						fontSize: 40,
						fontWeight: 800,
						textAlign: 'center',
						background: 'white',
						border: `4px solid ${matchCase ? topic.accent : colors.line}`,
						borderRadius: 20,
						padding: '14px 20px',
						opacity: appear(beatFrame, tick - 6),
					}}
				>
					Match Case {matchCase ? '☑' : '☐'}
				</div>
				{count !== null ? (
					<div style={{textAlign: 'center'}}>
						<div style={{fontSize: 120, fontWeight: 800, color: BLUE, lineHeight: 1}}>{count}</div>
						<div style={{fontSize: 38, fontWeight: 700}}>found</div>
					</div>
				) : null}
				{beatFrame >= find1 && beatFrame < tick + 4 ? (
					<div style={{fontSize: 34, color: colors.muted, textAlign: 'center'}}>Find ignores capitals</div>
				) : null}
				{beatFrame >= find2 ? <div style={{fontSize: 34, color: colors.muted, textAlign: 'center'}}>only small “john”</div> : null}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* QueryCards: name cards in a "register" and a database query box.    */
/* modes per beat: eq | like | under                                    */
/* ------------------------------------------------------------------ */

type Q = {sql: string; match: (n: string) => boolean; result: string};

const Q_EQ: Q = {sql: "WHERE name = 'John'", match: (n) => n === 'John', result: '1 found: exact match'};
const Q_LIKE: Q = {sql: "WHERE name LIKE 'Jo%'", match: (n) => n.startsWith('Jo'), result: '2 found: capitals matter'};
const Q_ILIKE: Q = {sql: "WHERE name ILIKE 'jo%'", match: (n) => n.toLowerCase().startsWith('jo'), result: '5 found: capitals ignored'};
const Q_UNDER: Q = {sql: "WHERE name LIKE 'J_hn'", match: (n) => /^J.hn$/.test(n), result: '1 found: _ = one letter'};

export const QueryCards: Visual = ({beat, beatFrame, beats, modes = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const mode = ((modes as string[])[beat] ?? 'eq') as 'eq' | 'like' | 'under';
	const T = narr(beats[beat].dur);

	// which query, when it starts typing
	let q: Q;
	let qFrom: number;
	if (mode === 'eq') {
		q = Q_EQ;
		qFrom = T(0.5);
	} else if (mode === 'like') {
		const second = beatFrame >= T(0.5);
		q = second ? Q_ILIKE : Q_LIKE;
		qFrom = second ? T(0.5) : T(0.08);
	} else {
		q = Q_UNDER;
		qFrom = T(0.02);
	}
	const per = 2;
	const typedSql = typed(q.sql, beatFrame, qFrom, per);
	const resultAt = qFrom + q.sql.length * per + 8;
	const showRes = beatFrame >= resultAt;
	const formPhase = mode === 'under' && beatFrame >= T(0.42);
	const formA = mode === 'under' ? appear(beatFrame, T(0.42)) : 0;

	const rowH = 66;
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{/* register of names */}
			<div style={{position: 'absolute', left: 0, top: 0, width: 440}}>
				<div style={{background: colors.ink, color: 'white', fontSize: 34, fontWeight: 800, padding: '12px 24px', borderRadius: '20px 20px 0 0'}}>
					📒 name
				</div>
				{NAMES.map((n, i) => {
					const hit = showRes && !formPhase && q.match(n);
					const hp = hit ? pop(beatFrame, fps, resultAt + i * 3) : 0;
					const messy = formPhase && (n === 'JOHN' || n === 'john ');
					return (
						<div
							key={n}
							style={{
								height: rowH,
								display: 'flex',
								alignItems: 'center',
								fontSize: 44,
								padding: '0 24px',
								background: hit ? '#E3F3EA' : messy ? '#FDF1D2' : 'white',
								borderLeft: `12px solid ${hit ? colors.good : messy ? '#D98E04' : 'white'}`,
								borderBottom: `2px solid ${colors.line}`,
								fontWeight: hit ? 800 : 500,
								transform: `scale(${hit ? 0.96 + 0.04 * hp : 1})`,
								justifyContent: 'space-between',
							}}
						>
							<NameText name={n} />
							{hit ? <span style={{color: colors.good, fontSize: 44}}>✓</span> : null}
						</div>
					);
				})}
			</div>

			{/* right side */}
			<div style={{position: 'absolute', left: 520, top: 0, width: 1180}}>
				{mode === 'eq' ? (
					<div
						style={{
							display: 'flex',
							alignItems: 'center',
							gap: 24,
							fontSize: 42,
							fontWeight: 700,
							marginBottom: 26,
							opacity: appear(beatFrame, T(0.02)),
						}}
					>
						<span style={{fontSize: 70}}>🗄️</span> A database = a big register kept by a computer
					</div>
				) : null}
				{mode === 'like' ? (
					<div style={{display: 'flex', alignItems: 'center', gap: 20, fontSize: 42, fontWeight: 700, marginBottom: 26}}>
						<span style={{fontFamily: mono, fontSize: 64, color: topic.accent, fontWeight: 800}}>%</span> = any letters after this
						<span style={{marginLeft: 'auto', fontSize: 40, color: beatFrame >= T(0.5) ? colors.good : colors.bad, fontWeight: 800}}>
							{beatFrame >= T(0.5) ? 'ILIKE: capitals ignored' : 'LIKE: capitals matter'}
						</span>
					</div>
				) : null}
				{mode === 'under' && !formPhase ? (
					<div style={{display: 'flex', alignItems: 'center', gap: 20, fontSize: 42, fontWeight: 700, marginBottom: 26}}>
						<span style={{fontFamily: mono, fontSize: 64, color: topic.accent, fontWeight: 800}}>_</span> = exactly one letter
					</div>
				) : null}

				{!formPhase ? (
					<>
						<div
							style={{
								background: '#1E2420',
								color: '#E8EDE9',
								fontFamily: mono,
								fontSize: 52,
								padding: '26px 34px',
								borderRadius: 24,
								minHeight: 170,
								boxSizing: 'border-box',
								opacity: appear(beatFrame, qFrom - 12),
							}}
						>
							<div style={{color: '#86B7F2'}}>SELECT name FROM people</div>
							<div style={{whiteSpace: 'pre'}}>
								{mode === 'under' && typedSql.length > q.sql.indexOf('_') ? (
									<>
										{typedSql.slice(0, q.sql.indexOf('_'))}
										<UnderSlot frame={beatFrame} from={resultAt} />
										{typedSql.slice(q.sql.indexOf('_') + 1)}
									</>
								) : (
									typedSql
								)}
								<span style={{opacity: Math.floor(beatFrame / 9) % 2 ? 0 : 1, color: '#7FD18B'}}>▌</span>
							</div>
						</div>
						<div style={{marginTop: 26, fontSize: 48, fontWeight: 800, color: colors.good, opacity: showRes ? appear(beatFrame, resultAt, 10) : 0}}>
							✓ {q.result}
						</div>
					</>
				) : (
					<FormNoCheck frame={beatFrame} a={formA} T={T} />
				)}
			</div>
		</div>
	);
};

/** The "_" in J_hn: a slot that fills with an "o". */
const UnderSlot: React.FC<{frame: number; from: number}> = ({frame, from}) => {
	const f = appear(frame, from, 10);
	return (
		<span style={{position: 'relative', display: 'inline-block', width: '0.5em', textAlign: 'center'}}>
			<span style={{color: YELLOW, opacity: 1 - f}}>_</span>
			<span style={{position: 'absolute', left: 0, right: 0, top: 0, color: YELLOW, opacity: f, transform: `translateY(${(1 - f) * -30}px)`}}>o</span>
		</span>
	);
};

/** A form that lets anything through, then a "check" stamp. */
const FormNoCheck: React.FC<{frame: number; a: number; T: (f: number) => number}> = ({frame, a, T}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const entries = ['JOHN', 'john '];
	const stamp = pop(frame, fps, T(0.7));
	const tips = appear(frame, T(0.75));
	return (
		<div style={{opacity: a, display: 'flex', gap: 40, alignItems: 'flex-start'}}>
			<div style={{width: 560, background: 'white', border: `5px solid ${colors.line}`, borderRadius: 26, padding: '24px 30px', position: 'relative'}}>
				<div style={{fontSize: 38, fontWeight: 800, color: colors.muted}}>Customer form</div>
				{entries.map((e, i) => {
					const at = T(0.46) + i * 22;
					return (
						<div key={e} style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 20, opacity: appear(frame, at)}}>
							<div style={{fontSize: 36, width: 110}}>Name:</div>
							<div style={{flex: 1, height: 72, border: `3px solid ${colors.line}`, borderRadius: 10, display: 'flex', alignItems: 'center', paddingLeft: 16, fontSize: 44}}>
								<NameText name={e} />
							</div>
							<div style={{fontSize: 40, color: colors.muted}}>→ 📒</div>
						</div>
					);
				})}
				<div style={{marginTop: 20, fontSize: 34, color: colors.bad, fontWeight: 700, opacity: appear(frame, T(0.58))}}>No checking: anything goes in</div>
				<div
					style={{
						position: 'absolute',
						right: -30,
						top: -30,
						transform: `rotate(-12deg) scale(${stamp})`,
						border: `6px solid ${topic.accent}`,
						color: topic.accent,
						background: 'rgba(255,255,255,0.9)',
						fontSize: 44,
						fontWeight: 900,
						padding: '6px 20px',
						borderRadius: 12,
						letterSpacing: 3,
					}}
				>
					✓ CHECK
				</div>
			</div>
			<div style={{opacity: tips, fontSize: 42, fontWeight: 800, lineHeight: 1.6, marginTop: 30}}>
				<div>✍🏾 Type carefully</div>
				<div>🔍 Search ignoring capitals</div>
			</div>
		</div>
	);
};

export const visuals = {BigSmall, WriterFind, QueryCards};
