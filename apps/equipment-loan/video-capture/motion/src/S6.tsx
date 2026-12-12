import React from 'react';
import {Img, staticFile} from 'remotion';
import {Arrow, C, Callout, D, Header, MONO, Stage, ct, pick, ramp, useT} from './lib';
import {Shot} from './Shot';

// 第 6 段：A/B 比較（一個畫面：上方共同起點，先左組後右組）→ 本機模擬器重送 → 真實 Discord。
export const S6: React.FC = () => {
	const t = useT();
	const c = (i: number, f = 0) => ct(6, i, f);
	const cutB = c(7);
	const cutC = c(11);
	const scr = t < cutB ? 0 : t < cutC ? 1 : 2;
	return (
		<Stage>
			{scr === 0 && <AB t={t} />}
			{scr === 1 && (
				<>
					<Header kicker="LOCAL SIMULATOR · 本機模擬器（不是真實 Discord）" title="模擬 Discord 先回「太頻繁」" t={t} t0={cutB} />
					<Shot
						t={t}
						t0={cutB}
						beats={[
							{t: cutB, shot: 's6-2-resend', label: '按「重送」，模擬器先回「太頻繁」'},
							{t: c(9), shot: 's6-3-sending', label: '送出中：系統等一下自動重送'},
							{t: c(10), shot: 's6-4-sent', label: '成功了（嘗試 3 次）'},
						]}
					/>
				</>
			)}
			{scr === 2 && <Real t={t} t0={cutC} />}
		</Stage>
	);
};

const AB: React.FC<{t: number}> = ({t}) => {
	const c = (i: number, f = 0) => ct(6, i, f);
	const side = pick<'' | 'a' | 'b'>(t, [
		[0, ''],
		[c(1), 'a'],
		[c(3), 'b'],
	]);
	const col = (x: number, me: 'a' | 'b', title: string, tone: string, body: React.ReactNode, o: number) => {
		const on = side === me;
		return (
			<div style={{position: 'absolute', left: x, top: 290, width: 640, height: 390, opacity: o * (side && !on ? 0.45 : 1), transform: `translateY(${(1 - o) * 20}px)`, background: C.surface, borderRadius: 16, border: `${on ? 5 : 2}px solid ${on ? C.focus : C.dim}`, padding: 24, boxShadow: on ? '0 0 0 8px rgba(216,239,138,.18)' : 'none'}}>
				<div style={{fontSize: 34, fontWeight: 800, color: on ? C.focus : C.ink}}>{title}</div>
				<div style={{fontSize: 18, color: tone, margin: '4px 0 14px'}}>{me === 'a' ? 'analyze 的結果（A 組）' : 'analyze 的結果（B 組）'}</div>
				{body}
			</div>
		);
	};
	const call = pick(t, [
		[0, '同一個起點，分兩組比較'],
		[c(1), '沒有新 Skill：到分析才發現沒有規格'],
		[c(3), '有新 Skill：每個介面都有規劃'],
		[c(5), '模擬器測不到的 4 類狀況，也先想好怎麼驗證'],
	] as [number, string][]);
	const callT = pick(t, [0, c(1), c(3), c(5)].map((k) => [k, k] as [number, number]));
	return (
		<>
			<Header kicker="A / B · 同一個起點" title="有沒有新 Skill，規劃差在哪" t={t} />
			<div style={{position: 'absolute', left: 620, top: 168, width: 360, height: 64, borderRadius: 12, background: C.surface, border: `2px solid ${C.dim}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 700, opacity: ramp(t, 0.2, 0.4)}}>同一個起點</div>
			<Arrow id="a61" d="M700,232 C700,262 460,262 460,282" o={ramp(t, 0.5, 0.4)} on={side === 'a'} />
			<Arrow id="a62" d="M900,232 C900,262 1140,262 1140,282" o={ramp(t, 0.5, 0.4)} on={side === 'b'} />
			{col(
				140,
				'a',
				'沒有新 Skill',
				C.warn,
				<div>
					{D.ex.abA.rows.map((r: string[], i: number) => {
						const o = ramp(t, c(2, 0.15 + 0.25 * i), 0.3);
						return (
							<div key={r[0]} style={{display: 'flex', gap: 16, alignItems: 'center', fontSize: 24, padding: '10px 12px', marginBottom: 10, borderRadius: 10, border: `2px solid ${C.warn}`, opacity: 0.3 + 0.7 * o}}>
								<b style={{fontFamily: MONO}}>{r[0]}</b>
								<span style={{fontFamily: MONO, color: C.warn}}>{r[1]}</span>
								<span>{r[2]}：沒有規格</span>
							</div>
						);
					})}
				</div>,
				ramp(t, c(1), 0.4),
			)}
			{col(
				820,
				'b',
				'有新 Skill',
				C.muted,
				<div>
					{D.ex.abB.rows.map((r: string[], i: number) => {
						const o = ramp(t, c(4, 0.1 + 0.15 * i), 0.3);
						return (
							<div key={r[0]} style={{display: 'flex', gap: 16, fontSize: 22, padding: '5px 12px', marginBottom: 5, borderRadius: 8, opacity: 0.3 + 0.7 * o, background: `rgba(216,239,138,${0.85 * o})`, color: o > 0.5 ? C.onFocus : C.ink}}>
								<b style={{fontFamily: MONO, width: 40}}>{r[0]}</b>
								<span style={{fontFamily: MONO}}>{r[1]}</span>
							</div>
						);
					})}
					<div style={{marginTop: 10, fontSize: 21, lineHeight: 1.45, padding: '8px 12px', borderRadius: 8, border: `3px solid ${t >= c(5) ? C.focus : 'transparent'}`, opacity: ramp(t, c(5), 0.4)}}>
						<b style={{color: C.focus}}>UC2</b>　模擬器重現不了 4 類回應 → 改用單元測試驗證
					</div>
				</div>,
				ramp(t, c(3), 0.4),
			)}
			<Callout text={call} x={800} y={712} o={ramp(t, callT + 0.1, 0.3)} anchor="center" size={34} />
		</>
	);
};

const Real: React.FC<{t: number; t0: number}> = ({t, t0}) => {
	const o = ramp(t, t0, 0.35);
	const W = 1120;
	const s = W / 2132;
	const H = 890 * s;
	const top = 190;
	const focusO = ramp(t, t0 + 0.6, 0.3);
	const box = {x: 30 * s, y: 100 * s, w: 922 * s, h: 760 * s};
	return (
		<>
			<Header kicker="REAL DISCORD · 2026-11-17" title="另外接上真的 Discord" t={t} t0={t0} />
			<div style={{position: 'absolute', left: 240, top, width: W, height: H, opacity: o, borderRadius: 14, overflow: 'hidden', background: '#fff', boxShadow: '0 20px 60px rgba(0,0,0,.45)'}}>
				<Img src={staticFile('discord.png')} style={{width: W, height: H}} />
				<svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
					<path d={`M0,0 H${W} V${H} H0 Z M${box.x - 8},${box.y - 8} h${box.w + 16} v${box.h + 16} h${-(box.w + 16)} Z`} fill="rgba(20,17,34,0.65)" fillRule="evenodd" opacity={focusO} />
					<rect x={box.x - 8} y={box.y - 8} width={box.w + 16} height={box.h + 16} rx={12} fill="none" stroke={C.focus} strokeWidth={7} opacity={focusO} />
				</svg>
			</div>
			<Callout text="真實 Discord 頻道：4 則逾期通知都送到" x={800} y={top + H + 20} o={focusO} anchor="center" />
		</>
	);
};
