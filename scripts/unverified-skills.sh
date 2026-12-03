#!/usr/bin/env bash
# 列出 .claude/skills/ 中說明開頭帶「（未驗證）」或「（未經使用者驗證）」的 Skill，附最後修改日期。
#
# 用法：
#   scripts/unverified-skills.sh   唯讀；依最後修改日期由舊到新列出，有未提交修改時加註
#
# 正常完成（包含清單為空）exit 0；找不到 Skill 資料夾或版本紀錄時 exit 1。

set -euo pipefail
export GIT_OPTIONAL_LOCKS=0

ROOT=$(cd "$(dirname "$0")/.." && pwd)
SKILLS_DIR="$ROOT/.claude/skills"

if [ ! -d "$SKILLS_DIR" ]; then
  echo "找不到 Skill 資料夾：$SKILLS_DIR" >&2
  exit 1
fi

if ! git -C "$ROOT" rev-parse --git-dir >/dev/null 2>&1; then
  echo "找不到版本紀錄：$ROOT 不是 Git repo" >&2
  exit 1
fi

# 讀取 SKILL.md frontmatter 的 description 值；沒有時輸出空字串
read_description() {
  awk '
    function trim(s) { sub(/^[ \t]+/, "", s); sub(/[ \t\r]+$/, "", s); return s }
    function unquote(s) {
      if (length(s) >= 2) {
        f = substr(s, 1, 1); l = substr(s, length(s), 1)
        if ((f == "\"" || f == "\047") && f == l) s = substr(s, 2, length(s) - 2)
      }
      return s
    }
    NR == 1 { if ($0 !~ /^---[ \t\r]*$/) exit; infm = 1; next }
    infm && /^---[ \t\r]*$/ { exit }
    infm && want {
      if (trim($0) == "") next
      if ($0 ~ /^[ \t]/) print trim($0)
      exit
    }
    infm && /^description:/ {
      v = $0; sub(/^description:/, "", v); v = trim(v)
      if (v == "" || v ~ /^[>|][-+]?$/) { want = 1; next }
      print unquote(v); exit
    }
  ' "$1"
}

# 說明以固定的兩種標示開頭時輸出該標示，否則輸出空字串
unverified_label() {
  case "$1" in
    "（未驗證）"*) printf '%s' "（未驗證）" ;;
    "（未經使用者驗證）"*) printf '%s' "（未經使用者驗證）" ;;
    *) printf '' ;;
  esac
}

# 輸出 Skill 資料夾最後一次提交的日期（YYYY-MM-DD）；從未提交時輸出空字串
last_commit_date() {
  git -C "$ROOT" log -1 --format=%cs -- "$1"
}

# 輸出有未提交修改的 Skill 資料夾名稱（每行一個、已去重）；整次執行只呼叫一次 git status
dirty_skills() {
  git -C "$ROOT" --no-optional-locks status --porcelain --untracked-files=all -- .claude/skills |
    awk '
      {
        line = substr($0, 4)
        n = split(line, parts, " -> ")
        for (i = 1; i <= n; i++) {
          p = parts[i]
          gsub(/^"|"$/, "", p)
          sub(/^\.claude\/skills\//, "", p)
          sub(/\/.*$/, "", p)
          if (p != "" && !(p in seen)) { seen[p] = 1; print p }
        }
      }
    '
}

tab=$(printf '\t')
rows=""
dirty=$(dirty_skills)

for skill_md in "$SKILLS_DIR"/*/SKILL.md; do
  [ -f "$skill_md" ] || continue
  dir=$(dirname "$skill_md")
  name=$(basename "$dir")
  label=$(unverified_label "$(read_description "$skill_md")")
  [ -n "$label" ] || continue
  date=$(last_commit_date "${dir#"$ROOT"/}")
  # 從未提交的 Skill 用 9999-99-99 當排序鍵，排在所有有日期的 Skill 之後
  [ -n "$date" ] || date="9999-99-99"
  note=""
  if printf '%s\n' "$dirty" | grep -qxF -- "$name"; then
    note="有未提交修改"
  fi
  rows="${rows}${date}${tab}${name}${tab}${label}${tab}${note}"$'\n'
done

if [ -z "$rows" ]; then
  echo "沒有未驗證的 Skill"
  exit 0
fi

# 日期欄顯示寬度 14：標題 6 個中文字佔 12，後補 2 個空格；日期 10 個字元，後補 4 個空格
printf '%s  %-24s %s  %s\n' "最後修改日期" "Skill" "標示" "備註"
printf '%s' "$rows" | LC_ALL=C sort -t "$tab" -k1,1 -k2,2 | while IFS="$tab" read -r date name label note; do
  if [ "$date" = "9999-99-99" ]; then
    printf '%s        %-24s %s  %s\n' "未提交" "$name" "$label" "$note"
  else
    printf '%-10s    %-24s %s  %s\n' "$date" "$name" "$label" "$note"
  fi
done
