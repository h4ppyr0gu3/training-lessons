import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, font, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {
	BLUE,
	Btn,
	Cursor,
	CursorKind,
	Dialog,
	DocWords,
	Field,
	Glyph,
	KeyCombo,
	MaizePhoto,
	CursorShape,
	Menu,
	MockWindow,
	Ripple,
	SERIF,
	WRITER,
	beatClock,
	glide,
	kf,
	layoutDoc,
	menuRowY,
	wordAt,
	writerGeom,
} from './1-13';
import {PANEL_X, WH, WW} from './1-14';

/*
 * Lesson 1.15 "Writer: tables, pictures and PDF".
 * WriterNotice: props.steps[beat] = table | picture | spell | preview | pdf | why
 */

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const TITLE = 'Hillside Co-op: prices this week';
const SANS = '"Liberation Sans", sans-serif';

const Title: React.FC<{size?: number}> = ({size = 40}) => (
	<div style={{fontFamily: SANS, fontWeight: 700, fontSize: size, color: '#111', whiteSpace: 'nowrap'}}>{TITLE}</div>
);

const CELLS = ['Crop', 'Price per kg', 'Maize', '?', 'Beans', '?', 'Tomatoes', '?'];

/** The price table inside the page. `filled` cells shown; `cur` = cell with the caret. */
const PriceTable: React.FC<{w: number; rows: number; filled: number; cur?: number; rowH?: number; fs?: number; f?: number; newRow?: number}> = ({
	w,
	rows,
	filled,
	cur = -1,
	rowH = 52,
	fs = 30,
	f = 0,
	newRow = 0,
}) => (
	<div style={{position: 'relative', width: w, border: '2px solid #333', boxSizing: 'border-box'}}>
		{Array.from({length: rows}).map((_, r) => (
			<div
				key={r}
				style={{
					display: 'flex',
					height: r === rows - 1 && newRow < 1 && rows > 4 ? rowH * newRow : rowH,
					overflow: 'hidden',
					borderTop: r ? '1px solid #333' : 'none',
					background: r === rows - 1 && rows > 4 ? `rgba(242,183,5,${0.35 * (1 - Math.min(1, Math.max(0, (f - 0) / 1)))})` : 'transparent',
				}}
			>
				{[0, 1].map((c) => {
					const i = r * 2 + c;
					const t = i < filled ? CELLS[i] ?? '' : '';
					return (
						<div
							key={c}
							style={{
								flex: 1,
								borderLeft: c ? '1px solid #333' : 'none',
								padding: '0 12px',
								fontFamily: SERIF,
								fontSize: fs,
								lineHeight: `${rowH}px`,
								fontWeight: r === 0 ? 700 : 400,
								color: t === '?' ? BLUE : '#111',
								background: i === cur ? 'rgba(53,132,228,0.10)' : 'transparent',
								position: 'relative',
								whiteSpace: 'nowrap',
							}}
						>
							{t === '?' ? <b>?</b> : t}
							{i === cur && Math.floor(f / 15) % 2 === 0 ? (
								<span style={{display: 'inline-block', width: 3, height: fs, background: '#111', verticalAlign: 'middle', marginLeft: 2}} />
							) : null}
						</div>
					);
				})}
			</div>
		))}
	</div>
);

/** The finished notice, drawn small (for preview and phones). */
export const NoticePage: React.FC<{w: number; h: number}> = ({w, h}) => {
	const s = w / 600;
	const land = w > h;
	return (
		<div style={{width: w, height: h, background: 'white', boxShadow: '0 4px 14px rgba(0,0,0,0.25)', position: 'relative', overflow: 'hidden'}}>
			<div style={{position: 'absolute', left: 45 * s, top: 40 * s, transform: `scale(${s})`, transformOrigin: 'top left', width: 510}}>
				<div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, color: '#111'}}>{TITLE}</div>
				<div style={{display: 'flex', gap: 20, marginTop: 16, flexDirection: land ? 'row' : 'column'}}>
					<PriceTable w={land ? 300 : 510} rows={4} filled={8} rowH={34} fs={20} />
					<div style={{width: land ? 190 : 260, height: land ? 130 : 170, marginTop: land ? 0 : 8}}>
						<MaizePhoto w={land ? 190 : 260} h={land ? 130 : 170} />
					</div>
				</div>
				<div style={{fontFamily: SERIF, fontSize: 20, marginTop: 14}}>The co-op meeting is on Saturday.</div>
			</div>
		</div>
	);
};

const SideText: React.FC<{text: string; f: number; at: number; top: number; color?: string; size?: number}> = ({text, f, at, top, color, size = 44}) => {
	const a = appear(f, at, 10);
	return (
		<div
			style={{
				position: 'absolute',
				left: PANEL_X,
				top,
				width: 1700 - PANEL_X,
				textAlign: 'center',
				fontSize: size,
				fontWeight: 800,
				color: color ?? colors.ink,
				opacity: a,
				transform: `translateY(${(1 - a) * 14}px)`,
				lineHeight: 1.15,
			}}
		>
			{text}
		</div>
	);
};

const FILE_MENU = ['New ›', 'Open…', 'Recent Documents ›', '-', 'Save', 'Save As…', 'Export As ›', '-', 'Print Preview', 'Print…', '-', 'Exit LibreOffice'];
const TABLE_MENU = ['Insert Table…', 'Insert ›', 'Delete ›', 'Select ›', '-', 'Size ›', 'Properties…'];
const INSERT_MENU = ['Image…', 'Chart…', 'Media ›', '-', 'Text Box', 'Comment', 'Hyperlink…', '-', 'Special Character…'];
const EXPORT_SUB = ['Export…', 'Export as PDF…', 'Export Directly as PDF', 'Export as EPUB…'];

export const WriterNotice: Visual = ({beat, beatFrame: f, beats, steps = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = beatClock(beats, beat);
	const step = (steps as string[])[beat] ?? 'table';
	const g = writerGeom(WW, WH);
	const tx = g.text.x;
	const ty = g.text.y;
	let win: React.ReactNode = null;
	let over: React.ReactNode = null;
	let side: React.ReactNode = null;

	/** open a top menu: returns the drop-down position and item centre helper */
	const menuAt = (name: string) => {
		const d = g.dropdown(name);
		return {d, item: (items: string[], i: number) => ({x: d.x + 120, y: d.y + menuRowY(items, i)})};
	};

	if (step === 'table') {
		const m = menuAt('Table');
		const open = T(0.04);
		const pick = T(0.13);
		const dlgIn = appear(f, pick + 4, 8);
		const rowsTyped = f > T(0.24);
		const insert = T(0.33);
		const dlgOut = f > insert + 4;
		const typeA = T(0.38);
		const typeB = T(0.84);
		const per = (typeB - typeA) / 8;
		const filled = f < typeA ? 0 : Math.min(8, Math.floor((f - typeA) / per) + 1);
		const lastTab = T(0.92);
		const rows = f > lastTab ? 5 : 4;
		const tabs = Array.from({length: 7}).map((_, i) => typeA + per * (i + 1) - 6);
		const dx = 330;
		const dy = 150;
		const ins = {x: dx + 600 - 110, y: dy + 42 + 290 - 40};
		const tableTop = 70;
		const cellPos = (i: number) => ({x: tx + (i % 2) * (g.text.w / 2) + 120, y: ty + tableTop + Math.floor(i / 2) * 52 + 26});
		const P = glide(f, [
			[T(0), 800, 560],
			[open - 2, g.menu.Table.x + 30, WRITER.TITLE_H + 19],
			[pick - 4, m.item(TABLE_MENU, 0).x, m.item(TABLE_MENU, 0).y],
			[T(0.2), dx + 330, dy + 180],
			[insert - 4, ins.x, ins.y],
			[typeA - 2, cellPos(0).x, cellPos(0).y + 60],
			[T(0.95), cellPos(0).x + 40, cellPos(0).y + 290],
		]);
		const menuOpen = f > open && f < pick + 4;
		win = (
			<MockWindow w={WW} h={WH} activeMenu={menuOpen ? 'Table' : undefined} status="Page 1 of 1   ·   Table1">
				<Title />
				{f > insert + 4 ? (
					<div style={{position: 'absolute', left: 0, top: tableTop, transform: `scaleY(${pop(f, fps, insert + 4)})`, transformOrigin: 'top'}}>
						<PriceTable w={g.text.w} rows={rows} filled={filled} cur={f > lastTab ? 8 : filled - 1} f={f} newRow={rows > 4 ? kf(f, [[lastTab, 0], [lastTab + 10, 1]]) : 0} />
					</div>
				) : null}
			</MockWindow>
		);
		over = (
			<>
				{menuOpen ? <Menu x={m.d.x} y={m.d.y} items={TABLE_MENU} active={f > pick - 10 ? 0 : -1} /> : null}
				{f > pick && !dlgOut ? (
					<Dialog x={dx} y={dy} w={600} h={330} title="Insert Table" opacity={dlgIn}>
						<div style={{position: 'absolute', left: 30, top: 26, fontSize: 26, display: 'grid', gridTemplateColumns: '150px 1fr', rowGap: 18, alignItems: 'center'}}>
							<span>Name:</span>
							<Field value="Table1" w={300} />
							<span>Columns:</span>
							<div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
								<Field value="2" w={120} />
								<span style={{fontSize: 22, color: '#666'}}>– +</span>
							</div>
							<span>Rows:</span>
							<div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
								<Field value={rowsTyped ? '4' : '2'} w={120} selected={!rowsTyped && f > T(0.2)} />
								<span style={{fontSize: 22, color: '#666'}}>– +</span>
							</div>
						</div>
						<div style={{position: 'absolute', right: 24, bottom: 18, display: 'flex', gap: 14}}>
							<Btn label="Cancel" />
							<Btn label="Insert" primary hot={f > insert - 16 ? 1 : 0} />
						</div>
					</Dialog>
				) : null}
				<Ripple x={P.x} y={P.y} f={f} at={[open, pick, insert]} />
				<Cursor x={P.x} y={P.y} kind={P.y > WRITER.TOP + 18 && !(f > pick && !dlgOut) ? 'ibeam' : 'arrow'} size={60} />
			</>
		);
		side = (
			<>
				<SideText text="2 columns" f={f} at={T(0.2)} top={30} color={BLUE} />
				<SideText text="4 rows" f={f} at={T(0.24)} top={90} color={BLUE} />
				{tabs.map((t, i) => (
					<KeyCombo key={i} keys={['Tab ⇥']} f={f} at={t} hold={10} x={PANEL_X + 50} y={220} size={46} />
				))}
				<KeyCombo keys={['Tab ⇥']} f={f} at={lastTab - 8} hold={24} x={PANEL_X + 50} y={220} size={46} />
				<SideText text="Tab = next cell" f={f} at={typeA + 20} top={380} color={topic.accent} />
				<SideText text="last cell + Tab = new row" f={f} at={lastTab + 6} top={470} size={36} />
				<SideText text="? = your market price" f={f} at={T(0.6)} top={585} size={30} color={BLUE} />
			</>
		);
	}

	if (step === 'picture') {
		const m = menuAt('Insert');
		const open = T(0.03);
		const pick = T(0.12);
		const drop = T(0.18);
		const click = T(0.34);
		const dragA = T(0.42);
		const dragB = T(0.6);
		const moveA = T(0.76);
		const moveB = T(0.92);
		const shrink = kf(f, [
			[dragA, 0],
			[dragB, 1],
		]);
		const mv = kf(f, [
			[moveA, 0],
			[moveB, 1],
		]);
		const pw = interpolate(shrink, [0, 1], [960, 420]);
		const ph = pw * 0.6;
		const px = interpolate(mv, [0, 1], [0, 380]);
		const py = 64 + mv * 10;
		const dropS = pop(f, fps, drop);
		const corner = {x: tx + px + pw, y: ty + py + ph};
		const centre = {x: tx + px + pw / 2, y: ty + py + ph / 2};
		const P = glide(f, [
			[T(0), 800, 560],
			[open - 2, g.menu.Insert.x + 30, WRITER.TITLE_H + 19],
			[pick - 4, m.item(INSERT_MENU, 0).x, m.item(INSERT_MENU, 0).y],
			[T(0.26), 700, 420],
			[click - 2, 700, 420],
			[dragA - 4, tx + 960, ty + 64 + 576],
		]);
		let cp = P;
		if (f > dragA - 4) cp = corner;
		if (f > dragB + 4) {
			const q = glide(f, [
				[dragB + 4, corner.x, corner.y],
				[moveA - 4, tx + 210, ty + 64 + 126],
			]);
			cp = f < moveA ? q : centre;
		}
		// the corner is below the visible page at the start: clamp the pointer to the window
		const cy = Math.min(cp.y, WH - 50);
		const kind: CursorKind = f > dragA - 8 && f < dragB + 8 ? 'resize-d1' : f > moveA - 10 ? 'move' : f > T(0.2) ? 'ibeam' : 'arrow';
		const selected = f > click;
		const menuOpen = f > open && f < pick + 4;
		const handles = [0, 0.5, 1].flatMap((hx) => [0, 0.5, 1].map((hy) => [hx, hy] as [number, number])).filter(([a, b]) => !(a === 0.5 && b === 0.5));
		win = (
			<MockWindow w={WW} h={WH} activeMenu={menuOpen ? 'Insert' : undefined} status={selected ? `Image   ·   ${Math.round(pw / 38)} cm × ${Math.round(ph / 38)} cm` : 'Page 1 of 1'}>
				<Title />
				{f > drop ? (
					<div style={{position: 'absolute', left: px, top: py, width: pw, height: ph, transform: `scale(${dropS})`, transformOrigin: 'top left'}}>
						<MaizePhoto w={pw} h={ph} />
						{selected
							? handles.map(([hx, hy], i) => (
									<div key={i} style={{position: 'absolute', left: hx * pw - 8, top: hy * ph - 8, width: 16, height: 16, background: '#3584E4', border: '2px solid white'}} />
								))
							: null}
					</div>
				) : null}
			</MockWindow>
		);
		over = (
			<>
				{menuOpen ? <Menu x={m.d.x} y={m.d.y} items={INSERT_MENU} active={f > pick - 10 ? 0 : -1} /> : null}
				<Ripple x={cp.x} y={cy} f={f} at={[open, pick, click]} />
				<Cursor x={cp.x} y={cy} kind={kind} size={70} />
			</>
		);
		side = (
			<>
				<SideText text="too big!" f={f} at={T(0.24)} top={30} color={colors.bad} />
				<div style={{position: 'absolute', left: PANEL_X, top: 150, width: 1700 - PANEL_X, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 34}}>
					<div style={{textAlign: 'center', opacity: appear(f, dragA - 6)}}>
						<CursorBadge kind="resize-d1" on={kind === 'resize-d1'} />
						<div style={{fontSize: 38, fontWeight: 800, marginTop: 6}}>resize</div>
					</div>
					<div style={{textAlign: 'center', opacity: appear(f, moveA - 10)}}>
						<CursorBadge kind="move" on={kind === 'move'} />
						<div style={{fontSize: 38, fontWeight: 800, marginTop: 6}}>move</div>
					</div>
				</div>
			</>
		);
	}

	if (step === 'spell') {
		const words = ['The', 'co-op', 'meating', 'is', 'on', 'Saterday.', 'Bring', 'your', 'tomatos.'];
		const rc1 = T(0.24);
		const fix1 = T(0.44);
		const rc2 = T(0.5);
		const fix2 = T(0.6);
		const f7 = T(0.8);
		const fix3 = T(0.97);
		const w = words.map((t) => ({t}));
		if (f > fix1) w[2] = {t: 'meeting'};
		if (f > fix2) w[5] = {t: 'Saturday.'};
		if (f > fix3) w[8] = {t: 'tomatoes.'};
		const L = layoutDoc(
			[{words: TITLE, size: 40, bold: true, family: SANS}, {words: w.map((x) => ({...x, wavy: /meating|Saterday|tomatos/.test(x.t)}))}],
			g.text.w,
			40,
		);
		const at = (i: number) => {
			const p = wordAt(L, L.words.findIndex((x) => x.para === 1) + i);
			return {x: tx + p.x, y: ty + p.y};
		};
		const m1 = ['meeting', 'meting', 'melting', '-', 'Ignore All', 'Add to Dictionary'];
		const m2 = ['Saturday', 'Sater day', '-', 'Ignore All', 'Add to Dictionary'];
		const a1 = at(2);
		const a2 = at(5);
		const menu1 = {x: a1.x + 4, y: a1.y + 10};
		const menu2 = {x: a2.x + 4, y: a2.y + 10};
		const dlgX = 230;
		const dlgY = 110;
		const correctBtn = {x: dlgX + 780 - 110, y: dlgY + 42 + 150};
		const P = glide(f, [
			[T(0), 900, 560],
			[rc1 - 4, a1.x, a1.y],
			[T(0.36), a1.x, a1.y],
			[fix1 - 4, menu1.x + 100, menu1.y + menuRowY(m1, 0)],
			[rc2 - 4, a2.x, a2.y],
			[T(0.55), a2.x, a2.y],
			[fix2 - 4, menu2.x + 100, menu2.y + menuRowY(m2, 0)],
			[f7 + 10, 1000, 560],
			[fix3 - 6, correctBtn.x, correctBtn.y],
		]);
		const show1 = f > rc1 && f < fix1 + 2;
		const show2 = f > rc2 && f < fix2 + 2;
		const dlg = f > f7 + 10 && f < fix3 + 6;
		win = (
			<MockWindow w={WW} h={WH} status="Page 1 of 1   ·   English (UK)">
				<DocWords L={L} />
			</MockWindow>
		);
		over = (
			<>
				{show1 ? <Menu x={menu1.x} y={menu1.y} items={m1} active={f > T(0.39) ? 0 : -1} w={300} /> : null}
				{show2 ? <Menu x={menu2.x} y={menu2.y} items={m2} active={f > T(0.57) ? 0 : -1} w={300} /> : null}
				{dlg ? (
					<Dialog x={dlgX} y={dlgY} w={780} h={400} title="Spelling: English (UK)" opacity={appear(f, f7 + 10, 8)}>
						<div style={{position: 'absolute', left: 24, top: 18, fontSize: 24}}>Not in dictionary</div>
						<div style={{position: 'absolute', left: 24, top: 56, width: 500, height: 80, background: 'white', border: '1px solid #BBB', borderRadius: 6, fontFamily: SERIF, fontSize: 30, padding: '18px 14px', boxSizing: 'border-box'}}>
							Bring your <span style={{color: '#E01B24'}}>tomatos</span>.
						</div>
						<div style={{position: 'absolute', left: 24, top: 156, fontSize: 24}}>Suggestions</div>
						<div style={{position: 'absolute', left: 24, top: 192, width: 500, background: 'white', border: '1px solid #BBB', borderRadius: 6, fontSize: 28, lineHeight: '44px'}}>
							<div style={{background: '#3584E4', color: 'white', padding: '0 14px'}}>tomatoes</div>
							<div style={{padding: '0 14px'}}>tomato's</div>
						</div>
						<div style={{position: 'absolute', right: 24, top: 126, display: 'flex', flexDirection: 'column', gap: 12}}>
							<Btn label="Correct" primary hot={f > fix3 - 20 ? 1 : 0} w={190} />
							<Btn label="Ignore" w={190} />
							<Btn label="Close" w={190} />
						</div>
					</Dialog>
				) : null}
				<Ripple x={P.x} y={P.y} f={f} at={[rc1, fix1, rc2, fix2, fix3]} color="#F2B705" />
				<Cursor x={P.x} y={P.y} kind={P.y > WRITER.TOP + 18 && !show1 && !show2 && !dlg ? 'ibeam' : 'arrow'} size={60} />
			</>
		);
		side = (
			<>
				<SideText text="right-click" f={f} at={rc1 - 4} top={30} color={BLUE} />
				<SideText text="Writer suggests," f={f} at={T(0.52)} top={130} size={40} />
				<SideText text="you decide" f={f} at={T(0.6)} top={235} size={44} color={topic.accent} />
				<KeyCombo keys={['F7']} f={f} at={f7} hold={60} x={PANEL_X + 80} y={340} size={50} />
				<SideText text="whole document" f={f} at={f7 + 10} top={480} size={36} />
			</>
		);
	}

	if (step === 'preview') {
		const m = menuAt('File');
		const open = T(0.02);
		const pick = T(0.1);
		const inPrev = f > pick + 4;
		const land = kf(f, [
			[T(0.44), 0],
			[T(0.5), 1],
			[T(0.6), 1],
			[T(0.66), 0],
		]);
		const pw = interpolate(land, [0, 1], [320, 452]);
		const ph = interpolate(land, [0, 1], [452, 320]);
		const glowBtn = f > T(0.72) ? 0.5 + 0.5 * Math.sin(f / 5) : 0;
		const P = glide(f, [
			[T(0), 800, 560],
			[open - 2, g.menu.File.x + 25, WRITER.TITLE_H + 19],
			[pick - 4, m.item(FILE_MENU, 8).x, m.item(FILE_MENU, 8).y],
			[T(0.3), 1050, 560],
		]);
		const menuOpen = f > open && f < pick + 4;
		const workspace = inPrev ? (
			<div style={{position: 'absolute', left: 0, top: WRITER.TITLE_H + WRITER.MENU_H + WRITER.TB_H * 2, width: WW, height: WH - WRITER.TITLE_H - WRITER.MENU_H - WRITER.TB_H * 2 - WRITER.STATUS_H, background: '#9A9A9A'}}>
				<div style={{position: 'absolute', left: WW / 2 - pw / 2, top: (WH - WRITER.TITLE_H - WRITER.MENU_H - WRITER.TB_H * 2 - WRITER.STATUS_H) / 2 - ph / 2}}>
					<NoticePage w={pw} h={ph} />
				</div>
				<div style={{position: 'absolute', right: 24, top: 16}}>
					<Btn label="✕ Close Preview" hot={glowBtn} w={250} />
				</div>
			</div>
		) : undefined;
		win = <MockWindow w={WW} h={WH} activeMenu={menuOpen ? 'File' : undefined} workspace={workspace} status={inPrev ? 'Page 1 of 1   ·   Print Preview' : 'Page 1 of 1'} />;
		if (!inPrev) {
			win = (
				<MockWindow w={WW} h={WH} activeMenu={menuOpen ? 'File' : undefined}>
					<Title />
				</MockWindow>
			);
		}
		over = (
			<>
				{menuOpen ? <Menu x={m.d.x} y={m.d.y} items={FILE_MENU} active={f > pick - 10 ? 8 : -1} /> : null}
				<Ripple x={P.x} y={P.y} f={f} at={[open, pick]} />
				<Cursor x={P.x} y={P.y} kind="arrow" size={60} />
			</>
		);
		side = (
			<>
				<SideText text={land > 0.5 ? 'Landscape' : 'Portrait'} f={f} at={T(0.3)} top={30} color={BLUE} size={48} />
				<div style={{position: 'absolute', left: PANEL_X + 100, top: 110, opacity: appear(f, T(0.3))}}>
					<div style={{width: interpolate(land, [0, 1], [80, 112]), height: interpolate(land, [0, 1], [112, 80]), border: `5px solid ${BLUE}`, borderRadius: 6, background: 'white'}} />
				</div>
				<div style={{position: 'absolute', left: PANEL_X, top: 290, width: 1700 - PANEL_X, textAlign: 'center', fontSize: 90, opacity: appear(f, T(0.72))}}>🖨️</div>
				<SideText text="Check first, print once" f={f} at={T(0.78)} top={410} color={topic.accent} />
			</>
		);
	}

	if (step === 'pdf') {
		const m = menuAt('File');
		const ctrlS = T(0.02);
		const open = T(0.22);
		const exp = T(0.32);
		const pdf = T(0.44);
		const exportBtnAt = T(0.6);
		const saveAt = T(0.84);
		const subX = m.d.x + 330 - 4;
		const subY = m.d.y + menuRowY(FILE_MENU, 6) - 27;
		const optOpen = f > pdf + 4 && f < exportBtnAt + 4;
		const saveOpen = f > exportBtnAt + 4 && f < saveAt + 4;
		const P = glide(f, [
			[T(0), 800, 560],
			[open - 2, g.menu.File.x + 25, WRITER.TITLE_H + 19],
			[exp - 4, m.item(FILE_MENU, 6).x, m.item(FILE_MENU, 6).y],
			[exp + 4, m.item(FILE_MENU, 6).x + 180, m.item(FILE_MENU, 6).y],
			[pdf - 4, subX + 140, subY + menuRowY(EXPORT_SUB, 1)],
			[exportBtnAt - 4, 330 + 700 - 100, 120 + 400 - 40],
			[saveAt - 4, 300 + 760 - 100, 140 + 42 + 40],
			[T(0.98), 1000, 560],
		]);
		const menuOpen = f > open && f < pdf + 4;
		win = (
			<MockWindow w={WW} h={WH} activeMenu={menuOpen ? 'File' : undefined} title="prices-notice.odt — LibreOffice Writer">
				<Title />
				<div style={{marginTop: 20}}>
					<PriceTable w={g.text.w} rows={4} filled={8} />
				</div>
			</MockWindow>
		);
		over = (
			<>
				{menuOpen ? <Menu x={m.d.x} y={m.d.y} items={FILE_MENU} active={f > exp - 6 ? 6 : -1} /> : null}
				{menuOpen && f > exp ? <Menu x={subX} y={subY} items={EXPORT_SUB} active={f > pdf - 8 ? 1 : -1} w={360} /> : null}
				{optOpen ? (
					<Dialog x={330} y={120} w={700} h={400} title="PDF Options" opacity={appear(f, pdf + 4, 8)}>
						<div style={{display: 'flex', gap: 24, padding: '14px 24px', fontSize: 22, borderBottom: '1px solid #CCC'}}>
							<b>General</b>
							<span>Initial View</span>
							<span>User Interface</span>
							<span>Links</span>
							<span>Security</span>
						</div>
						<div style={{padding: '20px 30px', fontSize: 24, lineHeight: '46px'}}>
							<div>◉ All pages</div>
							<div>☑ Export comments</div>
							<div>☐ Hybrid PDF</div>
						</div>
						<div style={{position: 'absolute', right: 24, bottom: 18, display: 'flex', gap: 14}}>
							<Btn label="Cancel" />
							<Btn label="Export" primary hot={f > exportBtnAt - 16 ? 1 : 0} />
						</div>
					</Dialog>
				) : null}
				{saveOpen ? (
					<Dialog x={300} y={140} w={760} h={360} title="Export" opacity={appear(f, exportBtnAt + 4, 8)}>
						<div style={{position: 'absolute', left: 24, top: 18, display: 'flex', gap: 8, alignItems: 'center', fontSize: 24}}>
							<div style={{padding: '8px 16px', borderRadius: 6, background: '#E1DED9'}}>Practice</div>
							<div>›</div>
							<div style={{padding: '8px 16px', borderRadius: 6, background: '#3584E4', color: 'white'}}>amina</div>
						</div>
						<div style={{position: 'absolute', right: 24, top: 14}}>
							<Btn label="Save" primary hot={f > saveAt - 16 ? 1 : 0} w={150} />
						</div>
						<div style={{position: 'absolute', left: 24, top: 130, display: 'flex', alignItems: 'center', gap: 16, fontSize: 26}}>
							<span style={{width: 100}}>Name:</span>
							<Field value="prices-notice" w={560} />
						</div>
						<div style={{position: 'absolute', left: 24, top: 200, display: 'flex', alignItems: 'center', gap: 16, fontSize: 26}}>
							<span style={{width: 100}}>Type:</span>
							<div style={{width: 560, height: 46, border: '1px solid #BBB', borderRadius: 6, background: 'white', display: 'flex', alignItems: 'center', padding: '0 12px', boxSizing: 'border-box', fontSize: 24}}>
								PDF – Portable Document Format (.pdf)
							</div>
						</div>
					</Dialog>
				) : null}
				<Ripple x={P.x} y={P.y} f={f} at={[open, pdf, exportBtnAt, saveAt]} />
				<Cursor x={P.x} y={P.y} kind="arrow" size={60} />
			</>
		);
		const odt = appear(f, T(0.06), 10);
		const pdfIn = appear(f, saveAt + 8, 10);
		side = (
			<>
				<KeyCombo keys={['Ctrl', 'S']} f={f} at={ctrlS} hold={30} x={PANEL_X + 30} y={20} size={44} />
				<SideText text="Save first ✓" f={f} at={ctrlS + 20} top={160} color={colors.good} size={38} />
				<div style={{position: 'absolute', left: PANEL_X, top: 250, width: 1700 - PANEL_X, display: 'flex', justifyContent: 'center', gap: 20}}>
					<div style={{textAlign: 'center', opacity: odt}}>
						<Glyph kind="odt" size={120} />
						<div style={{fontSize: 24, fontWeight: 800}}>prices-notice.odt</div>
					</div>
				</div>
				<div style={{position: 'absolute', left: PANEL_X, top: 440, width: 1700 - PANEL_X, display: 'flex', justifyContent: 'center', opacity: pdfIn, transform: `scale(${0.6 + 0.4 * pdfIn})`}}>
					<div style={{textAlign: 'center'}}>
						<Glyph kind="pdf" size={120} />
						<div style={{fontSize: 24, fontWeight: 800}}>prices-notice.pdf</div>
					</div>
				</div>
			</>
		);
	}

	if (step === 'why') {
		const copy = appear(f, T(0.02), 12);
		const dev = [T(0.22), T(0.3), T(0.38)];
		const lock = T(0.6);
		const keep = T(0.8);
		return (
			<div style={{position: 'relative', width: 1700, height: '100%', fontFamily: font}}>
				{/* laptop */}
				<div style={{position: 'absolute', left: 40, top: 40, opacity: appear(f, dev[0]), transform: `scale(${0.8 + 0.2 * pop(f, fps, dev[0])})`}}>
					<div style={{width: 560, height: 360, background: '#2B2F33', borderRadius: '18px 18px 0 0', padding: 18, boxSizing: 'border-box', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
						<div style={{width: 524, height: 324, background: '#EEE', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
							<NoticePage w={226} h={318} />
						</div>
					</div>
					<div style={{width: 640, height: 26, marginLeft: -40, background: '#9AA1A8', borderRadius: '0 0 18px 18px'}} />
				</div>
				{/* phones */}
				{[0, 1].map((i) => (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: 700 + i * 260,
							top: 40 + i * 30,
							width: 220,
							height: 420,
							background: i ? '#3A3F45' : '#1E2226',
							borderRadius: 32,
							padding: '30px 12px',
							boxSizing: 'border-box',
							opacity: appear(f, dev[i + 1]),
							transform: `scale(${0.8 + 0.2 * pop(f, fps, dev[i + 1])})`,
						}}
					>
						<div style={{width: 196, height: 360, background: '#EEE', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
							<NoticePage w={190} h={268} />
						</div>
					</div>
				))}
				<div style={{position: 'absolute', left: 40, top: 500, width: 1180, textAlign: 'center', fontSize: 54, fontWeight: 800, color: topic.accent, opacity: appear(f, T(0.42))}}>
					Looks the same everywhere ✓
				</div>
				{/* files */}
				<div style={{position: 'absolute', left: 1280, top: 20, width: 420, display: 'flex', flexDirection: 'column', gap: 26, alignItems: 'center'}}>
					<div style={{textAlign: 'center', opacity: copy, position: 'relative'}}>
						<Glyph kind="pdf" size={150} />
						<div style={{fontSize: 34, fontWeight: 800}}>prices-notice.pdf</div>
						<div style={{fontSize: 32, color: colors.muted}}>like a photocopy</div>
						<div style={{position: 'absolute', left: -40, top: 20, fontSize: 64, opacity: appear(f, lock)}}>🔒</div>
						<div style={{position: 'absolute', right: -40, top: 20, fontSize: 64, opacity: appear(f, lock + 10)}}>📤</div>
					</div>
					<div style={{textAlign: 'center', opacity: appear(f, keep), position: 'relative'}}>
						<Glyph kind="odt" size={130} />
						<div style={{fontSize: 34, fontWeight: 800}}>prices-notice.odt</div>
						<div style={{fontSize: 32, color: colors.muted}}>keep it to make changes</div>
						<div style={{position: 'absolute', right: -30, top: 10, fontSize: 64, opacity: appear(f, keep + 8)}}>✏️</div>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div style={{position: 'relative', width: 1700, height: '100%', fontFamily: font}}>
			<div style={{position: 'absolute', left: 0, top: 0}}>{win}</div>
			{over}
			{side}
		</div>
	);
};

const CursorBadge: React.FC<{kind: CursorKind; on: boolean}> = ({kind, on}) => {
	const topic = useTopic();
	return (
		<div
			style={{
				width: 150,
				height: 150,
				borderRadius: 30,
				background: 'white',
				border: `6px solid ${on ? topic.accent : colors.line}`,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				transform: `scale(${on ? 1.08 : 1})`,
			}}
		>
			<CursorShapeBig kind={kind} />
		</div>
	);
};

const CursorShapeBig: React.FC<{kind: CursorKind}> = ({kind}) => <CursorShape kind={kind} size={100} />;

export const visuals = {WriterNotice};
