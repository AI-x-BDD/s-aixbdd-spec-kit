import React from 'react';
import {C, Callout, Header, Stage, ct, pick, ramp, seg, useT} from './lib';
import {Flow} from './Flow';
import {Shot} from './Shot';

// 第 1 段：流程圖隨旁白逐一長出（一個畫面），再切到做出來的系統。
export const S1: React.FC = () => {
	const t = useT();
	const c = (i: number, f = 0) => ct(1, i, f);
	const cut = c(7);
	const a = 1 - ramp(t, cut - 0.25, 0.3);
	const callouts: [number, string][] = [
		[0, ''],
		[c(1), '丟一個需求給 AI'],
		[c(2), '先寫規格、查技術'],
		[c(3), '再規劃畫面、API、資料'],
		[c(4), '接著拆任務、寫程式'],
		[c(5), '最後自己對照找缺口'],
		[c(6), '每個任務都標出依據的需求'],
	];
	const text = pick(t, callouts);
	const tt = pick(t, callouts.map(([k]) => [k, k] as [number, number]));
	return (
		<Stage>
			{t < cut + 0.1 && (
				<div style={{position: 'absolute', inset: 0, opacity: a}}>
					<Header kicker="SDD WORKFLOW" title="這是一套 SDD Skills" t={t} />
					<Flow
						t={t}
						show={{req: c(1), specify: c(2), research: c(2, 0.15), analysis: c(3), plans: c(3, 0.15), tasks: c(4), analyze: c(4, 0.3), implement: c(4, 0.6), converge: c(5)}}
						focus={[
							[0, []],
							[c(1), ['req']],
							[c(2), ['specify', 'research']],
							[c(3), ['plans']],
							// 第二列由左往右依流程逐一點亮並保持亮著：tasks → analyze → implement → converge
							[c(4), ['tasks']],
							[c(4, 0.3), ['tasks', 'analyze']],
							[c(4, 0.6), ['tasks', 'analyze', 'implement']],
							[c(5), ['tasks', 'analyze', 'implement', 'converge']],
							[c(6), ['tasks', 'req']],
						]}
						links={[{from: 'tasks', to: 'req', t: c(6, 0.15)}]}
					/>
					{text && <Callout text={text} x={800} y={700} o={ramp(t, tt + 0.15, 0.3)} anchor="center" size={38} />}
				</div>
			)}
			{t >= cut - 0.25 && (
				<>
					<Header kicker="THE PRODUCT" title="用這套 Skills 跑六輪做出來的系統" t={t} t0={cut} />
					<Shot t={t} t0={cut - 0.25} beats={[{t: cut, shot: 's1-system', label: '精密實驗設備借用中心'}]} />
				</>
			)}
		</Stage>
	);
};
