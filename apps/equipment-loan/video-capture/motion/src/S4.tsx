import React from 'react';
import {Arrow, C, Callout, D, Header, MONO, Node, Stage, ct, pick, ramp, useT} from './lib';

// 第 4 段：收斂迴圈（一個畫面，順時針繞一圈）→ 小修改實際跑兩輪（左第 1 輪、右第 2 輪）。
export const S4: React.FC = () => {
	const t = useT();
	const c = (i: number, f = 0) => ct(4, i, f);
	const cut = c(5);
	const a = 1 - ramp(t, cut - 0.25, 0.3);
	const focus = pick<string[]>(t, [
		[0, ['implement']],
		[c(1), ['converge']],
		[c(2), ['tasks']],
		[c(3), ['implement2']],
		[c(4), ['all']],
	]);
	const on = (k: string) => focus.includes(k) || focus.includes('all');
	const call = pick(t, [
		[0, '寫完程式還沒完'],
		[c(1), 'converge：拿文件對照程式'],
		[c(2), '對不上的地方排成新任務'],
		[c(3), '做完再對一次'],
		[c(4), '直到沒有缺口為止'],
	] as [number, string][]);
	const callT = pick(t, [0, c(1), c(2), c(3), c(4)].map((k) => [k, k] as [number, number]));
	// 三個節點順時針：implement（左）→ converge（右上）→ tasks（下）→ 回 implement
	const I = {x: 230, y: 330, w: 280};
	const V = {x: 1090, y: 330, w: 280};
	const T = {x: 660, y: 560, w: 280};
	return (
		<Stage>
			{t < cut + 0.1 && (
				<div style={{position: 'absolute', inset: 0, opacity: a}}>
					<Header kicker="CONVERGE LOOP" title="寫完程式還沒完" t={t} />
					<Arrow id="a41" d={`M${I.x + I.w + 10},368 H${V.x - 14}`} o={ramp(t, c(1), 0.5)} on={on('converge')} />
					<Arrow id="a42" d={`M${V.x + V.w / 2},${330 + 86} V${598} H${T.x + T.w + 14}`} o={ramp(t, c(2), 0.5)} on={on('tasks')} />
					<Arrow id="a43" d={`M${T.x - 10},598 H${I.x + I.w / 2} V${330 + 90}`} o={ramp(t, c(3), 0.5)} on={on('implement2')} />
					<Node x={I.x} y={I.y} w={I.w} label="implement" on={on('implement') || on('implement2')} dim o={ramp(t, 0.1, 0.4)} />
					<Node x={V.x} y={V.y} w={V.w} label="converge" on={on('converge')} dim o={ramp(t, c(1), 0.4)} />
					<Node x={T.x} y={T.y} w={T.w} label="tasks（附加）" on={on('tasks')} dim o={ramp(t, c(2), 0.4)} />
					<div style={{position: 'absolute', left: V.x + V.w / 2 + 18, top: 440, width: 320, fontSize: 22, color: C.muted, opacity: ramp(t, c(1, 0.3), 0.4)}}>convergence.md：缺口清單</div>
					<div style={{position: 'absolute', left: T.x - 20, top: 650, width: 320, textAlign: 'center', fontSize: 22, color: C.muted, opacity: ramp(t, c(2, 0.3), 0.4)}}>tasks.md 檔尾的 Convergence Phase</div>
					<Callout text={call} x={800} y={196} o={ramp(t, callT + 0.1, 0.3)} anchor="center" />
				</div>
			)}
			{t >= cut - 0.25 && <Rounds t={t} t0={cut} />}
		</Stage>
	);
};

const Rounds: React.FC<{t: number; t0: number}> = ({t, t0}) => {
	const c = (i: number, f = 0) => ct(4, i, f);
	const r1 = ramp(t, c(6), 0.4);
	const r2 = ramp(t, c(7), 0.4);
	const card = (x: number, on: boolean, o: number, title: string, body: React.ReactNode) => (
		<div style={{position: 'absolute', left: x, top: 210, width: 600, height: 400, opacity: o * (on ? 1 : 0.5), transform: `translateY(${(1 - o) * 20}px)`, background: C.surface, borderRadius: 16, border: `${on ? 5 : 2}px solid ${on ? C.focus : C.dim}`, padding: 28, boxShadow: on ? '0 0 0 8px rgba(216,239,138,.18)' : 'none'}}>
			<div style={{fontFamily: MONO, fontSize: 18, color: C.muted}}>specs/008-…/convergence.md</div>
			<div style={{fontSize: 36, fontWeight: 800, margin: '6px 0 18px', color: on ? C.focus : C.ink}}>{title}</div>
			{body}
		</div>
	);
	return (
		<>
			<Header kicker="SMALL CHANGE · 實際跑過" title="一次小修改，跑了兩輪" t={t} t0={t0} />
			{card(
				140,
				t >= c(6) && t < c(7),
				ramp(t, t0, 0.4),
				'第 1 輪',
				<div>
					{D.ex.gaps.rows.map((r: string[], i: number) => {
						const o = ramp(t, c(6, 0.1 + 0.2 * i), 0.3);
						return (
							<div key={r[0]} style={{display: 'flex', gap: 24, fontSize: 30, padding: '10px 14px', marginBottom: 10, borderRadius: 10, opacity: 0.35 + 0.65 * o, background: `rgba(216,239,138,${0.9 * o})`, color: o > 0.5 ? C.onFocus : C.ink}}>
								<b style={{fontFamily: MONO}}>{r[0]}</b>
								<span>缺口：{r[1]}</span>
								<span style={{fontFamily: MONO}}>{r[2]}</span>
							</div>
						);
					})}
				</div>,
			)}
			{card(
				860,
				t >= c(7),
				r2,
				'第 2 輪',
				<div style={{fontSize: 30, lineHeight: 1.5}}>
					<div style={{display: 'inline-block', background: C.focus, color: C.onFocus, borderRadius: 10, padding: '6px 16px', fontWeight: 800, marginBottom: 14}}>已收斂</div>
					<div style={{color: C.muted, fontSize: 24}}>{D.ex.round2.text}</div>
				</div>,
			)}
			<Arrow id="a44" d="M752,410 H848" o={r2} on={t >= c(7)} />
			<Callout text={t >= c(7) ? '第 2 輪：沒有缺口' : '第 1 輪：抓到 3 個缺口'} x={800} y={680} o={Math.max(r1, r2) * ramp(t, c(6), 0.3)} anchor="center" />
		</>
	);
};
