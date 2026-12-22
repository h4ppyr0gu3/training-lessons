import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BROWN, Keycap, Mark, Pointer, Ripple, YELLOW, clamp, narr, press, typed} from './1-09';

/* 1.11 The internet and searching */

/* ------------------------------------------------------------------ */
/* RoadMap: road between villages, messages travel, shops get signs.  */
/* ------------------------------------------------------------------ */

const roadY = (x: number) => 400 + 46 * Math.sin(x / 240);

export const RoadMap: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = narr(beats[beat].dur);
	const W = 1700;
	const pts = Array.from({length: 69}, (_, i) => {
		const x = i * 25;
		return `${x},${roadY(x).toFixed(1)}`;
	}).join(' ');
	const shops = [
		{x: 420, sign: 'weather.example'},
		{x: 850, sign: 'wikipedia.org', main: true},
		{x: 1280, sign: 'market.example'},
	];
	const travellers = ['✉️', '🖼️', '✉️', '🖼️'];
	const webA = appear(beatFrame, T(0.22));
	const addrA = appear(beatFrame, T(0.45));
	const focus = appear(beatFrame, T(0.72));
	return (
		<div style={{position: 'relative', width: W, height: '100%', margin: '0 auto'}}>
			<svg width={W} height={600} style={{position: 'absolute', left: 0, top: 0}}>
				<polyline points={pts} stroke="#CDBE9F" strokeWidth={70} fill="none" strokeLinecap="round" />
				<polyline points={pts} stroke="white" strokeWidth={5} fill="none" strokeDasharray="26 22" />
			</svg>
			{/* villages at each end */}
			<div style={{position: 'absolute', left: -20, top: roadY(0) - 150, fontSize: 100}}>🏘️</div>
			<div style={{position: 'absolute', left: W - 110, top: roadY(W) - 150, fontSize: 100}}>🏘️</div>
			{/* messages travelling */}
			{travellers.map((t, i) => {
				const x = ((beatFrame * 4 + i * 430) % (W + 200)) - 100;
				return (
					<div key={i} style={{position: 'absolute', left: x - 30, top: roadY(x) - 34, fontSize: 52, opacity: interpolate(x, [40, 120, W - 120, W - 40], [0, 1, 1, 0], clamp)}}>
						{t}
					</div>
				);
			})}
			{/* shops with signs */}
			{shops.map((s, i) => {
				const sp = pop(beatFrame, fps, T(0.03) + i * 10);
				const sg = spring({frame: beatFrame - T(0.47) - i * 8, fps, config: {damping: 12}});
				const hi = s.main ? focus : 0;
				return (
					<div key={s.sign} style={{position: 'absolute', left: s.x - 170, top: roadY(s.x) - 330, width: 340, textAlign: 'center', opacity: s.main ? 1 : 1 - focus * 0.45}}>
						<div
							style={{
								display: 'inline-block',
								background: s.main ? 'linear-gradient(#E4C08C, #CFA46A)' : 'linear-gradient(#EEDCBC, #DEC497)',
								border: `5px solid ${hi > 0.5 ? topic.accent : '#9C6B33'}`,
								borderRadius: 12,
								padding: '8px 16px',
								fontFamily: mono,
								fontSize: s.main ? 44 : 34,
								fontWeight: 700,
								color: BROWN,
								transform: `scale(${sg * (1 + hi * 0.15)})`,
								boxShadow: hi > 0.5 ? `0 0 0 8px ${topic.soft}` : 'none',
								whiteSpace: 'nowrap',
							}}
						>
							{s.sign}
						</div>
						<div style={{fontSize: 130, lineHeight: 1.1, transform: `scale(${sp})`}}>🏬</div>
					</div>
				);
			})}
			{/* labels */}
			<div style={{position: 'absolute', left: 0, right: 0, top: 500, display: 'flex', justifyContent: 'center', gap: 60}}>
				<div style={{fontSize: 46, fontWeight: 800, opacity: webA, background: 'white', border: `4px solid ${topic.accent}`, borderRadius: 20, padding: '8px 26px'}}>
					🏬 shop = <span style={{color: topic.accent}}>website</span>
				</div>
				<div style={{fontSize: 46, fontWeight: 800, opacity: addrA, background: 'white', border: `4px solid ${topic.accent}`, borderRadius: 20, padding: '8px 26px'}}>
					🪧 sign = <span style={{color: topic.accent}}>address</span>
				</div>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* Browser: a simple browser window, shared by several modes.          */
/* ------------------------------------------------------------------ */

const BW = 1360; // browser width
const BH = 600;
const BAR_X = 250; // address bar left, inside window
const BAR_Y = 62; // address bar top
const BAR_H = 58;

type BrowserProps = {
	address: React.ReactNode;
	tab?: string;
	backGlow?: number;
	reloadSpin?: number;
	barFocus?: boolean;
	children?: React.ReactNode;
	overlay?: React.ReactNode;
};

export const BrowserFrame: React.FC<BrowserProps> = ({address, tab = 'New Tab', backGlow = 0, reloadSpin = 0, barFocus, children, overlay}) => {
	const topic = useTopic();
	const btn = (label: string, glow: number, rot = 0) => (
		<div
			style={{
				width: 52,
				height: 52,
				borderRadius: 26,
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				fontSize: 38,
				fontWeight: 700,
				color: colors.ink,
				background: glow > 0.05 ? `rgba(246,195,67,${glow})` : 'transparent',
				boxShadow: glow > 0.05 ? `0 0 0 ${6 * glow}px rgba(246,195,67,0.5)` : 'none',
			}}
		>
			<span style={{display: 'inline-block', transform: `rotate(${rot}deg)`}}>{label}</span>
		</div>
	);
	return (
		<div
			style={{
				position: 'relative',
				width: BW,
				height: BH,
				background: 'white',
				borderRadius: 18,
				overflow: 'hidden',
				border: `3px solid ${colors.line}`,
				boxShadow: '0 14px 0 rgba(0,0,0,0.06)',
			}}
		>
			{/* tab strip */}
			<div style={{height: 46, background: '#2F3B35', display: 'flex', alignItems: 'flex-end', paddingLeft: 16}}>
				<div style={{background: '#F4F1EA', height: 38, borderRadius: '10px 10px 0 0', padding: '0 24px', display: 'flex', alignItems: 'center', fontSize: 24, gap: 14, minWidth: 260}}>
					{tab}
					<span style={{marginLeft: 'auto', color: colors.muted}}>✕</span>
				</div>
				<div style={{color: '#C9D2CC', fontSize: 30, padding: '0 16px 4px'}}>+</div>
			</div>
			{/* toolbar */}
			<div style={{height: 80, background: '#F4F1EA', display: 'flex', alignItems: 'center', gap: 6, padding: '0 16px', borderBottom: `2px solid ${colors.line}`}}>
				{btn('←', backGlow)}
				{btn('→', 0)}
				{btn('⟳', 0, reloadSpin * 360)}
				<div
					style={{
						position: 'absolute',
						left: BAR_X - 30,
						top: BAR_Y - 8,
						width: BW - BAR_X,
						height: BAR_H,
						borderRadius: 29,
						background: 'white',
						border: `3px solid ${barFocus ? topic.accent : colors.line}`,
						display: 'flex',
						alignItems: 'center',
						paddingLeft: 26,
						fontFamily: mono,
						fontSize: 36,
						color: colors.ink,
						boxSizing: 'border-box',
						whiteSpace: 'pre',
						overflow: 'hidden',
					}}
				>
					{address}
				</div>
			</div>
			<div style={{position: 'relative', height: BH - 126 - 6}}>{children}</div>
			{overlay}
		</div>
	);
};

const Lines: React.FC<{n: number; w?: number[]}> = ({n, w = [92, 86, 95, 70, 88, 60]}) => (
	<>
		{Array.from({length: n}).map((_, i) => (
			<div key={i} style={{height: 18, width: `${w[i % w.length]}%`, background: '#E7E2D7', borderRadius: 9, marginTop: 18}} />
		))}
	</>
);

const WikiPage: React.FC<{a: number}> = ({a}) => (
	<div style={{padding: '30px 60px', opacity: a}}>
		<div style={{display: 'flex', alignItems: 'center', gap: 26}}>
			<div style={{width: 110, height: 110, borderRadius: 55, background: '#ECECEC', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'serif', fontSize: 70}}>W</div>
			<div>
				<div style={{fontFamily: 'serif', fontSize: 64}}>Wikipedia</div>
				<div style={{fontSize: 30, color: colors.muted}}>The Free Encyclopedia</div>
			</div>
		</div>
		<div style={{marginTop: 24, width: 700, height: 56, border: `3px solid ${colors.line}`, borderRadius: 10}} />
		<Lines n={4} />
	</div>
);

const RESULTS = [
	{ad: true, title: 'Miracle goat cure! Buy now!', addr: 'goat-miracle-cure.example'},
	{title: 'Goat not eating: causes and care', addr: 'agriculture.gov'},
	{title: 'Caring for sick goats', addr: 'vet.university.edu'},
	{title: 'Goat – Wikipedia', addr: 'en.wikipedia.org'},
];

const Results: React.FC<{a: number; glow?: (i: number) => number; adCircle?: number; frame: number; marks?: (i: number) => number | null}> = ({
	a,
	glow = () => 0,
	adCircle = 0,
	frame,
	marks = () => null,
}) => (
	<div style={{padding: '18px 50px', opacity: a}}>
		{RESULTS.map((r, i) => {
			const g = glow(i);
			const m = marks(i);
			return (
				<div key={i} style={{height: 108, display: 'flex', alignItems: 'center', gap: 20, opacity: appear(frame, i * 5)}}>
					<div style={{flex: 1}}>
						<div style={{display: 'flex', alignItems: 'center', gap: 14}}>
							{r.ad ? (
								<span
									style={{
										fontSize: 26,
										fontWeight: 800,
										border: `3px solid ${colors.ink}`,
										borderRadius: 8,
										padding: '0 8px',
										boxShadow: adCircle > 0.05 ? `0 0 0 ${8 * adCircle}px ${colors.bad}` : 'none',
										borderColor: adCircle > 0.5 ? colors.bad : colors.ink,
									}}
								>
									Ad
								</span>
							) : null}
							<span style={{fontSize: 38, fontWeight: 700, color: '#1D3F8F'}}>{r.title}</span>
						</div>
						<div
							style={{
								display: 'inline-block',
								marginTop: 6,
								fontFamily: mono,
								fontSize: 34,
								color: '#2B6A3F',
								background: g > 0.05 ? `rgba(246,195,67,${g})` : 'transparent',
								borderRadius: 6,
								padding: '0 8px',
							}}
						>
							{r.addr}
						</div>
					</div>
					{m !== null ? <Mark good={!r.ad} frame={frame} at={m} size={64} /> : null}
				</div>
			);
		})}
	</div>
);

/* ------------------------------------------------------------------ */
/* BrowserDemo: modes per beat: bike | address | search | results      */
/* ------------------------------------------------------------------ */

export const BrowserDemo: Visual = ({beat, beatFrame, beats, modes = []}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const mode = ((modes as string[])[beat] ?? 'address') as 'bike' | 'address' | 'search' | 'results';
	const T = narr(beats[beat].dur);
	const left = (1700 - BW) / 2;
	const caret = (on: boolean) => <span style={{opacity: on && Math.floor(beatFrame / 9) % 2 === 0 ? 1 : 0, color: topic.accent}}>|</span>;

	if (mode === 'bike') {
		const ride = interpolate(beatFrame, [T(0.0), T(0.25)], [-250, 760], {...clamp, easing: (t) => 1 - (1 - t) * (1 - t)});
		const grow = spring({frame: beatFrame - T(0.3), fps, config: {damping: 15}});
		const bob = Math.sin(beatFrame / 3) * 4 * (1 - grow);
		const chips = [
			{l: '🦊 Firefox', at: T(0.45)},
			{l: '🌐 Chrome', at: T(0.53)},
		];
		return (
			<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
				<div style={{position: 'absolute', left: 0, right: 0, top: 470, height: 14, background: colors.line, borderRadius: 7, opacity: 1 - grow}} />
				<div
					style={{
						position: 'absolute',
						left: ride,
						top: 290 + bob,
						fontSize: 180,
						opacity: 1 - grow,
						transform: `scale(${1 - grow * 0.6})`,
					}}
				>
					🏍️
				</div>
				<div
					style={{
						position: 'absolute',
						left,
						top: 0,
						transform: `scale(${0.08 + grow * 0.92})`,
						transformOrigin: `${760 + 90 - left}px 380px`,
						opacity: grow,
					}}
				>
					<BrowserFrame address="">
						<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 50, height: '100%'}}>
							{chips.map((c) => (
								<div
									key={c.l}
									style={{
										fontSize: 64,
										fontWeight: 800,
										border: `5px solid ${topic.accent}`,
										borderRadius: 26,
										padding: '20px 40px',
										transform: `scale(${pop(beatFrame, fps, c.at)})`,
									}}
								>
									{c.l}
								</div>
							))}
						</div>
						<div style={{position: 'absolute', left: 0, right: 0, bottom: 40, textAlign: 'center', fontSize: 46, fontWeight: 800, opacity: appear(beatFrame, T(0.7))}}>
							Browser = your 🏍️ for the internet
						</div>
					</BrowserFrame>
				</div>
			</div>
		);
	}

	if (mode === 'address') {
		const clickAt = T(0.1);
		const typeAt = T(0.18);
		const addr = 'wikipedia.org';
		const enterAt = Math.max(typeAt + addr.length * 3 + 6, T(0.36));
		const load = interpolate(beatFrame, [enterAt + 2, enterAt + 22], [0, 1], clamp);
		const backAt = T(0.6);
		const f5At = T(0.82);
		const backGlow = interpolate(beatFrame, [backAt, backAt + 6, backAt + 40, backAt + 50], [0, 1, 1, 0], clamp);
		const spin = interpolate(beatFrame, [f5At, f5At + 24], [0, 1], clamp);
		const reloading = beatFrame >= f5At && beatFrame < f5At + 20;
		const kf = [0, clickAt - 2, clickAt + 8, clickAt + 24, backAt - 16, backAt - 2];
		const px = interpolate(beatFrame, kf, [900, BAR_X + 200, BAR_X + 200, 1000, 1000, 40], clamp);
		const py = interpolate(beatFrame, kf, [380, BAR_Y + 20, BAR_Y + 20, 330, 330, BAR_Y + 10], clamp);
		return (
			<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
				<div style={{position: 'absolute', left, top: 0}}>
					<BrowserFrame
						address={
							<>
								{typed(addr, beatFrame, typeAt, 3)}
								{caret(beatFrame >= clickAt && beatFrame < enterAt)}
							</>
						}
						tab={load > 0.5 ? 'Wikipedia' : 'New Tab'}
						barFocus={beatFrame >= clickAt && beatFrame < enterAt}
						backGlow={backGlow}
						reloadSpin={spin}
					>
						<div style={{height: 6, width: `${load * 100}%`, background: topic.accent, opacity: load < 1 ? 1 : 0}} />
						<WikiPage a={reloading ? 0.3 : load} />
						<div style={{position: 'absolute', right: 30, bottom: 26, display: 'flex', gap: 20, alignItems: 'center'}}>
							<div style={{opacity: appear(beatFrame, enterAt - 16) * (beatFrame < enterAt + 40 ? 1 : 0)}}>
								<Keycap label="Enter ↵" size={34} pressed={press(beatFrame, enterAt)} />
							</div>
							<div style={{opacity: appear(beatFrame, f5At - 14)}}>
								<Keycap label="F5" size={40} pressed={press(beatFrame, f5At)} />
							</div>
						</div>
						{backGlow > 0.05 ? (
							<div style={{position: 'absolute', left: 30, bottom: 26, fontSize: 40, fontWeight: 800, color: colors.ink, background: YELLOW, borderRadius: 14, padding: '6px 18px', opacity: backGlow}}>
								← Back: the page before
							</div>
						) : null}
						{beatFrame >= f5At ? (
							<div style={{position: 'absolute', left: 30, bottom: 26, fontSize: 40, fontWeight: 800, color: colors.ink, background: YELLOW, borderRadius: 14, padding: '6px 18px', opacity: appear(beatFrame, f5At)}}>
								⟳ F5: load it again
							</div>
						) : null}
					</BrowserFrame>
					<Ripple x={BAR_X + 200} y={BAR_Y + 20} frame={beatFrame} at={clickAt} />
					<Ripple x={40} y={BAR_Y + 10} frame={beatFrame} at={backAt} />
					<Pointer x={px} y={py} hand={beatFrame < clickAt + 10 || beatFrame > backAt - 10} opacity={beatFrame < f5At ? 1 : 1 - appear(beatFrame, f5At)} />
				</div>
			</div>
		);
	}

	if (mode === 'search') {
		const longQ = 'my goat is sick what can I do please help';
		const shortQ = 'goat sick not eating';
		const longFrom = T(0.04);
		const longEnd = longFrom + longQ.length * 1.6;
		const badAt = Math.max(longEnd + 6, T(0.36));
		const clearAt = T(0.46);
		const shortFrom = T(0.5);
		const goodAt = Math.max(shortFrom + shortQ.length * 3 + 4, T(0.68));
		const enterAt = T(0.78);
		const showShort = beatFrame >= clearAt;
		const resA = appear(beatFrame, enterAt + 6);
		const text = showShort ? typed(shortQ, beatFrame, shortFrom, 3) : typed(longQ, beatFrame, longFrom, 1.6);
		const strike = !showShort && beatFrame >= badAt;
		const words = shortQ.split(' ');
		return (
			<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
				<div style={{position: 'absolute', left, top: 0}}>
					<BrowserFrame
						address={
							<>
								<span style={{textDecoration: strike ? `line-through ${colors.bad} 5px` : 'none', color: strike ? colors.muted : colors.ink}}>{text}</span>
								{caret(beatFrame < enterAt)}
							</>
						}
						barFocus={beatFrame < enterAt}
					>
						{resA > 0 ? (
							<Results a={resA} frame={beatFrame - enterAt} />
						) : (
							<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 30}}>
								{!showShort && beatFrame >= badAt ? (
									<div style={{display: 'flex', alignItems: 'center', gap: 24, fontSize: 52, fontWeight: 800, color: colors.bad}}>
										<Mark good={false} frame={beatFrame} at={badAt} /> Not a long sentence
									</div>
								) : null}
								{showShort ? (
									<div style={{display: 'flex', gap: 18}}>
										{words.map((w, i) => (
											<div
												key={w}
												style={{
													fontSize: 52,
													fontWeight: 800,
													fontFamily: mono,
													background: topic.soft,
													border: `4px solid ${topic.accent}`,
													borderRadius: 16,
													padding: '6px 20px',
													transform: `scale(${pop(beatFrame, fps, shortFrom + (shortQ.indexOf(w) + w.length) * 3)})`,
												}}
											>
												{w}
											</div>
										))}
									</div>
								) : null}
								{showShort && beatFrame >= goodAt ? (
									<div style={{display: 'flex', alignItems: 'center', gap: 24, fontSize: 52, fontWeight: 800, color: colors.good}}>
										<Mark good frame={beatFrame} at={goodAt} /> 3 to 5 key words
									</div>
								) : null}
							</div>
						)}
						<div style={{position: 'absolute', right: 30, bottom: 26, opacity: appear(beatFrame, enterAt - 14) * (beatFrame < enterAt + 40 ? 1 : 0)}}>
							<Keycap label="Enter ↵" size={34} pressed={press(beatFrame, enterAt)} />
						</div>
					</BrowserFrame>
				</div>
			</div>
		);
	}

	// results: read the address, spot the advert
	const glowAt = [T(0.8), T(0.3), T(0.44), T(0.56)];
	const glow = (i: number) =>
		i === 0 ? 0 : interpolate(beatFrame, [glowAt[i], glowAt[i] + 8, glowAt[i] + 36, glowAt[i] + 60], [0, 1, 1, 0.45], clamp);
	const adCircle = appear(beatFrame, T(0.8), 10);
	const honest = appear(beatFrame, T(0.02));
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			<div style={{position: 'absolute', left: 0, top: 0}}>
				<BrowserFrame address="goat sick not eating" tab="goat sick not eating">
					<Results a={1} frame={60} glow={glow} adCircle={adCircle} marks={(i) => (i === 0 ? T(0.82) : glowAt[i] + 8)} />
				</BrowserFrame>
			</div>
			<div style={{position: 'absolute', left: BW + 30, top: 20, width: 1700 - BW - 30, display: 'flex', flexDirection: 'column', gap: 30}}>
				<div style={{fontSize: 38, fontWeight: 800, opacity: honest, lineHeight: 1.25}}>🧺 Not every seller is honest</div>
				<div style={{fontSize: 38, fontWeight: 800, opacity: appear(beatFrame, T(0.22)), lineHeight: 1.25}}>
					👀 Read the <span style={{background: YELLOW, borderRadius: 6, padding: '0 6px'}}>address</span>
				</div>
				<div style={{fontSize: 38, fontWeight: 800, opacity: adCircle, color: colors.bad, lineHeight: 1.25}}>Ad = paid advert</div>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* FuelGauge: data bundle is fuel. Video uses a lot, text a little.    */
/* ------------------------------------------------------------------ */

export const FuelGauge: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = narr(beats[beat].dur);
	const videoAt = T(0.4);
	const textAt = T(0.56);
	const closeAt = T(0.74);
	const level =
		1 -
		0.55 * spring({frame: beatFrame - videoAt - 8, fps, config: {damping: 20}}) -
		0.05 * spring({frame: beatFrame - textAt - 8, fps, config: {damping: 20}});
	const ang = -90 + level * 180; // -90 = E, +90 = F
	const cx = 340;
	const cy = 390;
	const r = 300;
	const arc = (a0: number, a1: number) => {
		const p = (a: number) => [cx + r * Math.sin((a * Math.PI) / 180), cy - r * Math.cos((a * Math.PI) / 180)];
		const [x0, y0] = p(a0);
		const [x1, y1] = p(a1);
		return `M ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1}`;
	};
	const card = (emoji: string, title: string, use: string, at: number, bad: boolean) => (
		<div
			style={{
				display: 'flex',
				alignItems: 'center',
				gap: 26,
				background: 'white',
				border: `5px solid ${bad ? colors.bad : colors.good}`,
				borderRadius: 28,
				padding: '20px 30px',
				transform: `scale(${pop(beatFrame, fps, at)})`,
			}}
		>
			<div style={{fontSize: 90}}>{emoji}</div>
			<div>
				<div style={{fontSize: 50, fontWeight: 800}}>{title}</div>
				<div style={{fontSize: 40, fontWeight: 700, color: bad ? colors.bad : colors.good}}>{use}</div>
			</div>
		</div>
	);
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			<svg width={700} height={480} style={{position: 'absolute', left: 0, top: 0}}>
				<path d={arc(-90, -30)} stroke={colors.bad} strokeWidth={40} fill="none" />
				<path d={arc(-30, 90)} stroke="#D9D1BF" strokeWidth={40} fill="none" />
				<path d={arc(-90, ang)} stroke={level > 0.35 ? topic.accent : colors.bad} strokeWidth={40} fill="none" opacity={0.85} />
				<line
					x1={cx}
					y1={cy}
					x2={cx + (r - 50) * Math.sin((ang * Math.PI) / 180)}
					y2={cy - (r - 50) * Math.cos((ang * Math.PI) / 180)}
					stroke={colors.ink}
					strokeWidth={12}
					strokeLinecap="round"
				/>
				<circle cx={cx} cy={cy} r={22} fill={colors.ink} />
				<text x={cx - r - 10} y={cy + 60} fontSize={50} fontWeight={800} fill={colors.bad}>
					E
				</text>
				<text x={cx + r - 20} y={cy + 60} fontSize={50} fontWeight={800} fill={colors.ink}>
					F
				</text>
			</svg>
			<div style={{position: 'absolute', left: 0, width: 680, top: 490, textAlign: 'center', fontSize: 48, fontWeight: 800}}>⛽ Your data bundle</div>
			<div style={{position: 'absolute', left: 760, top: 10, width: 900, display: 'flex', flexDirection: 'column', gap: 28}}>
				<div style={{fontSize: 42, fontWeight: 700, color: colors.muted, opacity: appear(beatFrame, T(0.05))}}>Every page uses data, like fuel 🏍️</div>
				{beatFrame >= videoAt ? card('🎬', 'Video', 'uses a lot', videoAt, true) : null}
				{beatFrame >= textAt ? card('📄', 'Text page', 'uses little', textAt, false) : null}
				{beatFrame >= closeAt ? (
					<div style={{display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16, opacity: appear(beatFrame, closeAt)}}>
						{['🎬 Video', '📄 News', '🎵 Music'].map((t, i) => {
							const gone = appear(beatFrame, closeAt + 20 + i * 12, 10);
							return (
								<div
									key={t}
									style={{
										fontSize: 34,
										fontWeight: 700,
										background: '#F4F1EA',
										border: `3px solid ${colors.line}`,
										borderRadius: '12px 12px 0 0',
										padding: '8px 16px',
										opacity: 1 - gone * 0.8,
										transform: `translateY(${gone * 20}px)`,
									}}
								>
									{t} <span style={{color: colors.bad}}>✕</span>
								</div>
							);
						})}
						<div style={{fontSize: 44, fontWeight: 800, color: topic.accent, width: '100%', marginTop: 10}}>✕ Close what you don't need</div>
					</div>
				) : null}
			</div>
		</div>
	);
};

export const visuals = {RoadMap, BrowserDemo, FuelGauge};
