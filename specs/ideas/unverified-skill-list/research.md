# 證據研究：列出標示「（未驗證）」的 Skill 與最後修改日期的指令

- **Slug**：unverified-skill-list
- **建立日期**：2026-12-03

本構想是 repo 內部的小工具，主要證據來自本 repo 的檔案與 git 歷史；git 與 Agent Skills 規格有官方文件可查。沒有搜尋市場或第三方產品，因為構想只服務本 repo。讀取的專案檔案：`specs/ideas/unverified-skill-list/intake.md`、`.agents/constitution/shared.md`、`.agents/constitution/skills/data-plan/data-model.md`、`.agents/constitution/skills/api-plan/openapi.md`（只確認存在，內容與本構想無關）、`.claude/skills/*/SKILL.md`、`.agents/skills/*/SKILL.md`、`.claude/skills/user-verify-skill/SKILL.md`、`README.md`、`scripts/sync-skills.sh`、`CLAUDE.md`。

## 使用者與需求

- 本 repo 有 39 個 Skill（`.claude/skills/` 與 `.agents/skills/` 各 39 個目錄項目），其中 9 個 Skill 的 `description` 以未驗證標示開頭：`idea-assess`、`idea-intake`、`idea-research`、`idea-define`、`idea-shape`、`idea-decide`、`course-article` 用「（未驗證）」，`steve` 用「（未經使用者驗證）」。 — [來源：`.claude/skills/*/SKILL.md` 第 3 行]（信心：high）
- 專案規則要求未經學員實際驗證的 Skill 要在說明中標明「未驗證」；`user-verify-skill` 在使用者驗證通過後移除 `description` 開頭的「（未驗證）」。所以這個標示是專案追蹤「哪些 Skill 還要使用者驗證」的主要記號。 — [來源：`CLAUDE.md`「skills 就是產出」、`.claude/skills/user-verify-skill/SKILL.md` 第 4、55、63 行]（信心：high）
- 使用者為什麼需要這份清單（例如排驗證順序、繳交前檢查），構想原文沒有說明。 — [來源：ASSUMPTION，依 `intake.md` 觸發原因欄位]（信心：low）

## 先例

- `user-verify-skill` 已經用「`description` 以「（未驗證）」開頭」當作判斷條件，可以沿用同一條判斷，讓清單和移除標示的流程一致。 — 判斷位置應限定在 `description` 開頭，不是全文搜尋。 — [來源：`.claude/skills/user-verify-skill/SKILL.md` 第 55、63 行]（信心：high）
- `scripts/sync-skills.sh` 是 bash 腳本，有 `--check` 等子命令並列出兩邊 Skill；新指令可以用同樣形式放在 `scripts/`。 — 專案已有放 repo 工具腳本的位置與寫法。 — [來源：`scripts/sync-skills.sh` 第 1–30 行]（信心：high）
- 根目錄 `README.md` 的 Skill 表格已在部分列尾寫「（未驗證）」，是人工維護的第二份標示。 — 清單可以用來核對 README 與 `description` 是否一致，但兩者可能不同步。 — [來源：`README.md` 第 34–39 行]（信心：high）

## 市場與現況

- Agent Skills 規格的 frontmatter 只有 `name`、`description`、`license`、`compatibility`、`metadata`、`allowed-tools`，沒有驗證狀態或版本欄位；自訂屬性要放在 `metadata`（字串對字串）。 — [來源：https://agentskills.io/specification]（信心：high）
- 因此沒有通用工具會讀取「驗證狀態」；本 repo 用 `description` 前綴表示，是專案自己的慣例。 — [來源：ASSUMPTION，依上一條推論]（信心：medium）
- 現在的替代做法：手動執行 `grep` 搜尋 SKILL.md，再逐一執行 `git log`。本次研究就是這樣做出上列清單。 — [來源：本次對話執行的 `grep` 與 `git log` 命令]（信心：high）

## 資料與限制

- 全文搜尋「未驗證」會誤判：`clarify-over-specs`、`ui-plan`、`user-verify-skill` 只在 SOP 內文或說明提到「未驗證」這個詞，不是未驗證的 Skill；`course-article` 內文另有「引句未驗證」。 — [來源：`.claude/skills/clarify-over-specs/SKILL.md` 第 27、38 行、`.claude/skills/ui-plan/SKILL.md` 第 47 行、`.claude/skills/course-article/SKILL.md` 第 34 行]（信心：high）
- 標示寫法不一致：`steve` 用「（未經使用者驗證）」，只比對「（未驗證）」會漏掉它。 — [來源：`.claude/skills/steve/SKILL.md` 第 3 行]（信心：high）
- `git log -1 --format=%cs -- <路徑>` 可取得最後一次修改該路徑的 commit 日期（`%cs` 是 committer date，`YYYY-MM-DD`；`%as` 是 author date）。本次實測 9 個 Skill，目錄與 SKILL.md 的日期相同，`.claude/` 與 `.agents/` 也相同：idea-* 6 個是 2026-12-03，`course-article` 與 `steve` 是 2026-11-26。 — [來源：https://git-scm.com/docs/pretty-formats 、本次對話執行的 `git log`]（信心：high）
- 依路徑查 `git log` 時，預設的歷史簡化在 merge 時只沿 TREESAME 的父節點走，可能略過部分 commit；要取得字面上最後一次修改，可加 `--full-history`。這段只來自抓取工具對頁面後半的摘要，不是原文。 — [來源：https://git-scm.com/docs/git-log]（信心：medium）
- git 日期不包含尚未 commit 的修改；檔案系統的修改時間在 `git clone` 或同步腳本複製後會被改寫，不代表內容修改日期。 — [來源：ASSUMPTION，依 git 只記錄 commit 與 `sync-skills.sh` 實體複製檔案推論]（信心：medium）
- 「最後修改」以 SKILL.md 還是整個 Skill 目錄（含 rules、templates）為準，結果可能不同；目前 9 個 Skill 兩者相同，之後只改 rules 時會分歧。 — [來源：ASSUMPTION，依本次實測與 Skill 目錄結構推論]（信心：medium）

## 反對這個構想的證據

- 需求規模很小：目前只有 9 個未驗證 Skill，一行 `grep` 加 `git log` 就能列出，新指令節省的時間有限。 — [來源：本次對話執行的 `grep` 與 `git log`]
- 未驗證標示已有兩份（`description` 前綴與 README 表格），新指令若沒有說清楚以哪份為準，會增加第三個要維護的來源。 — [來源：`README.md` 第 34–39 行、`.claude/skills/user-verify-skill/SKILL.md`]
- 標示寫法不一致（`steve`）表示問題可能在標示慣例本身，先統一寫法可能比加工具更有效。 — [來源：`.claude/skills/steve/SKILL.md` 第 3 行]
- 新增 `scripts/` 檔案是 repo 的長期維護成本；構想沒有說明使用頻率。 — [來源：ASSUMPTION，依 `intake.md` 沒有觸發原因]

## 缺口與待確認問題

- [NEEDS CLARIFICATION: 使用者要這份清單做什麼？例如排驗證順序、繳交前守門，或定期檢查]
- [NEEDS CLARIFICATION: 「（未經使用者驗證）」等變體是否算未驗證？還是要先把 `steve` 的寫法統一成「（未驗證）」]
- [NEEDS CLARIFICATION: 「最後修改」以整個 Skill 目錄還是只以 SKILL.md 為準？是否要提示尚未 commit 的修改]
- [NEEDS CLARIFICATION: 指令形式：`scripts/` 下的 shell 腳本、Python 腳本，還是 Skill／slash command]
- [NEEDS CLARIFICATION: 是否要同時核對 README 表格的「（未驗證）」與 `description` 前綴是否一致]

## 來源

| 網址 | host | 抓取結果 | 性質 |
| ---- | ---- | -------- | ---- |
| https://git-scm.com/docs/pretty-formats | git-scm.com | 已抓取 | 官方文件 |
| https://git-scm.com/docs/git-log | git-scm.com | 已抓取 | 官方文件 |
| https://agentskills.io/specification | agentskills.io | 已抓取 | 官方規格 |
