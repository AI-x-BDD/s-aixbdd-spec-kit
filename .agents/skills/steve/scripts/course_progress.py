# /// script
# requires-python = ">=3.10"
# dependencies = []
# ///
"""唯讀查詢課程進度：解析課程 README 與文章資料夾，輸出每節狀態、提醒與下一節建議的 JSON。

只讀取檔案，不新增、修改或刪除任何檔案，也不使用網路。

用法：
    uv run --script course_progress.py --search-root <上層目錄> [--course-dir <課程目錄>] [--course <課程資料夾名稱>]

輸出 status：
    ok             已取得一門課的清單
    need_location  找不到私有課程 repo 或課程 README
    need_course    有兩門以上課程且未指定 --course
參數錯誤（例如路徑不是目錄）時以非零狀態結束，原因寫到標準錯誤輸出。
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

MARKER = "（已成文）"
MARKER_WORD = "已成文"

STATUS_DONE = "已成文"
STATUS_HAS_ARTICLE = "有文章、待確認"
STATUS_HAS_TRANSCRIPT = "有逐字稿未成文"
STATUS_NO_TRANSCRIPT = "缺逐字稿"

CHAPTER_RE = re.compile(r"^##\s+(\d+)\.\s+(.+?)\s*$")
SECTION_RE = re.compile(r"^(\d+)\.\s+(.+?)\s*$")
LINK_RE = re.compile(r"\[([^\]]+)\]\(([^)]+)\)")
NUM_PREFIX_RE = re.compile(r"^\d+-")


def slugify(title: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")
    return slug


def find_courses(search_root: Path) -> list[dict]:
    courses = []
    for repo in sorted(p for p in search_root.iterdir() if p.is_dir()):
        courses_dir = repo / "materials" / "courses"
        if not courses_dir.is_dir():
            continue
        for course in sorted(p for p in courses_dir.iterdir() if p.is_dir()):
            readme = course / "README.md"
            if readme.is_file():
                courses.append({"name": course.name, "course_dir": course, "readme": readme})
    return courses


def repo_root_of(course_dir: Path) -> Path | None:
    # <repo>/materials/courses/<course>
    if course_dir.parent.name == "courses" and course_dir.parent.parent.name == "materials":
        return course_dir.parent.parent.parent
    return None


def parse_readme(readme: Path, course_dir: Path, articles_dir: Path | None) -> tuple[list[dict], list[dict]]:
    sections: list[dict] = []
    reminders: list[dict] = []
    chapter_no = None
    chapter_title = None
    for raw in readme.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        m = CHAPTER_RE.match(line)
        if m:
            chapter_no, chapter_title = m.group(1), m.group(2)
            continue
        if chapter_no is None:
            continue
        m = SECTION_RE.match(line)
        if not m:
            continue
        number, rest = m.group(1), m.group(2)
        section_id = f"{chapter_no}-{number}"

        exact_marker = rest.endswith(MARKER)
        if exact_marker:
            rest = rest[: -len(MARKER)].rstrip()
        variant_marker = (not exact_marker) and (MARKER_WORD in rest)

        link = LINK_RE.search(rest)
        transcript = None
        transcript_exists = False
        if link:
            title = link.group(1).strip()
            transcript = (course_dir / link.group(2).strip()).resolve()
            transcript_exists = transcript.is_file()
            section_dir_name = transcript.parent.name
            article_name = NUM_PREFIX_RE.sub("", section_dir_name)
        else:
            title = LINK_RE.sub(r"\1", rest)
            if variant_marker:
                title = re.sub(r"[（(]?\s*" + MARKER_WORD + r"\s*[)）]?", "", title)
            title = title.strip()
            article_name = slugify(title)

        article_dirs: list[str] = []
        if articles_dir is not None and article_name:
            candidate = articles_dir / article_name
            if candidate.is_dir():
                article_dirs = [str(candidate)]

        if exact_marker:
            status = STATUS_DONE
        elif article_dirs:
            status = STATUS_HAS_ARTICLE
        elif link:
            status = STATUS_HAS_TRANSCRIPT
        else:
            status = STATUS_NO_TRANSCRIPT

        section = {
            "id": section_id,
            "chapter": chapter_no,
            "chapter_title": chapter_title,
            "number": number,
            "title": title,
            "status": status,
            "transcript": str(transcript) if transcript else None,
            "transcript_exists": transcript_exists,
            "article_dirs": article_dirs,
        }
        sections.append(section)

        if variant_marker:
            reminders.append({
                "type": "marker_variant",
                "section": section_id,
                "message": f"第 {section_id} 節的標記寫法不是「{MARKER}」，未判為已成文",
            })
        if exact_marker and not article_dirs:
            reminders.append({
                "type": "marked_without_article",
                "section": section_id,
                "message": f"第 {section_id} 節已標記{MARKER}，但找不到同名的文章資料夾",
            })
        if link and not transcript_exists:
            reminders.append({
                "type": "missing_transcript_file",
                "section": section_id,
                "message": f"第 {section_id} 節的逐字稿連結指向不存在的檔案：{transcript}",
            })
    return sections, reminders


def suggest(sections: list[dict]) -> dict:
    for s in sections:
        if s["status"] == STATUS_HAS_TRANSCRIPT:
            return {"type": "write", "section": s["id"], "title": s["title"]}
    for s in sections:
        if s["status"] == STATUS_NO_TRANSCRIPT:
            return {"type": "need_transcript", "section": s["id"], "title": s["title"]}
    if sections and all(s["status"] == STATUS_DONE for s in sections):
        return {"type": "all_done", "section": None, "title": None}
    return {"type": "none", "section": None, "title": None}


def main() -> int:
    parser = argparse.ArgumentParser(description="唯讀查詢課程進度，輸出每節狀態、提醒與下一節建議的 JSON。")
    parser.add_argument("--search-root", required=True, type=Path, help="其子目錄為各 repo 的上層目錄")
    parser.add_argument("--course-dir", type=Path, help="含 README.md 的課程目錄；提供時優先於搜尋")
    parser.add_argument("--course", help="課程資料夾名稱；有多門課時用來選定")
    args = parser.parse_args()

    search_root: Path = args.search_root
    if not search_root.is_dir():
        print(f"--search-root 不是目錄：{search_root}", file=sys.stderr)
        return 2

    if args.course_dir is not None:
        course_dir = args.course_dir.resolve()
        readme = course_dir / "README.md"
        if not readme.is_file():
            print(json.dumps({"status": "need_location", "courses": [], "reason": f"找不到 {readme}"}, ensure_ascii=False, indent=2))
            return 0
        courses = [{"name": course_dir.name, "course_dir": course_dir, "readme": readme}]
    else:
        courses = find_courses(search_root.resolve())
        if args.course:
            courses = [c for c in courses if c["name"] == args.course]

    listing = [{"name": c["name"], "readme": str(c["readme"])} for c in courses]
    if not courses:
        print(json.dumps({"status": "need_location", "courses": []}, ensure_ascii=False, indent=2))
        return 0
    if len(courses) > 1:
        print(json.dumps({"status": "need_course", "courses": listing}, ensure_ascii=False, indent=2))
        return 0

    course = courses[0]
    repo_root = repo_root_of(course["course_dir"])
    articles_dir = (repo_root / "articles") if repo_root and (repo_root / "articles").is_dir() else None
    sections, reminders = parse_readme(course["readme"], course["course_dir"], articles_dir)
    result = {
        "status": "ok",
        "courses": listing,
        "course": course["name"],
        "readme": str(course["readme"]),
        "articles_dir": str(articles_dir) if articles_dir else None,
        "sections": sections,
        "suggestion": suggest(sections),
        "reminders": reminders,
    }
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
