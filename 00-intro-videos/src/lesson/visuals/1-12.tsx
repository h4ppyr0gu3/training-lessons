import React from 'react';
import {interpolate, spring, useVideoConfig} from 'remotion';
import {appear, colors, font, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Keycap, Mark, YELLOW, clamp, narr, press} from './1-09';

/* 1.12 Staying safe */

/* ------------------------------------------------------------------ */
/* KeyRing: a password is a key. Three rules light up; "1234" snaps.   */
/* ------------------------------------------------------------------ */

export const KeyRing: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = narr(beats[beat].dur);
	const rules = [
		{icon: '🤐', text: 'Never share it', sub: 'Real companies never ask', at: T(0.27)},
		{icon: '🔀', text: 'Different for each account', sub: '', at: T(0.53)},
		{icon: '🧩', text: 'Hard to guess', sub: '', at: T(0.76)},
	];
	const snapAt = T(0.86);
	const snap = spring({frame: beatFrame - snapAt, fps, config: {damping: 14}});
	const cx = 330;
	const cy = 110;
	const keyAngles = [-38, 0, 38];
	const lit = (i: number) => beatFrame >= rules[i].at;
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{/* PIN = key */}
			<div style={{position: 'absolute', left: 60, top: 470, fontSize: 44, fontWeight: 800, opacity: appear(beatFrame, T(0.04))}}>
				📱 PIN / password = <span style={{color: topic.accent}}>a key</span>
			</div>
			{/* ring */}
			<svg width={700} height={460} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
				<circle cx={cx} cy={cy} r={70} fill="none" stroke="#9A9282" strokeWidth={14} />
			</svg>
			{keyAngles.map((a, i) => {
				const on = lit(i);
				const s = on ? pop(beatFrame, fps, rules[i].at) : 0;
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: cx - 60,
							top: cy + 40,
							width: 120,
							height: 260,
							transformOrigin: '60px -10px',
							transform: `rotate(${a}deg)`,
						}}
					>
						<div
							style={{
								fontSize: 130,
								transform: `rotate(135deg) scale(${1 + 0.15 * s})`,
								filter: on ? `drop-shadow(0 0 18px ${YELLOW})` : 'grayscale(0.7) opacity(0.7)',
								marginTop: 60,
							}}
						>
							🔑
						</div>
					</div>
				);
			})}
			{/* the weak "1234" key, which snaps */}
			<div
				style={{
					position: 'absolute',
					left: 530,
					top: 120,
					opacity: appear(beatFrame, T(0.72)),
				}}
			>
				{[0, 1].map((h) => (
					<div
						key={h}
						style={{
							position: 'absolute',
							left: h * 70,
							top: 0,
							width: 70,
							height: 200,
							overflow: 'hidden',
							transform: `translate(${h ? snap * 60 : -snap * 30}px, ${snap * 120}px) rotate(${h ? snap * 40 : -snap * 30}deg)`,
						}}
					>
						<div style={{position: 'absolute', left: -h * 70, top: 20, width: 140, textAlign: 'center'}}>
							<div style={{fontSize: 110, transform: 'rotate(90deg)'}}>🗝️</div>
							<div style={{fontFamily: mono, fontWeight: 800, fontSize: 40, color: BLUE, background: 'white', border: `3px solid ${colors.line}`, borderRadius: 10, marginTop: -6}}>1234</div>
						</div>
					</div>
				))}
				<div style={{position: 'absolute', left: 30, top: 250}}>
					<Mark good={false} frame={beatFrame} at={snapAt + 6} size={72} />
				</div>
			</div>
			{/* rules */}
			<div style={{position: 'absolute', left: 760, top: 0, width: 940, display: 'flex', flexDirection: 'column', gap: 26}}>
				<div style={{fontSize: 46, fontWeight: 800, color: topic.accent, opacity: appear(beatFrame, T(0.2))}}>Three rules</div>
				{rules.map((r, i) => {
					const a = appear(beatFrame, r.at);
					return (
						<div
							key={i}
							style={{
								display: 'flex',
								alignItems: 'center',
								gap: 26,
								background: 'white',
								border: `5px solid ${lit(i) ? topic.accent : colors.line}`,
								borderRadius: 26,
								padding: '18px 28px',
								opacity: a,
								transform: `translateX(${(1 - a) * 40}px)`,
							}}
						>
							<div style={{fontSize: 70}}>{r.icon}</div>
							<div>
								<div style={{fontSize: 52, fontWeight: 800}}>{r.text}</div>
								{r.sub ? <div style={{fontSize: 36, color: colors.muted, opacity: appear(beatFrame, T(0.42))}}>{r.sub}</div> : null}
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* PassphraseBuilder: words drop in; a number and a sign; strength bar. */
/* ------------------------------------------------------------------ */

export const PassphraseBuilder: Visual = ({beat, beatFrame, beats, words = ['Brown', 'goat', 'eats', 'mango'], extra = ['7', '!']}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = narr(beats[beat].dur);
	const W = words as string[];
	const X = extra as string[];
	const wordAt = W.map((_, i) => T(0.03 + i * 0.065));
	const extraAt = [T(0.33), T(0.41)];
	const pieces = [
		...W.map((w, i) => ({t: w, at: wordAt[i], kind: 'word'})),
		...X.map((w, i) => ({t: w, at: extraAt[i], kind: i === 0 ? 'num' : 'sign'})),
	];
	const count = pieces.filter((p) => beatFrame >= p.at + 6).length;
	const strength = interpolate(count, [0, pieces.length], [0, 1]);
	const capAt = T(0.68);
	const capA = appear(beatFrame, capAt);
	const stamp = pop(beatFrame, fps, T(0.84));
	const barColor = strength < 0.4 ? colors.bad : strength < 0.75 ? '#D98E04' : colors.good;
	const label = strength < 0.4 ? 'Weak' : strength < 0.75 ? 'OK' : 'Strong';
	const qualities = [
		{t: 'Long', at: T(0.47)},
		{t: 'Easy for you', at: T(0.53)},
		{t: 'Hard for others', at: T(0.59)},
	];
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{/* the picture only you know */}
			<div
				style={{
					position: 'absolute',
					left: 1240,
					top: 0,
					width: 420,
					background: 'white',
					border: `4px dashed ${colors.line}`,
					borderRadius: 30,
					padding: '14px 20px',
					textAlign: 'center',
					opacity: appear(beatFrame, T(0.22)),
				}}
			>
				<div style={{fontSize: 90}}>🐐🥭</div>
				<div style={{fontSize: 32, color: colors.muted, fontWeight: 700}}>a picture only you know</div>
			</div>
			{/* passphrase box */}
			<div
				style={{
					position: 'absolute',
					left: 40,
					top: 200,
					width: 1500,
					height: 150,
					background: 'white',
					border: `6px solid ${topic.accent}`,
					borderRadius: 28,
					display: 'flex',
					alignItems: 'center',
					paddingLeft: 40,
					gap: 28,
					boxSizing: 'border-box',
				}}
			>
				{pieces.map((p, i) => {
					const d = spring({frame: beatFrame - p.at, fps, config: {damping: 12, stiffness: 140}});
					if (beatFrame < p.at) return null;
					const isCap = p.kind === 'word' && i === 0;
					return (
						<div
							key={i}
							style={{
								fontSize: 84,
								fontWeight: 800,
								fontFamily: font,
								color: p.kind === 'num' ? BLUE : p.kind === 'sign' ? '#B3261E' : colors.ink,
								transform: `translateY(${(1 - d) * -220}px)`,
								opacity: Math.min(1, d * 1.5),
								marginLeft: p.kind === 'sign' ? -20 : 0,
							}}
						>
							{isCap ? (
								<span style={{background: capA > 0 ? `rgba(246,195,67,${capA})` : undefined, borderRadius: 8}}>{p.t[0]}</span>
							) : (
								p.t[0]
							)}
							{p.t.slice(1)}
						</div>
					);
				})}
			</div>
			{capA > 0 ? (
				<div style={{position: 'absolute', left: 30, top: 120, fontSize: 40, fontWeight: 800, opacity: capA}}>
					<span style={{background: YELLOW, borderRadius: 8, padding: '0 10px'}}>B</span> capitals matter ↓
				</div>
			) : null}
			{/* strength bar */}
			<div style={{position: 'absolute', left: 40, top: 400, display: 'flex', alignItems: 'center', gap: 30}}>
				<div style={{fontSize: 40, fontWeight: 800, width: 180}}>Strength</div>
				<div style={{width: 900, height: 50, background: '#E7E2D7', borderRadius: 25, overflow: 'hidden'}}>
					<div style={{width: `${strength * 100}%`, height: '100%', background: barColor, borderRadius: 25}} />
				</div>
				<div style={{fontSize: 46, fontWeight: 800, color: barColor, width: 200}}>{count ? label : ''}</div>
			</div>
			<div style={{position: 'absolute', left: 40, top: 490, display: 'flex', gap: 30}}>
				{qualities.map((q) => (
					<div key={q.t} style={{fontSize: 40, fontWeight: 800, color: colors.good, opacity: appear(beatFrame, q.at)}}>
						✓ {q.t}
					</div>
				))}
			</div>
			{/* example-only stamp */}
			<div
				style={{
					position: 'absolute',
					left: 1150,
					top: 460,
					whiteSpace: 'nowrap',
					transform: `rotate(-8deg) scale(${stamp})`,
					border: `7px solid ${colors.bad}`,
					color: colors.bad,
					background: 'rgba(255,255,255,0.92)',
					borderRadius: 16,
					padding: '10px 26px',
					fontSize: 46,
					fontWeight: 900,
					letterSpacing: 2,
					textAlign: 'center',
					lineHeight: 1.15,
				}}
			>
				EXAMPLE ONLY
				<div style={{fontSize: 32, letterSpacing: 0}}>make your own</div>
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* MessageCard: an SMS; warning words get red circles one by one.      */
/* ------------------------------------------------------------------ */

const Circled: React.FC<{on: number; children: React.ReactNode; color?: string}> = ({on, children, color}) => (
	<span style={{position: 'relative', display: 'inline-block', color}}>
		{children}
		{on > 0 ? (
			<span
				style={{
					position: 'absolute',
					left: -12,
					right: -12,
					top: -6,
					bottom: -6,
					border: `5px solid ${colors.bad}`,
					borderRadius: '50%',
					transform: `scale(${0.6 + 0.4 * on}) rotate(-4deg)`,
					opacity: Math.min(1, on * 1.4),
				}}
			/>
		) : null}
	</span>
);

export const MessageCard: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const T = narr(beats[beat].dur);
	const at = {won: T(0.38), pin: T(0.5), now: T(0.6), from: T(0.7), fake: T(0.9)};
	const c = (t: number) => (beatFrame >= t ? pop(beatFrame, fps, t) : 0);
	const signs = [
		{icon: '🎁', t: 'A prize you never entered', at: at.won},
		{icon: '🔑', t: 'Asks for your PIN', at: at.pin},
		{icon: '⏰', t: 'Hurry: “now!”', at: at.now},
		{icon: '📞', t: 'A normal phone number', at: at.from},
	];
	const bubbleA = pop(beatFrame, fps, T(0.06));
	const fake = pop(beatFrame, fps, at.fake);
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{/* phone */}
			<div
				style={{
					position: 'absolute',
					left: 60,
					top: 0,
					width: 640,
					height: 610,
					background: '#1F2A24',
					borderRadius: '50px 50px 0 0',
					padding: '24px 22px 0',
					boxSizing: 'border-box',
				}}
			>
				<div style={{background: '#F4F1EA', height: '100%', borderRadius: '32px 32px 0 0', overflow: 'hidden'}}>
					<div style={{height: 84, background: 'white', borderBottom: `2px solid ${colors.line}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 24px'}}>
						<div style={{width: 54, height: 54, borderRadius: 27, background: '#C9D2CC', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30}}>👤</div>
						<div style={{fontSize: 38, fontWeight: 700, fontFamily: mono}}>
							<Circled on={c(at.from)} color={BLUE}>
								0799 000 111
							</Circled>
						</div>
					</div>
					<div
						style={{
							margin: '30px 26px',
							background: 'white',
							borderRadius: '8px 30px 30px 30px',
							padding: '24px 28px',
							fontSize: 38,
							lineHeight: 1.45,
							boxShadow: '0 4px 0 rgba(0,0,0,0.06)',
							transform: `scale(${bubbleA})`,
							transformOrigin: 'top left',
						}}
					>
						CONGRATULATIONS! You have <Circled on={c(at.won)}>won</Circled> <span style={{color: BLUE, fontWeight: 700}}>50,000</span> in our lucky draw. To receive, send your{' '}
						<Circled on={c(at.pin)}>PIN</Circled> to <span style={{color: BLUE, fontWeight: 700}}>0799 000 111</span> <Circled on={c(at.now)}>now!</Circled>
					</div>
				</div>
			</div>
			{/* signs list */}
			<div style={{position: 'absolute', left: 790, top: 10, width: 900, display: 'flex', flexDirection: 'column', gap: 22}}>
				{signs.map((s) => {
					const a = appear(beatFrame, s.at);
					return (
						<div key={s.t} style={{display: 'flex', alignItems: 'center', gap: 24, opacity: a, transform: `translateX(${(1 - a) * 40}px)`}}>
							<div style={{width: 84, height: 84, borderRadius: 42, background: '#FBE9E7', border: `4px solid ${colors.bad}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44}}>{s.icon}</div>
							<div style={{fontSize: 46, fontWeight: 800}}>{s.t}</div>
						</div>
					);
				})}
			</div>
			<div
				style={{
					position: 'absolute',
					left: 1000,
					top: 460,
					transform: `rotate(-8deg) scale(${fake})`,
					border: `8px solid ${colors.bad}`,
					color: colors.bad,
					fontSize: 90,
					fontWeight: 900,
					letterSpacing: 8,
					padding: '0 36px',
					borderRadius: 18,
					background: 'rgba(255,255,255,0.9)',
				}}
			>
				FAKE
			</div>
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* WarningCards: five warning signs flip over one by one.              */
/* ------------------------------------------------------------------ */

export const WarningCards: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const T = narr(beats[beat].dur);
	const cards = [
		{icon: '⏰', t: 'Hurry!', at: T(0.12)},
		{icon: '🎁', t: 'Prize too good to be true', at: T(0.2)},
		{icon: '🔑', t: 'Asks for PIN, password or code', at: T(0.38)},
		{icon: '💸', t: '“Send back money sent by mistake”', at: T(0.58)},
		{icon: '🔗', t: 'Strange link or number', at: T(0.8)},
	];
	return (
		<div style={{display: 'flex', gap: 26, justifyContent: 'center', alignItems: 'center', height: '100%', perspective: 1400}}>
			{cards.map((c) => {
				const flip = spring({frame: beatFrame - c.at, fps, config: {damping: 14, stiffness: 90}});
				const rot = 180 - flip * 180;
				const front = rot < 90;
				return (
					<div
						key={c.t}
						style={{
							width: 310,
							height: 430,
							transform: `rotateY(${rot}deg)`,
							position: 'relative',
						}}
					>
						<div
							style={{
								position: 'absolute',
								inset: 0,
								borderRadius: 30,
								background: front ? 'white' : '#E9E2D2',
								border: `6px solid ${front ? colors.bad : colors.line}`,
								display: 'flex',
								flexDirection: 'column',
								alignItems: 'center',
								justifyContent: 'center',
								padding: 22,
								boxSizing: 'border-box',
								transform: front ? 'none' : 'rotateY(180deg)',
								textAlign: 'center',
							}}
						>
							{front ? (
								<>
									<div style={{fontSize: 110}}>{c.icon}</div>
									<div style={{fontSize: 40, fontWeight: 800, marginTop: 16, lineHeight: 1.2}}>{c.t}</div>
									<div style={{fontSize: 30, fontWeight: 900, color: colors.bad, marginTop: 14, letterSpacing: 2}}>⚠ WARNING</div>
								</>
							) : (
								<div style={{fontSize: 120, color: '#B5AE9F', fontWeight: 900}}>?</div>
							)}
						</div>
					</div>
				);
			})}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* DoubtSteps: stop hand, check balance yourself, call official number. */
/* ------------------------------------------------------------------ */

export const DoubtSteps: Visual = ({beat, beatFrame, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const T = narr(beats[beat].dur);
	const steps = [T(0.02), T(0.33), T(0.55)];
	const cross = appear(beatFrame, T(0.8));
	const panel = (i: number, title: string, color: string, body: React.ReactNode) => (
		<div
			style={{
				width: 500,
				height: 520,
				background: 'white',
				border: `6px solid ${color}`,
				borderRadius: 34,
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				padding: '26px 20px',
				boxSizing: 'border-box',
				transform: `scale(${pop(beatFrame, fps, steps[i])})`,
				opacity: beatFrame >= steps[i] ? 1 : 0,
			}}
		>
			<div style={{fontSize: 54, fontWeight: 900, color, letterSpacing: 2}}>{title}</div>
			<div style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, width: '100%'}}>{body}</div>
		</div>
	);
	return (
		<div style={{display: 'flex', gap: 50, justifyContent: 'center', alignItems: 'flex-start', height: '100%'}}>
			{panel(
				0,
				'1. STOP',
				colors.bad,
				<>
					<div style={{fontSize: 170}}>✋🏾</div>
					<div style={{fontSize: 40, fontWeight: 800, textAlign: 'center', opacity: appear(beatFrame, T(0.16))}}>Don't click.<br />Don't reply.</div>
				</>,
			)}
			{panel(
				1,
				'2. CHECK',
				'#D98E04',
				<>
					<div style={{width: 230, height: 300, background: '#1F2A24', borderRadius: 34, padding: 14, boxSizing: 'border-box'}}>
						<div style={{background: '#F4F1EA', height: '100%', borderRadius: 22, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
							<div style={{fontSize: 28, color: colors.muted, fontWeight: 700}}>Balance</div>
							<div style={{fontSize: 52, fontWeight: 800, color: BLUE}}>1,250</div>
							<div style={{fontSize: 40, marginTop: 8}}>✓</div>
						</div>
					</div>
					<div style={{fontSize: 38, fontWeight: 800, textAlign: 'center'}}>your real balance, yourself</div>
				</>,
			)}
			{panel(
				2,
				'3. CALL',
				colors.good,
				<>
					<div style={{fontSize: 40, fontWeight: 800, background: topic.soft, border: `4px solid ${colors.good}`, borderRadius: 20, padding: '20px 26px', textAlign: 'center'}}>
						📞 the official number
						<div style={{fontSize: 30, color: colors.muted, fontWeight: 700}}>(the one you know)</div>
					</div>
					<div style={{fontSize: 34, fontWeight: 700, color: colors.bad, opacity: cross, textAlign: 'center', textDecoration: `line-through ${colors.bad} 4px`}}>
						not the number in the message
					</div>
					<div style={{opacity: cross}}>
						<Mark good={false} frame={beatFrame} at={T(0.82)} size={60} />
					</div>
				</>,
			)}
		</div>
	);
};

/* ------------------------------------------------------------------ */
/* LockDemo: walk away → Super + L → lock screen.                      */
/* ------------------------------------------------------------------ */

export const LockDemo: Visual = ({beat, beatFrame, beats}) => {
	const topic = useTopic();
	const T = narr(beats[beat].dur);
	const walk = interpolate(beatFrame, [T(0.15), T(0.6)], [0, 1], clamp);
	const keyAt = T(0.72);
	const lock = appear(beatFrame, keyAt + 6, 14);
	const superP = interpolate(beatFrame, [keyAt - 4, keyAt, keyAt + 22, keyAt + 28], [0, 1, 1, 0], clamp);
	return (
		<div style={{position: 'relative', width: 1700, height: '100%', margin: '0 auto'}}>
			{/* monitor */}
			<div style={{position: 'absolute', left: 80, top: 0, width: 960, height: 540, background: '#1F2A24', borderRadius: 26, padding: 18, boxSizing: 'border-box'}}>
				<div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 12, overflow: 'hidden', background: 'linear-gradient(135deg, #3E8E63, #1F5C43)'}}>
					{/* desktop */}
					<div style={{position: 'absolute', left: 30, top: 30, display: 'flex', flexDirection: 'column', gap: 24, fontSize: 60}}>
						<div>📁</div>
						<div>🗑️</div>
					</div>
					<div style={{position: 'absolute', left: 200, top: 60, width: 600, height: 340, background: 'white', borderRadius: 12, overflow: 'hidden'}}>
						<div style={{height: 40, background: '#2F3B35', color: 'white', fontSize: 22, padding: '6px 16px'}}>Letter.odt – Writer</div>
						<div style={{padding: '10px 30px'}}>
							{[90, 80, 95, 60, 85].map((w, i) => (
								<div key={i} style={{height: 16, width: `${w}%`, background: '#E7E2D7', borderRadius: 8, marginTop: 20}} />
							))}
						</div>
					</div>
					<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 50, background: 'rgba(0,0,0,0.45)'}} />
					{/* lock screen */}
					<div
						style={{
							position: 'absolute',
							inset: 0,
							background: '#16201B',
							opacity: lock,
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							justifyContent: 'center',
							color: 'white',
							gap: 14,
						}}
					>
						<div style={{fontSize: 130, transform: `scale(${0.7 + 0.3 * lock})`}}>🔒</div>
						<div style={{fontSize: 44, fontWeight: 800}}>Locked</div>
						<div style={{width: 360, height: 60, borderRadius: 12, background: 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.3)', fontSize: 28, display: 'flex', alignItems: 'center', paddingLeft: 18, color: '#B9C4BD'}}>
							Password…
						</div>
					</div>
				</div>
			</div>
			<div style={{position: 'absolute', left: 80 + 480 - 60, top: 540, width: 120, height: 50, background: '#3B4741'}} />
			{/* person walking away */}
			<div
				style={{
					position: 'absolute',
					left: 1080 + walk * 420,
					top: 230,
					fontSize: 160,
					opacity: beatFrame < T(0.12) ? 0 : 1 - interpolate(walk, [0.85, 1], [0, 1], clamp),
					transform: 'scaleX(-1)',
				}}
			>
				🚶🏾
			</div>
			<div style={{position: 'absolute', left: 1110, top: 120, fontSize: 44, fontWeight: 800, opacity: appear(beatFrame, T(0.3))}}>
				⏱ even 1 minute
			</div>
			{/* keys */}
			<div style={{position: 'absolute', left: 1120, top: 410, display: 'flex', alignItems: 'center', gap: 18, opacity: appear(beatFrame, keyAt - 12)}}>
				<Keycap label="Super ⊞" size={42} pressed={superP} />
				<span style={{fontSize: 56, fontWeight: 800}}>+</span>
				<Keycap label="L" size={42} pressed={press(beatFrame, keyAt + 6)} />
			</div>
			<div style={{position: 'absolute', left: 1120, top: 520, fontSize: 40, fontWeight: 800, color: topic.accent, opacity: lock}}>
				Locked. Safe to walk away.
			</div>
		</div>
	);
};

export const visuals = {KeyRing, PassphraseBuilder, MessageCard, WarningCards, DoubtSteps, LockDemo};
