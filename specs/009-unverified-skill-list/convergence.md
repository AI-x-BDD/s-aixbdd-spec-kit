# 收斂評估：未驗證 Skill 清單與最後修改日期

- **spec 目錄**：`specs/009-unverified-skill-list/`
- **程式目錄**：`scripts/`
- **輪次**：3

## 第 1 輪

- **日期**：2026-12-03
- **評估狀態**：HEAD `9ab5873`；工作目錄有未 commit 的變更（`scripts/unverified-skills.sh` 與本 spec 目錄都尚未提交）
- **結果**：有缺口（附加任務 0、上游缺口 1、不處理 0）

### 檢查範圍

| 項目 | 數量 | 說明 |
|---|---|---|
| 功能需求 | 7 | FR-001～FR-007 都有對應程式 |
| 非功能需求 | 3 | NFR-001～NFR-003 都有對應程式 |
| 成功標準 | 3 | SC-001～SC-003；沒有排除 |
| User Story 情境 | 13 | US1 情境 1–9、US2 情境 1–4 |
| Edge Cases | 5 | 都有對應程式 |
| 系統介面 | 4 | C1、S1、G1、G2 |
| 技術決定 | 5 | research §1–§5 |
| 憲法規則 | 1 | `.agents/constitution/shared.md` Rule 1（只適用文件，程式不受約束）；略過不存在的 `.agents/constitution/skills/implement/code.md` |
| 任務 | 10 | T001–T010；勾選不算證據，逐一對照程式 |
| 待確認 | 0 | `tasks.md` Notes 沒有待確認項目 |

### 程式範圍

- 命令列（C1、S1、G1、G2）：`scripts/unverified-skills.sh`
- 不存在：`scripts/tests/unverified-skills-test.sh`（`plan.md` Source Code 列出）
- 搜尋關鍵字：`read_description`（S1）、`unverified_label`（C1）、`last_commit_date`（G1）、`dirty_skills`（G2）、`GIT_OPTIONAL_LOCKS`（C1）；`git grep` 只命中 `scripts/unverified-skills.sh`，沒有新增程式範圍

### 缺口

| ID | 缺口類型 | 嚴重度 | 來源 | 證據 | 剩餘工作 | 處理 |
|---|---|---|---|---|---|---|
| G1 | 矛盾 | LOW | `plan.md` Project Structure；`tasks.md` Notes | `specs/009-unverified-skill-list/plan.md:28` 列出 `scripts/tests/unverified-skills-test.sh`；`specs/009-unverified-skill-list/tasks.md:238` 說明 spec 沒有要求自動化測試、不建立這個檔案；`scripts/tests/` 不存在 | 決定是否需要自動化驗收腳本：不需要時從 `plan.md` 的 Source Code 移除該檔；需要時先在 spec 加入測試要求，再重產任務 | 上游缺口：system-analysis |

### 下一步

1. 上游缺口 G1：執行 `system-analysis`，更新 `plan.md` 的 Source Code（是否保留 `scripts/tests/unverified-skills-test.sh`），完成後再執行 `converge`。
2. 沒有附加任務，不執行 `tasks` 附加模式。

## 第 2 輪

- **日期**：2026-12-03
- **評估狀態**：HEAD `9ab5873`；工作目錄有未 commit 的變更（`scripts/unverified-skills.sh` 與本 spec 目錄都尚未提交；spec.md 新增 NFR-004 與一筆 Clarifications）
- **結果**：有缺口（附加任務 1、上游缺口 0、不處理 0）

### 檢查範圍

| 項目 | 數量 | 說明 |
|---|---|---|
| 功能需求 | 7 | FR-001～FR-007，和第 1 輪相同，都有對應程式 |
| 非功能需求 | 4 | NFR-001～NFR-003 有對應程式；新增的 NFR-004 沒有對應程式 |
| 成功標準 | 3 | SC-001～SC-003；沒有排除 |
| User Story 情境 | 13 | US1 情境 1–9、US2 情境 1–4 |
| Edge Cases | 5 | 都有對應程式 |
| 系統介面 | 4 | C1、S1、G1、G2 |
| 技術決定 | 5 | research §1–§5 |
| 憲法規則 | 1 | `.agents/constitution/shared.md` Rule 1；略過不存在的 `.agents/constitution/skills/implement/code.md` |
| 任務 | 10 | T001–T010，和第 1 輪相同 |
| 待確認 | 0 | `tasks.md` Notes 沒有待確認項目 |
| 前一輪缺口 | 1 | 第 1 輪 G1 尚未解決，依 NFR-004 重新判定為 G2 |

### 程式範圍

- 和第 1 輪相同：`scripts/unverified-skills.sh`；`scripts/tests/unverified-skills-test.sh` 仍不存在。

### 缺口

| ID | 缺口類型 | 嚴重度 | 來源 | 證據 | 剩餘工作 | 處理 |
|---|---|---|---|---|---|---|
| G2 | 缺少 | HIGH | NFR-004；Clarifications「驗收情境要由 agent 每次手動測試，還是寫成可重跑的自動化驗收？」；`plan.md` Project Structure；第 1 輪 G1 | `specs/009-unverified-skill-list/spec.md:92` 要求 US1 情境 1–9 與 US2 情境 1–4 能以一個命令自動重跑；`specs/009-unverified-skill-list/plan.md:28` 列出 `scripts/tests/unverified-skills-test.sh`；`scripts/tests/` 不存在 | 新增 `scripts/tests/unverified-skills-test.sh`：在 `mktemp -d` 建立暫存 Git repo，準備 Skill 與提交歷史（含側分支合併、未提交修改、從未提交、多行說明、內文提到「未驗證」），逐一執行 US1 情境 1–9 與 US2 情境 1–4 並比對輸出與退出狀態，任一情境失敗時印出情境編號並回報失敗；不修改本 repo。`tasks.md` 的 Tests 行與 Notes 仍寫 spec 沒有要求測試，附加任務時一併說明已由 NFR-004 取代 | 附加任務 |

### 下一步

1. 附加任務 G2：執行 `tasks` 附加模式，把 G2 寫成檔尾的 Convergence Phase。
2. 執行 `implement`，只跑新 Phase。
3. 再執行 `converge`。

## 第 3 輪

- **日期**：2026-12-03
- **評估狀態**：HEAD `9ab5873`；工作目錄有未 commit 的變更（`scripts/unverified-skills.sh`、`scripts/tests/unverified-skills-test.sh` 與本 spec 目錄都尚未提交）
- **結果**：已收斂（附加任務 0、上游缺口 0、不處理 0）

### 檢查範圍

| 項目 | 數量 | 說明 |
|---|---|---|
| 功能需求 | 7 | FR-001～FR-007，和第 2 輪相同，都有對應程式 |
| 非功能需求 | 4 | NFR-001～NFR-004 都有對應程式 |
| 成功標準 | 3 | SC-001～SC-003；沒有排除 |
| User Story 情境 | 13 | US1 情境 1–9、US2 情境 1–4，各有對應的自動化檢查 |
| Edge Cases | 5 | 都有對應程式 |
| 系統介面 | 4 | C1、S1、G1、G2 |
| 技術決定 | 5 | research §1–§5 |
| 憲法規則 | 1 | `.agents/constitution/shared.md` Rule 1；略過不存在的 `.agents/constitution/skills/implement/code.md` |
| 任務 | 14 | T001–T014；T011–T014 為第 2 輪附加任務 |
| 待確認 | 0 | `tasks.md` Notes 沒有待確認項目 |
| 前一輪缺口 | 1 | 第 2 輪 G2 已解決 |

### 程式範圍

- 命令列（C1、S1、G1、G2）：`scripts/unverified-skills.sh`（和第 2 輪相同）
- 自動化驗收：`scripts/tests/unverified-skills-test.sh`（本輪新增）
- 搜尋關鍵字：`read_description`（S1）、`unverified_label`（C1）、`last_commit_date`（G1）、`dirty_skills`（G2）、`GIT_OPTIONAL_LOCKS`（C1）、`UNVERIFIED_SKILLS_SCRIPT`（C1）；`git grep` 命中上列兩個檔案，沒有其他檔案

### 前一輪缺口的重新確認

- 第 2 輪 G2：已解決。`scripts/tests/unverified-skills-test.sh:25-26` 以 `mktemp -d` 建立暫存目錄並以 `trap` 刪除；`:48` 以 `GIT_COMMITTER_DATE` 固定提交日期；`:131-252` 逐一檢查 US1 情境 1–9 與 US2 情境 1–4，失敗時以情境編號呼叫 `fail`；`:258-263` 全部通過 `exit 0`、否則 `exit 1`。本輪在本 repo 執行，輸出「全部通過：13 個情境」，執行前後 `git status --short` 相同。`tasks.md` 開頭 Tests 行與 Notes 的「不建立這個檔案」已由 T011 的描述註明由 NFR-004 取代，不另列缺口。

### 缺口

| ID | 缺口類型 | 嚴重度 | 來源 | 證據 | 剩餘工作 | 處理 |
|---|---|---|---|---|---|---|

### 下一步

1. 已收斂，不需要再執行 `converge`。
2. 沒有附加任務，不執行 `tasks` 附加模式。
