# 技術研究與決策紀錄 (Research): 未驗證 Skill 清單與最後修改日期

**Feature Branch**: `009-unverified-skill-list`  
**Date**: 2026-12-03  
**Spec**: [spec.md](./spec.md)

## 1. 腳本語言與執行環境

- **Decision**: 以 **Bash** 撰寫單檔腳本 `scripts/unverified-skills.sh`，shebang 用 `#!/usr/bin/env bash`、開頭 `set -euo pipefail`，搭配 macOS／Linux 內建的 **Git**、`awk` 與 `sort`；語法只用 Bash 3.2 也支援的功能（不用 `declare -A`、`mapfile`），不新增任何套件。
- **Rationale**:
  - 使用者限制原話「腳本放在本 repo 的 `scripts/`，風格與既有的 `scripts/sync-skills.sh` 一致；只在本機執行，不新增套件依賴為佳」：`scripts/sync-skills.sh` 是 `#!/usr/bin/env bash` 加 `set -euo pipefail` 的 Bash 腳本，同語言最符合「風格一致」。
  - 本機實測：`/usr/bin/env bash` 解析到 Homebrew 的 Bash 5.3.9，但 macOS 內建 `/bin/bash` 是 3.2.57；只用 3.2 支援的語法，任一個 Bash 執行都能跑。`scripts/sync-skills.sh` 也沒有用到 Bash 4 以上的語法（本次以 `grep` 檢查 `declare -A`、`mapfile`、`readarray` 都沒有出現）。
  - Git 2.50.0、`awk`、`sort` 都是開發環境已有的工具，滿足「不新增套件依賴」。
- **Alternatives considered**:
  - **Python 3 標準函式庫**：本機有 Python 3.14，標準函式庫也能完成；但與 `scripts/sync-skills.sh` 的 Bash 風格不一致，且標準函式庫沒有 YAML 解析器，frontmatter 一樣要自己解析，沒有換語言的好處。
  - **Python 搭配 PyYAML**：能完整解析 YAML，但要安裝套件，違反「不新增套件依賴為佳」。
  - **`uv run --script` 的 PEP 723 腳本**：可宣告依賴、免手動安裝，但執行時依賴 `uv`，且與 `scripts/` 現有 Bash 風格不一致。

---

## 2. 讀取 `description` 並判斷未驗證標示

- **Decision**: 以 `awk` 只讀取每個 `.claude/skills/*/SKILL.md` 第一個 `---` 與第二個 `---` 之間的 frontmatter，找出 `description:` 那一行：值在同一行時取該值並去掉前後空白與成對的 `'`／`"`；值是 YAML block scalar 指示符（`>`、`|`，可帶 `-`／`+`）或空白時，取下一個非空、縮排的行並去掉縮排。取得的開頭用 Bash 的前綴比對 `[[ $desc == "（未驗證）"* || $desc == "（未經使用者驗證）"* ]]` 判斷，只認這兩個固定字串；沒有 SKILL.md 的項目（例如 `.claude/skills/README.md`）略過。
- **Rationale**:
  - 滿足 FR-001 與 Clarifications「（未驗證）與（未經使用者驗證）都算；不預期出現其他寫法」：只比對這兩個固定前綴，不用寬鬆的樣式。
  - 滿足 FR-001 與 US1 驗收情境 3、Edge Cases「說明內文提到『未驗證』」：只看 frontmatter 的 `description` 開頭，`clarify-over-specs`（第 27、38 行）、`ui-plan`（第 47 行）、`user-verify-skill` 內文中的「未驗證」不會被讀到。
  - 滿足 Edge Cases「說明分成多行書寫」：block scalar 的第一個內容行就是說明開頭，與單行寫法判斷結果相同。本次實測 38 個 SKILL.md 都是單行、不加引號的 `description:`，沒有 block scalar；這段處理是為了 Edge Case 預留。
  - 只讀 frontmatter，不受 SKILL.md 本文的 `---` 分隔線影響。
- **Alternatives considered**:
  - **全文搜尋「未驗證」**：會誤列 `clarify-over-specs`、`ui-plan`、`user-verify-skill`，違反 FR-001。
  - **寬鬆樣式比對「（未…驗證）」**：能涵蓋未來的新寫法，但 Clarifications 已確認只認兩種寫法，寬鬆樣式可能誤列使用者沒有同意的寫法。
  - **`yq` 解析 YAML**：解析完整，但本機沒有安裝，要新增工具依賴。

---

## 3. 取得最後修改日期

- **Decision**: 每個 Skill 資料夾執行 **`git log -1 --format=%cs -- <Skill 資料夾>`**，使用 Git 預設的歷史簡化（不加 `--full-history`、不加 `--no-merges`），取 committer date 的 `YYYY-MM-DD`；輸出為空時視為從未提交，日期欄顯示「未提交」。
- **Rationale**:
  - 滿足 FR-002 與 US1 驗收情境 9「最後一次修改在另一個分支提交、之後合併進來，日期顯示那次修改的提交日期」。本次實測 `caaf688` 合併 commit（2026-12-03）帶入 `course-article` 與 `steve`：
    - 預設模式：`course-article` 得到 `a108503` 的 2026-11-26，`steve` 得到 `f916eb5` 的 2026-11-26，都是側分支上實際修改的提交，符合驗收情境 9。
    - 加 `--full-history`：兩者都變成合併 commit 的 2026-12-03，`converge` 也從 2026-11-20 變成合併 commit `915acd9` 的 2026-11-23，顯示的是合併日期而不是修改日期，所以不加。
  - Git 官方說明（`git help log` 的 History Simplification）：預設模式下，合併 commit 與某一個父節點 TREESAME 時只沿該父節點走，不列出合併 commit；與所有父節點都不同時（例如解衝突時改了內容）才列出。所以單純的合併不算修改，解衝突時改動的內容仍算修改。
  - `%cs` 是 committer date 的短格式 `YYYY-MM-DD`（https://git-scm.com/docs/pretty-formats），符合 FR-002 的日期格式與 Assumptions 的「採提交日期」。
  - 滿足 FR-007：從未提交的 Skill 輸出為空，可明確判斷為「未提交」。
- **Alternatives considered**:
  - **`--full-history`**：會把合併 commit 當成最後修改，本次實測讓 3 個 Skill 的日期變成合併日期，違反 US1 驗收情境 9。
  - **`--no-merges`**：本次實測結果與預設模式相同，但會略過解衝突時改了內容的合併 commit，漏算那次修改。
  - **`%as`（author date）**：作者日期在 rebase、cherry-pick 後仍保留原撰寫時間，不代表內容進入本 repo 的時間；Assumptions 採提交日期。
  - **檔案系統修改時間**：`git clone` 或 `scripts/sync-skills.sh` 複製檔案後會被改寫，不代表內容修改日期。

---

## 4. 偵測未提交修改

- **Decision**: 整次執行只呼叫一次 **`git --no-optional-locks status --porcelain --untracked-files=all -- .claude/skills`**，從每一行的路徑取 `.claude/skills/` 之後的第一層資料夾名稱，得到「有未提交修改」的 Skill 集合；改名行（`R old -> new`）兩邊的路徑都計入。
- **Rationale**:
  - 滿足 FR-006「已修改、新增或刪除但尚未提交的檔案」與 US2 驗收情境 1、4：porcelain 格式涵蓋已暫存、未暫存的修改與刪除；`--untracked-files=all` 讓新增的檔案逐一列出，新資料夾不會只顯示資料夾名稱。
  - `git help status`：`--porcelain` 版本 1「guaranteed not to change in a backwards-incompatible way between Git versions or based on user configuration」，適合腳本解析。
  - NFR-002「38 個 Skill 在 5 秒內」：本次實測一次 `status` 涵蓋整個 `.claude/skills` 約 0.04 秒；逐一對 38 個資料夾執行約 0.65 秒，所以只呼叫一次。
- **Alternatives considered**:
  - **每個 Skill 資料夾各執行一次 `git status`**：結果相同，但多 37 次程序啟動，實測慢約 15 倍。
  - **`git diff --name-only` 加 `git ls-files --others`**：要兩個命令才能涵蓋已追蹤與未追蹤的檔案，還要另外處理已暫存的修改；`status --porcelain` 一次就涵蓋。

---

## 5. 唯讀保證、錯誤處理、排序與輸出

- **Decision**:
  - 唯讀：腳本開頭 `export GIT_OPTIONAL_LOCKS=0`，所有 Git 命令都不做需要鎖的選擇性寫入；腳本不建立暫存檔，也不重新導向輸出到檔案。
  - 定位與錯誤：沿用 `scripts/sync-skills.sh` 的 `ROOT=$(cd "$(dirname "$0")/.." && pwd)` 取得 repo 根目錄；`$ROOT/.claude/skills` 不存在，或 `git -C "$ROOT" rev-parse --git-dir` 失敗時，以繁體中文訊息寫到 stderr 並 `exit 1`；其他情況（包含清單為空）`exit 0`。
  - 排序：每個未驗證 Skill 組成一行 `日期<TAB>名稱<TAB>標示<TAB>備註`，「未提交」的排序鍵用 `9999-99-99`，以 `LC_ALL=C sort -t "$tab" -k1,1 -k2,2` 排序。
  - 輸出：欄位順序固定為「最後修改日期、Skill、標示、備註」，以 `printf` 對齊前兩個寬度固定或只含 ASCII 的欄位，含中文的「標示」與「備註」放在最後；清單為空時只輸出「沒有未驗證的 Skill」。
- **Rationale**:
  - 滿足 NFR-001「不修改、新增或刪除任何檔案」：`git status` 在一般模式下可能為了更新索引的檔案狀態而寫入 `.git/index`；`git help git` 說明 `--no-optional-locks`「Do not perform optional operations that require locks. This is equivalent to setting the GIT_OPTIONAL_LOCKS to 0」，以環境變數一次套用到所有 Git 命令。
  - 滿足 FR-005 與 US1 驗收情境 6、7、8：正常完成（包含清單為空）一律 `exit 0`，找不到 Skill 資料夾或版本紀錄時才 `exit 1` 並顯示原因，符合 Clarifications「只列清單；正常完成時一律回報執行成功」。驗收情境 8 的「在不是本 repo 的資料夾執行」採用的解讀是：腳本依自身位置找 repo，從任何工作目錄以路徑呼叫都會找到本 repo；只有腳本被放到沒有 `.claude/skills` 或不在 Git repo 的位置時才回報失敗。
  - 滿足 FR-003 與 FR-007：日期由舊到新、同日依名稱；`9999-99-99` 讓「未提交」排在所有日期之後。`LC_ALL=C` 讓名稱排序不受使用者語系設定影響。
  - 滿足 FR-002、FR-004、FR-006 與 NFR-003：每列有 Skill 名稱、標示原文、日期與「有未提交修改」備註，欄位名稱與訊息使用繁體中文。`printf` 的寬度以位元組計算，中文欄位放在最後可避免對齊錯位。
  - 滿足 NFR-002 與 SC-002：本次實測對 38 個 Skill 資料夾逐一執行 `git log -1` 約 1.2 秒，加上一次 `git status` 約 0.04 秒，預期整體約 1.5 秒以內，低於 5 秒。
- **Alternatives considered**:
  - **依目前工作目錄執行 `git rev-parse --show-toplevel` 找 repo**：從其他 repo 的資料夾執行時會找到錯的 repo，與 `scripts/sync-skills.sh` 的定位方式也不一致。
  - **`column -t` 自動對齊**：要再處理多位元組字元的寬度，且 macOS 與 Linux 的 `column` 選項不同。
  - **有未驗證 Skill 時 `exit 1`**：違反 Clarifications 的決定與 FR-005。
