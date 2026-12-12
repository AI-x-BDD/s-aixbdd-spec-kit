import React from 'react';
import {Img, staticFile} from 'remotion';
import {C, Callout, D, Header, MONO, Stage, ct, pick, ramp, track, useT} from './lib';

// 第 3 段：同一條產出鏈（spec → plan → API／資料表／雛形 → tasks → 頁面）隨旁白逐張長出，鏡頭跟著當下講的產出移動。
type Card = {id: string; x: number; y: number; w: number; h: number};
const CARDS: Record<string, Card> = {
	spec: {id: 'spec', x: 0, y: -170, w: 380, h: 340},
	plan: {id: 'plan', x: 470, y: -130, w: 380, h: 260},
	api: {id: 'api', x: 940, y: -280, w: 360, h: 170},
	data: {id: 'data', x: 940, y: -85, w: 360, h: 170},
	proto: {id: 'proto', x: 940, y: 110, w: 360, h: 230},
	tasks: {id: 'tasks', x: 1390, y: -150, w: 380, h: 300},
	page: {id: 'page', x: 1860, y: 60, w: 380, h: 280},
};
const VIEW = {cx: 800, cy: 470}; // 畫面上的鏡頭中心

const hl = (text: string, words: string[], on: number) => {
	const parts: React.ReactNode[] = [];
	let rest = text;
	let k = 0;
	while (rest.length) {
		let best = -1;
		let word = '';
		for (const w of words) {
			const i = rest.indexOf(w);
			if (i >= 0 && (best < 0 || i < best)) [best, word] = [i, w];
		}
		if (best < 0) {
			parts.push(rest);
			break;
		}
		parts.push(rest.slice(0, best));
		parts.push(
			<span key={k++} style={{background: `rgba(216,239,138,${0.9 * on})`, color: on > 0.5 ? C.onFocus : 'inherit', borderRadius: 6, padding: '0 4px'}}>
				{word}
			</span>,
		);
		rest = rest.slice(best + word.length);
	}
	return parts;
};

const Frame: React.FC<{c: Card; kicker: string; title: string; on: boolean; o: number; children: React.ReactNode}> = ({c, kicker, title, on, o, children}) => (
	<div
		style={{
			position: 'absolute',
			left: c.x,
			top: c.y,
			width: c.w,
			height: c.h,
			opacity: o * (on ? 1 : 0.5),
			transform: `translateY(${(1 - o) * 24}px)`,
			background: C.surface,
			borderRadius: 14,
			border: `${on ? 5 : 2}px solid ${on ? C.focus : C.dim}`,
			padding: 18,
			overflow: 'hidden',
			boxShadow: on ? '0 0 0 8px rgba(216,239,138,.18)' : 'none',
		}}
	>
		<div style={{fontFamily: MONO, fontSize: 14, color: C.muted}}>{kicker}</div>
		<div style={{fontSize: 26, fontWeight: 800, margin: '4px 0 10px', color: on ? C.focus : C.ink}}>{title}</div>
		{children}
	</div>
);

export const S3: React.FC = () => {
	const t = useT();
	const c = (i: number, f = 0) => ct(3, i, f);
	const ex = D.ex;
	const cut = c(8);
	// 鏡頭：世界座標中心與倍率
	const cam: [number, [number, number, number]][] = [
		[0, [190, 0, 1.45]],
		[c(2), [660, 0, 1.45]],
		[c(3), [1120, 30, 0.9]],
		[c(4), [1120, 225, 1.75]],
		[c(5), [1580, 0, 1.45]],
		[c(6), [885, 20, 0.72]],
		[c(7), [1600, 120, 0.85]],
	];
	const z = track(t, cam.map(([k, v]) => [k, v[2]] as [number, number]), 0.8);
	const wx = track(t, cam.map(([k, v]) => [k, v[0]] as [number, number]), 0.8);
	const wy = track(t, cam.map(([k, v]) => [k, v[1]] as [number, number]), 0.8);
	const focusKeys: [number, string[]][] = [
		[0, ['spec']],
		[c(2), ['plan']],
		[c(3), ['api', 'data', 'proto']],
		[c(4), ['proto']],
		[c(5), ['tasks']],
		[c(6), ['tasks', 'spec']],
		[c(7), ['proto', 'page']],
	];
	const focus = pick(t, focusKeys);
	const on = (id: string) => focus.includes(id);
	const appear = (time: number) => ramp(t, time, 0.45);
	const linkO = ramp(t, c(6, 0.2), 0.6) * (1 - ramp(t, c(7), 0.4));
	const pageLink = ramp(t, c(7, 0.3), 0.5);
	const a = 1 - ramp(t, cut - 0.25, 0.3);
	const callKeys: [number, string][] = [
		[0, '第六輪：逾期發 Discord 通知'],
		[c(1), '需求先寫成規格'],
		[c(2), '拆成排程與 Discord 通知'],
		[c(3), '規劃 API、資料表、畫面'],
		[c(4), '可以點的畫面雛形'],
		[c(5), '拆成任務'],
		[c(6), '[US1] 連回 spec 的需求'],
		[c(7), '照任務做出頁面'],
	];
	const call = pick(t, callKeys);
	const callT = pick(t, callKeys.map(([k]) => [k, k] as [number, number]));
	return (
		<Stage>
			{t < cut + 0.1 && (
				<div style={{position: 'absolute', inset: 0, opacity: a}}>
					<Header kicker="ONE ITERATION · 第六輪" title="從需求一路做到頁面" t={t} />
					<div style={{position: 'absolute', left: 0, top: 150, width: 1600, height: 560, overflow: 'hidden'}}>
						<div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${VIEW.cx - wx * z}px, ${280 - wy * z}px) scale(${z})`}}>
							<svg width={2400} height={900} style={{position: 'absolute', left: -50, top: -400, overflow: 'visible'}}>
								<defs>
									<marker id="m3" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
										<path d="M0,0 L10,5 L0,10 Z" fill={C.focus} />
									</marker>
								</defs>
								<path d={`M${1390 + 50 + 190},${400 + 150} C${1440},${400 + 420} ${240},${400 + 420} ${50 + 190},${400 + 172}`} fill="none" stroke={C.focus} strokeWidth={6} strokeDasharray="16 12" opacity={linkO} markerEnd="url(#m3)" />
								<path d={`M${940 + 50 + 360},${400 + 225} L${1860 + 50 - 12},${400 + 200}`} fill="none" stroke={C.focus} strokeWidth={6} opacity={pageLink} markerEnd="url(#m3)" />
							</svg>
							<Frame c={CARDS.spec} kicker="spec.md" title="需求規格" on={on('spec')} o={appear(0.2)}>
								<div style={{fontSize: 19, lineHeight: 1.55, color: C.ink}}>{hl(ex.spec.body.slice(0, 96) + '…', ['系統自動找出這筆逾期借用', '把通知發到管理員的 Discord 頻道'], ramp(t, c(1, 0.2), 0.4))}</div>
							</Frame>
							<Frame c={CARDS.plan} kicker="plan.md 介面盤點" title="系統分析" on={on('plan')} o={appear(c(2))}>
								{ex.plan.rows.map((r: string[], i: number) => (
									<div key={i} style={{display: 'flex', gap: 12, fontSize: 20, padding: '8px 6px', borderRadius: 8, marginBottom: 6, background: `rgba(216,239,138,${0.85 * ramp(t, c(2, 0.3 + 0.2 * i), 0.3)})`, color: t > c(2, 0.4 + 0.2 * i) ? C.onFocus : C.ink}}>
										<b style={{fontFamily: MONO}}>{r[0]}</b>
										<span>{r[1]}</span>
									</div>
								))}
							</Frame>
							<Frame c={CARDS.api} kicker="contracts/openapi.yaml" title="API 合約" on={on('api')} o={appear(c(3))}>
								<div style={{fontFamily: MONO, fontSize: 14, lineHeight: 1.5, color: C.muted}}>{ex.api.lines.slice(0, 2).map((l: string) => <div key={l}>{l}</div>)}</div>
							</Frame>
							<Frame c={CARDS.data} kicker="data/data-model.dbml" title="資料表" on={on('data')} o={appear(c(3, 0.25))}>
								<div style={{fontFamily: MONO, fontSize: 14, lineHeight: 1.5, color: C.muted}}>{ex.data.lines.slice(0, 2).map((l: string) => <div key={l}>{l}</div>)}</div>
							</Frame>
							<Frame c={CARDS.proto} kicker="ui/overdue-notifications.html" title="畫面雛形" on={on('proto')} o={appear(c(3, 0.5))}>
								<Img src={staticFile('shots/proto.png')} style={{width: '100%', borderRadius: 8}} />
							</Frame>
							<Frame c={CARDS.tasks} kicker="tasks.md" title="任務" on={on('tasks')} o={appear(c(5))}>
								<div style={{fontSize: 19, lineHeight: 1.55, fontFamily: MONO}}>{hl(ex.task.text.slice(0, 92) + '…', ['[US1]'], ramp(t, c(6), 0.4))}</div>
							</Frame>
							<Frame c={CARDS.page} kicker="apps/equipment-loan" title="做出來的頁面" on={on('page')} o={appear(c(7))}>
								<Img src={staticFile('shots/real.png')} style={{width: '100%', borderRadius: 8}} />
							</Frame>
						</div>
					</div>
					<Callout text={call} x={800} y={724} o={ramp(t, callT + 0.1, 0.3)} anchor="center" size={36} />
				</div>
			)}
			{t >= cut - 0.25 && <SixRounds t={t} t0={cut} />}
		</Stage>
	);
};

const ROUNDS = [
	['003', '登入與預約'],
	['004', '人工審核'],
	['005', '領取與歸還'],
	['006', '改期'],
	['007', '送修與停用'],
	['008', 'Discord 逾期通知'],
];
const SixRounds: React.FC<{t: number; t0: number}> = ({t, t0}) => {
	const se = ct(3, 9);
	const seO = ramp(t, se, 0.45);
	return (
		<>
			<Header kicker="SIX ITERATIONS" title="六輪都這樣跑" t={t} t0={t0} />
			{ROUNDS.map(([n, name], i) => {
				const o = ramp(t, t0 + 0.12 * i, 0.35);
				const x = 170 + (i % 3) * 430;
				const y = 190 + Math.floor(i / 3) * 150;
				return (
					<div key={n} style={{position: 'absolute', left: x, top: y, width: 390, height: 110, opacity: o * (seO > 0.5 ? 0.45 : 1), transform: `translateY(${(1 - o) * 20}px)`, background: C.surface, border: `2px solid ${C.dim}`, borderRadius: 14, padding: '16px 22px'}}>
						<div style={{fontFamily: MONO, color: C.muted, fontSize: 18}}>specs/{n}</div>
						<div style={{fontSize: 30, fontWeight: 800, marginTop: 4}}>{name}</div>
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 520, top: 520, width: 560, height: 110, opacity: seO, transform: `scale(${0.9 + 0.1 * seO})`, background: C.focus, color: C.onFocus, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 800}}>
				skill-engineering
			</div>
			<Callout text="Skill 出問題 → 修好再跑" x={800} y={680} o={ramp(t, se + 0.3, 0.3)} anchor="center" />
		</>
	);
};
