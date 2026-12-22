import React from 'react';
import {interpolate, useVideoConfig} from 'remotion';
import {colors, mono, pop, useTopic} from '../../theme';
import type {Visual} from '../registry';
import {Abs, Arrow, BLUE, Tag, clamp, cueClock, ease, hookCue, lerp} from './6-01';
import {HAND} from './3-01';
import {measure} from './1-13';
import {DnsBook, Envelope, Server, Stage, quizReveal} from './7-05';
import {Building, Door} from './7-06';
import {At, Sack} from './5-01';
import {Web} from './5-04';
import {CoopSite, Flag} from './8-01';
import lesson from '../../lessons/8-02.json';

/* ================================================================== */
/* 8-02 Reading a URL. Exports <UrlSplit>: a web address in large code   */
/* text that splits into coloured blocks, each with a name under it.     */
/*  parts: [text, kind, label][]; split 0..1 moves the blocks apart;     */
/*  on[i] 0..1 colours part i and drops its label; hot = index ringed.   */
/*  partX(parts, size, i) = centre x of block i when fully split.        */
/* ================================================================== */

export const URL_COL = {how: '#B4570B', name: '#2E7D32', path: '#46657F', query: '#7A3E9D', ip: BLUE, port: '#B4570B'};
export type UrlKind = keyof typeof URL_COL;
export type UrlPart = [string, UrlKind, string];
/** Width of one code letter, as a share of the font size. */
const CH = measure('M', 100, mono, 800) / 100;
const PAD = 12;
const GAP = 14;
const partW = (t: string, size: number) => t.length * size * CH + PAD * 2 + 8;
const fullW = (parts: UrlPart[], size: number) => parts.reduce((n, p) => n + partW(p[0], size), 0) + GAP * (parts.length - 1);
export const partX = (parts: UrlPart[], size: number, i: number, W = 1700) => {
	let x = (W - fullW(parts, size)) / 2;
	for (let j = 0; j < i; j++) x += partW(parts[j][0], size) + GAP;
	return x + partW(parts[i][0], size) / 2;
};

export const UrlSplit: React.FC<{y: number; parts: UrlPart[]; size?: number; split?: number; on?: number[]; hot?: number; labelSize?: number; W?: number; nums?: number[]}> = ({y, parts, size = 64, split = 1, on = [], hot = -1, labelSize = 44, W = 1700, nums = []}) => {
	const h = size * 1.45;
	const plain = parts.reduce((n, p) => n + p[0].length * size * CH, 0);
	let px = (W - plain) / 2;
	return (
		<div style={{position: 'absolute', left: 0, top: y, width: W, height: h, zIndex: 8}}>
			{parts.map(([t, k, label], i) => {
				const tw = t.length * size * CH;
				const x = lerp(px + tw / 2, partX(parts, size, i, W), split);
				px += tw;
				const o = on[i] ?? 0;
				const n = nums[i] ?? 0;
				const w = partW(t, size);
				const c = URL_COL[k];
				return (
					<React.Fragment key={i}>
						<div style={{position: 'absolute', left: x - w / 2, top: 0, width: w, height: h, boxSizing: 'border-box', borderRadius: 16, border: `4px solid ${o > 0.4 ? c : split > 0.3 ? '#C9C0B0' : 'transparent'}`, background: o > 0.4 ? c : split > 0.3 ? 'white' : 'transparent', boxShadow: hot === i ? '0 0 0 9px #F2C230' : 'none', color: o > 0.4 ? 'white' : colors.ink, fontFamily: mono, fontSize: size, fontWeight: 800, textAlign: 'center', lineHeight: `${h - 8}px`, whiteSpace: 'pre', transform: `translateY(${-10 * Math.sin(Math.PI * o)}px)`}}>{t}</div>
						{n > 0.01 && o < 0.4 ? <div style={{position: 'absolute', left: x - 32, top: h + 12, width: 64, height: 64, borderRadius: 40, background: '#C9C0B0', color: colors.ink, fontSize: 42, fontWeight: 800, textAlign: 'center', lineHeight: '64px', transform: `scale(${n})`}}>{i + 1}</div> : null}
						{o > 0.01 ? <div style={{position: 'absolute', left: x, top: h + 10, transform: `translate(-50%, ${(1 - o) * -30}px)`, opacity: o, color: c, fontSize: labelSize, fontWeight: 800, whiteSpace: 'nowrap', lineHeight: 1.2}}>{label}</div> : null}
					</React.Fragment>
				);
			})}
		</div>
	);
};

const SHOP: UrlPart[] = [
	['https://', 'how', 'HOW'],
	['shop.example.com', 'name', 'NAME'],
	['/maize/prices', 'path', 'WHERE INSIDE'],
	['?size=10kg', 'query', 'QUESTIONS'],
];

/* ---------------- hook ---------------- */

const LetterAddress: Visual = ({beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = hookCue(lesson, beats[0].dur);
	const L: [string, string, number, string][] = [
		['Amina Wanjiru', 'who', cue('and the name of'), '#7A3E9D'],
		['House 12', 'house', cue('the house'), '#46657F'],
		['Market Street', 'street', cue('the street'), '#2E7D32'],
		['Tumaini Town', 'town', cue('the town'), '#B4570B'],
	];
	const web = cue('A web address');
	const parts = cue('It has parts');
	return (
		<div style={{position: 'relative', width: 760, height: 460}}>
			<Abs x={0} y={0} w={750} h={400} s={pop(f, fps, 2)}>
				<div style={{position: 'absolute', inset: 0, background: '#FFFDF5', border: `6px solid ${topic.accent}`, borderRadius: 20, boxSizing: 'border-box', boxShadow: '0 12px 0 rgba(0,0,0,0.1)'}} />
				<div style={{position: 'absolute', right: 24, top: 22, width: 104, height: 122, border: '5px dashed #B4570B', background: '#FCE9D6', fontSize: 74, textAlign: 'center', lineHeight: '112px'}}>🐐</div>
				{L.map(([t, l, at, c], i) => (
					<div key={t} style={{position: 'absolute', left: 50, top: 24 + i * 88, width: 660, height: 84}}>
						<span style={{fontFamily: HAND, fontSize: 56, color: '#27408B', whiteSpace: 'nowrap'}}>{t}</span>
						<div style={{position: 'absolute', left: 0, top: 74, height: 9, borderRadius: 5, background: c, width: 340 * ease(f, at, at + 12)}} />
						<div style={{position: 'absolute', left: 385, top: i === 0 ? 24 : 20, fontSize: 40, fontWeight: 800, color: 'white', background: c, borderRadius: 14, padding: '0 20px', transform: `scale(${f > at ? pop(f, fps, at) : 0})`, transformOrigin: 'left center', whiteSpace: 'nowrap', display: i === 0 ? 'none' : undefined}}>{l}</div>
						{i === 0 ? <div style={{position: 'absolute', left: 385, top: 24, fontSize: 40, fontWeight: 800, color: 'white', background: c, borderRadius: 14, padding: '0 20px', transform: `scale(${f > at ? pop(f, fps, at) : 0})`, transformOrigin: 'left center'}}>name</div> : null}
					</div>
				))}
			</Abs>
			{f > web ? (
				<Abs x={-6} y={378} w={766} h={90} s={0.8 + 0.2 * pop(f, fps, web)} o={ease(f, web, web + 8)} z={10}>
					<div style={{height: 82, background: 'white', border: `6px solid ${topic.accent}`, borderRadius: 42, boxSizing: 'border-box', fontFamily: mono, fontWeight: 800, fontSize: 40, lineHeight: '68px', textAlign: 'center', whiteSpace: 'nowrap'}}>
						{([['https://', 'how'], ['shop.example.com', 'name'], ['/maize', 'path']] as [string, UrlKind][]).map(([t, k], i) => <span key={t} style={{color: ease(f, parts + i * 8, parts + 8 + i * 8) > 0.5 ? URL_COL[k] : colors.ink}}>{t}</span>)}
					</div>
				</Abs>
			) : null}
		</div>
	);
};

/* ---------------- the four parts ---------------- */

const SIZE = 56;
const ShopShelves: React.FC<{x: number; y: number; s: number; maize: number; prices: number; front: number}> = ({x, y, s, maize, prices, front}) => {
	const rows: [string, string][] = [['🫘', 'beans'], ['🌽', 'maize'], ['🥚', 'eggs']];
	return (
		<Abs x={x} y={y} w={980} h={420} s={s} origin="50% 100%">
			<div style={{position: 'absolute', inset: 0, background: '#F1E3C8', border: '8px solid #8C6430', borderRadius: 18, boxSizing: 'border-box'}} />
			<div style={{position: 'absolute', left: 22, top: 26, width: 210, bottom: 8, background: front > 0.4 ? '#FFF3C4' : '#E3CFA5', borderRadius: 14, boxShadow: `0 0 0 ${10 * front}px #F2C230`, textAlign: 'center'}}>
				<div style={{fontSize: 150, lineHeight: 1.3, marginTop: 40}}>{front > 0.4 ? '📰' : '🚪'}</div>
				<div style={{fontSize: 40, fontWeight: 800, opacity: front, lineHeight: 1.1}}>front page</div>
			</div>
			{rows.map(([e, n], i) => {
				const on = i === 1 ? maize : 0;
				return (
					<div key={n} style={{position: 'absolute', left: 262, right: 26, top: 22 + i * 126, height: 112, background: on > 0.4 ? '#FFF3C4' : '#FFFBF0', borderBottom: '14px solid #8C6430', borderRadius: 8, boxSizing: 'border-box', boxShadow: `0 0 0 ${7 * on}px #F2C230`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 18px', zIndex: on ? 3 : 1}}>
						<span style={{fontSize: 70}}>{e}</span>
						<span style={{fontSize: 48, fontWeight: 800, width: 160}}>{n}</span>
						{['photos', 'prices'].map((p, j) => {
							const hot = i === 1 && j === 1 ? prices : 0;
							return <span key={p} style={{fontSize: 38, fontWeight: 700, background: hot > 0.4 ? URL_COL.path : 'white', color: hot > 0.4 ? 'white' : colors.muted, border: '3px solid #C9C0B0', borderRadius: 10, padding: '2px 12px', transform: `scale(${1 + 0.1 * hot})`, whiteSpace: 'nowrap'}}>📄 {p}</span>;
						})}
					</div>
				);
			})}
		</Abs>
	);
};

const UrlParts: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const cue = cueClock(lesson, '8-02/UrlParts', beat, beats);
	const at = (t: number) => (f > t ? pop(f, fps, t) : 0);
	const on = [0, 1, 2, 3].map((i) => (i + 1 < beat ? 1 : i + 1 === beat ? ease(f, 4, 18) : 0));
	let split = 1;
	let lift = 1;
	let nums: number[] = [1, 1, 1, 1];
	let body: React.ReactNode = null;
	if (beat === 0) {
		const pc = cue('People call');
		const lg = cue('It looks long');
		const sp = cue('we can split');
		const four = cue('into four');
		split = ease(f, sp, sp + 20);
		lift = ease(f, 14, 44);
		nums = [0, 1, 2, 3].map((i) => at(four + i * 7));
		body = (
			<>
				<Web x={250} y={250} w={1200} h={380} url={SHOP.map((p) => p[0]).join('')} size={36} s={0.9 + 0.1 * pop(f, fps, 0)}>
					<CoopSite w={1194} h={290} css={760} />
				</Web>
				<Tag x={850} y={556} text="URL = web address" size={76} s={at(pc)} mid />
				<div style={{position: 'absolute', left: 60, top: 122, width: 1580 * ease(f, lg, lg + 24), height: 10, borderRadius: 5, background: topic.accent, opacity: 1 - split}} />
			</>
		);
	}
	if (beat === 1) {
		const sec = cue('The S means');
		const sealed = cue('the envelope is');
		const no = cue('so nobody');
		const pad = cue('You see a padlock');
		const t = ease(f, sealed, pad);
		const x = lerp(440, 1250, t);
		body = (
			<>
				<div style={{position: 'absolute', left: 300, right: 320, top: 390, height: 12, borderRadius: 6, background: '#CFC7B8'}} />
				<At x={150} y={380} s={at(6)}><div style={{textAlign: 'center', fontSize: 190, lineHeight: 1.1}}>📱</div></At>
				<Server x={1450} y={270} w={220} f={f} s={at(10)} />
				<Envelope x={x} y={380} w={330} s={at(sec)} />
				<At x={x} y={398} s={at(sealed - 4)} z={30}><div style={{fontSize: 96, lineHeight: 1}}>🔒</div></At>
				<Tag x={330} y={240} text="S = secure = sealed" size={48} color={URL_COL.how} s={at(sec)} />
				<At x={850} y={545} s={at(no)}><div style={{display: 'flex', alignItems: 'center', gap: 22, fontSize: 46, fontWeight: 800, color: colors.bad, whiteSpace: 'nowrap', opacity: 1 - ease(f, pad - 6, pad)}}><span style={{fontSize: 110}}>🕵🏽</span>cannot read it ✗</div></At>
				{f > pad ? (
					<At x={850} y={545} s={at(pad)} z={32}>
						<div style={{width: 1180, height: 104, background: '#DCDFE3', borderRadius: 24, display: 'flex', alignItems: 'center', padding: '0 22px', boxSizing: 'border-box'}}>
							<div style={{flex: 1, height: 74, background: 'white', borderRadius: 40, display: 'flex', alignItems: 'center', gap: 20, padding: '0 26px', fontFamily: mono, fontSize: 48, fontWeight: 700}}>
								<span style={{fontSize: 56, transform: `scale(${1 + 0.25 * Math.max(0, Math.sin((f - pad) / 5))})`, background: '#FFE08A', borderRadius: 14}}>🔒</span>shop.example.com/maize/prices
							</div>
						</div>
					</At>
				) : null}
			</>
		);
	}
	if (beat === 2) {
		const nm = cue('shop dot');
		const dom = cue('This is the domain');
		const dns = cue('D N S turns');
		const ip = cue('it into an');
		body = (
			<>
				<At x={240} y={430} s={at(8)}>
					<div style={{textAlign: 'center'}}>
						<div style={{fontSize: 170, lineHeight: 1.1}}>🏪</div>
						<div style={{background: URL_COL.name, color: 'white', fontFamily: mono, fontWeight: 800, fontSize: 42, borderRadius: 14, padding: '6px 18px', transform: `scale(${1 + 0.15 * Math.sin(Math.PI * ease(f, nm, nm + 30))})`}}>shop.example.com</div>
					</div>
				</At>
				<Tag x={240} y={262} text="name = domain" size={46} color={URL_COL.name} s={at(dom)} mid />
				<Arrow x1={490} y1={420} x2={620} y2={420} p={ease(f, dns, dns + 12)} color={URL_COL.name} />
				<DnsBook x={640} y={260} w={1040} h={250} open={ease(f, dom, dom + 24)} lit={ease(f, dns + 6, dns + 18)} rows={[['shop.example.com', '203.0.113.10'], ['school.example', '198.51.100.20']]} litRow={0} size={44} s={at(16)} />
				<Flag x={1160} y={575} s={at(ip)} size={66} color={BLUE} border={BLUE}>→ 203.0.113.10</Flag>
			</>
		);
	}
	if (beat === 3) {
		const mz = cue('slash maize');
		const pr = cue('slash prices');
		const shelf = cue('which shelf');
		const pap = cue('which paper');
		const sl = cue('Just a slash');
		const off = 1 - ease(f, sl - 6, sl + 4);
		body = (
			<>
				<ShopShelves x={50} y={215} s={at(4)} maize={ease(f, mz, mz + 10) * off} prices={ease(f, pr, pr + 10) * off} front={ease(f, sl, sl + 12)} />
				{[
					{y: 280, big: '/maize', small: 'which shelf', a: mz, b: shelf},
					{y: 410, big: '/prices', small: 'which paper', a: pr, b: pap},
					{y: 545, big: '/', small: 'the front page', a: sl, b: sl + 26},
				].map((r) => (
					<Abs key={r.big} x={1070} y={r.y - 56} w={630} s={at(r.a)} origin="0% 50%">
						<div style={{display: 'flex', alignItems: 'center', gap: 20, fontSize: 48, fontWeight: 800, whiteSpace: 'nowrap', height: 112}}>
							<span style={{fontFamily: mono, fontSize: 60, color: 'white', background: URL_COL.path, borderRadius: 16, padding: '4px 20px'}}>{r.big}</span>
							<span style={{opacity: ease(f, r.b, r.b + 8)}}>{r.small}</span>
						</div>
					</Abs>
				))}
			</>
		);
	}
	if (beat === 4) {
		const q = cue('question mark');
		const size = cue('size equals');
		const ten = cue('the ten kilo');
		const more = cue('More questions');
		const amp = cue('and sign');
		const g = 0.5 + 0.5 * Math.sin((f - amp) / 4);
		body = (
			<>
				<At x={190} y={360} s={at(10)}><div style={{fontSize: 210, lineHeight: 1.1}}>🧕🏾</div></At>
				{f > ten ? <Tag x={330} y={280} text="The 10 kg bag, please" size={44} s={at(ten)} /> : null}
				{['2 kg', '5 kg', '10 kg'].map((k, i) => {
					const w = [150, 190, 240][i];
					const pick = i === 2 ? ease(f, ten, ten + 10) : 0;
					return <At key={k} x={[920, 1170, 1470][i]} y={470 - w * 0.56 - 24 * Math.sin(Math.PI * ease(f, ten, ten + 26)) * pick} s={at(size + i * 5)} o={1 - 0.45 * (i === 2 ? 0 : ease(f, ten, ten + 10))}><Sack w={w} label={k} size={44} glow={pick * 1.6} /></At>;
				})}
				<div style={{position: 'absolute', left: 800, top: 470, width: 860, height: 18, background: '#8C6430', borderRadius: 8, opacity: ease(f, size, size + 10)}} />
				<Abs x={100} y={515} w={1500} s={at(q)} z={20}>
					<div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: mono, fontSize: 80, fontWeight: 800, color: URL_COL.query, height: 116, whiteSpace: 'pre'}}>
						<span style={{background: '#FFE08A', borderRadius: 14, padding: '0 8px'}}>?</span>
						<span style={{opacity: ease(f, size, size + 8)}}>size=10kg</span>
						{f > more ? (
							<>
								<span style={{background: '#F2C230', color: colors.ink, borderRadius: 14, padding: '0 10px', margin: '0 6px', transform: `scale(${f > amp ? 1 + 0.25 * g : 1})`, opacity: ease(f, more, more + 6)}}>&amp;</span>
								<span style={{opacity: ease(f, more + 6, more + 16)}}>day=tuesday</span>
							</>
						) : null}
					</div>
				</Abs>
			</>
		);
	}
	return (
		<Stage>
			<UrlSplit y={lerp(180, 16, lift)} parts={SHOP} size={SIZE} split={split} on={on} hot={beat > 0 ? beat - 1 : -1} nums={nums} />
			{body}
		</Stage>
	);
};

/* ---------------- an address with a number ---------------- */

const LOCAL: UrlPart[] = [
	['http://', 'how', 'HOW'],
	['192.168.1.20', 'ip', 'NUMBER (IP)'],
	[':8000', 'port', 'DOOR'],
	['/index.html', 'path', 'WHERE INSIDE'],
];
const NumberAddress: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lesson, '8-02/NumberAddress', beat, beats);
	const at = (t: number) => (f > t ? pop(f, fps, t) : 0);
	const num = cue('a number instead');
	const col = cue('a colon');
	const dns = cue('so no D N S');
	const port = cue('Port');
	const soon = cue('You will use');
	const all = ease(f, soon, soon + 12);
	const open = ease(f, port + 4, port + 22);
	return (
		<Stage>
			<UrlSplit y={24} parts={LOCAL} size={72} split={ease(f, 6, num)} on={[all, ease(f, num, num + 12), ease(f, col, col + 12), all]} hot={f > port && f < soon ? 2 : f > num && f < col ? 1 : -1} labelSize={46} />
			<DnsBook x={60} y={262} w={660} h={310} open={0} s={at(12)} dim={ease(f, dns, dns + 12)} asleep={ease(f, dns, dns + 14)} f={f} />
			<Tag x={390} y={612} text="no name → no DNS needed" size={46} s={at(dns)} color={colors.bad} mid />
			<Building x={830} y={232} w={430} h={400} roof={88} size={50} title={<span style={{fontFamily: mono}}>192.168.1.20</span>} s={at(num)} glow={interpolate(f, [num + 6, num + 14, col - 8, col], [0, 1, 1, 0], clamp)}>
				<Door x={110} y={100} w={210} h={200} n="8000" size={56} icon="📄" open={open} glow={f > port ? 1 : 0} s={at(col)} />
			</Building>
			<Tag x={1300} y={430} text="port = door" size={54} s={at(port + 6)} color={URL_COL.port} />
		</Stage>
	);
};

/* ---------------- try, answer, quiz ---------------- */

const MARKET: UrlPart[] = [
	['https://', 'how', 'how'],
	['market.example', 'name', 'DOMAIN'],
	['/vegetables/tomatoes', 'path', 'PATH'],
	['?day=tuesday', 'query', 'QUERY'],
];

const TryAddress: Visual = ({beatFrame: f}) => {
	const {fps} = useVideoConfig();
	const topic = useTopic();
	const slot = Math.floor(f / 45) % 3;
	return (
		<div style={{position: 'relative', width: 1010, height: 300}}>
			<div style={{position: 'absolute', left: 0, top: 10, width: 1010, height: 110, boxSizing: 'border-box', background: 'white', border: `6px solid ${topic.accent}`, borderRadius: 24, fontFamily: mono, fontSize: 31, fontWeight: 800, textAlign: 'center', lineHeight: '98px', whiteSpace: 'nowrap'}}>{MARKET.map((p) => p[0]).join('')}</div>
			{(['domain ?', 'path ?', 'query ?'] as const).map((t, i) => (
				<div key={t} style={{position: 'absolute', left: 20 + i * 330, top: 170, width: 300, height: 100, borderRadius: 22, border: `5px dashed ${Object.values(URL_COL)[i + 1]}`, boxSizing: 'border-box', fontSize: 50, fontWeight: 800, color: Object.values(URL_COL)[i + 1], textAlign: 'center', lineHeight: '88px', background: slot === i ? '#FFF3C4' : 'white', transform: `scale(${pop(f, fps, 30 + i * 8)})`}}>{t}</div>
			))}
		</div>
	);
};

const MarketAnswer: Visual = ({beat, beatFrame: f, beats}) => {
	const {fps} = useVideoConfig();
	const cue = cueClock(lesson, '8-02/MarketAnswer', beat, beats);
	const t = [cue('The domain'), cue('The path'), cue('The query')];
	const E: [string, string, string][] = [['🏪', 'the name', 'market.example'], ['🍅', 'where inside', '/vegetables/tomatoes'], ['📅', 'extra question', 'day=tuesday']];
	const K: UrlKind[] = ['name', 'path', 'query'];
	const hot = f > t[2] ? 3 : f > t[1] ? 2 : f > t[0] ? 1 : -1;
	return (
		<Stage>
			<UrlSplit y={40} parts={MARKET} size={48} split={ease(f, 0, 16)} on={[0, ...t.map((x) => ease(f, x, x + 12))]} hot={hot} labelSize={50} />
			{E.map(([e, a, b], i) => (
				<Abs key={a} x={i * 575} y={270} w={550} s={f > t[i] ? pop(f, fps, t[i] + 6) : 0}>
					<div style={{background: 'white', border: `7px solid ${URL_COL[K[i]]}`, borderRadius: 30, textAlign: 'center', padding: '12px 0 22px'}}>
						<div style={{fontSize: 130, lineHeight: 1.25}}>{e}</div>
						<div style={{fontSize: 52, fontWeight: 800}}>{a}</div>
						<div style={{fontFamily: mono, fontSize: 42, fontWeight: 800, color: URL_COL[K[i]]}}>{b}</div>
					</div>
				</Abs>
			))}
		</Stage>
	);
};

const FARM: UrlPart[] = [
	['https://', 'how', 'how'],
	['farm.example', 'name', 'name'],
	['/eggs', 'path', 'PATH: where inside'],
	['?colour=brown', 'query', 'query'],
];
const QuizAddress: Visual = ({beatFrame: f, beats}) => {
	const rv = quizReveal(lesson, beats[0].dur);
	const o = ease(f, rv, rv + 14);
	const later = ease(f, rv + 40, rv + 56);
	return (
		<Stage h={240}>
			<UrlSplit y={40} parts={FARM} size={68} split={o} on={[0, later, o, later]} hot={o > 0.5 ? 2 : -1} labelSize={46} />
			<div style={{position: 'absolute', left: 60, right: 60, top: 160, textAlign: 'center', fontSize: 64, lineHeight: 1, opacity: interpolate(o, [0, 0.4], [1, 0], clamp)}}>🥚🥚🥚</div>
		</Stage>
	);
};

export const visuals: Record<string, Visual> = {LetterAddress, UrlParts, NumberAddress, TryAddress, MarketAnswer, QuizAddress};
