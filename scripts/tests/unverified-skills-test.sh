#!/usr/bin/env bash
# 自動驗收 scripts/unverified-skills.sh（spec 009 的 US1 情境 1–9、US2 情境 1–4）。
#
# 用法：
#   scripts/tests/unverified-skills-test.sh
#
# 在 mktemp -d 建立的暫存 Git repo 準備測試資料並執行腳本，不修改本 repo。
# 提交日期固定，每次結果相同。全部通過 exit 0；任一情境失敗 exit 1 並列出情境編號。
# 環境變數 UNVERIFIED_SKILLS_SCRIPT 可指定要測試的腳本路徑（預設為本 repo 的 scripts/unverified-skills.sh）。

set -euo pipefail

TEST_ROOT=$(cd "$(dirname "$0")/../.." && pwd)
SCRIPT_UNDER_TEST="${UNVERIFIED_SKILLS_SCRIPT:-$TEST_ROOT/scripts/unverified-skills.sh}"

if [ ! -f "$SCRIPT_UNDER_TEST" ]; then
  echo "找不到要測試的腳本：$SCRIPT_UNDER_TEST" >&2
  exit 1
fi

# 不依賴使用者的 git 設定
export GIT_CONFIG_NOSYSTEM=1
export GIT_CONFIG_GLOBAL=/dev/null

WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT

PASS_COUNT=0
FAIL_COUNT=0
FAILED_LIST=""

# pass <情境編號>
pass() {
  PASS_COUNT=$((PASS_COUNT + 1))
  echo "通過：$1"
}

# fail <情境編號> <原因>
fail() {
  FAIL_COUNT=$((FAIL_COUNT + 1))
  FAILED_LIST="${FAILED_LIST}  - $1：$2"$'\n'
  echo "失敗：$1：$2"
}

# commit_at <日期 YYYY-MM-DD> <訊息>：以固定日期提交目前暫存區
commit_at() {
  local stamp="$1T12:00:00+0000"
  GIT_AUTHOR_DATE="$stamp" GIT_COMMITTER_DATE="$stamp" git commit -q -m "$2"
}

# write_skill <repo> <名稱> <description 區塊> [內文]：建立 .claude/skills/<名稱>/SKILL.md
write_skill() {
  local dir="$1/.claude/skills/$2"
  mkdir -p "$dir"
  {
    echo "---"
    echo "name: $2"
    printf '%s\n' "$3"
    echo "---"
    echo
    echo "${4:-# $2}"
  } > "$dir/SKILL.md"
}

# build_fixture <目錄>：建立固定日期的測試 repo
#   alpha-old    （未驗證）            2026-01-10
#   beta-steve   （未經使用者驗證）    2026-02-20
#   gamma-note   說明沒有標示，內文提到「未驗證」 2026-03-01
#   delta-multi  description: > 多行，開頭（未驗證） 2026-04-05
#   merged-side  （未驗證）建立於 2026-01-15，2026-05-10 在側分支修改，2026-06-20 合併
build_fixture() {
  local repo="$1"
  mkdir -p "$repo/scripts"
  cp "$SCRIPT_UNDER_TEST" "$repo/scripts/unverified-skills.sh"
  (
    cd "$repo"
    git init -q
    git checkout -q -b main
    git config user.name test
    git config user.email test@example.com
    git config commit.gpgsign false

    write_skill "$repo" alpha-old "description: （未驗證）舊的測試 Skill"
    git add .claude && commit_at 2026-01-10 "feat: alpha-old"

    write_skill "$repo" merged-side "description: （未驗證）合併測試 Skill"
    git add .claude && commit_at 2026-01-15 "feat: merged-side"

    write_skill "$repo" beta-steve "description: （未經使用者驗證）以人名命名的測試 Skill"
    git add .claude && commit_at 2026-02-20 "feat: beta-steve"

    write_skill "$repo" gamma-note "description: 已驗證的測試 Skill" "操作步驟：這一步目前未驗證，請小心。"
    git add .claude && commit_at 2026-03-01 "feat: gamma-note"

    write_skill "$repo" delta-multi "description: >
  （未驗證）多行書寫的
  測試 Skill"
    git add .claude && commit_at 2026-04-05 "feat: delta-multi"

    # 側分支修改 merged-side，主分支同時有其他提交，再以 --no-ff 合併
    git checkout -q -b side
    echo "側分支修改" >> "$repo/.claude/skills/merged-side/SKILL.md"
    git add .claude && commit_at 2026-05-10 "fix: merged-side"
    git checkout -q main
    echo "readme" > "$repo/README.md"
    git add README.md && commit_at 2026-05-20 "docs: readme"
    GIT_AUTHOR_DATE="2026-06-20T12:00:00+0000" GIT_COMMITTER_DATE="2026-06-20T12:00:00+0000" \
      git merge -q --no-ff -m "merge: side" side
  )
}

# run_script <repo>：在測試 repo 執行腳本；輸出放 OUT，退出狀態放 RC
run_script() {
  RC=0
  OUT=$("$BASH" "$1/scripts/unverified-skills.sh" 2>&1) || RC=$?
}

FIXTURE="$WORK/repo"
build_fixture "$FIXTURE"

# row_of <名稱>：從 OUT 取出該 Skill 那一列（Skill 欄位完全相同才算）
row_of() {
  printf '%s\n' "$OUT" | awk -v n="$1" '$2 == n { print; exit }'
}

# ---------- US1 ----------
run_script "$FIXTURE"
US1_OUT="$OUT"
US1_RC="$RC"

# US1 情境 1：說明開頭「（未驗證）」的 Skill 都列出，標示原文為「（未驗證）」
s1_ok=1
for n in alpha-old delta-multi merged-side; do
  case "$(row_of "$n")" in
    *"（未驗證）"*) ;;
    *) s1_ok=0; fail "US1 情境 1" "$n 沒有列出，或沒有標示原文「（未驗證）」" ;;
  esac
done
[ "$s1_ok" -eq 1 ] && pass "US1 情境 1"

# US1 情境 2：說明開頭「（未經使用者驗證）」的 Skill 列出，標示原文為「（未經使用者驗證）」
case "$(row_of beta-steve)" in
  *"（未經使用者驗證）"*) pass "US1 情境 2" ;;
  *) fail "US1 情境 2" "beta-steve 沒有列出，或沒有標示原文「（未經使用者驗證）」" ;;
esac

# US1 情境 3：只在內文提到「未驗證」的 Skill 不列出
if [ -z "$(row_of gamma-note)" ]; then
  pass "US1 情境 3"
else
  fail "US1 情境 3" "gamma-note 只在內文提到未驗證，卻被列出"
fi

# US1 情境 4：最後修改日期顯示最後一次提交日
case "$(row_of alpha-old)" in
  *"2026-01-10"*) pass "US1 情境 4" ;;
  *) fail "US1 情境 4" "alpha-old 那一列沒有日期 2026-01-10：$(row_of alpha-old)" ;;
esac

# US1 情境 5：日期由舊到新排列
order=$(printf '%s\n' "$US1_OUT" | awk 'NR > 1 { printf "%s ", $2 }')
if [ "$order" = "alpha-old beta-steve delta-multi merged-side " ]; then
  pass "US1 情境 5"
else
  fail "US1 情境 5" "排序不是由舊到新，實際為：$order"
fi

# US1 情境 6：沒有任何標示時顯示「沒有未驗證的 Skill」且成功
EMPTY="$WORK/empty"
cp -R "$FIXTURE" "$EMPTY"
for f in "$EMPTY"/.claude/skills/*/SKILL.md; do
  sed -e 's/（未驗證）//' -e 's/（未經使用者驗證）//' "$f" > "$f.tmp"
  mv "$f.tmp" "$f"
done
run_script "$EMPTY"
if [ "$OUT" = "沒有未驗證的 Skill" ] && [ "$RC" -eq 0 ]; then
  pass "US1 情境 6"
else
  fail "US1 情境 6" "預期只輸出「沒有未驗證的 Skill」且退出狀態 0，實際退出狀態 $RC，輸出：$OUT"
fi

# US1 情境 7：有清單時命令成功
if [ "$US1_RC" -eq 0 ]; then
  pass "US1 情境 7"
else
  fail "US1 情境 7" "有未驗證的 Skill 時退出狀態應為 0，實際為 $US1_RC"
fi

# US1 情境 8：找不到 Skill 資料夾或版本紀錄時顯示原因並失敗
NOSKILLS="$WORK/noskills"
mkdir -p "$NOSKILLS/scripts"
cp "$SCRIPT_UNDER_TEST" "$NOSKILLS/scripts/unverified-skills.sh"
run_script "$NOSKILLS"
s8_ok=1
case "$OUT" in
  *"找不到 Skill 資料夾"*) ;;
  *) s8_ok=0 ;;
esac
[ "$RC" -eq 1 ] || s8_ok=0
NOGIT="$WORK/nogit"
mkdir -p "$NOGIT/scripts" "$NOGIT/.claude/skills"
cp "$SCRIPT_UNDER_TEST" "$NOGIT/scripts/unverified-skills.sh"
run_script "$NOGIT"
case "$OUT" in
  *"找不到版本紀錄"*) ;;
  *) s8_ok=0 ;;
esac
[ "$RC" -eq 1 ] || s8_ok=0
if [ "$s8_ok" -eq 1 ]; then
  pass "US1 情境 8"
else
  fail "US1 情境 8" "沒有 Skill 資料夾或不是 Git repo 時，應顯示原因並以退出狀態 1 結束；最後一次輸出：$OUT（退出狀態 $RC）"
fi

OUT="$US1_OUT"
# US1 情境 9：合併進來的修改顯示側分支的提交日，不是合併日也不是更早的日期
case "$(row_of merged-side)" in
  *"2026-05-10"*) pass "US1 情境 9" ;;
  *) fail "US1 情境 9" "merged-side 應顯示 2026-05-10：$(row_of merged-side)" ;;
esac

# ---------- US2 ----------
# 修改已提交的 alpha-old 但不提交，並新增從未提交的 zeta-new
echo "未提交的修改" >> "$FIXTURE/.claude/skills/alpha-old/SKILL.md"
write_skill "$FIXTURE" zeta-new "description: （未驗證）從未提交的測試 Skill"
run_script "$FIXTURE"

# US2 情境 1：有未提交修改的 Skill 顯示最後提交日並加註「有未提交修改」
case "$(row_of alpha-old)" in
  *"2026-01-10"*"有未提交修改"*) pass "US2 情境 1" ;;
  *) fail "US2 情境 1" "alpha-old 應顯示 2026-01-10 並加註「有未提交修改」：$(row_of alpha-old)" ;;
esac

# US2 情境 2：從未提交的 Skill 列出，日期欄顯示「未提交」
case "$(row_of zeta-new)" in
  "未提交"*) pass "US2 情境 2" ;;
  *) fail "US2 情境 2" "zeta-new 應列出且日期欄顯示「未提交」：$(row_of zeta-new)" ;;
esac

# US2 情境 3：從未提交的 Skill 排在最後一個有日期的 Skill 之後
last_name=$(printf '%s\n' "$OUT" | awk 'NR > 1 { n = $2 } END { print n }')
if [ "$last_name" = "zeta-new" ]; then
  pass "US2 情境 3"
else
  fail "US2 情境 3" "zeta-new 應排在最後，實際最後一列是：$last_name"
fi

# US2 情境 4：沒有未提交修改的 Skill 沒有加註
case "$(row_of beta-steve)" in
  *"有未提交修改"*) fail "US2 情境 4" "beta-steve 沒有未提交修改，卻有加註：$(row_of beta-steve)" ;;
  "") fail "US2 情境 4" "beta-steve 沒有列出" ;;
  *) pass "US2 情境 4" ;;
esac

# ---------- 彙總 ----------
echo
if [ "$FAIL_COUNT" -eq 0 ]; then
  echo "全部通過：$PASS_COUNT 個情境"
  exit 0
fi
echo "有 $FAIL_COUNT 個檢查失敗（通過 $PASS_COUNT 個）："
printf '%s' "$FAILED_LIST"
exit 1
