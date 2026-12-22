import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {appear, colors, font, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {
	BROWSER,
	BrowserWindow,
	Btn,
	Callout,
	Cursor,
	CursorKind,
	CursorShape,
	Dialog,
	DocWords,
	Field,
	KeyCombo,
	LINK,
	Mark,
	Menu,
	MockWindow,
	Ripple,
	Tip,
	UI,
	WRITER,
	beatClock,
	glide,
	layoutDoc,
	measure,
	menuRowY,
	wordAt,
	wordIdx,
	writerGeom,
} from './1-13';

/*
 * Lesson 1.16 "Hyperlinks".
 * LinkDemo: props.steps[beat] = what | spot | address | lie | newtab | writer
 */

const BW = 1180;
const BH = 610;
const SX = BW + 40; // side panel
const SWD = 1700 - SX;
const LFS = 40;
const LINKS = [
	{t: 'Go to the price list', url: 'https://hillside-coop.example/prices'},
	{t: 'Wikipedia: maize', url: 'https://en.wikipedia.org/wiki/Maize'},
	{t: 'Co-op Bank', url: 'http://co-op-bank-login.example/verify-pin'},
	{t: 'Weather today', url: 'https://weather.example/today'},
];
const PAGE_URL = 'file:///home/amina/Practice/links-practice.html';
/** Link i in window coordinates: left x, centre y, width. */
const linkBox = (i: number) => ({x: 80, y: BROWSER.TOP + 150 + i * 92, w: measure(LINKS[i].t, LFS, UI, 400)});

const Side: React.FC<{text: string; f: number; at: number; top: number; color?: string; size?: number}> = ({text, f, at, top, color, size = 44}) => {
	const a = appear(f, at, 10);
	return (
		<div
			style={{
				position: 'absolute',
				left: SX,
				top,
				width: SWD,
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

/** The practice page: heading and the four links. */
const PracticePage: React.FC<{show?: number[]; hot?: number; blue?: number; underline?: number; opacity?: number[]}> = ({
	show = [0, 1, 2, 3],
	hot = -1,
	blue = 1,
	underline = 1,
	opacity = [],
}) => (
	<>
		<div style={{position: 'absolute', left: 80, top: 34, fontSize: 48, fontWeight: 800, color: '#222', fontFamily: UI}}>Links practice</div>
		{show.map((i) => {
			const b = linkBox(i);
			const c = i === 0 ? blue : 1;
			const u = i === 0 ? underline : 1;
			return (
				<div key={i} style={{position: 'absolute', left: b.x, top: b.y - BROWSER.TOP - 28, fontSize: LFS, fontFamily: UI, opacity: opacity[i] ?? 1, whiteSpace: 'nowrap'}}>
					<span style={{color: `rgb(${interpolate(c, [0, 1], [34, 26])},${interpolate(c, [0, 1], [34, 95])},${interpolate(c, [0, 1], [34, 208])})`, fontWeight: hot === i ? 600 : 400}}>{LINKS[i].t}</span>
					<div style={{height: 3, width: b.w * u, background: LINK, marginTop: -4}} />
				</div>
			);
		})}
	</>
);

/** A drawn signpost. */
const Signpost: React.FC<{s: number}> = ({s}) => (
	<svg width={420 * s} height={300 * s} viewBox="0 0 420 300">
		<rect x={60} y={60} width={16} height={240} fill="#7A5230" />
		<path d="M20 50 H330 L380 95 L330 140 H20 Z" fill="#2E7D4F" stroke="#1D5534" strokeWidth={4} />
		<text x={175} y={108} textAnchor="middle" fontSize={40} fontWeight={800} fill="white" fontFamily={UI}>
			Price list
		</text>
	</svg>
);

/** A small phone with a press-and-hold popup. */
const PhoneInset: React.FC<{f: number; at: number}> = ({f, at}) => {
	const {fps} = useVideoConfig();
	const s = pop(f, fps, at);
	const pop2 = appear(f, at + 30, 8);
	return (
		<div style={{position: 'absolute', left: SX + 90, top: 180, width: 300, height: 440, background: '#1E2226', borderRadius: 30, padding: '24px 12px', boxSizing: 'border-box', transform: `scale(${s})`, transformOrigin: 'top center'}}>
			<div style={{width: '100%', height: '100%', background: 'white', borderRadius: 8, position: 'relative', fontFamily: UI, overflow: 'hidden'}}>
				<div style={{padding: '18px 12px', fontSize: 24, color: LINK, textDecoration: 'underline'}}>Co-op Bank</div>
				<div style={{position: 'absolute', left: 30, top: 70, fontSize: 40, opacity: appear(f, at + 12) * (1 - pop2 * 0.3)}}>👆🏾</div>
				<div
					style={{
						position: 'absolute',
						left: 8,
						right: 8,
						top: 130,
						background: '#F4F4F4',
						borderRadius: 10,
						boxShadow: '0 6px 16px rgba(0,0,0,0.3)',
						padding: '10px 10px',
						fontSize: 23,
						opacity: pop2,
						lineHeight: 1.4,
					}}
				>
					<div style={{color: '#C0392B', fontWeight: 700, wordBreak: 'break-all'}}>co-op-bank-login.example/verify-pin</div>
					<div style={{borderTop: '1px solid #DDD', marginTop: 6, paddingTop: 4, color: '#444'}}>Open in new tab</div>
					<div style={{color: '#444'}}>Copy link address</div>
				</div>
			</div>
		</div>
	);
};

const LINK_MENU = ['Open Link in New Tab', 'Open Link in New Window', '-', 'Bookmark Link…', 'Save Link As…', 'Copy Link'];

export const LinkDemo: Visual = ({beat, beatFrame: f, beats, steps = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = beatClock(beats, beat);
	const step = (steps as string[])[beat] ?? 'what';
	let stage: React.ReactNode = null;
	let side: React.ReactNode = null;
	const cursorOn = (i: number, p: {x: number; y: number}) => {
		const b = linkBox(i);
		return p.x > b.x - 4 && p.x < b.x + b.w + 4 && Math.abs(p.y - b.y) < 28;
	};
	const hoverAny = (p: {x: number; y: number}) => [0, 1, 2, 3].findIndex((i) => cursorOn(i, p));

	if (step === 'what') {
		const morph = interpolate(f, [T(0.42), T(0.58)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
		const b = linkBox(0);
		const others = appear(f, T(0.75), 12);
		stage = (
			<BrowserWindow w={BW} h={BH} url={PAGE_URL} tabs={[{title: 'links-practice.html', active: true}]}>
				<PracticePage show={morph > 0.5 ? [0, 1, 2, 3] : []} opacity={[1, others, others, others]} />
				<div
					style={{
						position: 'absolute',
						left: interpolate(morph, [0, 1], [380, b.x]),
						top: interpolate(morph, [0, 1], [90, b.y - BROWSER.TOP - 60]),
						opacity: 1 - morph,
						transform: `scale(${pop(f, fps, T(0.05)) * (1 - morph * 0.6)})`,
						transformOrigin: 'top left',
					}}
				>
					<Signpost s={1.1} />
				</div>
			</BrowserWindow>
		);
		side = (
			<>
				<Side text="Link" f={f} at={T(0.02)} top={40} color={LINK} size={64} />
				<Side text="= a signpost" f={f} at={T(0.4)} top={130} />
				<div style={{position: 'absolute', left: SX, top: 260, width: SWD, textAlign: 'center', fontSize: 110, opacity: appear(f, T(0.75))}}>🪧 → 📄</div>
				<Side text="follow it, you arrive" f={f} at={T(0.8)} top={420} size={36} color={colors.muted} />
			</>
		);
	}

	if (step === 'spot') {
		const blue = interpolate(f, [T(0.18), T(0.3)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
		const ul = interpolate(f, [T(0.36), T(0.5)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
		const b = linkBox(0);
		const P = glide(f, [
			[T(0), 900, 560],
			[T(0.6), 760, 420],
			[T(0.8), b.x + b.w * 0.55, b.y + 4],
		]);
		const kind: CursorKind = cursorOn(0, P) ? 'hand' : 'arrow';
		stage = (
			<BrowserWindow w={BW} h={BH} url={PAGE_URL} tabs={[{title: 'links-practice.html', active: true}]}>
				<PracticePage blue={blue} underline={ul} />
				<div
					style={{position: 'absolute', left: b.x - 16, top: b.y - BROWSER.TOP - 38, width: b.w + 32, height: 70, borderRadius: 14, boxShadow: `0 0 0 5px ${topic.accent}`, opacity: appear(f, T(0.12)) * 0.9}}
				/>
				<Cursor x={P.x} y={P.y - BROWSER.TOP} kind={kind} size={70} />
			</BrowserWindow>
		);
		const rows: [string, number][] = [
			['often blue', T(0.18)],
			['underlined', T(0.36)],
			['pointer = hand', T(0.75)],
		];
		side = (
			<div style={{position: 'absolute', left: SX, top: 40, width: SWD}}>
				{rows.map(([t, at], i) => (
					<div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 34, opacity: appear(f, at), fontSize: 42, fontWeight: 800}}>
						<div style={{width: 64, height: 64, borderRadius: 32, background: i === 2 ? topic.accent : LINK, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, flexShrink: 0}}>✓</div>
						<span style={{color: i === 0 ? LINK : colors.ink, textDecoration: i === 1 ? 'underline' : 'none'}}>{t}</span>
					</div>
				))}
				<div style={{textAlign: 'center', marginTop: 10, opacity: appear(f, T(0.82)), transform: `scale(${pop(f, fps, T(0.82))})`}}>
					<CursorShape kind="hand" size={150} />
				</div>
				<div style={{textAlign: 'center', fontSize: 38, fontWeight: 800, color: topic.accent, opacity: appear(f, T(0.86))}}>the best clue</div>
			</div>
		);
	}

	if (step === 'address' || step === 'lie') {
		const i = step === 'address' ? 1 : 2;
		const b = linkBox(i);
		const P = glide(f, [
			[T(0), 900, 560],
			[T(step === 'lie' ? 0.2 : 0.12), b.x + b.w * 0.5, b.y + 4],
		]);
		const h = hoverAny(P);
		const statusO = h === i ? appear(f, T(step === 'lie' ? 0.26 : 0.2), 6) : 0;
		stage = (
			<BrowserWindow w={BW} h={BH} url={PAGE_URL} tabs={[{title: 'links-practice.html', active: true}]} status={LINKS[i].url} statusOpacity={statusO} statusGlow={statusO * (step === 'address' ? appear(f, T(0.3)) : appear(f, T(0.3)) * (1 - appear(f, T(0.45))))}>
				<PracticePage hot={h} />
				<Cursor x={P.x} y={P.y - BROWSER.TOP} kind={h >= 0 ? 'hand' : 'arrow'} size={70} />
			</BrowserWindow>
		);
		if (step === 'address') {
			side = (
				<>
					<Callout x={SX + SWD / 2} y={120} tx={360} ty={BH - 40} text="Look here" opacity={appear(f, T(0.06))} size={44} />
					<Side text="the real address:" f={f} at={T(0.3)} top={210} color={colors.ink} size={40} />
					<Side text="en.wikipedia.org" f={f} at={T(0.36)} top={268} color={LINK} size={44} />
					<div style={{position: 'absolute', left: SX + SWD / 2 - 45, top: 350, fontSize: 80, opacity: appear(f, T(0.6))}}>🖱️</div>
					<Side text="Keep still. Read. Then click." f={f} at={T(0.62)} top={460} size={40} color={topic.accent} />
				</>
			);
		} else {
			const cmp = appear(f, T(0.42), 10);
			stage = (
				<>
					{stage}
					<div
						style={{
							position: 'absolute',
							left: 470,
							top: 150,
							width: 660,
							background: 'white',
							border: `5px solid ${colors.bad}`,
							borderRadius: 24,
							padding: '20px 28px',
							boxShadow: '0 14px 30px rgba(0,0,0,0.2)',
							opacity: cmp,
							transform: `translateY(${(1 - cmp) * 20}px)`,
							fontSize: 38,
							lineHeight: 1.5,
							zIndex: 60,
						}}
					>
						<div>
							<span style={{color: colors.muted}}>Says: </span>
							<b>Co-op Bank</b>
						</div>
						<div>
							<span style={{color: colors.muted}}>Goes: </span>
							<b style={{color: colors.bad}}>co-op-bank-login.example</b>
						</div>
						<div style={{marginTop: 6, fontSize: 42, fontWeight: 800, color: colors.bad, opacity: appear(f, T(0.6))}}>Not the bank. Don't click!</div>
					</div>
					{f > T(0.56) ? <Mark x={1130} y={160} ok={false} s={pop(f, fps, T(0.56))} /> : null}
				</>
			);
			side = (
				<>
					<Side text="On a phone:" f={f} at={T(0.72)} top={20} size={40} />
					<Side text="press and hold" f={f} at={T(0.74)} top={76} size={40} color={topic.accent} />
					{f > T(0.72) ? <PhoneInset f={f} at={T(0.74)} /> : null}
				</>
			);
			// the phone sits lower so the two lines above stay readable
		}
	}

	if (step === 'newtab') {
		const b = linkBox(0);
		const ctrl = T(0.04);
		const click = T(0.14);
		const tabIn = pop(f, fps, click + 6);
		const pulse = f > click + 6 && f < T(0.5) ? 0.5 + 0.5 * Math.sin((f - click) / 4) : 0;
		const rc = T(0.66);
		const copyAt = T(0.9);
		const menu = {x: b.x + b.w * 0.5 + 6, y: b.y + 10};
		const copyRow = {x: menu.x + 150, y: menu.y + menuRowY(LINK_MENU, 5)};
		const P = glide(f, [
			[T(0), 900, 560],
			[ctrl + 4, b.x + b.w * 0.5, b.y + 4],
			[T(0.5), b.x + b.w * 0.5, b.y + 4],
			[T(0.56), 500, 130],
			[rc - 6, b.x + b.w * 0.5, b.y + 4],
			[T(0.76), b.x + b.w * 0.5, b.y + 4],
			[copyAt - 4, copyRow.x, copyRow.y],
		]);
		const h = hoverAny(P);
		const menuOpen = f > rc && f < copyAt + 4;
		stage = (
			<BrowserWindow
				w={BW}
				h={BH}
				url={PAGE_URL}
				tabs={[{title: 'links-practice.html', active: true}, ...(f > click + 6 ? [{title: 'Price list', glow: pulse, scale: tabIn}] : [])]}
				status={LINKS[0].url}
				statusOpacity={h === 0 && !menuOpen ? 1 : 0}
			>
				<PracticePage hot={h} />
				{menuOpen ? <Menu x={menu.x} y={menu.y - BROWSER.TOP} items={LINK_MENU} active={f > T(0.82) ? 5 : -1} w={380} /> : null}
				<Ripple x={P.x} y={P.y - BROWSER.TOP} f={f} at={[click, rc, copyAt]} />
				<Cursor x={P.x} y={P.y - BROWSER.TOP} kind={h >= 0 && !menuOpen ? 'hand' : 'arrow'} size={70} />
				{f > copyAt + 4 ? (
					<div style={{position: 'absolute', left: BW / 2 - 140, top: 380, background: '#2B2F33', color: 'white', fontSize: 30, padding: '12px 26px', borderRadius: 14, opacity: appear(f, copyAt + 4, 6)}}>
						Link copied ✓
					</div>
				) : null}
			</BrowserWindow>
		);
		side = (
			<>
				<KeyCombo keys={['Ctrl', '🖱️']} f={f} at={ctrl} hold={40} x={SX + 30} y={20} size={44} />
				<Callout x={SX + SWD / 2} y={200} tx={520} ty={28} text="new tab" opacity={appear(f, click + 10) * (1 - appear(f, T(0.55)))} size={44} />
				<Side text="your page stays ✓" f={f} at={T(0.32)} top={290} size={40} color={colors.good} />
				<Side text="Right-click → Copy Link" f={f} at={rc} top={400} size={38} color={topic.accent} />
				<Side text="Chrome: Copy link address" f={f} at={T(0.8)} top={510} size={30} color={colors.muted} />
			</>
		);
	}

	if (step === 'writer') {
		const W = 1180;
		const H = 640;
		const g = writerGeom(W, H);
		const dbl = T(0.06);
		const ctrlK = T(0.2);
		const paste = T(0.38);
		const ok = T(0.55);
		const hover = T(0.66);
		const ctrlClick = T(0.86);
		const linked = f > ok + 4;
		const L = layoutDoc(
			[{words: [{t: 'Read'}, {t: 'about'}, {t: 'maize'}, {t: 'on'}, {t: 'Wikipedia', color: linked ? LINK : undefined, u: linked}, {t: '.'}]}],
			g.text.w,
			40,
		);
		// keep the full stop next to the word
		const wi = wordIdx(L, 'Wikipedia');
		const dot = L.words[wi + 1];
		dot.x = L.words[wi].x + L.words[wi].w;
		const wp = wordAt(L, wi);
		const wx = g.text.x + wp.x;
		const wy = g.text.y + wp.y;
		const dx = 180;
		const dy = 110;
		const dw = 820;
		const dh = 430;
		const okBtn = {x: dx + dw - 90, y: dy + dh - 40};
		const P = glide(f, [
			[T(0), 900, 560],
			[dbl - 2, wx, wy],
			[T(0.14), wx + 40, wy + 120],
			[ok - 6, okBtn.x, okBtn.y],
			[hover - 4, wx, wy],
		]);
		const dlg = f > ctrlK + 6 && f < ok + 4;
		const sel = f > dbl + 6 && f < ok + 4;
		const url = f > paste ? LINKS[1].url : '';
		stage = (
			<>
				<MockWindow w={W} h={H} status="Page 1 of 1   ·   6 words">
					<DocWords L={L} sel={(i) => sel && i === wi} />
				</MockWindow>
				{dlg ? (
					<Dialog x={dx} y={dy} w={dw} h={dh} title="Hyperlink" opacity={appear(f, ctrlK + 6, 8)}>
						<div style={{position: 'absolute', left: 0, top: 0, width: 170, height: dh - 42, background: '#EDEBE8', fontSize: 24, padding: '16px 0', boxSizing: 'border-box'}}>
							{['Internet', 'Mail', 'Document', 'New Document'].map((t, i) => (
								<div key={t} style={{padding: '14px 18px', background: i === 0 ? '#3584E4' : 'transparent', color: i === 0 ? 'white' : '#222'}}>
									{i === 0 ? '🌐 ' : ''}
									{t}
								</div>
							))}
						</div>
						<div style={{position: 'absolute', left: 200, top: 30, fontSize: 26, display: 'grid', gridTemplateColumns: '90px 1fr', rowGap: 26, alignItems: 'center'}}>
							<span>URL:</span>
							<Field value={url} w={500} caret={f > ctrlK + 10} />
							<span>Text:</span>
							<Field value="Wikipedia" w={500} />
						</div>
						<div style={{position: 'absolute', right: 24, bottom: 16, display: 'flex', gap: 14}}>
							<Btn label="Cancel" />
							<Btn label="OK" primary hot={f > ok - 16 ? 1 : 0} />
						</div>
					</Dialog>
				) : null}
				<Tip x={wx - 60} y={wy + 50} text={`${LINKS[1].url}  ·  Ctrl+click to open hyperlink`} opacity={appear(f, hover + 10, 6)} size={26} />
				<Ripple x={P.x} y={P.y} f={f} at={[dbl, dbl + 6, ok, ctrlClick]} />
				<Cursor x={P.x} y={P.y} kind={dlg || P.y < WRITER.TOP + 18 ? 'arrow' : f > hover - 4 && linked ? 'hand' : 'ibeam'} size={64} />
			</>
		);
		side = (
			<>
				<KeyCombo keys={['Ctrl', 'K']} f={f} at={ctrlK} hold={40} x={SX + 40} y={20} size={46} />
				<KeyCombo keys={['Ctrl', 'V']} f={f} at={paste - 12} hold={30} x={SX + 40} y={160} size={46} />
				<Side text="paste the address" f={f} at={paste} top={300} size={36} color={LINK} />
				<KeyCombo keys={['Ctrl', '🖱️']} f={f} at={ctrlClick} hold={50} x={SX + 40} y={400} size={46} />
				<Side text="opens the link" f={f} at={ctrlClick + 12} top={540} size={36} color={topic.accent} />
			</>
		);
	}

	return (
		<div style={{position: 'relative', width: 1700, height: '100%', fontFamily: font}}>
			<div style={{position: 'absolute', left: 0, top: 0}}>{stage}</div>
			{side}
		</div>
	);
};

export const visuals = {LinkDemo};
