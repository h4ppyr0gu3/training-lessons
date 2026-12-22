import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {H, KeysOverlay, MockWindow, Pointer, Ripple, W, clamp, clock, glide} from './1-05';

const SEL = '#CFE3FF';

/* ================================================================== */
/* FilesFolders: beat 0 = paper→file, envelope→folder, nesting.        */
/*               beat 1 = good names vs doc1, goats all called goat.  */
/* ================================================================== */

const Arrow: React.FC<{a: number}> = ({a}) => (
	<div style={{fontSize: 60, fontWeight: 800, color: colors.muted, opacity: a, lineHeight: 1}}>↓</div>
);

export const FilesFolders: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = clock(beats, beat);
	const f = beatFrame;

	if (beat === 0) {
		const pairs = [
			{real: '📄', realName: 'paper', comp: '📄', compName: 'file', at: t(0.02), compAt: t(0.12), note: 'one piece of work, with a name'},
			{real: '✉️', realName: 'envelope', comp: '📁', compName: 'folder', at: t(0.32), compAt: t(0.38), note: 'holds files'},
		];
		const nestAt = t(0.56);
		const bagAt = t(0.8);
		const box = (n: number) => pop(f, fps, nestAt + n * 10);
		return (
			<div style={{position: 'relative', width: W, height: H, margin: '0 auto'}}>
				{pairs.map((p, i) => {
					const a = appear(f, p.at, 12);
					const c = pop(f, fps, p.compAt);
					return (
						<div
							key={p.realName}
							style={{
								position: 'absolute',
								left: i * 420,
								top: 0,
								width: 380,
								height: 600,
								background: 'white',
								borderRadius: 30,
								boxShadow: `0 0 0 4px ${f >= p.compAt ? topic.accent : '#E4DCCB'}`,
								display: 'flex',
								flexDirection: 'column',
								alignItems: 'center',
								paddingTop: 20,
								opacity: a,
							}}
						>
							<div style={{fontSize: 34, fontWeight: 700, color: colors.muted}}>at the office</div>
							<div style={{fontSize: 120, lineHeight: 1.1}}>{p.real}</div>
							<div style={{fontSize: 46, fontWeight: 800}}>{p.realName}</div>
							<Arrow a={appear(f, p.compAt - 6)} />
							<div style={{fontSize: 34, fontWeight: 700, color: colors.muted, opacity: c}}>on the computer</div>
							<div style={{fontSize: 120, lineHeight: 1.1, transform: `scale(${c})`}}>{p.comp}</div>
							<div style={{fontSize: 52, fontWeight: 800, color: topic.accent, opacity: c}}>{p.compName}</div>
						</div>
					);
				})}
				{/* nesting: a folder inside a folder */}
				<div style={{position: 'absolute', left: 880, top: 0, width: 820, opacity: appear(f, nestAt - 6)}}>
					<div style={{fontSize: 40, fontWeight: 800, marginBottom: 12}}>A folder inside a folder</div>
					<div
						style={{
							position: 'relative',
							height: 400,
							borderRadius: 26,
							border: `6px solid ${topic.accent}`,
							background: topic.soft,
							padding: '20px 26px',
							transform: `scale(${box(0)})`,
							transformOrigin: 'top left',
						}}
					>
						<div style={{fontSize: 44, fontWeight: 800}}>📁 Co-op</div>
						<div
							style={{
								marginTop: 16,
								height: 280,
								borderRadius: 22,
								border: `5px solid ${topic.accent}`,
								background: 'white',
								padding: '16px 22px',
								transform: `scale(${box(1)})`,
								transformOrigin: 'top left',
							}}
						>
							<div style={{fontSize: 42, fontWeight: 800}}>📁 Goats</div>
							<div style={{display: 'flex', gap: 30, marginTop: 20, transform: `scale(${box(2)})`, transformOrigin: 'top left'}}>
								{['sales', 'vaccines'].map((n) => (
									<div key={n} style={{textAlign: 'center'}}>
										<div style={{fontSize: 90}}>📄</div>
										<div style={{fontSize: 36, fontWeight: 700, fontFamily: mono}}>{n}</div>
									</div>
								))}
							</div>
						</div>
					</div>
					<div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 20, opacity: appear(f, bagAt), transform: `scale(${pop(f, fps, bagAt)})`, transformOrigin: 'left center'}}>
						<span style={{fontSize: 80}}>👝</span>
						<span style={{fontSize: 44, fontWeight: 800}}>small bag in a big bag</span>
						<span style={{fontSize: 100}}>👜</span>
					</div>
				</div>
			</div>
		);
	}

	// beat 1: good names
	const badAt = t(0.18);
	const goodAt = t(0.32);
	const whatAt = t(0.42);
	const whenAt = t(0.5);
	const goatsAt = t(0.6);
	const fileCard = (name: string, good: boolean, at: number, x: number, w: number) => (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: 0,
				width: w,
				height: 280,
				background: 'white',
				borderRadius: 28,
				border: `6px solid ${good ? colors.good : colors.bad}`,
				display: 'flex',
				alignItems: 'center',
				gap: 26,
				padding: '0 34px',
				opacity: appear(f, at, 10),
				transform: `scale(${pop(f, fps, at)})`,
			}}
		>
			<div style={{fontSize: 130}}>📄</div>
			<div>
				<div style={{fontFamily: mono, fontSize: good ? 60 : 72, fontWeight: 800, whiteSpace: 'nowrap'}}>
					{good ? (
						<>
							<span style={{borderBottom: `8px solid ${appear(f, whatAt) > 0.5 ? '#D98E04' : 'transparent'}`}}>goat-sales</span>-
							<span style={{borderBottom: `8px solid ${appear(f, whenAt) > 0.5 ? '#1F5FA8' : 'transparent'}`}}>march-2025</span>
						</>
					) : (
						name
					)}
				</div>
				<div style={{fontSize: 44, fontWeight: 800, marginTop: 12, whiteSpace: 'nowrap', color: good ? colors.good : colors.bad}}>
					{good ? (
						<>
							✓ <span style={{color: '#B87600', opacity: appear(f, whatAt)}}>what</span>
							<span style={{opacity: appear(f, whenAt)}}>
								{' '}
								+ <span style={{color: '#1F5FA8'}}>when</span>
							</span>
						</>
					) : (
						'✗ says nothing'
					)}
				</div>
			</div>
		</div>
	);
	return (
		<div style={{position: 'relative', width: W, height: H, margin: '0 auto'}}>
			{fileCard('doc1', false, badAt, 0, 560)}
			{fileCard('goat-sales-march-2025', true, goodAt, 600, 1100)}
			<div style={{position: 'absolute', left: 0, top: 320, width: W, opacity: appear(f, goatsAt, 12)}}>
				<div style={{fontSize: 42, fontWeight: 800, marginBottom: 8}}>
					Every file called “document”? Like every goat called “goat”… <span style={{fontSize: 56}}>🤔</span>
				</div>
				<div style={{display: 'flex', gap: 40}}>
					{Array.from({length: 6}).map((_, i) => {
						const s = pop(f, fps, goatsAt + 6 + i * 6);
						return (
							<div key={i} style={{textAlign: 'center', transform: `scale(${s})`}}>
								<div style={{fontSize: 120, lineHeight: 1.1, transform: i % 2 ? 'scaleX(-1)' : undefined}}>🐐</div>
								<div style={{fontSize: 36, fontWeight: 800, background: '#FFF3C4', border: '3px solid #D9C58F', borderRadius: 10, padding: '0 12px'}}>goat</div>
							</div>
						);
					})}
				</div>
			</div>
		</div>
	);
};

/* ================================================================== */
/* Files window (file manager) used by SaveWork and FindRestore.       */
/* ================================================================== */

type FItem = {name: string; kind: 'folder' | 'file'; hl?: string; renaming?: boolean; s?: number; op?: number};

const FW = 1180; // window width
const SIDE = 250;
const COLW = 235;
const MAIN_X = SIDE + 20;
const MAIN_Y = 64 + 74 + 20; // title + path bar + gap
const cell = (i: number) => ({x: MAIN_X + (i % 4) * COLW + COLW / 2, y: MAIN_Y + Math.floor(i / 4) * 200 + 70});

const SIDEBAR = ['🏠 Home', '🖥️ Desktop', '📄 Documents', '🗑️ Trash'];

const FilesWindow: React.FC<{
	path: string[];
	items: FItem[];
	sideHl?: string;
	search?: string | null;
	trashBounce?: number;
	children?: React.ReactNode;
}> = ({path, items, sideHl, search, trashBounce = 0, children}) => {
	const topic = useTopic();
	return (
		<MockWindow x={0} y={0} w={FW} h={H - 10} title="Files" icon="📁">
			{/* path bar */}
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 74, background: '#F1EEE6', borderBottom: '2px solid #E1DACB', display: 'flex', alignItems: 'center', padding: '0 20px', gap: 10}}>
				<span style={{fontSize: 34, color: colors.muted}}>◀</span>
				<div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 36, fontWeight: 700, background: 'white', borderRadius: 12, padding: '6px 16px', boxShadow: '0 0 0 2px #E1DACB'}}>
					{path.map((p, i) => (
						<React.Fragment key={i}>
							{i > 0 ? <span style={{color: colors.muted}}>›</span> : null}
							<span style={{color: i === path.length - 1 ? colors.ink : colors.muted}}>{p}</span>
						</React.Fragment>
					))}
				</div>
				<div style={{flex: 1}} />
				{search !== undefined && search !== null ? (
					<div style={{width: 300, height: 56, borderRadius: 28, background: 'white', border: `4px solid ${topic.accent}`, display: 'flex', alignItems: 'center', padding: '0 18px', fontSize: 36}}>
						🔍&nbsp;{search}
						<span style={{opacity: 0.6}}>|</span>
					</div>
				) : (
					<span style={{fontSize: 36}}>🔍</span>
				)}
			</div>
			{/* sidebar */}
			<div style={{position: 'absolute', left: 0, top: 74, bottom: 0, width: SIDE, background: '#F6F3EC', borderRight: '2px solid #E1DACB', paddingTop: 14}}>
				{SIDEBAR.map((s) => (
					<div
						key={s}
						style={{
							fontSize: 32,
							fontWeight: 700,
							whiteSpace: 'nowrap',
							padding: '12px 14px',
							margin: '4px 10px',
							borderRadius: 12,
							background: sideHl === s ? topic.soft : 'transparent',
							color: sideHl === s ? topic.accent : colors.ink,
							transform: s.includes('Trash') ? `scale(${1 + 0.15 * trashBounce})` : undefined,
							transformOrigin: 'left center',
						}}
					>
						{s}
					</div>
				))}
			</div>
			{/* items */}
			{items.map((it, i) => {
				const c = cell(i);
				return (
					<div
						key={it.name + i}
						style={{
							position: 'absolute',
							left: c.x - COLW / 2 + 10,
							top: c.y - 64 - 70,
							width: COLW - 20,
							textAlign: 'center',
							opacity: it.op ?? 1,
							transform: `scale(${it.s ?? 1})`,
						}}
					>
						<div style={{fontSize: 100, lineHeight: 1.15, borderRadius: 18, background: it.hl ?? 'transparent'}}>{it.kind === 'folder' ? '📁' : '📄'}</div>
						<div
							style={{
								fontSize: 29,
								fontWeight: 700,
								whiteSpace: 'nowrap',
								lineHeight: 1.15,
								background: it.renaming ? 'white' : it.hl ?? 'transparent',
								border: it.renaming ? `3px solid ${topic.accent}` : '3px solid transparent',
								borderRadius: 8,
								padding: '2px 4px',
							}}
						>
							{it.name}
						</div>
					</div>
				);
			})}
			{children}
		</MockWindow>
	);
};

/** Context menu at x, y (window coords incl. title bar). */
const CtxMenu: React.FC<{x: number; y: number; items: string[]; hot?: number; a: number}> = ({x, y, items, hot, a}) => (
	<div
		style={{
			position: 'absolute',
			left: x,
			top: y,
			width: 340,
			background: 'white',
			border: '3px solid #CFC6B4',
			borderRadius: 14,
			boxShadow: '0 12px 24px rgba(0,0,0,0.18)',
			padding: '6px 0',
			opacity: a,
			transform: `scale(${0.9 + 0.1 * a})`,
			transformOrigin: 'top left',
			zIndex: 30,
		}}
	>
		{items.map((m, i) => (
			<div key={m} style={{fontSize: 36, padding: '10px 24px', background: i === hot ? SEL : 'white', fontWeight: i === hot ? 800 : 400}}>
				{m}
			</div>
		))}
	</div>
);

/** Right-hand step list; step i turns on at ats[i]. */
const Steps: React.FC<{f: number; steps: string[]; ats: number[]}> = ({f, steps, ats}) => {
	const topic = useTopic();
	const cur = ats.filter((a) => f >= a).length - 1;
	return (
		<div style={{position: 'absolute', left: FW + 40, top: 0, width: W - FW - 40}}>
			{steps.map((s, i) => {
				const on = f >= ats[i];
				return (
					<div
						key={s}
						style={{
							display: 'flex',
							alignItems: 'center',
							gap: 16,
							marginBottom: 16,
							fontSize: 38,
							fontWeight: 800,
							opacity: on ? 1 : 0.35,
							color: i === cur ? topic.accent : colors.ink,
						}}
					>
						<div
							style={{
								width: 56,
								height: 56,
								borderRadius: 28,
								flexShrink: 0,
								background: on ? topic.accent : '#E4DCCB',
								color: 'white',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								fontSize: 32,
							}}
						>
							{on && i < cur ? '✓' : i + 1}
						</div>
						{s}
					</div>
				);
			})}
		</div>
	);
};

/* ================================================================== */
/* SaveWork: beat 0 = new folder in Practice; beat 1 = Save As.        */
/* ================================================================== */

export const SaveWork: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = clock(beats, beat);
	const f = beatFrame;

	if (beat === 0) {
		const openAt = t(0.0);
		const intoAt = t(0.16);
		const rightAt = t(0.32);
		const newAt = t(0.5);
		const typeFrom = t(0.58);
		const enterAt = t(0.8);
		const inPractice = f >= intoAt + 6;
		const name = 'amina'.slice(0, Math.floor(interpolate(f, [typeFrom, typeFrom + 20], [0, 5], clamp)));
		const made = f >= newAt + 4;
		const items: FItem[] = inPractice
			? [
					{name: 'market-list.odt', kind: 'file'},
					{name: 'typing.odt', kind: 'file'},
					...(made
						? [
								{
									name: f < typeFrom ? 'Untitled Folder' : name || ' ',
									kind: 'folder' as const,
									renaming: f < enterAt + 3,
									hl: f < typeFrom ? SEL : undefined,
									s: pop(f, fps, newAt + 4),
								},
							]
						: []),
				]
			: [
					{name: 'Practice', kind: 'folder', hl: f >= intoAt - 4 ? SEL : undefined},
					{name: 'Photos', kind: 'folder'},
					{name: 'notes.odt', kind: 'file'},
				];
		const menuA = f >= rightAt && f < newAt + 4 ? appear(f, rightAt, 5) : 0;
		const mx = cell(2).x + 40;
		const my = cell(2).y + 40;
		const p = glide(f, [
			[0, 900, 520],
			[intoAt - 18, 900, 520],
			[intoAt - 4, cell(0).x, cell(0).y],
			[rightAt - 18, cell(0).x, cell(0).y],
			[rightAt - 4, mx, my],
			[newAt - 14, mx, my],
			[newAt - 4, mx + 120, my + 30],
		]);
		return (
			<div style={{position: 'relative', width: W, height: H, margin: '0 auto'}}>
				<div style={{position: 'absolute', inset: 0, transform: `scale(${pop(f, fps, openAt)})`, transformOrigin: 'top left'}}>
					<FilesWindow path={inPractice ? ['Desktop', 'Practice'] : ['Desktop']} items={items} sideHl="🖥️ Desktop">
						<CtxMenu x={mx} y={my - 64} items={['New Folder', 'Paste', 'Select All']} hot={f >= newAt - 14 ? 0 : undefined} a={menuA} />
					</FilesWindow>
				</div>
				<Ripple x={cell(0).x} y={cell(0).y} frame={f} at={intoAt} double />
				<Ripple x={mx} y={my} frame={f} at={rightAt} />
				<Ripple x={mx + 120} y={my + 30} frame={f} at={newAt} />
				{f >= rightAt && f < rightAt + 30 ? (
					<div style={{position: 'absolute', left: mx + 40, top: my - 60, fontSize: 34, fontWeight: 800, color: '#9A6A00', zIndex: 70}}>right-click</div>
				) : null}
				<Pointer x={p.x} y={p.y} />
				<Steps f={f} steps={['Open Files', 'Go into Practice', 'Right-click', 'New Folder', 'Type your name', 'Press Enter']} ats={[openAt, intoAt, rightAt, newAt, typeFrom, enterAt]} />
				<KeysOverlay keys={['Enter']} frame={f} at={enterAt} len={40} />
			</div>
		);
	}

	// beat 1: Save As
	const whereAt = t(0.2);
	const intoAt = t(0.3);
	const readAt = t(0.38);
	const nameAt = t(0.46);
	const typeFrom = t(0.5);
	const saveAt = t(0.62);
	const ctrlS = t(0.76);
	const inAmina = f >= intoAt + 4;
	const typed = 'my-goats'.slice(0, Math.floor(interpolate(f, [typeFrom, typeFrom + 24], [0, 8], clamp)));
	const dlg = f < saveAt + 4 ? pop(f, fps, 4) : 1 - appear(f, saveAt + 4, 8);
	const saved = f >= saveAt + 6;
	const ring = interpolate(f, [readAt, readAt + 8], [0, 1], clamp) * (0.8 + 0.2 * Math.sin(f / 4));
	// dialog geometry
	const DX = 120;
	const DY = 70;
	const DW = 940;
	const listItem = {x: DX + 120, y: DY + 300};
	const saveBtn = {x: DX + DW - 110, y: DY + 470};
	const p = glide(f, [
		[0, 900, 560],
		[intoAt - 18, 900, 560],
		[intoAt - 4, listItem.x, listItem.y],
		[saveAt - 18, listItem.x + 60, listItem.y + 40],
		[saveAt - 4, saveBtn.x, saveBtn.y],
	]);
	const toast = interpolate(f, [ctrlS + 6, ctrlS + 14, ctrlS + 60, ctrlS + 70], [0, 1, 1, 0], clamp);
	return (
		<div style={{position: 'relative', width: W, height: H, margin: '0 auto'}}>
			<MockWindow x={0} y={0} w={FW} h={H - 10} title={saved ? 'my-goats.odt – Writer' : 'Untitled 1 – Writer'} menu={['File', 'Edit', 'View', 'Insert']}>
				<div style={{position: 'absolute', left: 50, right: 50, top: 20, bottom: 0, background: '#FBFAF7', boxShadow: '0 0 0 2px #EEE8DC', padding: '30px 50px', fontSize: 40, lineHeight: 1.5}}>
					I have six goats.
					<br />
					Two are pregnant.
				</div>
			</MockWindow>
			{/* title-bar flash when saved */}
			{saved ? (
				<div style={{position: 'absolute', left: 60, top: 6, width: 480, height: 52, borderRadius: 12, border: `5px solid ${colors.good}`, opacity: interpolate(f, [saveAt + 6, saveAt + 12, saveAt + 70, saveAt + 80], [0, 1, 1, 0], clamp)}} />
			) : null}
			{dlg > 0.01 ? (
				<div
					style={{
						position: 'absolute',
						left: DX,
						top: DY,
						width: DW,
						height: 520,
						background: 'white',
						borderRadius: 22,
						boxShadow: '0 0 0 3px #CFC6B4, 0 24px 50px rgba(0,0,0,0.25)',
						transform: `scale(${dlg})`,
						zIndex: 10,
						overflow: 'hidden',
					}}
				>
					<div style={{height: 60, background: '#2F3A34', color: 'white', fontSize: 34, fontWeight: 800, display: 'flex', alignItems: 'center', padding: '0 22px'}}>💾 Save As</div>
					<div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '20px 30px 0'}}>
						<span style={{fontSize: 38, fontWeight: 800, width: 120}}>Name:</span>
						<div
							style={{
								flex: 1,
								height: 70,
								borderRadius: 12,
								border: `4px solid ${f >= nameAt ? topic.accent : '#CFC6B4'}`,
								display: 'flex',
								alignItems: 'center',
								padding: '0 18px',
								fontSize: 42,
								fontFamily: mono,
								fontWeight: 700,
							}}
						>
							{f >= typeFrom ? typed : <span style={{color: colors.muted}}>Untitled 1</span>}
							{f >= nameAt && f < saveAt ? <span style={{opacity: Math.floor(f / 8) % 2 ? 0.2 : 1}}>|</span> : null}
						</div>
					</div>
					<div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '18px 30px 0'}}>
						<span style={{fontSize: 38, fontWeight: 800, width: 120}}>Where:</span>
						<div
							style={{
								fontSize: 40,
								fontWeight: 800,
								padding: '6px 20px',
								borderRadius: 40,
								boxShadow: ring > 0 ? `0 0 0 ${6 + 4 * ring}px #F2C230` : '0 0 0 2px #E1DACB',
								background: '#F6F3EC',
							}}
						>
							📁 Practice{inAmina ? <span style={{color: topic.accent}}> › amina</span> : null}
						</div>
					</div>
					<div style={{margin: '20px 30px 0', height: 160, borderRadius: 14, boxShadow: '0 0 0 2px #E1DACB', padding: '10px 20px', fontSize: 38}}>
						{inAmina ? (
							<div style={{color: colors.muted, paddingTop: 10}}>(empty folder)</div>
						) : (
							<>
								<div style={{padding: '4px 0', background: f >= intoAt - 6 ? SEL : 'transparent', borderRadius: 8}}>📁 amina</div>
								<div style={{padding: '4px 0'}}>📄 market-list.odt</div>
							</>
						)}
					</div>
					<div style={{display: 'flex', justifyContent: 'flex-end', gap: 22, padding: '20px 30px'}}>
						<div style={{fontSize: 38, fontWeight: 800, padding: '10px 30px', borderRadius: 14, background: '#E4DCCB'}}>Cancel</div>
						<div style={{fontSize: 38, fontWeight: 800, padding: '10px 36px', borderRadius: 14, background: topic.accent, color: 'white', transform: `scale(${f >= saveAt && f < saveAt + 8 ? 0.94 : 1})`}}>Save</div>
					</div>
				</div>
			) : null}
			{/* the two questions */}
			<div style={{position: 'absolute', left: FW + 40, top: 10, width: W - FW - 40}}>
				{[
					{q: 'Where?', a: 'Read the folder name', at: whereAt, emoji: '📁'},
					{q: 'What name?', a: 'A good name', at: nameAt, emoji: '✏️'},
				].map((x, i) => (
					<div
						key={x.q}
						style={{
							background: 'white',
							borderRadius: 24,
							boxShadow: `0 0 0 4px ${topic.accent}`,
							padding: '16px 22px',
							marginBottom: 24,
							opacity: appear(f, x.at),
							transform: `scale(${pop(f, fps, x.at)})`,
						}}
					>
						<div style={{fontSize: 48, fontWeight: 800, color: topic.accent}}>
							{i + 1}. {x.q}
						</div>
						<div style={{fontSize: 36, fontWeight: 700}}>
							{x.emoji} {x.a}
						</div>
					</div>
				))}
				<div style={{fontSize: 40, fontWeight: 800, opacity: appear(f, ctrlS), lineHeight: 1.3}}>
					Next time:
					<br />
					<span style={{color: topic.accent}}>Ctrl+S</span> saves again, same place
				</div>
			</div>
			{toast > 0 ? (
				<div style={{position: 'absolute', left: 380, top: 300, fontSize: 52, fontWeight: 800, color: 'white', background: colors.good, borderRadius: 24, padding: '14px 34px', opacity: toast, zIndex: 40}}>
					✓ saved
				</div>
			) : null}
			<Ripple x={listItem.x} y={listItem.y} frame={f} at={intoAt} double />
			<Ripple x={saveBtn.x} y={saveBtn.y} frame={f} at={saveAt} />
			{f < saveAt + 20 ? <Pointer x={p.x} y={p.y} /> : null}
			<KeysOverlay keys={['Ctrl', 'S']} frame={f} at={ctrlS} len={50} />
		</div>
	);
};

/* ================================================================== */
/* FindRestore: beat 0 = open folders / search; beat 1 = bin, restore. */
/* ================================================================== */

export const FindRestore: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const t = clock(beats, beat);
	const f = beatFrame;

	if (beat === 0) {
		const intoAt = t(0.24);
		const orAt = t(0.5);
		const typeFrom = t(0.58);
		const resultAt = t(0.76);
		const inAmina = f >= intoAt + 4;
		const searching = f >= typeFrom - 4;
		const q = 'goats'.slice(0, Math.floor(interpolate(f, [typeFrom, typeFrom + 20], [0, 5], clamp)));
		const items: FItem[] = searching
			? f >= resultAt
				? [{name: 'my-goats.odt', kind: 'file', hl: '#E3F3EA', s: pop(f, fps, resultAt)}]
				: []
			: inAmina
				? [{name: 'my-goats.odt', kind: 'file', hl: f >= intoAt + 20 ? '#E3F3EA' : undefined}]
				: [
						{name: 'amina', kind: 'folder', hl: f >= intoAt - 4 ? SEL : undefined},
						{name: 'market-list.odt', kind: 'file'},
						{name: 'typing.odt', kind: 'file'},
					];
		const p = glide(f, [
			[0, 900, 520],
			[intoAt - 18, 900, 520],
			[intoAt - 4, cell(0).x, cell(0).y],
			[typeFrom - 20, cell(0).x, cell(0).y],
			[typeFrom - 6, FW - 160, 64 + 36],
		]);
		return (
			<div style={{position: 'relative', width: W, height: H, margin: '0 auto'}}>
				<FilesWindow path={searching ? ['Search'] : inAmina ? ['Desktop', 'Practice', 'amina'] : ['Desktop', 'Practice']} items={items} sideHl="🖥️ Desktop" search={searching ? q : null} />
				<Ripple x={cell(0).x} y={cell(0).y} frame={f} at={intoAt} double />
				<Ripple x={FW - 160} y={64 + 36} frame={f} at={typeFrom - 4} />
				<Pointer x={p.x} y={p.y} />
				<div style={{position: 'absolute', left: FW + 40, top: 0, width: W - FW - 40}}>
					<div style={{background: 'white', borderRadius: 24, boxShadow: `0 0 0 4px ${topic.accent}`, padding: '18px 24px', opacity: appear(f, 4)}}>
						<div style={{fontSize: 46, fontWeight: 800}}>📂 Open folders</div>
						<div style={{fontSize: 36, fontWeight: 700, color: colors.muted}}>Practice › amina</div>
					</div>
					<div style={{fontSize: 56, fontWeight: 800, textAlign: 'center', margin: '18px 0', color: topic.accent, opacity: appear(f, orAt)}}>or</div>
					<div style={{background: 'white', borderRadius: 24, boxShadow: `0 0 0 4px ${topic.accent}`, padding: '18px 24px', opacity: appear(f, orAt + 6), transform: `scale(${pop(f, fps, orAt + 6)})`}}>
						<div style={{fontSize: 46, fontWeight: 800}}>🔍 Search</div>
						<div style={{fontSize: 36, fontWeight: 700, color: colors.muted}}>type part of the name</div>
					</div>
				</div>
			</div>
		);
	}

	// beat 1: delete → bin → restore
	const delAt = t(0.03);
	const basketAt = t(0.14);
	const openAt = t(0.4);
	const rightAt = t(0.48);
	const restoreAt = t(0.58);
	const warnAt = t(0.7);
	const fly = interpolate(f, [delAt + 6, delAt + 26], [0, 1], clamp);
	const back = interpolate(f, [restoreAt + 4, restoreAt + 26], [0, 1], clamp);
	const inTrash = f >= openAt + 4 && f < restoreAt + 26;
	const trashSide = SIDEBAR[3];
	const trashPos = {x: 110, y: 64 + 74 + 14 + 3 * 74 + 30};
	const fileCell = cell(0);
	const bounce = interpolate(f, [delAt + 24, delAt + 30, delAt + 40], [0, 1, 0], clamp);
	const items: FItem[] = inTrash
		? [{name: 'my-goats.odt', kind: 'file', hl: f >= rightAt ? SEL : undefined, op: 1 - back}]
		: f >= restoreAt + 26
			? [{name: 'my-goats.odt', kind: 'file', hl: '#E3F3EA', s: pop(f, fps, restoreAt + 26)}]
			: [{name: 'my-goats.odt', kind: 'file', hl: f >= delAt - 6 && f < delAt + 6 ? SEL : undefined, op: f >= delAt + 6 ? 0 : 1}];
	const menuA = f >= rightAt && f < restoreAt + 4 ? appear(f, rightAt, 5) : 0;
	const p = glide(f, [
		[0, 700, 500],
		[openAt - 18, 700, 500],
		[openAt - 4, trashPos.x, trashPos.y],
		[rightAt - 16, trashPos.x, trashPos.y],
		[rightAt - 4, fileCell.x, fileCell.y],
		[restoreAt - 14, fileCell.x, fileCell.y],
		[restoreAt - 4, fileCell.x + 120, fileCell.y + 60],
	]);
	// flying file (to the bin, and back)
	let flyer: {x: number; y: number; o: number} | null = null;
	if (fly > 0 && fly < 1) flyer = {x: interpolate(fly, [0, 1], [fileCell.x, trashPos.x]), y: interpolate(fly, [0, 1], [fileCell.y, trashPos.y]) - Math.sin(fly * Math.PI) * 120, o: 1};
	if (back > 0 && back < 1) flyer = {x: interpolate(back, [0, 1], [fileCell.x, fileCell.x + 260]), y: fileCell.y - Math.sin(back * Math.PI) * 140, o: 1 - back * 0.3};
	const warn = pop(f, fps, warnAt);
	return (
		<div style={{position: 'relative', width: W, height: H, margin: '0 auto'}}>
			<FilesWindow path={inTrash ? ['Trash'] : ['Desktop', 'Practice', 'amina']} items={items} sideHl={inTrash ? trashSide : '🖥️ Desktop'} trashBounce={bounce}>
				<CtxMenu x={fileCell.x + 40} y={fileCell.y - 24} items={['Restore', 'Delete for ever']} hot={f >= restoreAt - 14 ? 0 : undefined} a={menuA} />
			</FilesWindow>
			{flyer ? <div style={{position: 'absolute', left: flyer.x - 45, top: flyer.y - 55, fontSize: 90, opacity: flyer.o, zIndex: 50}}>📄</div> : null}
			<Ripple x={trashPos.x} y={trashPos.y} frame={f} at={openAt} />
			<Ripple x={fileCell.x} y={fileCell.y} frame={f} at={rightAt} />
			<Ripple x={fileCell.x + 120} y={fileCell.y + 60} frame={f} at={restoreAt} />
			{f >= openAt - 20 ? <Pointer x={p.x} y={p.y} /> : null}
			{/* right: the basket, then the warning */}
			<div style={{position: 'absolute', left: FW + 40, top: 0, width: W - FW - 40}}>
				<div style={{background: 'white', borderRadius: 24, boxShadow: `0 0 0 4px ${topic.accent}`, padding: '16px 22px', textAlign: 'center', opacity: appear(f, basketAt), transform: `scale(${pop(f, fps, basketAt)})`}}>
					<div style={{fontSize: 100}}>🧺</div>
					<div style={{fontSize: 40, fontWeight: 800}}>Bin / Trash = a rubbish basket</div>
					<div style={{fontSize: 36, fontWeight: 700, color: colors.good, opacity: appear(f, restoreAt + 10)}}>Restore brings it back ✓</div>
				</div>
				<div
					style={{
						marginTop: 24,
						background: '#FFF3F1',
						border: `6px solid ${colors.bad}`,
						borderRadius: 24,
						padding: '16px 22px',
						fontSize: 44,
						fontWeight: 800,
						color: colors.bad,
						textAlign: 'center',
						opacity: f >= warnAt ? 1 : 0,
						transform: `scale(${warn})`,
					}}
				>
					⚠️ Empty the bin = gone for ever
				</div>
			</div>
			<KeysOverlay keys={['Delete']} frame={f} at={delAt} len={26} style={{right: W - FW + 20}} />
		</div>
	);
};

export const visuals = {FilesFolders, SaveWork, FindRestore};
