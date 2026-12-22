import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from './theme';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/* ================= Keyboard tour ================= */

type Key = {l: string; w?: number; id?: string; gap?: number};

const mainRows: Key[][] = [
	[
		{l: 'Esc', id: 'esc'},
		{l: 'F1', id: 'f', gap: 0.5},
		{l: 'F2', id: 'f'},
		{l: 'F3', id: 'f'},
		{l: 'F4', id: 'f'},
		{l: 'F5', id: 'f', gap: 0.5},
		{l: 'F6', id: 'f'},
		{l: 'F7', id: 'f'},
		{l: 'F8', id: 'f'},
		{l: 'F9', id: 'f', gap: 0.5},
		{l: 'F10', id: 'f'},
		{l: 'F11', id: 'f'},
		{l: 'F12', id: 'f'},
	],
	[
		...'`1234567890-='.split('').map((l) => ({l})),
		{l: 'Backspace', w: 2, id: 'bs'},
	],
	[{l: 'Tab', w: 1.5, id: 'tab'}, ...'QWERTYUIOP[]'.split('').map((l) => ({l})), {l: '\\', w: 1.5}],
	[
		{l: 'Caps Lock', w: 1.75, id: 'caps'},
		...'ASDFGHJKL;\''.split('').map((l) => ({l})),
		{l: 'Enter', w: 2.25, id: 'enter'},
	],
	[
		{l: 'Shift', w: 2.25, id: 'shift'},
		...'ZXCVBNM,./'.split('').map((l) => ({l})),
		{l: 'Shift', w: 2.75, id: 'shift'},
	],
	[
		{l: 'Ctrl', w: 1.5, id: 'ctrl'},
		{l: '⊞', w: 1.25, id: 'super'},
		{l: 'Alt', w: 1.5, id: 'alt'},
		{l: '', w: 6.5},
		{l: 'Alt', w: 1.5, id: 'alt'},
		{l: '⊞', w: 1.25, id: 'super'},
		{l: 'Ctrl', w: 1.5, id: 'ctrl'},
	],
];

const padRows: Key[][] = [
	[],
	[{l: 'Num', id: 'num'}, {l: '/'}, {l: '*'}, {l: '-'}],
	[{l: '7'}, {l: '8'}, {l: '9'}, {l: '+'}],
	[{l: '4'}, {l: '5'}, {l: '6'}, {l: ''}],
	[{l: '1'}, {l: '2'}, {l: '3'}, {l: '⏎'}],
	[{l: '0', w: 2}, {l: '.'}, {l: ''}],
];

const tour = [
	{ids: ['esc'], name: 'Esc', what: 'Escape: cancel, close a menu, get out.'},
	{ids: ['f'], name: 'F1 – F12', what: 'Function keys: F1 help · F2 rename · F5 refresh · F11 full screen.'},
	{ids: ['tab'], name: 'Tab', what: 'Jump to the next box in a form.'},
	{ids: ['caps'], name: 'Caps Lock', what: 'Turns ALL CAPITALS on or off. A small light shows when it is on.'},
	{ids: ['shift'], name: 'Shift', what: 'Hold it for ONE capital or the top symbol:  a → A,  1 → !'},
	{ids: ['ctrl'], name: 'Ctrl', what: 'Control: does nothing alone. Hold it with other keys for shortcuts.'},
	{ids: ['super'], name: 'Super  ⊞', what: 'The Windows / Super key: opens the menu to find your apps.'},
	{ids: ['alt'], name: 'Alt', what: 'Alternate: Alt + Tab switches windows, Alt + F4 closes one.'},
	{ids: ['num'], name: 'Num Lock', what: 'Number pad: ON types numbers, OFF moves like arrow keys.'},
	{ids: ['bs', 'enter'], name: 'Backspace & Enter', what: 'Backspace deletes to the left · Enter confirms or starts a new line.'},
];

export const KEY_TOUR_STEP = 48;
export const keyTourDuration = 40 + tour.length * KEY_TOUR_STEP + 40;

const U = 70;
const GAP = 6;

const KeyRow: React.FC<{row: Key[]; active: string[]; pulse: number}> = ({row, active, pulse}) => {
	const topic = useTopic();
	return (
		<div style={{display: 'flex', gap: GAP, height: U, marginBottom: GAP}}>
			{row.map((k, i) => {
				const on = k.id !== undefined && active.includes(k.id);
				return (
					<div
						key={i}
						style={{
							marginLeft: (k.gap ?? 0) * U,
							width: (k.w ?? 1) * U - GAP + ((k.w ?? 1) - 1) * GAP,
							height: U - GAP,
							borderRadius: 12,
							background: on ? topic.accent : 'white',
							color: on ? 'white' : colors.ink,
							border: `3px solid ${on ? topic.accent : '#D3CBBB'}`,
							boxShadow: on ? `0 0 0 ${8 * pulse}px ${topic.soft}` : '0 5px 0 #D3CBBB',
							transform: on ? 'translateY(3px)' : 'none',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: (k.l.length > 3 ? 19 : 24),
							fontWeight: 700,
							flexShrink: 0,
							zIndex: on ? 2 : 1,
						}}
					>
						{k.l}
					</div>
				);
			})}
		</div>
	);
};

export const KeyboardTour: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const kbIn = pop(frame, fps, 4);
	const step = Math.floor((frame - 40) / KEY_TOUR_STEP);
	const current = step >= 0 && step < tour.length ? tour[step] : null;
	const local = (frame - 40) % KEY_TOUR_STEP;
	const captionA = current ? interpolate(local, [0, 8], [0, 1], clamp) : 0;
	const pulse = 0.6 + Math.sin(frame / 5) * 0.4;
	const active = current?.ids ?? [];

	return (
		<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%'}}>
			<div
				style={{
					display: 'flex',
					gap: U * 0.6,
					background: '#E9E2D3',
					padding: 22,
					borderRadius: 28,
					transform: `scale(${0.95 * kbIn})`,
					transformOrigin: 'top center',
				}}
			>
				<div>
					{mainRows.map((r, i) => (
						<div key={i} style={{marginBottom: i === 0 ? 14 : 0}}>
							<KeyRow row={r} active={active} pulse={pulse} />
						</div>
					))}
				</div>
				<div>
					{padRows.map((r, i) => (
						<div key={i} style={{marginBottom: i === 0 ? 14 : 0, height: i === 0 ? U : undefined}}>
							{i === 0 ? null : <KeyRow row={r} active={active} pulse={pulse} />}
						</div>
					))}
				</div>
			</div>
			<div
				style={{
					marginTop: 26,
					display: 'flex',
					alignItems: 'center',
					gap: 36,
					background: 'white',
					border: `5px solid ${topic.accent}`,
					borderRadius: 30,
					padding: '22px 40px',
					width: 1500,
					minHeight: 130,
					opacity: captionA,
					transform: `translateY(${(1 - captionA) * 16}px)`,
				}}
			>
				<div style={{fontSize: 52, fontWeight: 800, color: topic.accent, whiteSpace: 'nowrap'}}>
					{current?.name}
				</div>
				<div style={{fontSize: 40, lineHeight: 1.25}}>{current?.what}</div>
			</div>
		</div>
	);
};

/* ================= Shortcuts grid ================= */

const Keycap: React.FC<{k: string}> = ({k}) => (
	<span
		style={{
			display: 'inline-block',
			background: 'white',
			border: '3px solid #D3CBBB',
			boxShadow: '0 5px 0 #D3CBBB',
			borderRadius: 12,
			padding: '8px 22px',
			fontSize: 46,
			fontWeight: 800,
			fontFamily: mono,
		}}
	>
		{k}
	</span>
);

const shortcuts = [
	{keys: ['Ctrl', 'C'], what: 'Copy'},
	{keys: ['Ctrl', 'V'], what: 'Paste'},
	{keys: ['Ctrl', 'X'], what: 'Cut'},
	{keys: ['Ctrl', 'Z'], what: 'Undo a mistake'},
	{keys: ['Ctrl', 'S'], what: 'Save'},
	{keys: ['Ctrl', 'A'], what: 'Select all'},
	{keys: ['Ctrl', 'F'], what: 'Find a word'},
	{keys: ['Alt', 'Tab'], what: 'Switch window'},
];

export const ShortcutGrid: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const tip = appear(frame, 30 + shortcuts.length * 22 + 20);
	return (
		<div style={{display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center'}}>
			<div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32}}>
				{shortcuts.map((s, i) => {
					const p = pop(frame, fps, 30 + i * 22);
					return (
						<div
							key={s.what}
							style={{
								background: topic.soft,
								borderRadius: 30,
								padding: '44px 20px',
								textAlign: 'center',
								transform: `scale(${p})`,
							}}
						>
							<div style={{display: 'flex', gap: 12, justifyContent: 'center', alignItems: 'center'}}>
								<Keycap k={s.keys[0]} />
								<span style={{fontSize: 40, fontWeight: 800}}>+</span>
								<Keycap k={s.keys[1]} />
							</div>
							<div style={{fontSize: 46, fontWeight: 800, marginTop: 26}}>{s.what}</div>
						</div>
					);
				})}
			</div>
			<div
				style={{
					marginTop: 46,
					fontSize: 44,
					fontWeight: 700,
					opacity: tip,
					borderLeft: `12px solid ${topic.accent}`,
					paddingLeft: 30,
				}}
			>
				How: <b style={{color: topic.accent}}>hold</b> the first key, <b style={{color: topic.accent}}>tap</b> the second, then let go.
			</div>
		</div>
	);
};

/* ================= Text vs numbers ================= */

const Token: React.FC<{children: React.ReactNode; a: number; color?: string}> = ({children, a, color}) => (
	<span
		style={{
			display: 'inline-block',
			opacity: a,
			transform: `translateY(${(1 - a) * 20}px)`,
			color: color ?? colors.ink,
			margin: '0 10px',
		}}
	>
		{children}
	</span>
);

export const TextVsNumber: React.FC = () => {
	const frame = useCurrentFrame();
	const topic = useTopic();
	const cards = [
		{
			title: 'TEXT',
			sub: 'in quotes',
			eq: ['"1"', '+', '"1"', '=', '"11"'],
			note: 'Joined together, like beads on a string',
			start: 20,
			color: '#B5651D',
		},
		{
			title: 'NUMBER',
			sub: 'no quotes',
			eq: ['1', '+', '1', '=', '2'],
			note: 'Added up, like counting goats',
			start: 100,
			color: topic.accent,
		},
	];
	const rule = appear(frame, 200);
	const phone = appear(frame, 240);

	return (
		<div style={{display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center'}}>
			<div style={{display: 'flex', gap: 50}}>
				{cards.map((c) => (
					<div
						key={c.title}
						style={{
							flex: 1,
							background: 'white',
							border: `6px solid ${c.color}`,
							borderRadius: 34,
							padding: '40px 44px',
							opacity: appear(frame, c.start - 10),
						}}
					>
						<div style={{fontSize: 40, fontWeight: 800, color: c.color, letterSpacing: 3}}>
							{c.title} <span style={{fontSize: 30, color: colors.muted, letterSpacing: 0}}>({c.sub})</span>
						</div>
						<div style={{fontFamily: mono, fontSize: 110, fontWeight: 700, margin: '20px 0', whiteSpace: 'nowrap'}}>
							{c.eq.map((t, i) => (
								<Token key={i} a={appear(frame, c.start + i * 10)} color={i === 4 ? c.color : undefined}>
									{t}
								</Token>
							))}
						</div>
						<div style={{fontSize: 38, color: colors.muted, opacity: appear(frame, c.start + 55)}}>{c.note}</div>
					</div>
				))}
			</div>
			<div
				style={{
					marginTop: 44,
					fontSize: 48,
					fontWeight: 800,
					opacity: rule,
					transform: `translateY(${(1 - rule) * 20}px)`,
				}}
			>
				📞 Phone & ID numbers are <span style={{color: '#B5651D'}}>TEXT</span>. 🐐 Amounts & counts are{' '}
				<span style={{color: topic.accent}}>NUMBERS</span>.
			</div>
			<div style={{marginTop: 20, fontSize: 40, color: colors.muted, opacity: phone}}>
				Save the phone number <b style={{fontFamily: mono, color: colors.ink}}>0712 345 678</b> as a number and the
				computer drops the first <b style={{fontFamily: mono, color: colors.bad}}>0</b>.
			</div>
		</div>
	);
};

/* ================= Uppercase / lowercase and ILIKE ================= */

const names = ['John', 'JOHN', 'Joan', 'Mary', 'josephine', 'Peter'];

const queries = [
	{
		sql: "WHERE name = 'john'",
		match: (n: string) => n === 'john',
		result: "0 found: 'John' is not 'john'",
		good: false,
	},
	{
		sql: "WHERE name ILIKE 'john'",
		match: (n: string) => n.toLowerCase() === 'john',
		result: '2 found: ILIKE ignores capitals',
		good: true,
	},
	{
		sql: "WHERE name ILIKE 'jo%'",
		match: (n: string) => n.toLowerCase().startsWith('jo'),
		result: "4 found: % means 'anything after'",
		good: true,
	},
];

export const Q_START = 70;
export const Q_STEP = 110;
export const caseMatchDuration = Q_START + queries.length * Q_STEP + 110;

export const CaseMatching: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const qi = Math.min(queries.length - 1, Math.floor((frame - Q_START) / Q_STEP));
	const local = frame - Q_START - qi * Q_STEP;
	const q = frame >= Q_START ? queries[qi] : null;
	const typedSql = q ? q.sql.slice(0, Math.max(0, Math.floor(local * 1.1))) : '';
	const showResult = q !== null && local > q.sql.length / 1.1 + 10;
	const resA = showResult ? interpolate(local, [q!.sql.length / 1.1 + 10, q!.sql.length / 1.1 + 20], [0, 1], clamp) : 0;
	const footer = appear(frame, Q_START + queries.length * Q_STEP);

	return (
		<div style={{display: 'flex', flexDirection: 'column', height: '100%'}}>
			<div style={{display: 'flex', gap: 60, alignItems: 'flex-start'}}>
				{/* A vs a */}
				<div style={{width: 380, textAlign: 'center', transform: `scale(${pop(frame, fps, 6)})`}}>
					<div style={{fontFamily: mono, fontSize: 130, fontWeight: 700, lineHeight: 1, whiteSpace: 'nowrap'}}>
						A <span style={{color: colors.bad}}>≠</span> a
					</div>
					<div style={{fontSize: 36, color: colors.muted, marginTop: 16}}>
						To a computer these are different letters.
					</div>
					<div
						style={{
							marginTop: 30,
							background: '#FBE9E7',
							border: `4px solid ${colors.bad}`,
							borderRadius: 24,
							padding: '18px 20px',
							fontSize: 34,
							fontWeight: 700,
							opacity: appear(frame, 30),
						}}
					>
						🔑 Passwords: capitals matter. Check Caps Lock!
					</div>
				</div>

				{/* table */}
				<div style={{width: 360, opacity: appear(frame, 20)}}>
					<div
						style={{
							background: colors.ink,
							color: 'white',
							fontSize: 32,
							fontWeight: 800,
							padding: '12px 24px',
							borderRadius: '20px 20px 0 0',
							fontFamily: mono,
						}}
					>
						people.name
					</div>
					{names.map((n) => {
						const hit = showResult && q!.match(n);
						return (
							<div
								key={n}
								style={{
									fontFamily: mono,
									fontSize: 40,
									padding: '10px 24px',
									background: hit ? topic.soft : 'white',
									borderLeft: `10px solid ${hit ? topic.accent : 'white'}`,
									borderBottom: `2px solid ${colors.line}`,
									fontWeight: hit ? 800 : 400,
								}}
							>
								{n}
							</div>
						);
					})}
				</div>

				{/* query */}
				<div style={{flex: 1}}>
					<div style={{fontSize: 36, fontWeight: 700, color: topic.accent, marginBottom: 16, opacity: appear(frame, 50)}}>
						Searching a database:
					</div>
					<div
						style={{
							background: colors.ink,
							color: '#EDE6D6',
							fontFamily: mono,
							fontSize: 40,
							padding: '28px 30px',
							borderRadius: 24,
							minHeight: 140,
							opacity: appear(frame, 50),
						}}
					>
						<div style={{color: '#86B7F2'}}>SELECT name FROM people</div>
						<div>
							{typedSql}
							<span style={{opacity: Math.floor(frame / 15) % 2 ? 0 : 1}}>▌</span>
						</div>
					</div>
					<div
						style={{
							marginTop: 24,
							fontSize: 42,
							fontWeight: 800,
							color: q?.good ? colors.good : colors.bad,
							opacity: resA,
						}}
					>
						{q ? (q.good ? '✓ ' : '✗ ') + q.result : ''}
					</div>
				</div>
			</div>
			<div style={{marginTop: 'auto', fontSize: 34, color: colors.muted, opacity: footer}}>
				Some systems check capitals (passwords), some ignore them (email addresses). In PostgreSQL,{' '}
				<b style={{fontFamily: mono, color: colors.ink}}>ILIKE</b> means “LIKE, ignoring capitals”.
			</div>
		</div>
	);
};
