import React from 'react';
import {Arrow, C, Callout, Header, Node, Stage, ct, pick, ramp, useT} from './lib';

// 第 5 段（一個畫面，焦點由左往右）：system-analysis → 三種規劃＋沒人管的排程與通知 → notification-plan 補上 → tasks、analyze 讀它。
export const S5: React.FC = () => {
	const t = useT();
	const c = (i: number, f = 0) => ct(5, i, f);
	const focus = pick<string[]>(t, [
		[0, []],
		[c(1), ['gap']],
		[c(2), ['sa', 'plans']],
		[c(3), ['gap']],
		[c(4), ['np']],
		[c(5), ['np', 'pos']],
		[c(6), ['np', 'jobs']],
		[c(7), ['tasks', 'analyze']],
	]);
	const on = (k: string) => focus.includes(k);
	const npO = ramp(t, c(4), 0.5); // notification-plan 取代虛線框
	const gapO = ramp(t, c(1), 0.4) * (1 - npO);
	const call = pick(t, [
		[0, '跑到第六輪'],
		[c(1), '發現流程有個缺口'],
		[c(2), '只有畫面、API、資料有人規劃'],
		[c(3), '排程和 Discord 通知：沒有人管'],
		[c(4), '新增 notification-plan'],
		[c(5), '三個規劃後面、拆任務前面'],
		[c(6), '規劃通知怎麼送、失敗怎麼重試'],
		[c(7), 'tasks 和 analyze 都會讀它'],
	] as [number, string][]);
	const callT = pick(t, [0, c(1), c(2), c(3), c(4), c(5), c(6), c(7)].map((k) => [k, k] as [number, number]));
	const P = 560; // 規劃欄 x
	return (
		<Stage>
			<Header kicker="NEW SKILL · 第四題" title="補上沒人規劃的排程與通知" t={t} />
			<Arrow id="a51" d="M390,338 C470,338 470,262 548,262" o={ramp(t, c(2), 0.4)} on={on('sa')} />
			<Arrow id="a52" d="M390,338 H548" o={ramp(t, c(2), 0.4)} on={on('sa')} />
			<Arrow id="a53" d="M390,338 C470,338 470,414 548,414" o={ramp(t, c(2), 0.4)} on={on('sa')} />
			<Arrow id="a54" d="M390,338 C470,338 470,520 548,520" o={ramp(t, c(3), 0.4)} on={false} dashed />
			<Node x={100} y={300} w={290} label="system-analysis" on={on('sa')} dim o={ramp(t, 0.2, 0.4)} />
			{['ui-plan', 'api-plan', 'data-plan'].map((l, i) => (
				<Node key={l} x={P} y={232 + 76 * i} w={250} h={62} label={l} size={24} on={on('plans')} dim o={ramp(t, c(2, 0.1 * i), 0.4)} />
			))}
			<Node x={P} y={486} w={300} h={70} label="排程、Discord 通知" mono={false} warn dashed o={gapO} on={false} size={26} />
			<div style={{position: 'absolute', left: P + 312, top: 500, fontSize: 30, fontWeight: 800, color: C.warn, opacity: gapO * ramp(t, c(3), 0.3)}}>沒有人管</div>
			<Node x={P} y={486} w={300} h={70} label="notification-plan" on={on('np')} dim o={npO} />
			{['通知怎麼送', '失敗怎麼重試'].map((l, i) => (
				<Node key={l} x={P - 30 + 190 * i} y={590} w={180} h={56} label={l} mono={false} size={22} on={on('jobs')} dim o={ramp(t, c(6, 0.15 * i), 0.4)} />
			))}
			<Arrow id="a55" d="M870,338 H1018" o={ramp(t, c(5), 0.4)} on={on('pos')} />
			<Arrow id="a56" d={`M${P + 310},521 C980,521 960,380 1030,372`} o={ramp(t, c(5), 0.4)} on={on('pos') || on('tasks')} />
			<Arrow id="a57" d={`M${P + 310},521 C1180,521 1300,430 1330,378`} o={ramp(t, c(7), 0.4)} on={on('analyze')} />
			<Node x={1030} y={300} w={220} label="tasks" on={on('tasks')} dim o={ramp(t, c(5), 0.4)} />
			<Node x={1290} y={300} w={220} label="analyze" on={on('analyze')} dim o={ramp(t, c(5, 0.2), 0.4)} />
			<Callout text={call} x={800} y={700} o={ramp(t, callT + 0.1, 0.3)} anchor="center" />
		</Stage>
	);
};
