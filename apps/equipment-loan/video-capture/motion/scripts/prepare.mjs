// 準備 Remotion 用的資料：旁白音檔、斷句時間、文件原文摘錄、真實 Discord 截圖 → public/
// 執行（repo 根目錄）：node apps/equipment-loan/video-capture/motion/scripts/prepare.mjs
// 前置：narration/0N.mp3（tts_narration.py）、out/timing.json（compose_video.py timing）、public/shots/（beats.video.spec.ts）
import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from "node:fs";
const ROOT = new URL("../../../../../", import.meta.url).pathname;
const PUB = new URL("../public/", import.meta.url).pathname;
const PROD = ROOT + "docs/video/production/";
mkdirSync(PUB + "audio", { recursive: true });
const timing = JSON.parse(readFileSync(PROD + "out/timing.json", "utf8"));
for (const n of Object.keys(timing)) copyFileSync(`${PROD}narration/0${n}.mp3`, `${PUB}audio/0${n}.mp3`);
copyFileSync(ROOT + "docs/iterations/assets/iter-6-real-discord.png", PUB + "discord.png");

const line = (p, n) => readFileSync(ROOT + p, "utf8").split("\n")[n - 1];
const md = (s) => s.replace(/`([^`]+)`/g, "$1").replace(/\*\*/g, "");
const cells = (row) => row.split("|").slice(1, -1).map((c) => c.trim());
const S8 = "specs/008-overdue-discord-notification/";
const ex = {
  spec: { path: S8 + "spec.md:28-30", title: md(line(S8 + "spec.md", 28)).replace(/^### /, ""), body: md(line(S8 + "spec.md", 30)) },
  plan: { path: S8 + "plan.md:134、137", rows: [134, 137].map((n) => cells(line(S8 + "plan.md", n)).slice(0, 3)) },
  api: { path: S8 + "contracts/openapi.yaml", lines: [25, 74, 84].map((n) => line(S8 + "contracts/openapi.yaml", n).trim()) },
  data: { path: S8 + "data/data-model.dbml", lines: [72, 75, 76, 80].map((n) => line(S8 + "data/data-model.dbml", n).trim().replace(/\[.*$/, "").trim()) },
  task: { path: S8 + "tasks.md:133", text: md(line(S8 + "tasks.md", 133)).replace(/^- \[.\] /, "") },
  gaps: { path: S8 + "convergence.md:40-42", rows: [40, 41, 42].map((n) => cells(line(S8 + "convergence.md", n)).slice(0, 3)) },
  round2: { path: S8 + "convergence.md:55", text: md(line(S8 + "convergence.md", 55)).replace(/^- /, "") },
  abA: {
    path: "docs/ab-test/group-a/" + S8 + "analysis.md:13-14",
    rows: [13, 14].map((n) => { const c = cells(line("docs/ab-test/group-a/" + S8 + "analysis.md", n)); return [c[0], c[2], c[3].split("；")[0].replace(/`/g, "")]; }),
  },
  abB: {
    path: "docs/ab-test/group-b/" + S8 + "analysis.md:72-76",
    rows: [72, 73, 74, 75, 76].map((n) => { const c = cells(line("docs/ab-test/group-b/" + S8 + "analysis.md", n)); return [c[0].split(" ")[0], md(c[2])]; }),
  },
  uc2: { path: "docs/ab-test/group-b/" + S8 + "notification/plan.md:437", text: md(cells(line("docs/ab-test/group-b/" + S8 + "notification/plan.md", 437))[2]) },
};
const durs = Object.fromEntries(Object.entries(timing).map(([k, v]) => [k, v.dur]));
let acc = 0;
const segs = {};
for (const k of Object.keys(timing).sort()) {
  segs[k] = { ...timing[k], start: acc };
  acc += timing[k].dur + timing[k].gap;
}
writeFileSync(PUB + "data.json", JSON.stringify({ total: acc, segs, ex, shots: JSON.parse(readFileSync(PUB + "shots/shots.json", "utf8")) }, null, 1));
console.log(`data.json：總長 ${acc.toFixed(2)} 秒；${Object.keys(segs).length} 段`, durs);
