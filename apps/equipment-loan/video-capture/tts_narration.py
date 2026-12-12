# /// script
# requires-python = ">=3.11"
# dependencies = []
# ///
"""用 ElevenLabs 文字轉語音產生介紹影片的 7 段旁白。

旁白文字在執行時讀取 docs/video/旁白稿-觀眾版草稿.md 的「## 第 N 段」。
API key 從 ~/.config/elevenlabs/api_key 讀取（不放進 repo，也不印出）。

用法（在 repo 根目錄）：
  uv run apps/equipment-loan/video-capture/tts_narration.py voices
      列出帳號裡的聲音（免費，不扣額度）
  uv run apps/equipment-loan/video-capture/tts_narration.py speak <voice_id> [段落編號...]
      產生旁白到 docs/video/production/narration/01.mp3～07.mp3（每個字約扣 1 點額度）
"""

import json
import os
import re
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
SCRIPT = ROOT / "docs/video/旁白稿-觀眾版草稿.md"
OUT = ROOT / "docs/video/production/narration"
KEY_FILE = Path.home() / ".config/elevenlabs/api_key"
API = "https://api.elevenlabs.io/v1"
MODEL = os.environ.get("TTS_MODEL", "eleven_v4")  # 2026-12-12 起改用 Eleven v4（支援中文）


def key() -> str:
    if not KEY_FILE.exists():
        sys.exit(f"找不到 API key 檔：{KEY_FILE}")
    return KEY_FILE.read_text().strip()


def request(method: str, path: str, body: dict | None = None) -> bytes:
    req = urllib.request.Request(
        API + path,
        method=method,
        data=json.dumps(body).encode() if body else None,
        headers={"xi-api-key": key(), "Content-Type": "application/json", "User-Agent": "narration-script/1.0"},
    )
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return r.read()
    except urllib.error.HTTPError as e:
        sys.exit(f"ElevenLabs 回應 {e.code}：{e.read()[:400].decode('utf8', 'replace')}")


def segments() -> dict[int, str]:
    text = SCRIPT.read_text()
    found = re.findall(r"^## 第 (\d) 段[^\n]*\n\n(.+?)\n", text, flags=re.M)
    return {int(n): body.strip() for n, body in found}


def main() -> None:
    if len(sys.argv) < 2 or sys.argv[1] not in {"voices", "speak"}:
        sys.exit(__doc__)
    if sys.argv[1] == "voices":
        data = json.loads(request("GET", "/voices"))
        for v in data.get("voices", []):
            print(f'{v["voice_id"]}\t{v.get("category", "")}\t{v["name"]}')
        return
    voice_id = sys.argv[2]
    wanted = {int(x) for x in sys.argv[3:]} or None
    OUT.mkdir(parents=True, exist_ok=True)
    for n, body in sorted(segments().items()):
        if wanted and n not in wanted:
            continue
        audio = request(
            "POST",
            f"/text-to-speech/{voice_id}?output_format=mp3_44100_128",
            {"text": body, "model_id": MODEL},
        )
        path = OUT / f"{n:02d}.mp3"
        path.write_bytes(audio)
        print(f"{path.relative_to(ROOT)}\t{len(body)} 字")


if __name__ == "__main__":
    main()
