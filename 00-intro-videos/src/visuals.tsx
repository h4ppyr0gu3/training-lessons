import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {appear, colors, mono, pop, useTopic} from './theme';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/* ================= 1. Programming: blocks → code ================= */

const blocks = [
	{text: 'when ▶ clicked', color: '#E6A817', indent: 0},
	{text: 'repeat 10', color: '#D9822B', indent: 0},
	{text: 'water one plant', color: '#4C7BD9', indent: 50},
	{text: 'say "Done!"', color: '#8E5CC4', indent: 0},
];

const code: {t: string; c: string}[] = [
	{t: 'for', c: '#F29E4C'},
	{t: ' plant ', c: '#EDE6D6'},
	{t: 'in', c: '#F29E4C'},
	{t: ' range(', c: '#EDE6D6'},
	{t: '10', c: '#7FD1AE'},
	{t: '):\n    water(plant)\n', c: '#EDE6D6'},
	{t: 'print', c: '#86B7F2'},
	{t: '(', c: '#EDE6D6'},
	{t: '"Done!"', c: '#F2D16B'},
	{t: ')', c: '#EDE6D6'},
];

export const BlocksToCode: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const typeStart = 115;
	const chars = Math.max(0, Math.floor((frame - typeStart) * 1.3));
	let remaining = chars;
	const totalChars = code.reduce((n, s) => n + s.t.length, 0);
	const cursorOn = Math.floor(frame / 15) % 2 === 0 || chars < totalChars;
	const arrow = appear(frame, 90, 20);
	const caption = appear(frame, typeStart + totalChars / 1.3 + 20);

	return (
		<div style={{display: 'flex', alignItems: 'center', gap: 60, height: '100%'}}>
			<div style={{width: 640}}>
				<div style={{fontSize: 40, fontWeight: 700, color: topic.accent, marginBottom: 26}}>
					1 · Puzzle blocks (Scratch)
				</div>
				{blocks.map((b, i) => {
					const s = pop(frame, fps, 20 + i * 14);
					return (
						<div
							key={i}
							style={{
								marginLeft: b.indent,
								background: b.color,
								color: 'white',
								fontSize: 44,
								fontWeight: 700,
								padding: '22px 34px',
								borderRadius: 18,
								marginBottom: 10,
								boxShadow: '0 8px 0 rgba(0,0,0,0.18)',
								transform: `translateX(${(1 - s) * -300}px)`,
								opacity: Math.min(1, s * 1.5),
							}}
						>
							{b.text}
						</div>
					);
				})}
			</div>
			<div style={{fontSize: 110, color: topic.accent, opacity: arrow, transform: `translateX(${(1 - arrow) * -30}px)`}}>
				➜
			</div>
			<div style={{flex: 1}}>
				<div style={{fontSize: 40, fontWeight: 700, color: topic.accent, marginBottom: 26, opacity: arrow}}>
					2 · Real code (Python)
				</div>
				<div
					style={{
						background: '#1F2A24',
						borderRadius: 28,
						padding: '44px 50px',
						fontFamily: mono,
						fontSize: 54,
						lineHeight: 1.45,
						whiteSpace: 'pre',
						minHeight: 290,
						opacity: arrow,
					}}
				>
					{code.map((seg, i) => {
						const show = seg.t.slice(0, Math.max(0, remaining));
						remaining -= seg.t.length;
						return (
							<span key={i} style={{color: seg.c}}>
								{show}
							</span>
						);
					})}
					<span style={{color: '#EDE6D6', opacity: cursorOn ? 1 : 0}}>▌</span>
				</div>
				<div style={{fontSize: 44, fontWeight: 700, marginTop: 34, opacity: caption}}>
					Same instructions, two ways of writing them.
				</div>
			</div>
		</div>
	);
};

/* ================= 2. Apps: phone mock-up ================= */

const typed = (frame: number, start: number, text: string, speed = 1.2) =>
	text.slice(0, Math.max(0, Math.floor((frame - start) * speed)));

export const PhoneApp: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const phoneIn = pop(frame, fps, 6);
	const press = interpolate(frame, [170, 176, 184], [1, 0.9, 1], clamp);
	const saved = appear(frame, 182, 12);

	const fields = [
		{label: 'Animal', value: 'Cow: Neema', start: 40},
		{label: 'Date', value: '22 Dec 2026', start: 70},
		{label: 'Note', value: 'Vaccinated. Gave 9 litres of milk.', start: 100},
	];
	const ideas = [
		{emoji: '🌽', text: 'Crop price tracker'},
		{emoji: '💧', text: 'Water point log'},
		{emoji: '🐄', text: 'Livestock register'},
	];

	return (
		<div style={{display: 'flex', alignItems: 'center', gap: 120, height: '100%', paddingLeft: 60}}>
			<div
				style={{
					width: 400,
					height: 720,
					background: colors.ink,
					borderRadius: 64,
					padding: 20,
					transform: `translateY(${(1 - phoneIn) * 200}px)`,
					opacity: Math.min(1, phoneIn * 1.5),
					boxShadow: '0 30px 60px rgba(0,0,0,0.25)',
					flexShrink: 0,
				}}
			>
				<div
					style={{
						background: 'white',
						height: '100%',
						borderRadius: 46,
						overflow: 'hidden',
						position: 'relative',
					}}
				>
					<div style={{background: topic.accent, color: 'white', padding: '50px 28px 22px', fontSize: 32, fontWeight: 800}}>
						🐄 My Livestock
					</div>
					<div style={{padding: '20px 26px'}}>
						{fields.map((f) => (
							<div key={f.label} style={{marginBottom: 18}}>
								<div style={{fontSize: 22, color: colors.muted, fontWeight: 700}}>{f.label}</div>
								<div
									style={{
										border: `3px solid ${frame >= f.start && frame < f.start + 45 ? topic.accent : colors.line}`,
										borderRadius: 14,
										padding: '12px 14px',
										fontSize: 25,
										minHeight: 34,
										marginTop: 6,
									}}
								>
									{typed(frame, f.start, f.value)}
								</div>
							</div>
						))}
						<div
							style={{
								background: topic.accent,
								color: 'white',
								textAlign: 'center',
								fontSize: 30,
								fontWeight: 800,
								padding: '16px 0',
								borderRadius: 16,
								marginTop: 12,
								transform: `scale(${press})`,
							}}
						>
							SAVE
						</div>
					</div>
					<div
						style={{
							position: 'absolute',
							left: 26,
							right: 26,
							bottom: 30,
							background: colors.good,
							color: 'white',
							borderRadius: 16,
							padding: '16px 0',
							textAlign: 'center',
							fontSize: 30,
							fontWeight: 800,
							opacity: saved,
							transform: `translateY(${(1 - saved) * 30}px)`,
						}}
					>
						✓ Saved
					</div>
				</div>
			</div>
			<div>
				<div style={{fontSize: 48, fontWeight: 800, marginBottom: 36, opacity: appear(frame, 200)}}>
					Apps you will build:
				</div>
				{ideas.map((idea, i) => {
					const s = pop(frame, fps, 215 + i * 18);
					return (
						<div
							key={idea.text}
							style={{
								display: 'flex',
								alignItems: 'center',
								gap: 30,
								background: 'white',
								border: `5px solid ${i === 2 ? topic.accent : colors.line}`,
								borderRadius: 28,
								padding: '22px 36px',
								marginBottom: 22,
								fontSize: 50,
								fontWeight: 700,
								transform: `scale(${s})`,
								transformOrigin: 'left center',
							}}
						>
							<span style={{fontSize: 64}}>{idea.emoji}</span>
							{idea.text}
						</div>
					);
				})}
			</div>
		</div>
	);
};

/* ================= 3. AI: learning from examples ================= */

const LeafCard: React.FC<{emoji: string; label: string; good: boolean; scale: number}> = ({
	emoji,
	label,
	good,
	scale,
}) => (
	<div
		style={{
			width: 180,
			height: 180,
			background: 'white',
			borderRadius: 26,
			border: `6px solid ${good ? colors.good : '#A0522D'}`,
			display: 'flex',
			flexDirection: 'column',
			alignItems: 'center',
			justifyContent: 'center',
			transform: `scale(${scale})`,
		}}
	>
		<div style={{fontSize: 84}}>{emoji}</div>
		<div style={{fontSize: 26, fontWeight: 800, color: good ? colors.good : '#A0522D'}}>{label}</div>
	</div>
);

export const AIClassifier: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const examples = [
		{e: '🌿', l: 'Healthy', g: true},
		{e: '🍂', l: 'Sick', g: false},
		{e: '🌿', l: 'Healthy', g: true},
		{e: '🍂', l: 'Sick', g: false},
		{e: '🌿', l: 'Healthy', g: true},
		{e: '🍂', l: 'Sick', g: false},
	];
	const brainIn = pop(frame, fps, 80);
	const learning = frame > 90 && frame < 160;
	const pulse = learning ? 1 + Math.sin(frame / 4) * 0.05 : 1;
	const newIn = pop(frame, fps, 160);
	const healthy = interpolate(frame, [190, 230], [0, 91], clamp);
	const sick = interpolate(frame, [190, 230], [0, 9], clamp);
	const verdict = appear(frame, 240);
	const flow = (frame - 80) / 70;

	return (
		<div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%'}}>
			<div>
				<div style={{fontSize: 40, fontWeight: 700, color: topic.accent, marginBottom: 20}}>
					1 · Show it examples
				</div>
				<div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 180px)', gap: 20}}>
					{examples.map((ex, i) => (
						<LeafCard key={i} emoji={ex.e} label={ex.l} good={ex.g} scale={pop(frame, fps, 10 + i * 9)} />
					))}
				</div>
			</div>

			<div style={{position: 'relative', width: 140, height: 40}}>
				{[0, 1, 2].map((i) => {
					const p = (flow + i / 3) % 1;
					return frame > 80 && frame < 165 ? (
						<div
							key={i}
							style={{
								position: 'absolute',
								left: p * 120,
								top: 8,
								width: 24,
								height: 24,
								borderRadius: 12,
								background: topic.accent,
								opacity: 1 - Math.abs(p - 0.5),
							}}
						/>
					) : null;
				})}
			</div>

			<div style={{textAlign: 'center', transform: `scale(${brainIn * pulse})`}}>
				<div
					style={{
						width: 300,
						height: 300,
						borderRadius: 60,
						background: topic.accent,
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						justifyContent: 'center',
						color: 'white',
						boxShadow: `0 0 0 ${learning ? 18 : 0}px ${topic.soft}`,
					}}
				>
					<div style={{fontSize: 130}}>🧠</div>
					<div style={{fontSize: 36, fontWeight: 800}}>AI model</div>
				</div>
				<div style={{fontSize: 36, fontWeight: 700, color: colors.muted, marginTop: 20, height: 44}}>
					{learning ? `learning${'.'.repeat(Math.floor(frame / 8) % 4)}` : frame >= 160 ? 'ready ✓' : ''}
				</div>
			</div>

			<div style={{width: 520}}>
				<div style={{fontSize: 40, fontWeight: 700, color: topic.accent, marginBottom: 20, opacity: appear(frame, 160)}}>
					2 · Show it a new leaf
				</div>
				<div style={{display: 'flex', alignItems: 'center', gap: 30}}>
					<div
						style={{
							width: 180,
							height: 180,
							background: 'white',
							borderRadius: 26,
							border: `6px dashed ${colors.muted}`,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontSize: 96,
							transform: `scale(${newIn})`,
						}}
					>
						🌱
					</div>
					<div style={{flex: 1}}>
						{[
							{l: 'Healthy', v: healthy, c: colors.good},
							{l: 'Sick', v: sick, c: '#A0522D'},
						].map((bar) => (
							<div key={bar.l} style={{marginBottom: 16, opacity: appear(frame, 185)}}>
								<div style={{fontSize: 30, fontWeight: 700}}>
									{bar.l} {Math.round(bar.v)}%
								</div>
								<div style={{height: 26, background: colors.line, borderRadius: 13, marginTop: 6}}>
									<div style={{height: 26, width: `${bar.v}%`, background: bar.c, borderRadius: 13}} />
								</div>
							</div>
						))}
					</div>
				</div>
				<div
					style={{
						fontSize: 52,
						fontWeight: 800,
						color: colors.good,
						marginTop: 30,
						opacity: verdict,
						transform: `translateY(${(1 - verdict) * 20}px)`,
					}}
				>
					→ Healthy ✓
				</div>
			</div>
		</div>
	);
};

/* ================= 4. Drones: parts of a drone ================= */

const droneParts = [
	{emoji: '🦴', name: 'Frame', role: 'the skeleton'},
	{emoji: '🪶', name: 'Motors & propellers', role: 'the wings'},
	{emoji: '🧠', name: 'Flight controller', role: 'the brain'},
	{emoji: '🔋', name: 'Battery & radio', role: 'the heart and ears'},
];

export const DroneParts: React.FC = () => {
	const frame = useCurrentFrame();
	const topic = useTopic();
	const hover = Math.sin(frame / 12) * 14;
	const active = Math.max(-1, Math.min(3, Math.floor((frame - 40) / 55)));
	const motors = [
		[-230, -230],
		[230, -230],
		[-230, 230],
		[230, 230],
	];
	const hi = (i: number) => (active === i ? topic.accent : colors.ink);
	const glow = (i: number) => (active === i ? 0.35 + Math.sin(frame / 5) * 0.15 : 0);

	return (
		<div style={{display: 'flex', alignItems: 'center', height: '100%', gap: 60}}>
			<svg width={760} height={760} viewBox="-380 -380 760 760" style={{flexShrink: 0}}>
				<ellipse cx={0} cy={350} rx={200 - hover * 2} ry={18} fill="rgba(0,0,0,0.08)" />
				<g transform={`translate(0 ${hover - 20})`}>
					{/* arms */}
					{motors.map(([x, y], i) => (
						<line key={i} x1={0} y1={0} x2={x} y2={y} stroke={hi(0)} strokeWidth={34} strokeLinecap="round" />
					))}
					{/* motors + props */}
					{motors.map(([x, y], i) => {
						const dir = i === 0 || i === 3 ? 1 : -1;
						const angle = frame * 38 * dir;
						return (
							<g key={i} transform={`translate(${x} ${y})`}>
								<circle r={120} fill={topic.accent} opacity={glow(1)} />
								<circle r={44} fill={hi(1)} />
								<g transform={`rotate(${angle})`}>
									<ellipse rx={130} ry={16} fill={topic.accent} opacity={0.55} />
									<ellipse rx={130} ry={16} fill={topic.accent} opacity={0.25} transform="rotate(60)" />
									<ellipse rx={130} ry={16} fill={topic.accent} opacity={0.25} transform="rotate(120)" />
								</g>
								<circle r={12} fill="white" />
							</g>
						);
					})}
					{/* body */}
					<rect x={-100} y={-130} width={200} height={260} rx={46} fill={colors.ink} />
					{/* flight controller */}
					<rect x={-120} y={-60} width={240} height={120} rx={30} fill={topic.accent} opacity={glow(2)} />
					<rect x={-60} y={-40} width={120} height={80} rx={14} fill={active === 2 ? topic.accent : '#3E5248'} />
					<text x={0} y={14} textAnchor="middle" fontSize={36} fontWeight={800} fill="white">
						FC
					</text>
					{/* battery */}
					<rect x={-80} y={-205} width={160} height={80} rx={18} fill={topic.accent} opacity={glow(3)} />
					<rect x={-66} y={-195} width={132} height={60} rx={12} fill={active === 3 ? topic.accent : '#E6A817'} />
					{/* antenna */}
					<line x1={0} y1={130} x2={0} y2={200} stroke={hi(3)} strokeWidth={10} strokeLinecap="round" />
					<circle cx={0} cy={205} r={12} fill={hi(3)} />
				</g>
			</svg>
			<div style={{flex: 1}}>
				{droneParts.map((p, i) => {
					const a = appear(frame, 40 + i * 55);
					const on = active === i;
					return (
						<div
							key={p.name}
							style={{
								display: 'flex',
								alignItems: 'center',
								gap: 28,
								padding: '20px 30px',
								marginBottom: 20,
								borderRadius: 28,
								background: on ? 'white' : 'transparent',
								border: `5px solid ${on ? topic.accent : 'transparent'}`,
								opacity: a,
								transform: `translateX(${(1 - a) * 60}px)`,
							}}
						>
							<span style={{fontSize: 70}}>{p.emoji}</span>
							<div>
								<div style={{fontSize: 50, fontWeight: 800}}>{p.name}</div>
								<div style={{fontSize: 40, color: colors.muted}}>{p.role}</div>
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
};
