# Feature Specification: 未驗證 Skill 清單與最後修改日期

**Feature Branch**: `009-unverified-skill-list`

**Created**: 2026-12-03

**Status**: Draft

**Input**: User description: "在本 repo 的 `scripts/` 新增一個唯讀清單腳本，列出 SKILL.md `description` 開頭帶未驗證標示的 Skill 與每個 Skill 最後一次修改的日期。問題：本 repo 用 `description` 開頭的「（未驗證）」追蹤哪些 Skill 還要使用者實際驗證（使用者驗證通過後由 `user-verify-skill` 移除這個前綴）；目前要手動搜尋 39 個 Skill，全文搜尋「未驗證」會誤列只在內文提到這個詞的 `clarify-over-specs`、`ui-plan`、`user-verify-skill`，只比對「（未驗證）」又會漏列寫成「（未經使用者驗證）」的 `steve`，還要逐一執行 `git log` 查日期。採用方案：腳本風格與 `scripts/sync-skills.sh` 一致，只讀取 `.claude/skills/*/SKILL.md` 的 `description` 開頭判斷標示，以 git 取得每個 Skill 目錄最後一次 commit 的日期，輸出 Skill 名稱、標示原文與日期，Skill 有尚未 commit 的修改時加註；不修改任何檔案。不做：新增、移除或改寫未驗證標示；核對 README 表格；掃描 `.agents/skills/`（兩邊一致性由 `scripts/sync-skills.sh --check` 負責）；修改 `user-verify-skill` 或其他 Skill 的流程。成功指標：清單與人工檢查的未驗證 Skill 完全相同，誤列 0、漏列 0；每個列出的 Skill 都有最後修改日期；一個命令取代約 10 個手動命令；使用者實際用清單排定驗證順序或做繳交前檢查。"

## Clarifications

### Session 2026-12-03

- Q: 哪些寫法算未驗證標示？ (FR-001) → A: 「（未驗證）」與「（未經使用者驗證）」都算；使用者補充：「（未經使用者驗證）」只有 `steve` 使用，是因為它是唯一以人名命名的 Skill 而產生的例外，不預期出現其他寫法。
- Q: 有未驗證 Skill 時，命令要不要回報失敗？ (FR-005) → A: 只列清單；正常完成時一律回報執行成功，只有發生錯誤時才回報失敗。
- Q: 驗收情境要由 agent 每次手動測試，還是寫成可重跑的自動化驗收？ (NFR-004) → A: 寫成可重跑的自動化驗收；agent 手動測試的輸出有隨機性，目前無法消除。

## User Scenarios & Testing *(mandatory)*

### User Story 1 - 一次看到所有未驗證的 Skill 與停滯時間 (Priority: P1)

repo 擁有者執行一個命令，畫面列出所有還沒經過使用者實際驗證的 Skill，每個 Skill 附上標示原文與最後一次修改的日期，停滯最久的排在最前面，擁有者據此決定下一個要驗證哪個 Skill。

**Why this priority**: 這是本功能要解決的核心問題：不用手動搜尋與逐一查日期，就能拿到不漏列、不誤列的未驗證清單。

**Independent Test**: 準備一個含多個 Skill 的 repo，其中幾個 Skill 的說明開頭帶「（未驗證）」，一個帶「（未經使用者驗證）」，一個只在說明內文提到「未驗證」；執行命令，驗證清單只列出說明開頭帶標示的 Skill，每列都有標示原文與日期，並依日期由舊到新排列。

**Acceptance Scenarios**:

1. **Given** 本 repo 有 7 個 Skill 的說明開頭是「（未驗證）」，**When** 擁有者執行命令，**Then** 清單列出這 7 個 Skill，每列顯示 Skill 名稱與標示原文「（未驗證）」。
2. **Given** `steve` 的說明開頭是「（未經使用者驗證）」，**When** 擁有者執行命令，**Then** 清單列出 `steve`，標示原文顯示「（未經使用者驗證）」。
3. **Given** `clarify-over-specs` 只在操作步驟中提到「未驗證」，說明開頭沒有標示，**When** 擁有者執行命令，**Then** 清單不列出 `clarify-over-specs`。
4. **Given** `course-article` 最後一次修改提交於 2026-11-26，**When** 擁有者執行命令，**Then** `course-article` 那一列的最後修改日期顯示 `2026-11-26`。
5. **Given** 一個未驗證 Skill 最後修改於 2026-11-26，另一個最後修改於 2026-12-03，**When** 擁有者執行命令，**Then** 2026-11-26 的 Skill 排在 2026-12-03 的 Skill 前面。
6. **Given** 所有 Skill 的說明開頭都沒有未驗證標示，**When** 擁有者執行命令，**Then** 畫面顯示「沒有未驗證的 Skill」，命令回報執行成功。
7. **Given** 清單中有未驗證的 Skill，**When** 命令列完清單，**Then** 命令回報執行成功。
8. **Given** 擁有者在不是本 repo 的資料夾執行命令，**When** 命令找不到 Skill 資料夾或版本紀錄，**Then** 畫面顯示找不到的原因，命令回報失敗。
9. **Given** `idea-assess` 最後一次修改是在另一個分支提交、之後合併進來，**When** 擁有者執行命令，**Then** `idea-assess` 那一列的日期顯示那次修改的提交日期，而不是更早的日期。

**Functional Requirements**:

- **FR-001**: 系統必須 (MUST) 掃描本 repo 給 Claude Code 讀取的 Skill 資料夾（`.claude/skills/`），只列出說明（SKILL.md 的 `description`）開頭為「（未驗證）」或「（未經使用者驗證）」的 Skill；說明開頭以外的位置或操作步驟中出現「未驗證」時不得列入。
- **FR-002**: 系統必須 (MUST) 在每一列顯示 Skill 名稱、標示原文與最後修改日期；最後修改日期是該 Skill 資料夾內任一檔案在版本紀錄中最後一次提交的日期，格式為 `YYYY-MM-DD`，經由合併帶入的修改也必須算在內。
- **FR-003**: 系統必須 (MUST) 依最後修改日期由舊到新排列清單；日期相同時依 Skill 名稱的字母順序排列。
- **FR-004**: 系統必須 (MUST) 在沒有任何未驗證 Skill 時，顯示「沒有未驗證的 Skill」。
- **FR-005**: 系統必須 (MUST) 在正常列出清單（包含清單為空）時回報執行成功；只有找不到 Skill 資料夾、無法讀取版本紀錄等錯誤時，才回報失敗並顯示原因。

---

### User Story 2 - 知道哪些日期沒有反映最新修改 (Priority: P2)

擁有者正在修改某個未驗證 Skill，還沒有提交。執行命令時，清單在該 Skill 那一列加註「有未提交修改」，擁有者因此知道顯示的日期不是最新狀態，不會誤以為這個 Skill 已經停滯很久。

**Why this priority**: 日期是排定驗證順序的依據；正在修改的 Skill 若顯示舊日期，會被誤排到最前面。這個加註讓清單在修改中也能被信任，但沒有它仍能取得清單。實作前提：需要 User Story 1 列出未驗證 Skill 的能力；不影響本故事優先級。

**Independent Test**: 準備一個未驗證 Skill，修改它資料夾內的一個檔案但不提交；另準備一個全新、從未提交過的未驗證 Skill；執行命令，驗證第一個 Skill 那一列有「有未提交修改」加註，第二個 Skill 的日期欄顯示「未提交」。

**Acceptance Scenarios**:

1. **Given** `idea-shape` 已提交過，且它的資料夾內有一個檔案已修改但尚未提交，**When** 擁有者執行命令，**Then** `idea-shape` 那一列顯示最後一次提交的日期，並加註「有未提交修改」。
2. **Given** 一個新建的未驗證 Skill 從未提交過，**When** 擁有者執行命令，**Then** 該 Skill 列在清單中，日期欄顯示「未提交」。
3. **Given** 一個從未提交的未驗證 Skill 與一個最後修改於 2026-12-03 的未驗證 Skill，**When** 擁有者執行命令，**Then** 從未提交的 Skill 排在 2026-12-03 的 Skill 之後。
4. **Given** 一個未驗證 Skill 沒有任何未提交的修改，**When** 擁有者執行命令，**Then** 該 Skill 那一列沒有「有未提交修改」加註。

**Functional Requirements**:

- **FR-006**: 系統必須 (MUST) 在 Skill 資料夾內有已修改、新增或刪除但尚未提交的檔案時，在該 Skill 那一列加註「有未提交修改」。
- **FR-007**: 系統必須 (MUST) 在 Skill 資料夾從未提交過時，仍列出該 Skill，日期欄顯示「未提交」，並排在所有有日期的 Skill 之後。

---

### Edge Cases

- **說明內文提到「未驗證」**：Skill 只在說明中段或操作步驟中提到「未驗證」這個詞（例如描述驗證流程的 Skill），不列入清單（FR-001）。
- **說明分成多行書寫**：Skill 的說明分成多行時，系統以說明內容的第一個字元判斷開頭，結果與寫成一行相同（FR-001）。
- **Skill 資料夾中的說明文件不是 Skill**：Skill 資料夾最上層的導覽文件不屬於任何 Skill，不列入清單，也不造成錯誤。
- **Skill 從未提交**：新建立、還沒提交的未驗證 Skill 仍列出，日期顯示「未提交」並排在最後（FR-007）。
- **不在本 repo 執行**：找不到 Skill 資料夾或版本紀錄時，顯示原因並回報失敗，不顯示空清單（FR-005）。

## Requirements *(mandatory)*

> 使用者故事專屬的 FR／NFR 直接列在該故事底下；本節只放無法歸屬單一使用者故事，或明確跨越多個使用者故事的全域需求。

### Global Requirements

#### Non-Functional Requirements

- **NFR-001**: 執行命令必須 (MUST) 不修改、新增或刪除 repo 中的任何檔案；執行前後 repo 的變更狀態必須相同。
- **NFR-002**: 對本 repo 目前的 38 個 Skill，命令必須 (MUST) 在 5 秒內列完清單。
- **NFR-003**: 清單欄位名稱、提示與錯誤訊息必須 (MUST) 使用臺灣繁體中文；Skill 名稱與標示原文保留原文。
- **NFR-004**: US1 情境 1–9 與 US2 情境 1–4 必須 (MUST) 能以一個命令自動重跑：每次結果相同，不修改本 repo 的任何檔案，全部通過時回報成功，任一情境未通過時回報失敗並指出是哪一個情境。

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 對本 repo 目前的 Skill 執行命令，清單與人工檢查的未驗證 Skill 完全相同，誤列 0 個、漏列 0 個（目前應為 8 個）。
- **SC-002**: 擁有者以 1 個命令取得完整清單，取代原本約 10 個手動命令，並在 5 秒內看到結果。
- **SC-003**: 清單中 100% 的 Skill 都有最後修改日期，或明確標示「未提交」。

## Out of Scope

- **新增、移除或改寫未驗證標示**（使用者決定）：命令只讀取標示，不修改任何 Skill 的說明；移除標示仍由 `user-verify-skill` 負責。
- **核對 README 表格**（使用者決定）：不比對 README 中 Skill 表格的「（未驗證）」與 Skill 說明是否一致。
- **掃描另一份 Skill 資料夾**（使用者決定）：不掃描給其他 agent 讀取的那一份 Skill 資料夾，兩邊一致性由既有的同步檢查負責。
- **修改其他 Skill 的流程**（使用者決定）：不修改 `user-verify-skill` 或其他 Skill。
- **有未驗證 Skill 時回報失敗的守門模式**（使用者決定）：不提供讓繳交前檢查或自動檢查因未驗證 Skill 而失敗的模式。
- **其他輸出格式**（推定）：不提供表格以外的格式，例如給程式讀取的結構化格式。

## Assumptions

- **單人在本機 repo 使用**：預設由 repo 擁有者在本機的 repo 根目錄或其子資料夾執行命令。
- **標示寫法只有兩種**：依使用者補充，「（未經使用者驗證）」只有 `steve` 使用，預設之後不會出現第三種寫法。
- **本 repo 的版本紀錄**（依賴）：最後修改日期與未提交修改都取自本 repo 的版本紀錄，本功能只讀取每個 Skill 資料夾的提交日期與目前的變更狀態。
- **兩份 Skill 資料夾內容相同**（依賴）：本功能只掃描給 Claude Code 讀取的那一份，依賴既有的同步檢查確保另一份內容相同。
- **最後修改日期採提交日期、包含合併帶入的修改**（推定）：見 FR-002。
- **日期由舊到新、同日依名稱排序**（推定）：見 FR-003。
- **未提交的 Skill 日期顯示「未提交」並排在最後**（推定）：見 FR-007。
- **38 個 Skill 在 5 秒內列完**（推定）：見 NFR-002、SC-002。
- **訊息使用臺灣繁體中文**（推定）：見 NFR-003。
