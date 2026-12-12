import React from 'react';
import {C, MONO, ramp} from './lib';

// SDD workflow 圖：兩列流程（需求 → 規格 → 研究 → 系統分析 → 三種規劃；任務 → 分析 → 實作 → 收斂）。
// 節點依旁白逐一出現；當下講到的節點亮綠放大，其他節點降為背景。
export type NodeId = 'req' | 'specify' | 'research' | 'analysis' | 'plans' | 'notif' | 'tasks' | 'analyze' | 'implement' | 'converge';
type Node = {id: NodeId; label: string; x: number; y: number; w: number; sub?: string[]};

export const NODES: Node[] = [
	{id: 'req', label: '需求', x: 80, y: 260, w: 140},
	{id: 'specify', label: 's-specify', x: 290, y: 260, w: 230},
	{id: 'research', label: 'technical-research', x: 590, y: 260, w: 330},
	{id: 'analysis', label: 'system-analysis', x: 990, y: 260, w: 290},
	{id: 'plans', label: '', x: 1340, y: 220, w: 190, sub: ['ui-plan', 'api-plan', 'data-plan']},
	{id: 'tasks', label: 'tasks', x: 330, y: 520, w: 190},
	{id: 'analyze', label: 'analyze', x: 600, y: 520, w: 200},
	{id: 'implement', label: 'implement', x: 880, y: 520, w: 230},
	{id: 'converge', label: 'converge', x: 1190, y: 520, w: 220},
];
const NH = 76;

export const Flow: React.FC<{
	t: number;
	show: Partial<Record<NodeId, number>>; // 節點出現時間
	focus: [number, NodeId[]][]; // 焦點時間軸
	links?: {from: NodeId; to: NodeId; t: number; label?: string; curve?: boolean}[];
	notif?: number; // notification-plan 插入時間（第 5 段）
	dimAll?: boolean;
}> = ({t, show, focus, links = [], notif}) => {
	let cur: NodeId[] = [];
	let curT = 0;
	for (const [time, ids] of focus) if (t >= time) [curT, cur] = [time, ids];
	const fo = ramp(t, curT, 0.35);
	const pos = (n: Node) => {
		// 第 5 段：notification-plan 插入後，第二列往右讓位
		const shift = notif !== undefined && ['tasks', 'analyze', 'implement', 'converge'].includes(n.id) ? 0 : 0;
		return {x: n.x + shift, y: n.y};
	};
	const center = (id: NodeId, side: 'l' | 'r' | 'c' | 'b' | 't' = 'c') => {
		const n = NODES.find((k) => k.id === id)!;
		const h = n.sub ? 3 * 56 + 2 * 12 : NH;
		const {x, y} = pos(n);
		if (side === 'l') return [x, y + h / 2];
		if (side === 'r') return [x + n.w, y + h / 2];
		if (side === 'b') return [x + n.w / 2, y + h];
		if (side === 't') return [x + n.w / 2, y];
		return [x + n.w / 2, y + h / 2];
	};
	const seqArrows: [NodeId, NodeId][] = [
		['req', 'specify'],
		['specify', 'research'],
		['research', 'analysis'],
		['analysis', 'plans'],
		['tasks', 'analyze'],
		['analyze', 'implement'],
		['implement', 'converge'],
	];
	return (
		<div style={{position: 'absolute', inset: 0}}>
			<svg width={1600} height={900} style={{position: 'absolute', inset: 0}}>
				<defs>
					<marker id="ah" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
						<path d="M0,0 L10,5 L0,10 Z" fill={C.dim} />
					</marker>
					<marker id="ahf" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
						<path d="M0,0 L10,5 L0,10 Z" fill={C.focus} />
					</marker>
				</defs>
				{seqArrows.map(([a, b]) => {
					const ta = show[b];
					if (ta === undefined || show[a] === undefined) return null;
					const [x1, y1] = center(a, 'r');
					const [x2, y2] = center(b, 'l');
					const o = ramp(t, ta, 0.4);
					return <line key={a + b} x1={x1 + 6} y1={y1} x2={x1 + 6 + (x2 - x1 - 18) * o} y2={y2} stroke={C.dim} strokeWidth={3} markerEnd={o > 0.95 ? 'url(#ah)' : undefined} />;
				})}
				{show.tasks !== undefined && show.plans !== undefined && (() => {
					const [x1, y1] = center('plans', 'b');
					const [x2, y2] = center('tasks', 't');
					const o = ramp(t, show.tasks!, 0.6);
					const d = `M${x1},${y1 + 6} V${y1 + 40} H${x2} V${y2 - 10}`;
					return <path d={d} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray={`${1400 * o} 2000`} markerEnd={o > 0.95 ? 'url(#ah)' : undefined} />;
				})()}
				{links.map((l, i) => {
					const o = ramp(t, l.t, 0.6);
					if (o <= 0) return null;
					const [x1, y1] = center(l.from, 'b');
					const [x2, y2] = center(l.to, 'b');
					const d = `M${x1},${y1 + 8} C${x1},${y1 + 170} ${x2},${y2 + 300} ${x2},${y2 + 10}`;
					return (
						<g key={i} opacity={o}>
							<path d={d} fill="none" stroke={C.focus} strokeWidth={5} strokeDasharray="14 10" markerEnd="url(#ahf)" />
						</g>
					);
				})}
			</svg>
			{NODES.map((n) => {
				const ts = show[n.id];
				if (ts === undefined) return null;
				const o = ramp(t, ts, 0.4);
				if (o <= 0) return null;
				const on = cur.includes(n.id);
				const fOn = on ? fo : 0;
				const {x, y} = pos(n);
				const box = (label: string, w: number, h: number, key?: string, small = false) => (
					<div
						key={key}
						style={{
							width: w,
							height: h,
							borderRadius: 12,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							fontFamily: n.id === 'req' ? undefined : MONO,
							fontSize: small ? 22 : 26,
							fontWeight: 700,
							background: on ? C.focus : C.surface,
							color: on ? C.onFocus : cur.length ? C.muted : C.ink,
							border: `2px solid ${on ? C.focus : C.dim}`,
							boxShadow: on ? `0 0 0 ${6 * fOn}px rgba(216,239,138,.25)` : 'none',
						}}
					>
						{label}
					</div>
				);
				return (
					<div key={n.id} style={{position: 'absolute', left: x, top: y, opacity: o * (cur.length && !on ? 0.55 : 1), transform: `translateY(${(1 - o) * 16}px) scale(${1 + 0.06 * fOn})`, transformOrigin: 'center'}}>
						{n.sub ? <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>{n.sub.map((s) => box(s, n.w, 56, s, true))}</div> : box(n.label, n.w, NH)}
					</div>
				);
			})}
		</div>
	);
};
