import React from 'react';
import {Header, Stage, ct, useT} from './lib';
import {Shot} from './Shot';

// 第 2 段：三句旁白＝三個畫面（審核、領取、改期）；每個畫面內鏡頭跟著旁白推到要看的地方。
export const S2: React.FC = () => {
	const t = useT();
	const c = (i: number, f = 0) => ct(2, i, f);
	const scr = t < c(2) ? 0 : t < c(5) ? 1 : 2;
	return (
		<Stage>
			{scr === 0 && (
				<>
					<Header kicker="REVIEW · 審核" title="管理員核准後才算數" t={t} />
					<Shot
						t={t}
						t0={0}
						beats={[
							{t: 0, shot: 's2a-1-row', label: '成員的預約：待審核'},
							{t: c(1), shot: 's2a-3-done', label: '管理員核准後：已核准／有效', labelAt: 'below'},
						]}
					/>
				</>
			)}
			{scr === 1 && (
				<>
					<Header kicker="PICKUP · 領取" title="借用當天登記領取" t={t} t0={c(2)} />
					<Shot
						t={t}
						t0={c(2)}
						beats={[
							{t: c(2), shot: 's2b-2-btn', label: '借用當天按「登記領取」'},
							{t: c(4), shot: 's2b-3-status', label: '狀態變成「借用中」'},
						]}
					/>
				</>
			)}
			{scr === 2 && (
				<>
					<Header kicker="RESCHEDULE · 改期" title="撞期會被擋下來" t={t} t0={c(5)} />
					<Shot
						t={t}
						t0={c(5)}
						beats={[
							{t: c(5), shot: 's2c-1-btn', label: '成員按「申請改期」'},
							{t: c(6), shot: 's2c-2-blocked', label: '已被預約：被擋下來'},
							{t: c(7), shot: 's2c-3-original', label: '原本的預約不受影響'},
							{t: c(8), shot: 's2c-4-pick', label: '換個空時段'},
							{t: c(9), shot: 's2c-5-done', label: '改好了，預約編號不變', labelAt: 'below'},
						]}
					/>
				</>
			)}
		</Stage>
	);
};
