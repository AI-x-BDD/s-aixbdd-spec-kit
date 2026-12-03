---

description: "Task list for 未驗證 Skill 清單與最後修改日期 implementation"
---

# Tasks: 未驗證 Skill 清單與最後修改日期 (Unverified Skill List)

**Input**: Design documents from `/specs/009-unverified-skill-list/`（依下方 Reference Loading Contract 按任務載入）

**Tests**: spec.md 沒有要求撰寫自動化測試或採用 TDD，因此 User Story Phase 不產生測試任務，Setup 也不安裝測試工具；行為改以 Polish 階段在本 repo 與暫存複本實際執行腳本驗證。

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story. 每個階段內再依 plan.md「系統介面盤點」的技術端點分組；本功能沒有資料庫、後端與前端，檔案系統（S1）與 Git（G1、G2）由命令列腳本呼叫，依規則歸入命令列組，標題列出該組實作的介面編號；每個任務下方以 Must Read／Optional 列出執行時要讀的文件部位。

## Reference Loading Contract

執行本檔的任務時，依下列規則載入 `/specs/009-unverified-skill-list/` 的文件：

1. 開工前只讀本檔，不預先讀 spec package 的其他文件。
2. 每個任務下方列出它的參考，分兩級：
   - **Must Read**：開始這個任務前一定要讀完的部位。
   - **Optional**：只在遇到該項 Why 描述的情況時才讀。
3. 每項參考寫成 `` `檔案` → 部位 — Why：理由 ``。Why 說明這個部位決定任務的哪一部分，讀的時候以它為重點。
4. 只讀列出的部位，不讀整份文件。部位以文件內可搜尋的識別字定位：
   - `spec.md`：US 情境、FR／NFR／SC 編號、Edge Cases 項目、Clarifications 的 Session
   - `research.md`：章節編號（§）
   - `techstack.md`、`plan.md`：章節標題，以及「系統介面盤點」表中的介面編號
5. 部位內有 `$ref` 或引用其他部位時，順著讀到被引用的部位。
6. Must Read 與任務描述矛盾時，停下來回報，不自行決定。
7. 讀完 Must Read 與 Optional 仍缺資訊時，回報缺少什麼，不為了補資訊讀完整份文件。

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single script**: `scripts/unverified-skills.sh`（依 plan.md 的 Structure Decision）；所有任務都修改這一個檔案，因此都不標 `[P]`，依序實作。
- 掃描對象固定為 repo 根目錄下的 `.claude/skills/*/SKILL.md`；repo 根目錄依腳本自身位置推得，與 `scripts/sync-skills.sh` 相同。

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 建立 `scripts/unverified-skills.sh`：第一行 `#!/usr/bin/env bash`，開頭註解寫出用途與用法（仿 `scripts/sync-skills.sh` 第 1–12 行的寫法），接著 `set -euo pipefail` 與 `export GIT_OPTIONAL_LOCKS=0`；只用 Bash 3.2 支援的語法（不用 `declare -A`、`mapfile`）；以 `chmod +x` 設為可執行（research §1、research §5、NFR-001）
  - **Must Read**
    - `research.md` → §1 — Why：腳本語言、shebang、`set -euo pipefail` 與 Bash 3.2 語法限制
    - `research.md` → §5 — Why：唯讀保證要在開頭設定 `GIT_OPTIONAL_LOCKS=0`
  - **Optional**
    - `plan.md` → Project Structure — Why：不確定檔案位置或命名時

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

### 命令列（C1、G1 共用）

- [X] T002 在 `scripts/unverified-skills.sh` 實作 repo 定位與前置檢查：以 `ROOT=$(cd "$(dirname "$0")/.." && pwd)` 取得根目錄；`$ROOT/.claude/skills` 不存在時，stderr 輸出「找不到 Skill 資料夾：<路徑>」並 `exit 1`；`git -C "$ROOT" rev-parse --git-dir` 失敗時，stderr 輸出「找不到版本紀錄：<路徑> 不是 Git repo」並 `exit 1`；訊息使用臺灣繁體中文（FR-005、NFR-003、US1 情境 8、Edge Cases 不在本 repo 執行）
  - **Must Read**
    - `research.md` → §5 — Why：定位方式、錯誤時 `exit 1` 的條件，以及驗收情境 8 採用的解讀
    - `spec.md` → FR-005、US1 情境 8 — Why：哪些情況回報失敗、失敗時要顯示原因
  - **Optional**
    - `spec.md` → NFR-003 — Why：撰寫錯誤訊息用詞時

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - 一次看到所有未驗證的 Skill 與停滯時間 (Priority: P1) 🎯 MVP

**Goal**: 執行一個命令，列出說明開頭帶「（未驗證）」或「（未經使用者驗證）」的 Skill，每列附標示原文與最後修改日期，由舊到新排列。

**Independent Test**: 在本 repo 執行 `scripts/unverified-skills.sh`；驗證清單恰好列出說明開頭帶兩種標示的 8 個 Skill，不列出 `clarify-over-specs`、`ui-plan`、`user-verify-skill`，每列有標示原文與日期，並依日期由舊到新排列，命令回報成功。

### 命令列（C1、S1、G1）

- [X] T003 [US1] 在 `scripts/unverified-skills.sh` 實作函式 `read_description <SKILL.md 路徑>`：以 `awk` 只讀第一個 `---` 與第二個 `---` 之間的 frontmatter，找到 `description:` 那一行；值在同一行時輸出該值（去掉前後空白與成對的 `'`／`"`）；值是 `>`、`|`（可帶 `-`／`+`）或空白時，輸出下一個非空、縮排行去掉縮排後的內容；沒有 `description:` 時輸出空字串（FR-001、US1 情境 3、Edge Cases 說明內文提到「未驗證」、Edge Cases 說明分成多行書寫）
  - **Must Read**
    - `research.md` → §2 — Why：frontmatter 範圍、單行與 block scalar 的取值規則，以及為什麼只讀 frontmatter
    - `spec.md` → 「說明分成多行書寫」 — Why：多行說明的判斷結果必須與單行相同
  - **Optional**
    - `plan.md` → `S1` — Why：需要確認 S1 介面涵蓋哪些需求時

- [X] T004 [US1] 在 `scripts/unverified-skills.sh` 實作函式 `unverified_label <說明>`：說明以 `（未驗證）` 開頭時輸出 `（未驗證）`，以 `（未經使用者驗證）` 開頭時輸出 `（未經使用者驗證）`，其他情況輸出空字串；只用 Bash 前綴比對這兩個固定字串，不使用寬鬆樣式（FR-001、US1 情境 1、US1 情境 2、US1 情境 3）
  - **Must Read**
    - `spec.md` → 「Session 2026-12-03」 — Why：只認兩種寫法、不預期其他寫法的使用者決定
    - `research.md` → §2 — Why：比對方式與不採用寬鬆樣式的原因

- [X] T005 [US1] 在 `scripts/unverified-skills.sh` 實作函式 `last_commit_date <Skill 資料夾>`：執行 `git -C "$ROOT" log -1 --format=%cs -- <Skill 資料夾相對路徑>`，不加 `--full-history` 與 `--no-merges`；輸出 `YYYY-MM-DD`，從未提交時輸出空字串（FR-002、US1 情境 4、US1 情境 9）
  - **Must Read**
    - `research.md` → §3 — Why：採用 Git 預設歷史簡化的命令，以及 `--full-history` 會改成合併日期的實測結果
    - `spec.md` → FR-002、US1 情境 9 — Why：日期格式，以及合併帶入的修改要顯示修改當次的提交日期

- [X] T006 [US1] 在 `scripts/unverified-skills.sh` 實作主流程：依序處理 `$ROOT/.claude/skills/*/SKILL.md`（略過不是資料夾的項目，例如 `README.md`），以 T003、T004 判斷標示，以 T005 取日期，每個未驗證 Skill 組成 `日期<TAB>名稱<TAB>標示<TAB>備註` 一行；以 `LC_ALL=C sort -t "$tab" -k1,1 -k2,2` 排序；有資料時先輸出欄位名稱「最後修改日期」「Skill」「標示」「備註」，再以 `printf` 對齊前兩欄、標示與備註放最後；沒有資料時只輸出「沒有未驗證的 Skill」；兩種情況都 `exit 0`（FR-002、FR-003、FR-004、FR-005、NFR-003、US1 情境 5、US1 情境 6、US1 情境 7、Edge Cases Skill 資料夾中的說明文件不是 Skill）
  - **Must Read**
    - `research.md` → §5 — Why：排序鍵、`LC_ALL=C`、欄位順序與 `printf` 對齊方式、正常完成一律 `exit 0`
    - `spec.md` → FR-003、FR-004 — Why：同日依名稱排序，以及清單為空時的固定訊息
  - **Optional**
    - `spec.md` → 「Skill 資料夾中的說明文件不是 Skill」 — Why：判斷要略過哪些項目時

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - 知道哪些日期沒有反映最新修改 (Priority: P2)

**Goal**: Skill 資料夾有未提交修改時在備註欄加註「有未提交修改」，從未提交的 Skill 日期顯示「未提交」並排在最後。

**Independent Test**: 在本 repo 的暫存複本中，修改一個已提交的未驗證 Skill 的檔案但不提交，並新增一個從未提交的未驗證 Skill；執行腳本，驗證第一個 Skill 那一列有「有未提交修改」，第二個 Skill 日期欄為「未提交」且排在最後。

### 命令列（C1、G1、G2）

- [X] T007 [US2] 在 `scripts/unverified-skills.sh` 實作函式 `dirty_skills`：整次執行只呼叫一次 `git -C "$ROOT" --no-optional-locks status --porcelain --untracked-files=all -- .claude/skills`，從每行路徑取 `.claude/skills/` 之後的第一層資料夾名稱（改名行 `R old -> new` 兩邊都計入），去重後逐行輸出；主流程在名稱屬於這個集合時把備註欄填為「有未提交修改」（FR-006、NFR-001、NFR-002、US2 情境 1、US2 情境 4）
  - **Must Read**
    - `research.md` → §4 — Why：只呼叫一次 `git status` 的命令、`--untracked-files=all` 的原因、改名行的處理與耗時實測
    - `spec.md` → FR-006 — Why：已修改、新增或刪除但未提交都要加註
  - **Optional**
    - `research.md` → §5 — Why：需要確認 `--no-optional-locks` 與唯讀保證的關係時

- [X] T008 [US2] 在 `scripts/unverified-skills.sh` 的主流程處理從未提交的 Skill：`last_commit_date` 輸出空字串時，日期欄顯示「未提交」，排序鍵改用 `9999-99-99`，讓它排在所有有日期的 Skill 之後；輸出時以「未提交」取代排序鍵（FR-007、SC-003、US2 情境 2、US2 情境 3、Edge Cases Skill 從未提交）
  - **Must Read**
    - `research.md` → §5 — Why：「未提交」的排序鍵 `9999-99-99`
    - `spec.md` → FR-007 — Why：從未提交時仍要列出、顯示「未提交」並排在最後

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T009 在本 repo 根目錄驗證：執行前記下 `git status --porcelain` 與 `stat -f %m .git/index`；以 `time scripts/unverified-skills.sh` 執行，確認恰好列出 `course-article`、`idea-assess`、`idea-decide`、`idea-define`、`idea-intake`、`idea-research`、`idea-shape`、`steve` 共 8 個未驗證 Skill（以 `grep -lE '^description: *（未(經使用者)?驗證）' .claude/skills/*/SKILL.md` 的人工檢查結果對照，誤列 0、漏列 0），每列都有日期或「未提交」，總耗時低於 5 秒，退出狀態為 0；執行後 `git status --porcelain` 與 `.git/index` 修改時間都不變（SC-001、SC-002、SC-003、NFR-001、NFR-002）
  - **Must Read**
    - `spec.md` → SC-001、SC-002、SC-003 — Why：誤列 0、漏列 0、5 秒內、每列有日期的驗收門檻
    - `spec.md` → NFR-001 — Why：執行前後變更狀態必須相同
  - **Optional**
    - `research.md` → §3 — Why：日期與預期不符、需要判斷是否為合併歷史造成時

- [X] T010 在 `mktemp -d` 建立的暫存目錄 `git clone` 本 repo，在複本中依序驗證並記錄每一項的輸出：一、修改 `idea-shape` 的一個檔案不提交，該列出現「有未提交修改」；二、新增未提交的 `.claude/skills/demo-new/SKILL.md`（說明開頭「（未驗證）」），日期為「未提交」且排在最後；三、把一個未驗證 Skill 的說明改成 `description: >` 加下一行縮排內容，判斷結果與單行相同；四、移除所有 Skill 說明開頭的標示後執行，只顯示「沒有未驗證的 Skill」且退出狀態為 0；五、把腳本複製到沒有 `.claude/skills` 的暫存資料夾的 `scripts/` 下執行，顯示原因且退出狀態為 1；驗證完刪除暫存目錄，不修改本 repo（US1 情境 6、US1 情境 8、US2 情境 1、US2 情境 2、US2 情境 3、Edge Cases 說明分成多行書寫、Edge Cases 不在本 repo 執行）
  - **Must Read**
    - `spec.md` → US2 情境 1、US2 情境 2、US2 情境 3 — Why：未提交修改加註、從未提交顯示與排序的預期結果
    - `spec.md` → US1 情境 6、US1 情境 8 — Why：清單為空與找不到 repo 時的預期訊息與成功／失敗
  - **Optional**
    - `research.md` → §2 — Why：多行說明的判斷結果與預期不同時

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
- User Story 2 在同一個檔案擴充 User Story 1 的主流程，須在 User Story 1 完成後進行
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Foundational 完成後即可開始，不依賴其他故事
- **User Story 2 (P2)**: 實作前提：需要 User Story 1 的主流程與 `last_commit_date`；同一個檔案，須在 User Story 1 之後依序進行

### Within Each User Story

- 先完成讀取與判斷的函式（T003、T004、T005），再實作組裝與輸出的主流程（T006）
- T007 的集合完成後再由 T008 調整主流程的日期與排序
- Story complete before moving to next priority

### Parallel Opportunities

- 所有任務都修改 `scripts/unverified-skills.sh`，沒有可平行的任務
- T009 與 T010 只讀本 repo、寫入暫存目錄，兩者可由不同人同時執行

---

## Parallel Example: User Story 1

```bash
# 所有任務都修改 scripts/unverified-skills.sh，依序執行：
Task: "T003 read_description"
Task: "T004 unverified_label"
Task: "T005 last_commit_date"
Task: "T006 主流程"
```

## Parallel Example: User Story 2

```bash
# 同一個檔案，依序執行：
Task: "T007 dirty_skills"
Task: "T008 從未提交的 Skill"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: 在本 repo 執行 `scripts/unverified-skills.sh`，確認列出 8 個未驗證 Skill、依日期由舊到新排列、退出狀態為 0
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP：一個命令看到未驗證 Skill 與最後修改日期)
3. Add User Story 2 → Test independently → Deploy/Demo（修改中的 Skill 有「有未提交修改」加註，新 Skill 顯示「未提交」）
4. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. 單一檔案的小功能，由一人依序完成 User Story 1、User Story 2；另一人可在 User Story 2 完成後同時執行 T009 與 T010

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- 與 plan.md 的差異：plan.md 的 Source Code 列出 `scripts/tests/unverified-skills-test.sh`，但 spec.md 沒有要求撰寫自動化測試，依任務清單規則不產生撰寫測試的任務，本次不建立這個檔案；驗收改由 T009、T010 實際執行腳本完成。
- 本功能的介面 C1、S1、G1、G2 屬於命令列、檔案系統與 Git，沒有 Planner 產出（沒有 contracts/、data/、ui/）；任務改以 research.md 對應章節與 spec.md 為 Must Read，這不是上游缺口。

---

## Phase 6: Convergence

**Purpose**: 處理 `convergence.md` 第 2 輪的附加任務（G2）

- [X] T011 建立 `scripts/tests/unverified-skills-test.sh` 的骨架與測試資料：`#!/usr/bin/env bash`、`set -euo pipefail`，只用 Bash 3.2 支援的語法；以 `mktemp -d` 建立暫存目錄並以 `trap` 在結束時刪除；在暫存目錄 `git init` 一個測試 repo，複製本 repo 的 `scripts/unverified-skills.sh` 到測試 repo 的 `scripts/`，建立 `.claude/skills/` 下的測試 Skill 並依日期提交（用 `GIT_COMMITTER_DATE` 固定日期，讓每次結果相同），包含：說明開頭「（未驗證）」的 Skill、說明開頭「（未經使用者驗證）」的 Skill、只在操作步驟提到「未驗證」的 Skill、以 `description: >` 多行書寫的未驗證 Skill，以及在側分支提交後合併進主分支的未驗證 Skill；提供 `pass`／`fail <情境編號> <原因>` 函式累計結果。本任務起，tasks.md 開頭 Tests 行與 Notes「不建立這個檔案」的說明由 NFR-004 取代（NFR-004、G2）
  - **Must Read**
    - `convergence.md` → G2 — Why：剩餘工作要準備的測試資料種類，以及證據指出 `scripts/tests/` 不存在
    - `spec.md` → NFR-004 — Why：一個命令重跑、每次結果相同、不修改本 repo、失敗時指出情境
    - `spec.md` → 「Session 2026-12-03」 — Why：改用可重跑自動化驗收的使用者決定與理由
  - **Optional**
    - `research.md` → §3 — Why：準備側分支合併的提交歷史、需要確認預期日期時

- [X] T012 在 `scripts/tests/unverified-skills-test.sh` 逐一實作 US1 情境 1–9 的檢查：在測試 repo 執行複製過去的腳本，依各情境比對輸出的列、標示原文、日期、排序與退出狀態；情境 6 移除所有標示後執行，比對只輸出「沒有未驗證的 Skill」且退出狀態為 0；情境 8 把腳本複製到沒有 `.claude/skills` 的暫存目錄執行，比對錯誤訊息與退出狀態 1；情境 9 比對側分支 Skill 的日期是側分支提交日，不是合併日；每個情境失敗時以 `fail` 印出「US1 情境 N」與原因（US1 情境 1、US1 情境 2、US1 情境 3、US1 情境 4、US1 情境 5、US1 情境 6、US1 情境 7、US1 情境 8、US1 情境 9、NFR-004、G2）
  - **Must Read**
    - `convergence.md` → G2 — Why：剩餘工作要涵蓋的情境範圍
    - `spec.md` → US1 情境 1、US1 情境 2、US1 情境 3、US1 情境 4、US1 情境 5、US1 情境 6、US1 情境 7、US1 情境 8、US1 情境 9 — Why：每個情境的 Given／When／Then 就是要比對的預期結果
  - **Optional**
    - `research.md` → §5 — Why：比對輸出格式、需要確認欄位順序或「未提交」排序鍵時

- [X] T013 在 `scripts/tests/unverified-skills-test.sh` 逐一實作 US2 情境 1–4 的檢查：在測試 repo 修改一個已提交 Skill 的檔案不提交，比對該列有「有未提交修改」；新增一個從未提交的未驗證 Skill，比對日期為「未提交」且排在有日期的 Skill 之後；比對沒有修改的 Skill 那一列沒有加註；最後彙總：全部通過時印出通過數並 `exit 0`，任一情境失敗時印出失敗的情境清單並 `exit 1`（US2 情境 1、US2 情境 2、US2 情境 3、US2 情境 4、NFR-004、G2）
  - **Must Read**
    - `convergence.md` → G2 — Why：剩餘工作要求失敗時印出情境編號並回報失敗
    - `spec.md` → US2 情境 1、US2 情境 2、US2 情境 3、US2 情境 4 — Why：未提交修改加註、從未提交顯示與排序的預期結果
    - `spec.md` → NFR-004 — Why：全部通過回報成功、任一失敗回報失敗並指出情境

- [X] T014 驗證 `scripts/tests/unverified-skills-test.sh`：在本 repo 根目錄連續執行兩次，兩次輸出相同且退出狀態都是 0；執行前後 `git status --porcelain` 相同、`.git/index` 修改時間不變；再把 `scripts/unverified-skills.sh` 複製到暫存目錄、故意改壞排序後指向該複本執行一次，確認測試回報失敗並印出對應情境編號，驗證後刪除暫存目錄、不修改本 repo 的 `scripts/unverified-skills.sh`（NFR-004、NFR-001、G2）
  - **Must Read**
    - `convergence.md` → G2 — Why：剩餘工作要求不修改本 repo、失敗時指出情境
    - `spec.md` → NFR-004 — Why：每次結果相同、不修改本 repo 的驗收門檻
  - **Optional**
    - `spec.md` → NFR-001 — Why：需要確認唯讀的判斷方式時

**Checkpoint**: convergence.md 第 2 輪的附加任務完成，可以再執行 converge
