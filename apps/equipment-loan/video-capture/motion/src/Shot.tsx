import React from 'react';
import {Img, staticFile} from 'remotion';
import {C, Callout, D, ramp, track} from './lib';

// 系統畫面：截圖放在視窗中，鏡頭推近到當下焦點，其他區域暗化，焦點加粗亮綠框與說明。
export type Beat = {t: number; shot: string; label?: string; zoom?: number; labelAt?: 'above' | 'below'};

const WIN = {x: 240, y: 168, w: 1120, h: 630}; // 16:9 視窗，位於標題與字幕之間
const BASE = WIN.w / 1280; // 截圖 CSS px（1280 寬）→ 視窗 px

const union = (bs: {x: number; y: number; w: number; h: number}[]) => {
	if (!bs.length) return {x: 0, y: 0, w: 1280, h: 720};
	const x0 = Math.min(...bs.map((b) => b.x));
	const y0 = Math.min(...bs.map((b) => b.y));
	const x1 = Math.max(...bs.map((b) => b.x + b.w));
	const y1 = Math.max(...bs.map((b) => b.y + b.h));
	return {x: x0, y: y0, w: x1 - x0, h: y1 - y0};
};

/** 依焦點大小決定鏡頭：焦點約占視窗寬 45%（或高 40%），倍率 1～2.6，且不露出截圖外緣。 */
const cameraFor = (b: {x: number; y: number; w: number; h: number}, zoom?: number) => {
	const z = zoom ?? Math.max(1, Math.min(1.9, Math.min((0.35 * 1280) / Math.max(b.w, 1), (0.35 * 720) / Math.max(b.h, 1))));
	const vw = 1280 / z;
	const vh = 720 / z;
	const cx = Math.max(vw / 2, Math.min(1280 - vw / 2, b.x + b.w / 2));
	const cy = Math.max(vh / 2, Math.min(720 - vh / 2, b.y + b.h / 2));
	return {z, cx, cy};
};

export const Shot: React.FC<{t: number; beats: Beat[]; t0: number}> = ({t, beats, t0}) => {
	const cams = beats.map((b) => {
		const f = D.shots[b.shot]?.focus ?? [];
		return {...cameraFor(union(f), f.length ? b.zoom : 1), focus: f};
	});
	const keys = (k: 'z' | 'cx' | 'cy') => beats.map((b, i) => [b.t, cams[i][k]] as [number, number]);
	const z = track(t, keys('z'), 0.7);
	const cx = track(t, keys('cx'), 0.7);
	const cy = track(t, keys('cy'), 0.7);
	let cur = 0;
	beats.forEach((b, i) => {
		if (t >= b.t) cur = i;
	});
	const s = BASE * z;
	const tx = WIN.w / 2 - cx * s;
	const ty = WIN.h / 2 - cy * s;
	const enter = ramp(t, t0, 0.35);
	const toWin = (b: {x: number; y: number; w: number; h: number}) => ({x: tx + b.x * s, y: ty + b.y * s, w: b.w * s, h: b.h * s});
	const beat = beats[cur];
	const since = t - beat.t;
	const focusO = ramp(t, beat.t + 0.55, 0.3); // 鏡頭到位後才出現焦點框
	const fb = cams[cur].focus.map(toWin);
	const pad = 10;
	const holes = fb.map((b) => `M${b.x - pad},${b.y - pad} h${b.w + 2 * pad} v${b.h + 2 * pad} h${-(b.w + 2 * pad)} Z`).join(' ');
	const u = fb.length ? union(fb) : null;
	const labelY = u ? (beat.labelAt === 'below' || u.y - pad - 78 < 8 ? u.y + u.h + pad + 18 : u.y - pad - 78) : WIN.h - 96;
	// 說明框寬度估計（36px 字、左右內距 24px），讓整個框留在視窗內
	const lw = beat.label ? [...beat.label].reduce((n, ch) => n + (ch.charCodeAt(0) > 255 ? 36 : 20), 0) + 48 : 0;
	const labelX = u ? Math.max(lw / 2 + 16, Math.min(WIN.w - lw / 2 - 16, u.x + u.w / 2)) : WIN.w / 2;
	return (
		<div style={{position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, opacity: enter, borderRadius: 14, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,.45)', background: '#fff'}}>
			{beats.map((b, i) => {
				const o = i === 0 ? 1 : ramp(t, b.t, 0.25);
				const visible = i <= cur + 1 && o > 0 && !(i < cur && ramp(t, beats[i + 1].t, 0.25) >= 1);
				if (!visible) return null;
				return (
					<Img
						key={b.shot + i}
						src={staticFile(`shots/${b.shot}.png`)}
						style={{position: 'absolute', left: 0, top: 0, width: 1280, height: 720, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${s})`, opacity: o}}
					/>
				);
			})}
			{fb.length > 0 && (
				<svg width={WIN.w} height={WIN.h} style={{position: 'absolute', left: 0, top: 0}}>
					<path d={`M0,0 H${WIN.w} V${WIN.h} H0 Z ${holes}`} fill="rgba(20,17,34,0.72)" fillRule="evenodd" opacity={focusO} />
					{fb.map((b, i) => (
						<rect key={i} x={b.x - pad} y={b.y - pad} width={b.w + 2 * pad} height={b.h + 2 * pad} rx={12} fill="none" stroke={C.focus} strokeWidth={7} opacity={focusO} />
					))}
				</svg>
			)}
			{beat.label && (
				<Callout text={beat.label} x={labelX} y={labelY} o={fb.length ? focusO : ramp(t, beat.t + 0.2, 0.3)} anchor="center" />
			)}
			{since < 0 ? null : null}
		</div>
	);
};
