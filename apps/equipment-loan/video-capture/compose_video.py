# /// script
# requires-python = ">=3.11"
# dependencies = []
# ///
"""合成道館三介紹影片。

素材：docs/video/production/narration/0N.mp3（旁白）、out/cards/*.png（字卡）、out/clips/*.mp4（實機片段）、
docs/iterations/assets/iter-6-real-discord.png（真實 Discord 截圖）。旁白文字讀 docs/video/旁白稿-觀眾版草稿.md。

版面：畫面縮成 1152x648 放上方置中，下方 72px 是字幕條（字幕燒進影片，用 PNG 疊加）。
每段長度 = 旁白長度 + 段後停頓 GAP 秒；鏡頭依權重分配時間。實機片段比分配時間短時停在最後一格，
比較長時等比加速播完（不截掉結尾，避免看不到結果）。

用法（repo 根目錄）：uv run apps/equipment-loan/video-capture/compose_video.py
輸出：docs/video/production/out/道館三介紹影片.mp4；暫存資料夾 docs/video/production/tmp/ 會在結束時刪除。
"""

import json
import re
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
P = ROOT / "docs/video/production"
CARDS, CLIPS, NARR = P / "out/cards", P / "out/clips", P / "narration"
DISCORD = ROOT / "docs/iterations/assets/iter-6-real-discord.png"
SCRIPT = ROOT / "docs/video/旁白稿-觀眾版草稿.md"
TMP = P / "tmp"
OUT = P / "out/道館三介紹影片.mp4"
TIMING = P / "out/timing.json"
RENDER_SUBS = ROOT / "apps/equipment-loan/video-capture/cards/render-subs.mjs"
APP = ROOT / "apps/equipment-loan"

GAP = 1.2
W, H, BAND = 1152, 648, 72
BG = "0x0f172a"


RAW = P / "raw"


def card(name: str, at: float):
    return {"src": CARDS / f"{name}.png", "kind": "img", "at": at}


def rec(name: str, at: float):
    """照旁白節奏錄的實機片段（paced.video.spec.ts）；從 raw/offsets.json 記錄的場景開始點取用，不加速。"""
    return {"rec": name, "kind": "rec", "at": at}


# at = 這個鏡頭從第幾句旁白開始（旁白依 。，；：！？ 斷句，從 0 起算；小數表示該句中間）。
SHOTS = {
    1: [card("w1-0", 0), card("w1-1", 1), card("w1-2", 2), card("w1-3", 3), card("w1-4", 4), card("w1-5", 5),
        card("w1-6", 6), rec("s1-system", 7)],
    2: [rec("s2-approve", 0), rec("s2-pickup", 2), rec("s2-reschedule", 5)],
    3: [card("c3-spec", 0), card("c3-plan", 2), card("c3-three", 3), card("c3-proto", 4), card("c3-tasks", 5),
        card("c3-side", 7), card("c3-dirs", 8), card("c3-se", 9)],
    4: [card("w4-0", 0), card("w4-1", 1), card("w4-2", 2), card("w4-3", 3), card("w4-4", 4), card("c4-gaps0", 5),
        card("c4-gaps", 6), card("c4-ok", 7)],
    5: [card("c5-rule", 0), card("c5-five", 3), card("w5-1", 4), card("w5-2", 5), card("w5-3", 6), card("w5-4", 7)],
    6: [card("c6-a", 0), card("c6-b", 3), card("c6-sim", 5), rec("s6-retry", 7), card("c6-discord", 11)],
    7: [card("w7", 0)],
}


def run(*args: str) -> None:
    subprocess.run(args, check=True, capture_output=True)


def duration(path: Path) -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        check=True, capture_output=True, text=True,
    )
    return float(out.stdout.strip())


def segments() -> dict[int, str]:
    found = re.findall(r"^## 第 (\d) 段[^\n]*\n\n(.+?)\n", SCRIPT.read_text(), flags=re.M)
    return {int(n): body.strip() for n, body in found}


def chunks(text: str) -> list[str]:
    return [p.strip() for p in re.split(r"[。，；：！？]", text) if p.strip()]


def pauses(audio: Path) -> list[float]:
    """用 silencedetect 找出旁白中的停頓，回傳每個停頓的中點秒數。"""
    out = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", str(audio), "-af", "silencedetect=noise=-35dB:d=0.12", "-f", "null", "-"],
        capture_output=True, text=True,
    ).stderr
    starts = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", out)]
    ends = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", out)]
    return [(a + b) / 2 for a, b in zip(starts, ends)]


def spoken_len(text: str) -> float:
    """估計念出來的長度：中文字 1；英文縮寫每個字母 1；其他英文詞每 3 個字母算 1。"""
    n = len(re.findall(r"[\u4e00-\u9fff]", text))
    for w in re.findall(r"[A-Za-z0-9]+", text):
        n += len(w) if w.isupper() else max(1, -(-len(w) // 3))
    return max(1.0, float(n))


def align(parts: list[str], audio: Path, a_dur: float) -> tuple[list[float], int]:
    """回傳每句開始秒數與「沒有對到停頓、改用估計」的交界數。

    以動態規劃把句子交界（依念出長度估計的位置）和偵測到的停頓做單調配對：
    配對成本 = 時間差；交界沒有停頓可配 = 1.0；停頓沒被用到（例如頓號造成的停頓）= 0.4。
    沒配到的交界，依前後已知時間點和念出長度內插。
    """
    lens = [spoken_len(p) for p in parts]
    total = sum(lens)
    est, acc = [], 0.0
    for L in lens[:-1]:
        acc += L
        est.append(a_dur * acc / total)
    cands = [c for c in pauses(audio) if 0.3 < c < a_dur - 0.3]
    k, m = len(est), len(cands)
    INF = float("inf")
    dp = [[INF] * (m + 1) for _ in range(k + 1)]
    back = [[None] * (m + 1) for _ in range(k + 1)]
    dp[0][0] = 0.0
    for i in range(k + 1):
        for j in range(m + 1):
            if dp[i][j] == INF:
                continue
            if i < k and j < m and dp[i][j] + abs(est[i] - cands[j]) < dp[i + 1][j + 1]:
                dp[i + 1][j + 1], back[i + 1][j + 1] = dp[i][j] + abs(est[i] - cands[j]), (i, j, "match")
            if i < k and dp[i][j] + 1.0 < dp[i + 1][j]:
                dp[i + 1][j], back[i + 1][j] = dp[i][j] + 1.0, (i, j, "skipb")
            if j < m and dp[i][j] + 0.4 < dp[i][j + 1]:
                dp[i][j + 1], back[i][j + 1] = dp[i][j] + 0.4, (i, j, "skipc")
    bound: list[float | None] = [None] * k
    i, j = k, m
    while (i, j) != (0, 0):
        pi, pj, op = back[i][j]
        if op == "match":
            bound[pi] = cands[pj]
        i, j = pi, pj
    cum = [0.0]
    for L in lens:
        cum.append(cum[-1] + L)

    def fill(b: list[float | None]) -> list[float]:
        pts = [0.0] + b + [a_dur]
        for idx in range(1, k + 1):
            if pts[idx] is None:
                lo = max(x for x in range(idx) if pts[x] is not None)
                hi = min(x for x in range(idx + 1, k + 2) if pts[x] is not None)
                pts[idx] = pts[lo] + (pts[hi] - pts[lo]) * (cum[idx] - cum[lo]) / (cum[hi] - cum[lo])
        return pts

    # 語速檢查：某句語速和中位數差太多，代表交界對到句中停頓（例如頓號），改用內插
    for _ in range(3):
        pts = fill(bound)
        rates = [lens[i] / max(0.05, pts[i + 1] - pts[i]) for i in range(k + 1)]
        med = sorted(rates)[len(rates) // 2]
        bad = [i for i in range(k) if bound[i] is not None and (
            (rates[i] < 0.6 * med and rates[i + 1] > 1.5 * med) or (rates[i] > 1.5 * med and rates[i + 1] < 0.6 * med))]
        if not bad:
            break
        for i in bad:
            bound[i] = None
    guessed = sum(1 for x in bound if x is None)
    return fill(bound)[:-1], guessed


FIT = f"scale={W}:{H}:force_original_aspect_ratio=decrease,pad={W}:{H}:(ow-iw)/2:(oh-ih)/2:color=white,setsar=1,fps=30"


def make_shot(shot: dict, dur: float, out: Path) -> None:
    if shot["kind"] == "img":
        run("ffmpeg", "-y", "-loop", "1", "-t", f"{dur:.3f}", "-i", str(shot["src"]), "-vf", FIT,
            "-c:v", "libx264", "-pix_fmt", "yuv420p", "-t", f"{dur:.3f}", str(out))
        return
    offsets = json.loads((RAW / "offsets.json").read_text())
    src = next(p for p in RAW.glob(f"*{shot['rec']}*/*.webm"))
    start = offsets[shot["rec"]]
    pad = f",tpad=stop_mode=clone:stop_duration={dur:.3f}"
    run("ffmpeg", "-y", "-ss", f"{start:.3f}", "-i", str(src),
        "-vf", f"setpts=PTS-STARTPTS,{FIT}{pad}", "-an",
        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-t", f"{dur:.3f}", str(out))


def main() -> None:
    if TMP.exists():
        shutil.rmtree(TMP)
    TMP.mkdir(parents=True)
    texts = segments()
    seg_files: list[Path] = []
    for n in sorted(SHOTS):
        audio = NARR / f"{n:02d}.mp3"
        a_dur = duration(audio)
        seg_len = a_dur + GAP
        shots = SHOTS[n]
        lines = chunks(texts[n])
        starts, guessed = align(lines, audio, a_dur)
        ends = starts[1:] + [a_dur]
        spans = list(zip(starts, ends))

        def at_time(at: float) -> float:
            i = int(at)
            return starts[i] + (at - i) * (ends[i] - starts[i])

        cuts = [at_time(s_["at"]) for s_ in shots] + [seg_len]
        cuts[0] = 0.0
        parts = []
        for i, shot in enumerate(shots):
            f = TMP / f"s{n}_{i:02d}.mp4"
            make_shot(shot, cuts[i + 1] - cuts[i], f)
            parts.append(f)
        lst = TMP / f"s{n}.txt"
        lst.write_text("".join(f"file '{p}'\n" for p in parts))
        visual = TMP / f"s{n}_visual.mp4"
        run("ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy", str(visual))

        sub_dir = TMP / f"sub{n}"
        (TMP / f"sub{n}.json").write_text(json.dumps(lines, ensure_ascii=False))
        subprocess.run(["node", str(RENDER_SUBS), str(TMP / f"sub{n}.json"), str(sub_dir)], check=True, cwd=APP)
        print(f"第 {n} 段斷句（{guessed} 個交界用估計）：")
        for i, (line, (a, b)) in enumerate(zip(lines, spans)):
            mark = "".join(f" ◀ {s_.get('rec') or s_['src'].stem}" for s_ in shots if int(s_["at"]) == i)
            print(f"  [{i}] {a:6.2f}-{b:6.2f} {line}{mark}")

        inputs = ["-i", str(visual), "-i", str(audio)]
        for i in range(len(lines)):
            inputs += ["-i", str(sub_dir / f"{i:03d}.png")]
        chain = f"[0:v]pad=1280:720:64:0:color={BG}[v0]"
        for i, (a, b) in enumerate(spans):
            chain += f";[v{i}][{i + 2}:v]overlay=0:{H}:enable='between(t,{a:.3f},{b:.3f})'[v{i + 1}]"
        chain += f";[1:a]apad=whole_dur={seg_len:.3f}[a]"
        seg = TMP / f"seg{n}.mp4"
        run("ffmpeg", "-y", *inputs, "-filter_complex", chain, "-map", f"[v{len(lines)}]", "-map", "[a]",
            "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "30", "-c:a", "aac", "-ar", "44100", "-ac", "2",
            "-t", f"{seg_len:.3f}", str(seg))
        seg_files.append(seg)

    final_list = TMP / "final.txt"
    final_list.write_text("".join(f"file '{p}'\n" for p in seg_files))
    run("ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(final_list), "-c", "copy", "-movflags", "+faststart", str(OUT))
    print(f"輸出：{OUT.relative_to(ROOT)}，{duration(OUT):.2f} 秒")
    shutil.rmtree(TMP)


def export_timing() -> None:
    """輸出每段旁白的斷句與開始秒數，給錄影腳本（Playwright）照旁白節奏操作。"""
    texts, data = segments(), {}
    for n in sorted(SHOTS):
        audio = NARR / f"{n:02d}.mp3"
        a_dur = duration(audio)
        lines = chunks(texts[n])
        starts, _ = align(lines, audio, a_dur)
        data[str(n)] = {"dur": a_dur, "gap": GAP, "starts": starts, "lines": lines}
    TIMING.write_text(json.dumps(data, ensure_ascii=False, indent=1))
    print(f"輸出：{TIMING.relative_to(ROOT)}")


if __name__ == "__main__":
    import sys

    # 第 3 版起改用 Remotion（video-capture/motion）合成；本腳本只負責輸出旁白斷句時間
    export_timing()
