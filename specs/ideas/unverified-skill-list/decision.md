# 判定：列出標示「（未驗證）」的 Skill 與最後修改日期的指令

- **Slug**：unverified-skill-list
- **建立日期**：2026-12-03
- **結論**：go
- **推薦方案**：B — 在 `scripts/` 新增唯讀清單腳本
- **整體證據信心**：medium

## 評分表

| 準則 | 評級 | 理由 |
| ---- | ---- | ---- |
| 問題成立度 | adequate | `research.md` 以專案檔案確認 9 個 Skill 的 `description` 帶未驗證標示，全文搜尋會誤列 `clarify-over-specs`、`ui-plan`、`user-verify-skill`，只比對「（未驗證）」會漏列 `steve`，手動查詢確實容易出錯；但使用者為什麼需要清單是 `ASSUMPTION`。 |
| 證據強度 | adequate | 標示位置、誤判與 git 日期都來自專案檔案與本次實測（high）；`%cs` 與 Agent Skills 欄位來自已抓取的官方文件（high）；`--full-history` 只來自抓取工具的摘要（medium）；使用需求與頻率是 `ASSUMPTION`。 |
| 價值與不做的代價 | weak | `problem.md` 的不做的代價：手動 `grep` 加 `git log` 仍可得到清單，只多花幾分鐘；`research.md` 反對證據指出只有 9 個 Skill，節省時間有限。價值主要是避免漏列與誤列。 |
| 可行性與投入規模 | strong | `concept.md` 方案 B 為 small：一個唯讀腳本，沿用 `scripts/sync-skills.sh` 的形式，所需命令已在研究中實測可用。 |
| 策略契合度 | adequate | 支援 `CLAUDE.md`「未經學員實際驗證的 skill 要標明」的規則，判斷條件與 `user-verify-skill` 移除前綴的條件一致；不在 `CLAUDE.md` 列出的 Steve 主線目標內。 |
| 風險掌握度 | adequate | `concept.md` 把 README 核對、`.agents/skills/` 掃描與修改標示列為不在範圍內；標示寫法改變、日期基準與 merge 歷史列為待驗證的假設，尚未驗證。 |

## 判定理由

結論為 go。沒有符合 kill 的條件：問題成立度是 adequate，反對證據只顯示價值有限、沒有顯示構想無法達成目標，可行性是 strong。問題成立度與證據強度都是 adequate，`concept.md` 有推薦方案 B，而且待確認問題（標示變體、日期基準、用途）只影響規格細節，不會改變結論，因此沒有阻擋問題。價值與不做的代價評為 weak，表示這是小工具，不值得投入超過 small 的規模；若規格階段範圍擴大（例如加入 README 核對或改成 Skill），應重新評估。整體證據信心為 medium：主要發現多為專案檔案與官方文件（high），但使用需求是 `ASSUMPTION`，`--full-history` 的依據只有 medium。

## 交接給 `s-specify`

- **問題**：本 repo 用 SKILL.md `description` 開頭的未驗證標示追蹤哪些 Skill 還要使用者實際驗證；目前要手動搜尋 39 個 Skill、分辨真正的標示與內文提到「未驗證」的誤判，再逐一查最後修改日期，標示寫法也不一致，容易漏列或誤列。
- **採用方案**：方案 B — 在 `scripts/` 新增唯讀清單腳本，只讀取 `.claude/skills/*/SKILL.md` 的 `description` 開頭判斷未驗證標示，以 git 取得每個 Skill 目錄的最後 commit 日期，輸出 Skill 名稱、標示原文與日期，有尚未 commit 的修改時加註。
- **範圍**：在範圍內：掃描 `.claude/skills/`、判斷 `description` 開頭的未驗證標示（含「（未經使用者驗證）」等變體）、輸出最後修改日期、標註尚未 commit 的修改、不修改任何檔案。不在範圍內：新增、移除或改寫未驗證標示；核對 README 表格；掃描 `.agents/skills/`；修改 `user-verify-skill` 或其他 Skill 的流程。
- **成功指標**：清單與人工檢查的未驗證 Skill 完全相同，誤列 0、漏列 0；每個列出的 Skill 都有最後修改日期；一個命令取代約 10 個手動命令；使用者實際用清單排定驗證順序或做繳交前檢查。
- **帶到規格的待確認問題**：清單的用途與使用頻率；「（未經使用者驗證）」等變體是否算未驗證，或要先統一寫法；「最後修改」以整個 Skill 目錄還是只以 SKILL.md 為準，是否包含尚未 commit 的修改；輸出格式（純文字表格、Markdown 或 JSON）與排序方式；以 committer date 還是 author date 為準；是否要加 `--full-history` 處理 merge 歷史。

```text
讀取 `.agents/skills/s-specify/SKILL.md` 並依其 SOP 執行。功能描述：在本 repo 的 `scripts/` 新增一個唯讀清單腳本，列出 SKILL.md `description` 開頭帶未驗證標示的 Skill 與每個 Skill 最後一次修改的日期。問題：本 repo 用 `description` 開頭的「（未驗證）」追蹤哪些 Skill 還要使用者實際驗證（使用者驗證通過後由 `user-verify-skill` 移除這個前綴）；目前要手動搜尋 39 個 Skill，全文搜尋「未驗證」會誤列只在內文提到這個詞的 `clarify-over-specs`、`ui-plan`、`user-verify-skill`，只比對「（未驗證）」又會漏列寫成「（未經使用者驗證）」的 `steve`，還要逐一執行 `git log` 查日期。採用方案：腳本風格與 `scripts/sync-skills.sh` 一致，只讀取 `.claude/skills/*/SKILL.md` 的 `description` 開頭判斷標示，以 git 取得每個 Skill 目錄最後一次 commit 的日期，輸出 Skill 名稱、標示原文與日期，Skill 有尚未 commit 的修改時加註；不修改任何檔案。不做：新增、移除或改寫未驗證標示；核對 README 表格；掃描 `.agents/skills/`（兩邊一致性由 `scripts/sync-skills.sh --check` 負責）；修改 `user-verify-skill` 或其他 Skill 的流程。成功指標：清單與人工檢查的未驗證 Skill 完全相同，誤列 0、漏列 0；每個列出的 Skill 都有最後修改日期；一個命令取代約 10 個手動命令；使用者實際用清單排定驗證順序或做繳交前檢查。待確認：清單的用途與使用頻率；「（未經使用者驗證）」等變體是否算未驗證，或要先統一寫法；「最後修改」以整個 Skill 目錄還是只以 SKILL.md 為準，是否包含尚未 commit 的修改；輸出格式（純文字表格、Markdown 或 JSON）與排序方式；以 committer date 還是 author date 為準；是否要加 `--full-history` 處理 merge 歷史。
```
