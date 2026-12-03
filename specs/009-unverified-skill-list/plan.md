# Implementation Plan: 未驗證 Skill 清單與最後修改日期

**Branch**: `009-unverified-skill-list` | **Date**: 2026-12-03 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/009-unverified-skill-list/spec.md`

## Project Structure

### Documentation (this feature)

```text
specs/009-unverified-skill-list/
├── spec.md                  # 未驗證 Skill 清單的功能需求規格
├── research.md              # 技術研究與選型決策紀錄
├── techstack.md             # 採用與不引入的技術堆疊總覽
├── plan.md                  # 本系統分析規劃文件
└── checklists/
    └── requirements.md      # 規格品質清單
```

### Source Code (repository root)

```text
scripts/
├── sync-skills.sh                    # 既有：同步兩邊 Skill 的腳本，本次不修改，作為風格參考
├── unverified-skills.sh              # 本次新增：列出未驗證 Skill、最後修改日期與未提交修改的唯讀 Bash 腳本
└── tests/
    └── unverified-skills-test.sh     # 本次新增：在暫存 Git repo 建立驗收情境並執行腳本比對輸出的 Bash 驗收腳本
```

**Structure Decision**: 採用**單一命令列腳本**結構，只在既有的 `scripts/` 新增 `unverified-skills.sh`。依 research §1，腳本以 Bash 撰寫、風格與 `scripts/sync-skills.sh` 一致，不新增套件；依 research §3、§4，日期與未提交狀態都由 Git 命令取得，依 research §2 以 `awk` 讀取 SKILL.md 的 frontmatter，所以不需要前端、後端或資料庫目錄。驗收腳本放在 `scripts/tests/`，同樣只用 Bash 與 Git，在 `mktemp -d` 建立的暫存 repo 中準備 Skill 與提交歷史，避免讀寫本 repo。

## 分析流程規劃

### 系統介面盤點

本次需求涉及 3 種技術端點：命令列、檔案系統、Git，共盤出 4 個介面。

| 編號 | 介面 | 端點類型 | 需求依據 |
| --- | --- | --- | --- |
| C1 | 未驗證 Skill 清單命令 | 命令列（使用者 → `scripts/unverified-skills.sh`） | US1 情境 1–9；FR-001 只列出說明開頭帶兩種標示的 Skill；FR-002 每列顯示名稱、標示原文與日期；FR-003 日期由舊到新、同日依名稱排序；FR-004 清單為空時顯示「沒有未驗證的 Skill」；FR-005 正常完成回報成功、錯誤時回報失敗並顯示原因；US2 情境 1–4；FR-006 有未提交修改時加註；FR-007 從未提交時顯示「未提交」並排在最後；NFR-001 不修改任何檔案；NFR-002 5 秒內列完；NFR-003 訊息使用臺灣繁體中文；SC-001 誤列 0、漏列 0；SC-002 1 個命令取得清單；SC-003 每個 Skill 都有日期或「未提交」；Edge Cases 不在本 repo 執行 |
| S1 | Skill 說明讀取 | 檔案系統（`scripts/unverified-skills.sh` → `.claude/skills/*/SKILL.md`） | US1 情境 1–3；FR-001 只讀說明開頭判斷標示；Edge Cases 說明內文提到「未驗證」、說明分成多行書寫、Skill 資料夾中的說明文件不是 Skill |
| G1 | Skill 資料夾最後提交日期查詢 | Git（`scripts/unverified-skills.sh` → Git） | US1 情境 4、9；FR-002 以版本紀錄的最後一次提交日期為準、包含合併帶入的修改；US2 情境 2；FR-007 從未提交時沒有日期；Edge Cases Skill 從未提交 |
| G2 | Skill 資料夾未提交變更查詢 | Git（`scripts/unverified-skills.sh` → Git） | US2 情境 1、4；FR-006 已修改、新增或刪除但尚未提交的檔案要加註；NFR-001 查詢時不寫入任何檔案；NFR-002 整體 5 秒內完成 |

### 分析流程安排

本次規劃 2 個 Wave。

**Wave 1：檔案系統、Git（2 個 Sub-agent 平行分析）**

- 涵蓋介面：S1；G1、G2
- 排序理由：命令列輸出的標示原文、日期與未提交加註，都來自檔案系統與 Git 查詢的結果，所以這兩種端點先分析；讀取 SKILL.md 說明只依 frontmatter 格式，查詢提交日期與未提交狀態只依 Git 命令的行為，兩者彼此沒有依賴，所以平行進行。

**Wave 2：命令列**

- 涵蓋介面：C1
- 依賴：命令列依 Wave 1 S1 讀出的說明開頭判斷要列出的 Skill，依 G1 的日期或「從未提交」結果決定日期欄與排序，依 G2 的未提交 Skill 集合決定備註欄。
- 排序理由：命令列的欄位、排序與錯誤處理都要以 Wave 1 的查詢結果為準，必須排在 Wave 1 之後。
