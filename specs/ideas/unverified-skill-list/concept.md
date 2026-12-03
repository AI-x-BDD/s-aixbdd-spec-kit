# 方案構想：列出標示「（未驗證）」的 Skill 與最後修改日期的指令

- **Slug**：unverified-skill-list
- **建立日期**：2026-12-03

## 方案

### 方案 A — 先統一標示寫法，再用文件記錄查詢命令

- **概述**：把 `steve` 的「（未經使用者驗證）」改成「（未驗證）」，然後在 `docs/` 或 README 記錄一段可複製的 `grep` 加 `git log` 命令。不新增腳本檔案。
- **投入規模**：small
- **取捨**：維護成本最低，也解決寫法變體造成的漏列；但每次仍要複製貼上命令，命令放在文件中容易過時，也沒有方法在標示寫法再次分歧時提醒使用者。
- **範圍失控風險**：修改 `steve` 的 description 要經 `skill-form-description` 並同步兩邊；`steve` 的標示措辭可能是刻意區分「子代理已驗收、使用者未驗證」。

### 方案 B — 在 `scripts/` 新增唯讀清單腳本

- **概述**：新增一個和 `sync-skills.sh` 同樣風格的腳本（例如 `scripts/unverified-skills.sh`）。腳本只讀取 `.claude/skills/*/SKILL.md` 的 `description` 欄位，以開頭是否為「（未…驗證）」括號標示判斷，並對每個 Skill 目錄執行 `git log -1 --full-history --format=%cs`，輸出「Skill 名稱、標示原文、最後修改日期」表格；Skill 有尚未 commit 的修改時加註。不修改任何檔案。
- **投入規模**：small
- **取捨**：一個命令就得到清單，判斷條件寫在程式中，與 `user-verify-skill` 的「`description` 開頭」條件一致，可以排除內文提到「未驗證」的誤判；代價是 repo 多一個要維護的腳本，標示慣例改變時要一起改。
- **範圍失控風險**：要不要同時掃 `.agents/skills/`（兩邊應一致，`sync-skills.sh --check` 已負責）；是否擴充成核對 README 表格、輸出 JSON、依日期排序等選項。

### 方案 C — 做成 Skill，並核對 README 與 description

- **概述**：新增一個 Skill（或在 `user-verify-skill` 加一個模式），由 agent 列出未驗證 Skill、最後修改日期，並比對 README 表格的「（未驗證）」與 `description` 是否一致，提出修正建議。
- **投入規模**：medium
- **取捨**：可以涵蓋 README 與 description 不一致的問題，也能在對話中直接建議下一個要驗證的 Skill；但要走 `skill-engineering` 完整流程與驗收，新 Skill 本身也會是「（未驗證）」，而且單純的列表工作由 agent 執行比腳本慢、結果可能不一致。
- **範圍失控風險**：逐步擴充成 Skill 品質稽核或驗證排程；與 `user-verify-skill` 的職責重疊。

## 推薦

建議方案 B。理由：`problem.md` 的目標是「不漏列、不誤列」「每個 Skill 都有最後修改日期」，並且判斷條件與 `user-verify-skill` 一致。方案 B 用固定程式邏輯限定在 `description` 開頭判斷，可以直接排除 `clarify-over-specs`、`ui-plan`、`user-verify-skill` 的誤判，並涵蓋 `steve` 的寫法變體，一個命令取代約 10 個手動命令。方案 A 不能把判斷條件固定下來；方案 C 投入較大，且列表是確定性工作，不需要 agent 判斷。研究沒有找到可直接採用的現成產品：Agent Skills 規格沒有驗證狀態欄位，「（未驗證）」是本專案的慣例。方案 A 的「統一 `steve` 寫法」可以另外處理，與方案 B 不衝突。

## 不在範圍內（方案 B）

- 新增、移除或改寫任何 Skill 的未驗證標示。
- 核對 README 表格與 `description` 是否一致。
- 掃描 `.agents/skills/`（兩邊一致性由 `scripts/sync-skills.sh --check` 負責）。
- 修改 `user-verify-skill` 或其他 Skill 的流程。

## 待驗證的假設

- 未驗證標示一律放在 `description` 開頭，以「（」開頭、「）」結尾並含「未」與「驗證」；目前 9 個 Skill 符合，其他寫法未來不會出現。
- 以整個 Skill 目錄的最後一次 commit 日期代表「最後修改日期」，符合使用者的期望。
- `git log -1 --full-history -- <目錄>` 在本 repo 的 merge 歷史上能取得正確的最後修改 commit；目前未加 `--full-history` 的實測結果已與預期一致。
- 使用者會定期或在繳交前執行這個命令，值得新增一個腳本。
