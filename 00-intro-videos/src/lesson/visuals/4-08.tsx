import React from 'react';
import {useVideoConfig} from 'remotion';
import lesson from '../../lessons/4-08.json';
import {appear, colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {BLUE, Cursor, Ripple, TITLE_H, TitleBar, UI, glide, kf} from './1-13';
import {DbIcon} from './3-15';
import {At, BROWN, Canvas, DbTable, GREEN_SOFT, MEMBERS, PAYS, RED_SOFT, SqlEditor, Tag, Tick, YELLOW, hookCue, quizAnswer, sceneCue, type01} from './4-05';

/*
 * Lesson 4.8 "Changing data safely".
 * DbBrowser (exported): a DB Browser for SQLite window with its toolbar
 * (Write Changes, Revert Changes) and tabs. DbFile, UsbStick: file icons.
 */

const TEAL = '#2F7F79';

/* ---------------- DB Browser window ---------------- */

/** Toolbar button boxes, inside the window. */
export const DBB = {write: {x: 390, y: 52, w: 300, h: 58}, revert: {x: 706, y: 52, w: 316, h: 58}, top: 178};
export const DbBrowser: React.FC<{x: number; y: number; w: number; h: number; tab: 'Browse Data' | 'Execute SQL'; dirty?: number; hot?: 'write' | 'revert'; o?: number; s?: number; file?: string; children?: React.ReactNode}> = ({x, y, w, h, tab, dirty = 1, hot, o, s, file = 'coop.db', children}) => {
	const btn = (b: {x: number; y: number; w: number; h: number}, label: string, glyph: React.ReactNode, on: number, isHot: boolean) => (
		<div style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, boxSizing: 'border-box', border: `3px solid ${isHot ? '#F2B705' : '#C9C4BC'}`, borderRadius: 10, background: isHot ? '#FFF3C4' : 'white', opacity: 0.4 + 0.6 * on, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 32, fontWeight: 700, color: '#222', whiteSpace: 'nowrap'}}>{glyph}{label}</div>
	);
	return (
		<At x={x} y={y} w={w} h={h} o={o} s={s} style={{background: 'white', borderRadius: 12, overflow: 'hidden', border: '1px solid #B9B4AC', boxShadow: '0 16px 36px rgba(0,0,0,0.22)', fontFamily: UI}}>
			<TitleBar title={`DB Browser for SQLite - ${file}`} w={w} />
			<div style={{position: 'absolute', left: 0, top: TITLE_H, width: w, height: 78, background: '#F3F1EE'}} />
			<div style={{position: 'absolute', left: 22, top: 52, height: 58, display: 'flex', alignItems: 'center', gap: 26, fontSize: 32, fontWeight: 600, color: '#444', whiteSpace: 'nowrap'}}><DbIcon size={44} color="#7E8B93" />Open Database</div>
			{btn(DBB.write, 'Write Changes', <DbIcon size={36} color={colors.good} />, dirty, hot === 'write')}
			{btn(DBB.revert, 'Revert Changes', <span style={{color: colors.bad, fontWeight: 800, fontSize: 36}}>✕</span>, dirty, hot === 'revert')}
			<div style={{position: 'absolute', left: 0, top: 120, width: w, height: 52, background: '#E4E1DC', display: 'flex', alignItems: 'flex-end', gap: 6, paddingLeft: 16, boxSizing: 'border-box'}}>
				{['Database Structure', 'Browse Data', 'Execute SQL'].map((t) => <div key={t} style={{height: t === tab ? 48 : 42, padding: '0 20px', fontSize: 30, fontWeight: t === tab ? 800 : 600, background: t === tab ? 'white' : '#EFEDEA', borderRadius: '10px 10px 0 0', color: t === tab ? colors.ink : '#666', lineHeight: '44px'}}>{t}</div>)}
			</div>
			{children}
		</At>
	);
};

export const DbFile: React.FC<{x: number; y: number; name: React.ReactNode; size?: number; color?: string; o?: number; s?: number; broken?: number; z?: number; r?: number; label?: boolean; fs?: number}> = ({x, y, name, size = 150, color = TEAL, o, s, broken = 0, z, r, label = true, fs = 38}) => (
	<At x={x - 300} y={y} w={600} o={o} s={s} z={z} r={r} style={{textAlign: 'center'}}>
		<div style={{position: 'relative', width: size, height: size, margin: '0 auto'}}>
			<DbIcon size={size} color={broken > 0.5 ? '#9A8F86' : color} />
			{broken ? <svg width={size} height={size} viewBox="0 0 100 100" style={{position: 'absolute', inset: 0, opacity: broken}}><path d="M56 2 L44 30 L60 48 L42 70 L54 98" stroke={colors.bad} strokeWidth={7} fill="none" strokeLinejoin="round" /></svg> : null}
		</div>
		{label ? <div style={{fontSize: fs, fontWeight: 700, color: broken > 0.5 ? colors.bad : BROWN, fontFamily: mono, marginTop: 6, whiteSpace: 'nowrap'}}>{name}</div> : null}
	</At>
);

export const UsbStick: React.FC<{x: number; y: number; w?: number; o?: number; s?: number}> = ({x, y, w = 260, o, s}) => (
	<At x={x} y={y} w={w} h={w * 0.42} o={o} s={s}>
		<svg width={w} height={w * 0.42} viewBox="0 0 260 110">
			<rect x={186} y={24} width={70} height={62} fill="#D5D8DB" stroke="#7E858B" strokeWidth={5} />
			<rect x={208} y={38} width={16} height={12} fill="#7E858B" /><rect x={208} y={60} width={16} height={12} fill="#7E858B" />
			<rect x={4} y={6} width={186} height={98} rx={20} fill="#34618F" stroke="#1F3F61" strokeWidth={5} />
			<text x={97} y={58} fontSize={46} fontWeight={800} fill="white" textAnchor="middle" dominantBaseline="central">USB</text>
		</svg>
	</At>
);

const Lock: React.FC<{size: number}> = ({size}) => (
	<svg width={size} height={size} viewBox="0 0 100 100">
		<path d="M28 48 V32 C28 4 72 4 72 32 V48" fill="none" stroke="#6B6558" strokeWidth={11} />
		<rect x={16} y={46} width={68} height={50} rx={9} fill="#E0A526" stroke="#94690B" strokeWidth={5} />
		<circle cx={50} cy={67} r={8} fill="#5B4006" /><rect x={46} y={69} width={8} height={16} fill="#5B4006" />
	</svg>
);

/* ---------------- hook ---------------- */

const Register: React.FC<{x: number; y: number; w?: number; o?: number; s?: number; copy?: boolean; z?: number; r?: number}> = ({x, y, w = 170, o, s, copy, z, r}) => (
	<At x={x} y={y} w={w} h={w * 1.24} o={o} s={s} z={z} r={r} style={{background: copy ? 'white' : '#8A4B2A', border: `4px solid ${copy ? '#8D8A84' : '#5E3019'}`, borderLeft: `${copy ? 4 : 18}px solid ${copy ? '#8D8A84' : '#5E3019'}`, borderRadius: copy ? 6 : '6px 14px 14px 6px', textAlign: 'center', boxShadow: '0 8px 14px rgba(0,0,0,0.2)', overflow: 'hidden'}}>
		<div style={{margin: `${w * 0.16}px ${w * 0.05}px 0`, background: copy ? '#EFEFEF' : '#FFFDF3', borderRadius: 6, fontSize: w * 0.17, fontWeight: 800, color: copy ? '#444' : BROWN, padding: '6px 0'}}>Register</div>
		{copy ? <div style={{fontSize: w * 0.22, fontWeight: 800, color: '#666', marginTop: w * 0.12}}>COPY</div> : <div style={{fontSize: w * 0.32, marginTop: w * 0.08}}>📋</div>}
	</At>
);

const PhotocopyBook: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = hookCue(lesson)(beats);
	const tP = c('photocopies');
	const tIf = c('If something');
	const tOld = c('the old copy');
	const onGlass = kf(f, [[tP - 24, 0], [tP, 1]]);
	const off = kf(f, [[tP + 44, 0], [tP + 62, 1]]);
	const scan = f > tP && f < tP + 40 ? (f - tP) / 40 : -1;
	const out = kf(f, [[tP + 34, 0], [tP + 62, 1]]);
	const store = kf(f, [[tP + 74, 0], [tP + 104, 1]]);
	const door = kf(f, [[tP + 106, 0], [tP + 122, 1]]);
	const bad = appear(f, tIf + 14);
	const safe = appear(f, tOld + 6);
	const bx = 0 + onGlass * 218 - off * 218;
	const by = 20 + (Math.sin(onGlass * Math.PI) * -20 - onGlass * 8) * (1 - off);
	return (
		<Canvas w={760} h={460}>
			{/* photocopier */}
			<At x={196} y={190} w={270} h={210} s={pop(f, fps, 6)} style={{background: '#D8DCDF', border: '5px solid #7E858B', borderRadius: 18}}>
				<div style={{position: 'absolute', left: 12, right: 12, top: 10, height: 34, background: '#9FD3E6', borderRadius: 8, overflow: 'hidden'}}>
					{scan >= 0 ? <div style={{position: 'absolute', top: 0, bottom: 0, width: 40, left: scan * 200, background: '#FFFBD0', boxShadow: '0 0 24px 14px #FFF27A'}} /> : null}
				</div>
				<div style={{position: 'absolute', left: 24, right: 24, top: 112, height: 14, background: '#565C61', borderRadius: 6}} />
				<div style={{position: 'absolute', left: 0, right: 0, top: 56, textAlign: 'center', fontSize: 34, fontWeight: 800, color: '#4A5056'}}>photocopier</div>
			</At>
			<Register x={bx} y={by} w={160} s={pop(f, fps, 2)} z={3} r={bad ? 8 * Math.sin(Math.min(1, bad) * 6) : 0} />
			<At x={20} y={230} w={140} o={bad} z={5} s={pop(f, fps, tIf + 14)} style={{fontSize: 100, textAlign: 'center', lineHeight: 1.1}}>💧</At>
			<At x={0} y={345} w={180} o={bad} style={{textAlign: 'center', fontSize: 38, fontWeight: 800, color: colors.bad}}>spoiled</At>
			{/* cupboard */}
			<At x={540} y={40} w={210} h={360} s={pop(f, fps, 10)} style={{background: '#6E4425', border: '7px solid #4A2C15', borderRadius: 10}}>
				<div style={{position: 'absolute', left: 6, right: 6, top: 210, height: 8, background: '#4A2C15'}} />
			</At>
			{out > 0 ? <Register copy x={kf(store, [[0, 262], [1, 578]])} y={kf(store, [[0, 250 + out * 60], [1, 76]]) - Math.sin(store * Math.PI) * 40} w={132} o={out} z={4} /> : null}
			<At x={547} y={47} w={196 * door} h={346} o={door > 0.02 ? 1 : 0} z={6} style={{background: safe ? 'rgba(154,100,58,0.55)' : '#9A643A', border: '5px solid #4A2C15', overflow: 'hidden'}} />
			{door > 0.9 ? <At x={600} y={210} w={90} h={90} z={7} s={pop(f, fps, tP + 122)}><Lock size={90} /></At> : null}
			<At x={700} y={14} o={safe} z={8}><Tick ok size={66} s={safe} /></At>
			<At x={540} y={408} w={210} o={safe} style={{textAlign: 'center', fontSize: 42, fontWeight: 800, color: colors.good}}>safe</At>
		</Canvas>
	);
};

/* ---------------- beats 1 and 2: disaster and Revert ---------------- */

const VCOLS = [{name: 'member_no', w: 230}, {name: 'full_name', w: 310}, {name: 'village', w: 220}];
const VROWS = MEMBERS.map((m) => [m.no, m.name, m.village]);

const Disaster: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = sceneCue(lesson, '4-08/Disaster')(beats, beat);
	if (beat === 0) {
		const tU = c('UPDATE members');
		const tE = c('No WHERE');
		const tD = c('The database does');
		const tR = c('Eight rows');
		const tAll = c('Everyone now');
		const step = (tR - tD - 6) / 8;
		const alarm = f > tR ? 0.5 + 0.5 * Math.sin((f - tR) / 4) : 0;
		return (
			<Canvas>
				<SqlEditor x={0} y={0} w={860} fs={56} f={f} run={tD} lines={[{t: 'UPDATE members', p: type01(f, tU - 4, tU + 30)}, {t: "SET village = 'Valley';", p: type01(f, tU + 30, tE - 6)}]} border={f > tR ? colors.bad : undefined} />
				<At x={0} y={225} w={860} o={appear(f, tE)} s={0.9 + 0.1 * pop(f, fps, tE)} style={{textAlign: 'center'}}><span style={{border: `6px dashed ${colors.bad}`, color: colors.bad, fontFamily: mono, fontWeight: 700, fontSize: 60, borderRadius: 18, padding: '10px 36px', display: 'inline-block', background: 'white'}}>WHERE … ?</span></At>
				<At x={0} y={395} w={860} o={appear(f, tR)} s={pop(f, fps, tR)} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36}}>
					<div style={{width: 110, height: 110, borderRadius: 60, background: `color-mix(in srgb, #FF3B1F ${40 + alarm * 60}%, #7A1509)`, boxShadow: `0 0 ${20 + alarm * 60}px ${alarm * 26}px rgba(255,60,30,0.45)`, border: '8px solid #5B1208'}} />
					<span style={{fontSize: 66, fontWeight: 800, color: colors.bad, background: RED_SOFT, borderRadius: 18, padding: '12px 30px'}}>8 rows affected</span>
				</At>
				<DbTable x={940} y={0} title="members" cols={VCOLS} rows={VROWS} rowH={62} fs={40} cell={(i, j) => {
					if (j !== 2) return undefined;
					const t = tD + 4 + i * step;
					const done = f > t;
					return {v: done ? 'Valley' : VROWS[i][2], color: done ? colors.bad : BROWN, bg: done ? (f > tAll ? `color-mix(in srgb, #F3B7AE ${50 + alarm * 50}%, white)` : RED_SOFT) : undefined, s: done ? 1 + 0.25 * Math.max(0, 1 - (f - t) / 10) : 1};
				}} />
			</Canvas>
		);
	}
	const tFile = c('goes into the file');
	const tW = c('Write Changes');
	const tR = c('So Revert');
	const tTakes = c('takes it all');
	const tBut = c('But after');
	const tOnly = c('only a backup');
	const back = f > tTakes;
	const X = 0;
	const W = 1080;
	const mid = (b: typeof DBB.write) => ({x: X + b.x + b.w / 2, y: b.y + b.h / 2});
	const w = mid(DBB.write);
	const r = mid(DBB.revert);
	const p = glide(f, [[0, 900, 500], [tW - 10, w.x, w.y + 12], [tR + 4, w.x, w.y + 12], [tTakes - 14, r.x, r.y + 12], [tBut + 14, r.x, r.y + 12], [tBut + 40, w.x, w.y + 12]]);
	const lockT = tOnly - 8;
	const locked = appear(f, lockT);
	return (
		<Canvas>
			<DbBrowser x={X} y={0} w={W} h={640} tab="Browse Data" dirty={back && f < tBut ? 0.2 : 1} hot={f > tW - 10 && f < tR ? 'write' : f > tR && f < tBut ? 'revert' : f >= tBut ? 'write' : undefined}>
				<DbTable x={20} y={DBB.top + 2} cols={[{name: 'member_no', w: 250}, {name: 'full_name', w: 420}, {name: 'village', w: 370}]} rows={VROWS} rowH={49} fs={36} cell={(i, j) => {
					if (j !== 2) return undefined;
					const t = tTakes + 2 + i * 4;
					const done = f > t;
					return {v: done ? VROWS[i][2] : 'Valley', color: done ? colors.good : colors.bad, bg: done ? GREEN_SOFT : RED_SOFT, s: done ? 1 + 0.2 * Math.max(0, 1 - (f - t) / 10) : 1};
				}} />
			</DbBrowser>
			<Cursor x={p.x} y={p.y} size={60} />
			<Ripple x={r.x} y={r.y} f={f} at={tTakes - 8} />
			{/* the file on disk */}
			<At x={1130} y={0} w={570} style={{textAlign: 'center', fontSize: 40, fontWeight: 800, color: colors.muted}}>the file on the disk</At>
			<DbFile x={1415} y={60} name="coop.db" size={150} s={f > tFile && f < tW ? 1 + 0.05 * Math.sin(f / 4) : 1} fs={44} />
			<At x={1130} y={285} w={570} o={appear(f, tFile) * (1 - appear(f, tBut))} style={{textAlign: 'center'}}><Tag bg={GREEN_SOFT} color={colors.good} border={colors.good} size={42}>not changed yet</Tag></At>
			<At x={1130} y={390} w={570} o={appear(f, tTakes + 34) * (1 - appear(f, tBut))} style={{textAlign: 'center', fontSize: 52, fontWeight: 800, color: colors.good}}>All villages back ✓</At>
			<At x={1130} y={285} w={570} o={appear(f, tBut)} style={{textAlign: 'center'}}><Tag bg={RED_SOFT} color={colors.bad} border={colors.bad} size={42}>after Write Changes…</Tag></At>
			<At x={1140} y={385} w={260} o={locked} s={pop(f, fps, lockT)} style={{textAlign: 'center'}}>
				<div style={{height: 120, display: 'flex', justifyContent: 'center'}}><Lock size={116} /></div>
				<div style={{fontSize: 40, fontWeight: 800, color: colors.bad, textDecoration: 'line-through', marginTop: 8}}>Revert</div>
			</At>
			<At x={1430} y={385} w={270} o={appear(f, tOnly)} s={pop(f, fps, tOnly + 4)} style={{textAlign: 'center'}}>
				<div style={{height: 120, display: 'flex', justifyContent: 'center'}}><DbIcon size={116} color={colors.good} /></div>
				<div style={{fontSize: 40, fontWeight: 800, color: colors.good, marginTop: 8}}>Backup ✓</div>
			</At>
		</Canvas>
	);
};

/* ---------------- beat 3: BackupCopy ---------------- */

const BNAME = 'coop-backup-2026-12-22.db';
const BackupCopy: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const c = sceneCue(lesson, '4-08/BackupCopy')(beats, beat);
	const tOne = c('One:');
	const tClose = c('Close DB');
	const tCopy = c('Copy coop');
	const tDate = c('Give the copy');
	const tY = [c('year-'), c('month-'), c('day.')];
	const tUsb = c('Keep another');
	const tPlace = c('in a different');
	const shut = kf(f, [[tClose + 6, 1], [tClose + 26, 0]]);
	const cp = kf(f, [[tCopy + 6, 0], [tCopy + 34, 1]]);
	const nameP = type01(f, tDate, tY[0] - 4);
	const usb = kf(f, [[tUsb + 16, 0], [tUsb + 50, 1]]);
	const steps = [['Close DB Browser', tClose], ['Copy the file', tCopy], ['Date in the name', tDate], ['USB, another place', tUsb]] as const;
	const parts: [string, number][] = [['coop-backup-', -1], ['2026', 0], ['-', -1], ['12', 1], ['-', -1], ['22', 2], ['.db', -1]];
	let used = 0;
	const total = Math.round(nameP * BNAME.length);
	return (
		<Canvas>
			{/* habits before the steps start */}
			{['1  Backup first', '2  SELECT first', '3  Same WHERE'].map((t, i) => <At key={t} x={150 + i * 480} y={220} w={440} o={appear(f, 4 + i * 8) * (1 - appear(f, tClose - 14, 10)) * (f > tOne && i ? 0.35 : 1)} s={pop(f, fps, 4 + i * 8)} style={{background: 'white', border: `6px solid ${topic.accent}`, borderRadius: 24, textAlign: 'center', fontSize: 50, fontWeight: 800, padding: '40px 0'}}>{t}</At>)}
			{steps.map(([t, at], i) => <At key={t} x={i * 428} y={0} w={414} h={76} o={appear(f, tClose - 8) * (f > at - 4 ? 1 : 0.35)} style={{background: f > at - 4 ? topic.accent : 'white', color: f > at - 4 ? 'white' : colors.ink, border: `4px solid ${topic.accent}`, borderRadius: 16, fontSize: 37, fontWeight: 800, textAlign: 'center', lineHeight: '66px', whiteSpace: 'nowrap'}}>{t}</At>)}
			{/* laptop folder */}
			<At x={0} y={110} w={1090} h={520} o={appear(f, tClose - 8)} style={{background: 'rgba(255,255,255,0.75)', border: `5px solid ${colors.line}`, borderRadius: 26}}>
				<div style={{fontSize: 40, fontWeight: 800, color: colors.muted, padding: '12px 28px'}}>💻 Documents / coop</div>
			</At>
			<DbFile x={240} y={250} name="coop.db" size={170} fs={44} o={appear(f, tClose - 4)} />
			{cp > 0 ? <DbFile x={240 + cp * 480} y={250 - Math.sin(cp * Math.PI) * 60} size={170} color={colors.good} name="" label={false} z={3} /> : null}
			<At x={400} y={440} w={660} o={appear(f, tCopy + 34)} z={4} style={{textAlign: 'center', fontFamily: mono, fontSize: 45, fontWeight: 700, whiteSpace: 'pre', color: BROWN}}>
				{total === 0 ? 'coop (copy).db' : parts.map(([t, k], i) => {
					const show = t.slice(0, Math.max(0, total - used));
					used += t.length;
					const lit = k >= 0 && f > tY[k];
					return <span key={i} style={{color: k >= 0 ? BLUE : BROWN, background: lit ? YELLOW : undefined, borderRadius: 6}}>{show}</span>;
				})}
			</At>
			{(['year', 'month', 'day'] as const).map((t, k) => <At key={t} x={[685, 806, 905][k]} y={505} w={130} o={appear(f, tY[k])} z={4} style={{textAlign: 'center', fontSize: 38, fontWeight: 800, color: BLUE}}>{t}</At>)}
			{/* DB Browser closes */}
			{shut > 0.02 && f > tClose - 10 ? <DbBrowser x={20} y={120} w={1050} h={500} tab="Browse Data" dirty={0.2} s={shut} o={shut * appear(f, tClose - 8)}><DbTable x={20} y={DBB.top + 6} cols={VCOLS} rows={VROWS.slice(0, 5)} rowH={50} fs={36} /></DbBrowser> : null}
			{/* another house */}
			<At x={1170} y={110} w={530} h={520} o={appear(f, tUsb)} style={{background: f > tPlace ? GREEN_SOFT : 'rgba(255,255,255,0.75)', border: `5px solid ${f > tPlace ? colors.good : colors.line}`, borderRadius: 26, textAlign: 'center'}}>
				<div style={{fontSize: 40, fontWeight: 800, color: f > tPlace ? colors.good : colors.muted, padding: '12px 0'}}>{f > tPlace ? 'a different place' : 'a second copy'}</div>
				<div style={{fontSize: 140, lineHeight: 1.1, opacity: appear(f, tPlace)}}>🏠</div>
			</At>
			<UsbStick x={1265} y={440} w={340} o={appear(f, tUsb + 4)} s={pop(f, fps, tUsb + 4)} />
			{usb > 0 && usb < 1 ? <DbFile x={kf(usb, [[0, 720], [1, 1400]])} y={250 + usb * 190 - Math.sin(usb * Math.PI) * 120} size={170 - usb * 70} color={colors.good} name="" label={false} z={8} /> : null}
			{usb >= 1 ? <At x={1560} y={410} z={9}><Tick ok size={80} s={pop(f, fps, tUsb + 50)} /></At> : null}
		</Canvas>
	);
};

/* ---------------- beats 4 and 5: SELECT, then UPDATE ---------------- */

const PCOLS = [{name: 'member_no', w: 218}, {name: 'full_name', w: 292}, {name: 'phone', w: 250}];
const PROWS = MEMBERS.map((m) => [m.no, m.name, m.phone]);
const W3 = "WHERE member_no = 'M003';";

const SafeUpdate: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = sceneCue(lesson, '4-08/SafeUpdate')(beats, beat);
	const ED = 860;
	if (beat === 0) {
		const tG = c('Grace has');
		const tRun = c('Run SELECT');
		const tW = c('WHERE member');
		const tX = c('Exactly one');
		const tGood = c('Good');
		const g = appear(f, tX - 10);
		return (
			<Canvas>
				<SqlEditor x={0} y={0} w={ED} fs={54} f={f} run={tX - 12} lines={[{t: 'SELECT * FROM members', p: type01(f, tRun, tW - 4)}, {t: W3, p: type01(f, tW, tX - 16), hl: appear(f, tX - 10)}]} />
				<At x={0} y={240} w={ED} h={150} o={appear(f, tG)} s={pop(f, fps, tG)} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26, fontSize: 48, fontWeight: 800}}>
					<span style={{fontSize: 110}}>👩🏾</span><span style={{fontSize: 80}}>📱</span><span>Grace: new phone<br /><span style={{color: BLUE}}>0700000199</span></span>
				</At>
				<At x={0} y={450} w={ED} o={g} style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26}}><Tag bg={GREEN_SOFT} color={colors.good} border={colors.good} size={54}>1 row: Grace</Tag>{f > tGood ? <Tick ok size={90} s={pop(f, fps, tGood)} /> : null}</At>
				<DbTable x={940} y={0} title="members" cols={PCOLS} rows={PROWS} rowH={62} fs={38} row={(i) => (i === 2 ? {glow: g} : {dim: g})} />
			</Canvas>
		);
	}
	const tCopy = c('copy the same');
	const tSet = c('Set phone');
	const tWh = c('WHERE member');
	const tMsg = c('The message');
	const tOne = c('one row');
	const tIf = c('If it said');
	const tRev = c('you would');
	const fly = kf(f, [[tCopy + 4, 0], [tCopy + 40, 1]]);
	const ch = f > tMsg - 4;
	const wl = appear(f, tWh) * (1 - appear(f, tMsg));
	return (
		<Canvas>
			<SqlEditor x={0} y={0} w={ED} fs={46} f={f} o={0.75} lines={[{t: 'SELECT * FROM members'}, {t: W3, hl: 1}]} />
			<SqlEditor x={0} y={200} w={ED} fs={50} f={f} run={tMsg - 10} lines={[{t: 'UPDATE members', p: type01(f, tCopy - 20, tCopy + 10)}, {t: "SET phone = '0700000199'", p: type01(f, tSet, tWh - 8)}, {t: W3, o: fly >= 1 ? 1 : 0, hl: Math.max(1 - appear(f, tSet), wl)}]} />
			{fly > 0 && fly < 1 ? <At x={24 + Math.sin(fly * Math.PI) * 70} y={80 + fly * 274} z={9} style={{fontFamily: mono, fontSize: 48, fontWeight: 700, background: YELLOW, borderRadius: 12, padding: '4px 12px', boxShadow: '0 10px 20px rgba(0,0,0,0.25)', whiteSpace: 'pre'}}>{W3}</At> : null}
			<At x={0} y={470} w={ED} o={appear(f, tOne - 6)} s={pop(f, fps, tOne - 6)} style={{textAlign: 'center'}}><Tag bg={GREEN_SOFT} color={colors.good} border={colors.good} size={50}>1 row affected ✓</Tag></At>
			<At x={0} y={562} w={ED} o={appear(f, tIf)} style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, fontSize: 42, fontWeight: 800, color: colors.bad, whiteSpace: 'nowrap'}}><span style={{border: `4px dashed ${colors.bad}`, borderRadius: 14, padding: '4px 20px'}}>8 rows affected?</span><span style={{opacity: appear(f, tRev)}}>→ Revert Changes</span></At>
			<DbTable x={940} y={0} title="members" cols={PCOLS} rows={PROWS} rowH={62} fs={38} row={(i) => (i === 2 ? {glow: 1} : {dim: 1})} cell={(i, j) => (i === 2 && j === 2 && ch ? {v: '0700000199', color: colors.good, bg: YELLOW, s: 1 + 0.2 * Math.max(0, 1 - (f - tMsg + 4) / 14)} : undefined)} />
		</Canvas>
	);
};

/* ---------------- beat 6: DELETE ---------------- */

const DeleteDanger: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = sceneCue(lesson, '4-08/DeleteDanger')(beats, beat);
	const tD = c('DELETE FROM');
	const tNo = c('with no WHERE');
	const tRem = c('removes every');
	const tEv = c('every payment', true);
	const tSel = c('Always SELECT');
	const tThen = c('then DELETE');
	const grid = (x: number, side: 0 | 1) => PAYS.map((p, i) => {
		const last = p.id === 15;
		const t = side === 0 ? tRem + (i * (tEv - tRem)) / 15 : tThen + 28;
		const gone = side === 0 || last ? kf(f, [[t, 0], [t + 16, 1]]) : 0;
		const lit = side === 1 && last && f > tSel + 22;
		return (
			<At key={p.id} x={x + (i % 5) * 160 + gone * (side ? 60 : 0)} y={296 + Math.floor(i / 5) * 86 + gone * 30} w={148} h={74} o={(1 - gone) * (side === 1 ? appear(f, tSel - 6) * (f > tSel + 22 && !last ? 0.55 : 1) : 1)} style={{background: gone > 0 ? '#F3B7AE' : lit ? YELLOW : '#FFFDF3', border: `3px solid ${gone > 0 ? colors.bad : lit ? '#D98E04' : '#CDBB97'}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'space-around', fontWeight: 800}}>
				<span style={{fontSize: 34, color: colors.muted}}>{p.id}</span><span style={{fontSize: 40, color: BLUE}}>{p.amt}</span>
			</At>
		);
	});
	const count = 15 - PAYS.filter((_, i) => f > tRem + (i * (tEv - tRem)) / 15 + 8).length;
	const big = f < tSel - 6 ? 1 : 1 - 0.45 * appear(f, tSel - 6);
	const ok15 = f > tThen + 40;
	return (
		<Canvas>
			<At x={440 - 440 * kf(f, [[tSel - 24, 0], [tSel - 2, 1]])} y={0} w={820} h={640} o={big}>
				<At x={0} y={0} w={800} style={{display: 'flex', alignItems: 'center', gap: 18, fontSize: 44, fontWeight: 800, color: colors.bad}}>{f > tNo ? <Tick ok={false} size={56} /> : null}no WHERE</At>
				<SqlEditor x={0} y={70} w={800} fs={48} f={f} border={colors.bad} run={tRem - 6} lines={[{t: 'DELETE FROM contributions;', p: type01(f, tD - 20, tNo)}]} />
				<At x={0} y={296} w={790} h={246} o={appear(f, tRem + 20)} style={{border: `4px dashed ${colors.bad}`, borderRadius: 18}} />
				{grid(0, 0)}
				<At x={0} y={562} w={800} o={appear(f, tRem)} style={{textAlign: 'center', fontSize: 56, fontWeight: 800, color: colors.bad}}>{count} payments left</At>
				<At x={0} y={345} w={800} o={appear(f, tEv + 4) * (count === 0 ? 1 : 0)} s={pop(f, fps, tEv + 4)} style={{textAlign: 'center', fontSize: 76, fontWeight: 800, color: colors.bad}}>EVERY ROW</At>
			</At>
			<At x={880} y={0} w={820} h={640} o={appear(f, tSel - 8)}>
				<At x={0} y={0} w={800} style={{display: 'flex', alignItems: 'center', gap: 18, fontSize: 44, fontWeight: 800, color: colors.good}}><Tick ok size={56} />SELECT first, same WHERE</At>
				<SqlEditor x={0} y={70} w={800} fs={44} f={f} border={colors.good} run={tThen + 22} lines={f < tThen - 4 ? [
					{t: 'SELECT * FROM contributions', p: type01(f, tSel - 2, tSel + 14)}, {t: 'WHERE contribution_id = 15;', p: type01(f, tSel + 12, tSel + 24), hl: 1}] : [
					{t: 'DELETE FROM contributions', p: type01(f, tThen - 4, tThen + 20)}, {t: 'WHERE contribution_id = 15;', hl: 1}]} />
				{grid(0, 1)}
				<At x={0} y={562} w={800} o={ok15 ? appear(f, tThen + 40) : 0} style={{textAlign: 'center', fontSize: 50, fontWeight: 800, color: colors.good, whiteSpace: 'nowrap'}}>1 row removed · 14 left ✓</At>
			</At>
		</Canvas>
	);
};

/* ---------------- try answer ---------------- */

const JosephAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const c = sceneCue(lesson, '4-08/JosephAnswer')(beats, beat);
	const tU = c('Then UPDATE');
	const tS = c('with the same');
	const g = appear(f, 30);
	const W6 = "WHERE member_no = 'M006';";
	const done = f > tS + 24;
	const num = (n: number, y: number, on: boolean) => <At x={0} y={y} w={76} h={76} style={{background: on ? colors.good : colors.line, color: 'white', borderRadius: 40, textAlign: 'center', fontSize: 48, fontWeight: 800, lineHeight: '74px'}}>{n}</At>;
	return (
		<Canvas>
			{num(1, 50, true)}{num(2, 330, f > tU)}
			<SqlEditor x={96} y={0} w={790} fs={48} f={f} run={24} lines={[{t: 'SELECT * FROM members', p: type01(f, 0, 14)}, {t: W6, p: type01(f, 14, 40), hl: Math.max(appear(f, 40) * (1 - appear(f, tU)), appear(f, tS))}]} />
			<SqlEditor x={96} y={230} w={790} fs={48} f={f} run={tS + 20} o={appear(f, tU - 8)} lines={[{t: 'UPDATE members', p: type01(f, tU - 4, tU + 12)}, {t: "SET village = 'Hillside'", p: type01(f, tU + 12, tS)}, {t: W6, p: type01(f, tS, tS + 14), hl: appear(f, tS)}]} />
			<At x={96} y={510} w={804} o={appear(f, tS + 26)} s={pop(f, fps, tS + 26)} style={{textAlign: 'center'}}><Tag bg={GREEN_SOFT} color={colors.good} border={colors.good} size={50}>1 row affected ✓</Tag></At>
			<DbTable x={940} y={0} title="members" cols={VCOLS} rows={VROWS} rowH={62} fs={40} row={(i) => (i === 5 ? {glow: g} : {dim: g})} cell={(i, j) => (i === 5 && j === 2 && done ? {v: 'Hillside', color: colors.good, bg: YELLOW, s: 1 + 0.2 * Math.max(0, 1 - (f - tS - 24) / 12)} : undefined)} />
		</Canvas>
	);
};

/* ---------------- quiz picture ---------------- */

const QuizRestore: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const t = quizAnswer(lesson, beats[0].dur) + 70;
	const go = kf(f, [[t, 0], [t + 36, 1]]);
	const fixed = go >= 1;
	return (
		<Canvas w={1700} h={240}>
			<DbFile x={430} y={10} name={<>coop.db {fixed ? '✓' : ''}</>} size={140} fs={42} broken={fixed ? 0 : appear(f, 30)} color={fixed ? colors.good : TEAL} s={fixed ? pop(f, fps, t + 34) * 0.1 + 0.9 : 1} />
			<DbFile x={1250} y={10} name={BNAME} size={140} fs={42} color={colors.good} />
			{go > 0 && go < 1 ? <DbFile x={1250 - go * 820} y={10 - Math.sin(go * Math.PI) * 50} name="" label={false} size={140} color={colors.good} z={5} /> : null}
			<svg width={1700} height={240} style={{position: 'absolute', inset: 0, opacity: appear(f, t - 10)}}><path d="M1130 84 H560 M590 60 L558 84 L590 108" stroke={colors.good} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
		</Canvas>
	);
};

export const visuals = {PhotocopyBook, Disaster, BackupCopy, SafeUpdate, DeleteDanger, JosephAnswer, QuizRestore};
