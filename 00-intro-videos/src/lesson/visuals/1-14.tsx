import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, font, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {
	BLUE,
	Btn,
	Callout,
	Cursor,
	CursorKind,
	Dialog,
	DocLayout,
	DocWords,
	Field,
	Glyph,
	KeyCombo,
	MockWindow,
	Para,
	Ripple,
	SERIF,
	Tip,
	UI,
	WRITER,
	beatClock,
	glide,
	kf,
	layoutDoc,
	measure,
	wordAt,
	wordIdx,
	writerGeom,
} from './1-13';

/*
 * Lesson 1.14 "Writer: your first document".
 * WriterLetter: props.steps[beat] = window | type | select | undo | format | save
 */

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const WW = 1360;
export const WH = 670;
export const PANEL_X = WW + 30;
const FS = 32;

const P2 =
	"I am a member of Hillside Farmers' Co-operative. I would like to order seed for the long rains. Please keep maize and bean seed for me. I will pay at the office on Friday.";
const SENTENCES = [0, 8, 18, 26, 34]; // word index where each sentence of P2 starts

/** Characters (with one space/Enter per word) before word i. */
export const charsBefore = (L: DocLayout, i: number) => {
	let n = 0;
	for (let k = 0; k < i; k++) n += L.words[k].t.length + 1;
	return n;
};

/** Side panel: big number of clicks. */
const ClickCount: React.FC<{n: number; f: number; at: number}> = ({n, f, at}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	return (
		<div style={{position: 'absolute', left: PANEL_X, top: 40, width: 1700 - PANEL_X, textAlign: 'center', opacity: appear(f, at, 8)}}>
			<div
				style={{
					width: 180,
					height: 180,
					margin: '0 auto',
					borderRadius: '50%',
					background: topic.accent,
					color: 'white',
					fontSize: 120,
					fontWeight: 800,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					transform: `scale(${pop(f, fps, at)})`,
				}}
			>
				{n === 1 ? '↔' : n}
			</div>
			<div style={{fontSize: 40, fontWeight: 800, marginTop: 14}}>{n === 1 ? 'drag' : 'clicks'}</div>
		</div>
	);
};

/** A big side-panel label (what was just selected / made). */
const SideNote: React.FC<{text: string; f: number; at: number; top?: number; color?: string}> = ({text, f, at, top = 290, color}) => {
	const a = appear(f, at, 10);
	return (
		<div
			style={{
				position: 'absolute',
				left: PANEL_X,
				top,
				width: 1700 - PANEL_X,
				textAlign: 'center',
				fontSize: 44,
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

const letterParas = (maize = 'maize'): Para[] => [
	{words: 'Request for seed'},
	{words: 'Dear Co-op Secretary,'},
	{words: P2.replace('maize', maize || '​')},
];

export const WriterLetter: Visual = ({beat, beatFrame: f, beats, steps = []}) => {
	const T = beatClock(beats, beat);
	const step = (steps as string[])[beat] ?? 'window';
	const g = writerGeom(WW, WH);
	const W = (p: {x: number; y: number}) => ({x: g.text.x + p.x, y: g.text.y + p.y});
	let win: React.ReactNode = null;
	let over: React.ReactNode = null;

	if (step === 'window') {
		const gm = kf(f, [
			[T(0.12), 0],
			[T(0.18), 1],
			[T(0.36), 1],
			[T(0.4), 0],
		]);
		const gt = kf(f, [
			[T(0.4), 0],
			[T(0.45), 1],
			[T(0.66), 1],
			[T(0.7), 0],
		]);
		const gp = kf(f, [
			[T(0.72), 0],
			[T(0.77), 1],
		]);
		const p = glide(f, [
			[T(0), 900, 600],
			[T(0.14), 330, 60],
			[T(0.4), 520, 60],
			[T(0.47), 600, 110],
			[T(0.66), 760, 150],
			[T(0.85), 640, 400],
		]);
		const kind: CursorKind = p.y > WRITER.TOP + 20 ? 'ibeam' : 'arrow';
		win = <MockWindow w={WW} h={WH} glow={{menu: gm, toolbar: gt, page: gp}} />;
		over = (
			<>
				<Callout x={PANEL_X + 150} y={60} tx={g.menu.Help.x + g.menu.Help.w + 10} ty={WRITER.TITLE_H + 19} text="Menus" opacity={appear(f, T(0.12))} size={44} />
				<Callout x={PANEL_X + 150} y={190} tx={1000} ty={WRITER.TITLE_H + WRITER.MENU_H + WRITER.TB_H} text="Toolbar" opacity={appear(f, T(0.4))} size={44} />
				<Callout x={PANEL_X + 150} y={400} tx={g.page.x + g.page.w - 20} ty={400} text="Page" opacity={appear(f, T(0.72))} size={44} />
				{f > T(0.88) && Math.floor(f / 15) % 2 === 0 ? (
					<div style={{position: 'absolute', left: g.text.x, top: g.text.y + 4, width: 3, height: 32, background: '#111'}} />
				) : null}
				<Ripple x={p.x} y={p.y} f={f} at={T(0.87)} />
				<Cursor x={p.x} y={p.y} kind={kind} size={60} />
			</>
		);
	}

	if (step === 'type') {
		const paras = letterParas();
		const L = layoutDoc(paras, g.text.w, FS);
		const start = charsBefore(L, L.words.findIndex((w) => w.para === 2));
		const total = P2.length + 1;
		const typed = interpolate(f, [T(0.04), T(0.76)], [0, total], clamp);
		const enterAt = T(0.86);
		const lim = start + typed + (f > enterAt + 10 ? 1 : 0);
		// line wraps inside paragraph 2: when typing reaches a new line, a drop flows down
		const p2 = L.words.filter((w) => w.para === 2);
		const firstLine = p2[0].line;
		const wraps: React.ReactNode[] = [];
		p2.forEach((w, k) => {
			if (k === 0 || w.line === p2[k - 1].line) return;
			const idx = L.words.indexOf(w);
			const at = interpolate(charsBefore(L, idx) - start, [0, total], [T(0.04), T(0.76)]);
			const prev = p2[k - 1];
			const t = (f - at + 4) / 18;
			if (t < 0 || t > 1.4) return;
			const a = W({x: prev.x + prev.w + 10, y: prev.y + 6});
			const b = W({x: -26, y: w.y + 6});
			const x = interpolate(Math.min(t, 1), [0, 1], [a.x, b.x]);
			const y = interpolate(Math.min(t, 1), [0, 1], [a.y, b.y]) - Math.sin(Math.min(t, 1) * Math.PI) * 50;
			wraps.push(
				<div key={k} style={{position: 'absolute', left: x - 18, top: y - 18, fontSize: 34, opacity: t > 1 ? 1.4 - t : 1}}>
					💧
				</div>,
			);
			void firstLine;
		});
		const newParaCaret = f > enterAt + 10;
		const lastP2 = p2[p2.length - 1];
		win = (
			<MockWindow w={WW} h={WH} status={`Page 1 of 1   ·   ${Math.round(typed / 5.4) + 6} words`}>
				<DocWords L={L} paras={paras} limit={lim} caret={newParaCaret ? {x: 0, y: lastP2.y + lastP2.lineH + FS * 0.45, h: lastP2.lineH} : true} f={f} />
			</MockWindow>
		);
		over = (
			<>
				{wraps}
				<SideNote text="no Enter here" f={f} at={T(0.15)} top={110} color={BLUE} />
				<div style={{position: 'absolute', left: PANEL_X + 90, top: 200, fontSize: 90, opacity: appear(f, T(0.2)) * (1 - appear(f, T(0.78)))}}>💧</div>
				<SideNote text="Enter only at the end ↵" f={f} at={T(0.8)} top={330} color={colors.good} />
				<KeyCombo keys={['Enter ↵']} f={f} at={enterAt} hold={50} x={PANEL_X + 20} y={470} size={44} />
			</>
		);
	}

	if (step === 'select') {
		const paras = letterParas();
		const L = layoutDoc(paras, g.text.w, FS);
		const dear = wordIdx(L, 'Dear');
		const sec = wordIdx(L, 'Secretary');
		const p2s = L.words.findIndex((w) => w.para === 2);
		const maize = wordIdx(L, 'maize');
		const keep = wordIdx(L, 'keep');
		const d0 = wordAt(L, dear, 0);
		const d1 = wordAt(L, sec, 1);
		const mz = wordAt(L, maize);
		const kp = wordAt(L, keep);
		const dragA = T(0.14);
		const dragB = T(0.3);
		const dbl = T(0.42);
		const tri = T(0.63);
		const quad = T(0.84);
		const P = glide(f, [
			[T(0), 700, 500],
			[T(0.1), W(d0).x - 4, W(d0).y],
			[dragA, W(d0).x - 4, W(d0).y],
			[dragB, W(d1).x + 4, W(d1).y],
			[T(0.36), W(d1).x + 4, W(d1).y],
			[dbl - 6, W(mz).x, W(mz).y],
			[tri - 8, W(kp).x, W(kp).y],
		]);
		const ripples = [dbl, dbl + 6, tri, tri + 6, tri + 12, quad, quad + 6, quad + 12, quad + 18];
		let sel: (i: number) => boolean = () => false;
		let dragRect: React.ReactNode = null;
		let n = 1;
		let nAt = dragA;
		let note = '';
		if (f >= dragA && f < dbl) {
			const right = f < dragB ? P.x - g.text.x : d1.x + 4;
			dragRect = (
				<div style={{position: 'absolute', left: d0.x, top: L.words[dear].y + 2, width: Math.max(0, right - d0.x), height: L.words[dear].lineH - 2, background: '#A9CBF2'}} />
			);
		}
		if (f >= dbl + 6) {
			sel = (i) => i === maize;
			n = 2;
			nAt = dbl;
			note = 'one word';
		}
		if (f >= tri + 12) {
			sel = (i) => i >= p2s + SENTENCES[2] && i < p2s + SENTENCES[3];
			n = 3;
			nAt = tri;
			note = 'one sentence';
		}
		if (f >= quad + 18) {
			sel = (i) => i >= p2s;
			n = 4;
			nAt = quad;
			note = 'whole paragraph';
		}
		if (f >= tri && f < tri + 12) {
			n = 3;
			nAt = tri;
		}
		if (f >= quad && f < quad + 18) {
			n = 4;
			nAt = quad;
		}
		win = (
			<MockWindow w={WW} h={WH} status="Page 1 of 1   ·   38 words, 195 characters">
				{dragRect}
				<DocWords L={L} paras={paras} sel={sel} />
			</MockWindow>
		);
		over = (
			<>
				<Ripple x={P.x} y={P.y} f={f} at={ripples} />
				<Cursor x={P.x} y={P.y} kind="ibeam" size={60} />
				{f > dragA ? <ClickCount n={n} f={f} at={nAt} /> : null}
				{note ? <SideNote text={note} f={f} at={nAt + 10} top={300} color={BLUE} /> : null}
			</>
		);
	}

	if (step === 'undo') {
		const typeA = T(0.22);
		const typeB = T(0.42);
		const undoAt = T(0.62);
		const n = Math.floor(interpolate(f, [typeA, typeB], [0, 7], clamp));
		const replaced = f >= typeA && f < undoAt + 10;
		const word = replaced ? 'sorghum'.slice(0, n) : 'maize';
		const paras = letterParas(word);
		const L = layoutDoc(paras, g.text.w, FS);
		const mzIdx = wordIdx(L, word || '​');
		const base = layoutDoc(letterParas(), g.text.w, FS);
		const mz = wordAt(base, wordIdx(base, 'maize'));
		const selected = f >= T(0.04) + 6 && (!replaced || f >= undoAt + 10);
		const P = glide(f, [
			[T(0), 700, 500],
			[T(0.04) - 2, g.text.x + mz.x, g.text.y + mz.y],
			[T(0.18), g.text.x + mz.x + 60, g.text.y + mz.y + 90],
		]);
		const caretX = replaced ? {x: L.words[mzIdx].x + measure(word, FS), y: L.words[mzIdx].y, h: L.words[mzIdx].lineH} : undefined;
		win = (
			<MockWindow w={WW} h={WH} status="Page 1 of 1   ·   38 words">
				<DocWords L={L} paras={letterParas(word)} sel={(i) => selected && i === mzIdx} caret={caretX} f={f + 8} />
			</MockWindow>
		);
		over = (
			<>
				<Ripple x={g.text.x + mz.x} y={g.text.y + mz.y} f={f} at={[T(0.04), T(0.04) + 6]} />
				<Cursor x={P.x} y={P.y} kind="ibeam" size={60} />
				<SideNote text="typed: sorghum" f={f} at={typeA} top={60} color={colors.bad} />
				<div style={{position: 'absolute', left: PANEL_X, top: 180, width: 1700 - PANEL_X, textAlign: 'center', fontSize: 64, opacity: appear(f, T(0.5))}}>😟 Oops?</div>
				<KeyCombo keys={['Ctrl', 'Z']} f={f} at={undoAt} hold={70} x={PANEL_X + 20} y={300} size={44} />
				<SideNote text="maize is back ✓" f={f} at={undoAt + 14} top={470} color={colors.good} />
			</>
		);
	}

	if (step === 'format') {
		const ctrl1 = T(0.12);
		const head = kf(f, [
			[ctrl1 + 8, 0],
			[ctrl1 + 24, 1],
		]);
		const nameSel = T(0.36);
		const ctrlB = T(0.43);
		const bold = f > ctrlB + 8;
		const listSelA = T(0.56);
		const listSelB = T(0.64);
		const hoverAt = T(0.7);
		const listClick = T(0.83);
		const bullets = f > listClick + 4;
		const seeds = ['Maize: 5 kg', 'Beans: 2 kg', 'Sorghum: 3 kg'];
		const paras: Para[] = [
			{words: 'Request for seed', size: FS + 14 * head, bold: head > 0.5, family: head > 0.5 ? '"Liberation Sans", sans-serif' : SERIF},
			{words: 'Please keep this seed for me:', after: 6},
			...seeds.map((s, i) => ({words: s, bullet: bullets, after: i === 2 ? FS * 0.45 : 4})),
			{words: [{t: 'Amina'}, {t: 'Wanjiru', b: bold}]},
		];
		const L = layoutDoc(paras, g.text.w, FS);
		const title = wordAt(L, wordIdx(L, 'seed'), 0.6);
		const wanj = wordIdx(L, 'Wanjiru');
		const wj = wordAt(L, wanj);
		const firstSeed = L.words.findIndex((w) => w.para === 2);
		const lastSeed = L.words.length - 3;
		const s0 = {x: L.words[firstSeed].x, y: L.words[firstSeed].y + 20};
		const s1 = {x: L.words[lastSeed].x + L.words[lastSeed].w, y: L.words[lastSeed].y + 20};
		const bb = g.btn.bullets;
		const P = glide(f, [
			[T(0), 800, 560],
			[T(0.05), g.text.x + title.x, g.text.y + title.y],
			[T(0.3), g.text.x + title.x, g.text.y + title.y],
			[nameSel - 4, g.text.x + wj.x, g.text.y + wj.y],
			[T(0.5), g.text.x + wj.x, g.text.y + wj.y],
			[listSelA, g.text.x + s0.x, g.text.y + s0.y],
			[listSelB, g.text.x + s1.x, g.text.y + s1.y],
			[hoverAt, bb.x, bb.y],
		]);
		const selList = f > listSelA && f < listClick + 40;
		const sel = (i: number) => (f > nameSel + 6 && f < T(0.52) && i === wanj) || (selList && f > listSelB && L.words[i].para >= 2 && L.words[i].para <= 4);
		const dragList = selList && f <= listSelB;
		const kind: CursorKind = P.y < WRITER.TOP + 18 ? 'arrow' : 'ibeam';
		win = (
			<MockWindow
				w={WW}
				h={WH}
				styleName={head > 0.5 && f < T(0.33) ? 'Heading 1' : 'Default Paragraph Style'}
				hoverBtn={f > hoverAt - 2 && f < listClick + 30 ? 'bullets' : undefined}
				onBtns={[...(bold && f < T(0.52) ? ['bold'] : []), ...(bullets && f < listClick + 40 ? ['bullets'] : [])]}
				status="Page 1 of 1   ·   16 words"
			>
				{dragList ? (
					<div style={{position: 'absolute', left: s0.x, top: L.words[firstSeed].y, width: 240, height: (P.y - g.text.y) - L.words[firstSeed].y + 20, background: '#A9CBF2', opacity: 0.8}} />
				) : null}
				<DocWords L={L} paras={paras} sel={sel} />
			</MockWindow>
		);
		over = (
			<>
				<Ripple x={P.x} y={P.y} f={f} at={[T(0.05), nameSel, nameSel + 6, listClick]} />
				<Tip x={bb.x - 30} y={bb.y + 34} text="Toggle Unordered List" opacity={appear(f, hoverAt + 16, 6) * (1 - appear(f, listClick + 20, 6))} size={26} />
				<Cursor x={P.x} y={P.y} kind={kind} size={60} />
				<KeyCombo keys={['Ctrl', '1']} f={f} at={ctrl1} hold={40} x={PANEL_X + 30} y={40} size={44} />
				<SideNote text="Heading" f={f} at={ctrl1 + 14} top={190} color={BLUE} />
				<KeyCombo keys={['Ctrl', 'B']} f={f} at={ctrlB} hold={40} x={PANEL_X + 30} y={260} size={44} />
				<SideNote text={'Bold'} f={f} at={ctrlB + 14} top={410} color={BLUE} />
				<SideNote text="• • • List" f={f} at={listClick + 6} top={500} color={BLUE} />
			</>
		);
	}

	if (step === 'save') {
		const ctrlS = T(0.02);
		const dlgIn = appear(f, ctrlS + 10, 10);
		const folderClick = T(0.14);
		const nameA = T(0.22);
		const nameB = T(0.34);
		const saveClick = T(0.4);
		const dlgOut = appear(f, saveClick + 6, 8);
		const saved = f > saveClick + 10;
		const name = 'seed-order'.slice(0, Math.floor(interpolate(f, [nameA, nameB], [0, 10], clamp)));
		const L = layoutDoc(
			[
				{words: 'Request for seed', size: FS + 14, bold: true, family: '"Liberation Sans", sans-serif'},
				{words: 'Please keep this seed for me:', after: 6},
				{words: 'Maize: 5 kg', bullet: true, after: 4},
				{words: 'Beans: 2 kg', bullet: true, after: 4},
				{words: 'Sorghum: 3 kg', bullet: true},
			],
			g.text.w,
			FS,
		);
		const dx = 170;
		const dy = 90;
		const dw = 1020;
		const dh = 500;
		const amina = {x: dx + 380, y: dy + 42 + 40};
		const saveBtn = {x: dx + dw - 100, y: dy + 42 + 40};
		const P = glide(f, [
			[T(0), 700, 520],
			[folderClick - 4, amina.x, amina.y],
			[T(0.2), dx + 500, dy + 200],
			[saveClick - 4, saveBtn.x, saveBtn.y],
			[T(0.55), 980, 560],
		]);
		const titleGlow = saved ? kf(f, [
			[saveClick + 10, 0],
			[saveClick + 20, 1],
			[T(0.7), 1],
			[T(0.76), 0],
		]) : 0;
		win = (
			<MockWindow w={WW} h={WH} title={saved ? 'seed-order.odt — LibreOffice Writer' : 'Untitled 1 — LibreOffice Writer'} status="Page 1 of 1   ·   16 words">
				<DocWords L={L} paras={[{words: ''}, {words: ''}, {words: '', bullet: true}, {words: '', bullet: true}, {words: '', bullet: true}]} />
			</MockWindow>
		);
		const odtIn = appear(f, T(0.5), 10);
		const docxIn = appear(f, T(0.8), 10);
		over = (
			<>
				<div
					style={{
						position: 'absolute',
						left: WW / 2 - 300,
						top: 2,
						width: 600,
						height: 38,
						borderRadius: 10,
						boxShadow: `0 0 0 ${5 * titleGlow}px #2E7D4F`,
						opacity: titleGlow,
					}}
				/>
				{f > ctrlS + 8 && dlgOut < 1 ? (
					<Dialog x={dx} y={dy} w={dw} h={dh} title="Save As" opacity={dlgIn * (1 - dlgOut)} scale={0.95 + 0.05 * dlgIn}>
						<div style={{position: 'absolute', left: 0, top: 0, width: 220, height: dh - 42, background: '#EDEBE8', fontSize: 24, padding: '20px 18px', boxSizing: 'border-box', lineHeight: '50px'}}>
							<div>🏠 Home</div>
							<div>📄 Documents</div>
							<div>🖥️ Desktop</div>
							<div>⬇️ Downloads</div>
						</div>
						<div style={{position: 'absolute', left: 240, top: 18, display: 'flex', gap: 8, alignItems: 'center', fontSize: 24}}>
							<div style={{padding: '8px 16px', borderRadius: 6, background: '#E1DED9'}}>Practice</div>
							<div>›</div>
							<div style={{padding: '8px 16px', borderRadius: 6, background: f > folderClick ? '#3584E4' : '#E1DED9', color: f > folderClick ? 'white' : '#222'}}>amina</div>
						</div>
						<div style={{position: 'absolute', left: dw - 190, top: 14}}>
							<Btn label="Save" primary hot={f > saveClick - 20 && f < saveClick + 6 ? 1 : 0} w={160} />
						</div>
						<div style={{position: 'absolute', left: 240, top: 96, right: 24, height: 210, background: 'white', border: '1px solid #CCC', borderRadius: 6, fontSize: 24, padding: '10px 18px', boxSizing: 'border-box', lineHeight: '46px', color: '#555'}}>
							{f > folderClick ? (
								<>
									<div>📁 old letters</div>
									<div>📄 my-name.odt</div>
								</>
							) : (
								<>
									<div>📁 amina</div>
									<div>📁 joseph</div>
								</>
							)}
						</div>
						<div style={{position: 'absolute', left: 240, top: 326, display: 'flex', alignItems: 'center', gap: 16, fontSize: 26}}>
							<span style={{width: 110}}>Name:</span>
							<Field value={name} w={560} caret={f > nameA - 10} />
						</div>
						<div style={{position: 'absolute', left: 240, top: 390, display: 'flex', alignItems: 'center', gap: 16, fontSize: 26}}>
							<span style={{width: 110}}>Type:</span>
							<div style={{width: 560, height: 46, border: '1px solid #BBB', borderRadius: 6, background: 'white', display: 'flex', alignItems: 'center', padding: '0 12px', boxSizing: 'border-box', fontSize: 24}}>
								ODF Text Document (.odt) <span style={{marginLeft: 'auto'}}>▾</span>
							</div>
						</div>
					</Dialog>
				) : null}
				<KeyCombo keys={['Ctrl', 'S']} f={f} at={ctrlS} hold={36} x={PANEL_X + 20} y={20} size={44} />
				<div style={{position: 'absolute', left: PANEL_X, top: 150, width: 1700 - PANEL_X, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
					<div style={{opacity: odtIn, transform: `scale(${0.6 + 0.4 * odtIn})`, textAlign: 'center'}}>
						<Glyph kind="odt" size={130} />
						<div style={{fontSize: 34, fontWeight: 800}}>seed-order.odt</div>
					</div>
					<div style={{opacity: docxIn, transform: `scale(${0.6 + 0.4 * docxIn})`, textAlign: 'center'}}>
						<Glyph kind="docx" size={110} />
						<div style={{fontSize: 30, fontWeight: 700, color: colors.muted}}>seed-order.docx</div>
						<div style={{fontSize: 26, color: colors.muted}}>(a copy for Word)</div>
					</div>
				</div>
				<Ripple x={P.x} y={P.y} f={f} at={[folderClick, saveClick]} />
				<Cursor x={P.x} y={P.y} kind="arrow" size={60} />
			</>
		);
		// Show the finished letter under the dialog.
		win = (
			<MockWindow w={WW} h={WH} title={saved ? 'seed-order.odt — LibreOffice Writer' : 'Untitled 1 — LibreOffice Writer'} status="Page 1 of 1   ·   16 words">
				<DocWords
					L={L}
					paras={[{words: ''}, {words: ''}, {words: '', bullet: true}, {words: '', bullet: true}, {words: '', bullet: true}]}
				/>
			</MockWindow>
		);
	}

	return (
		<div style={{position: 'relative', width: 1700, height: '100%', fontFamily: font}}>
			<div style={{position: 'absolute', left: 0, top: 0}}>{win}</div>
			{over}
		</div>
	);
};

export const visuals = {WriterLetter};
