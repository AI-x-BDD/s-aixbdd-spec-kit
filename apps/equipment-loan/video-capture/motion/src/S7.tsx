import React from 'react';
import {Arrow, C, Callout, Header, Stage, ct, pick, ramp, useT} from './lib';
import {Flow, type NodeId} from './Flow';

// 第 7 段（收尾，一個畫面）：整條流程由左往右亮起 → 檢查的兩步 → 出錯時找得到回哪一步修。
const ORDER: NodeId[] = ['req', 'specify', 'research', 'analysis', 'plans', 'tasks', 'analyze', 'implement', 'converge'];

export const S7: React.FC = () => {
	const t = useT();
	const c = (i: number, f = 0) => ct(7, i, f);
	const sweep: [number, NodeId[]][] = ORDER.map((_, i) => [c(0, 0.1) + (c(1) - c(0, 0.1)) * (i / ORDER.length), ORDER.slice(0, i + 1)]);
	const all = Object.fromEntries(ORDER.map((k) => [k, 0])) as Partial<Record<NodeId, number>>;
	const call = pick(t, [
		[0, '從需求一路做到程式'],
		[c(1), '每一步都留下文件'],
		[c(2), '也都檢查過'],
		[c(3), '之後哪邊出錯'],
		[c(4), '找得到回哪一步、用哪個 Skill 修'],
	] as [number, string][]);
	const callT = pick(t, [0, c(1), c(2), c(3), c(4)].map((k) => [k, k] as [number, number]));
	const back = ramp(t, c(4, 0.1), 0.6);
	const warn = ramp(t, c(3), 0.3);
	return (
		<Stage>
			<Header kicker="WRAP-UP" title="每一步都有文件、有檢查" t={t} />
			<Flow
				t={t}
				show={all}
				focus={[[0, []], ...sweep, [c(2), ['analyze', 'converge']], [c(3), ['converge']], [c(4), ['converge', 'plans']]]}
			/>
			<div style={{position: 'absolute', left: 1222, top: 616, padding: '6px 14px', borderRadius: 8, background: C.warn, color: C.onFocus, fontSize: 24, fontWeight: 800, opacity: warn}}>找到缺口</div>
			<Arrow id="a71" d="M1300,512 C1300,468 1435,470 1435,420" o={back} on dashed />
			<Callout text={call} x={800} y={700} o={ramp(t, callT + 0.1, 0.3)} anchor="center" size={38} />
		</Stage>
	);
};
