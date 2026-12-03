# 問題定義：列出標示「（未驗證）」的 Skill 與最後修改日期的指令

- **Slug**：unverified-skill-list
- **建立日期**：2026-12-03

## 問題陳述

本 repo 用 SKILL.md `description` 開頭的未驗證標示，追蹤哪些 Skill 還要使用者實際驗證。目前要知道「哪些 Skill 還沒驗證、各自多久沒動」，使用者必須自己搜尋 39 個 Skill、分辨真正的標示與內文提到「未驗證」的誤判，再逐一查最後修改日期。標示寫法也不一致（「（未驗證）」與「（未經使用者驗證）」），所以手動搜尋容易漏掉或誤列 Skill。

## 受影響的使用者與利害關係人

- **使用者**：repo 擁有者（學員）— 決定下一個要驗證哪個 Skill，並在繳交或分享前確認標示正確 [NEEDS CLARIFICATION: 實際用途與使用頻率未說明]
- **使用者**：在本 repo 工作的 AI agent — 開工或驗證前需要知道未驗證的 Skill（來源：ASSUMPTION，依 `CLAUDE.md` 開工流程推論）
- **利害關係人**：`user-verify-skill` — 驗證通過時移除「（未驗證）」前綴，是標示的維護者；清單的判斷應與它一致（來源：證據研究的「先例」）
- **利害關係人**：課程平台與讀者 — 依專案規則，未驗證的 Skill 要標明；標示錯誤會誤導讀者（來源：`CLAUDE.md`「skills 就是產出」）

## 目標

- 一次取得所有未驗證 Skill 的清單，不漏列、不誤列。
- 每個未驗證 Skill 都能看到最後修改日期，判斷它停滯多久。
- 判斷「未驗證」的條件與 `user-verify-skill` 移除標示的條件一致。

## 非目標

- 不自動移除或新增未驗證標示；標示仍由 `user-verify-skill` 與 Skill 作者維護。
- 不判斷 Skill 的品質或是否應該驗證。
- 不改變 Agent Skills 規格或 frontmatter 欄位。
- 不在問題定義決定指令的形式、語言與輸出格式。

## 成功指標

- 清單列出的 Skill 與人工檢查的未驗證 Skill 完全相同，誤列 0、漏列 0（可量測；基準：全文搜尋「未驗證」誤列 3 個——`clarify-over-specs`、`ui-plan`、`user-verify-skill`，只比對「（未驗證）」漏列 1 個——`steve`）
- 每個列出的 Skill 都有最後修改日期（可量測；基準：目前要逐一執行 `git log`，9 個 Skill 要 9 次命令）
- 取得清單所需的步驟（計數；基準：手動 `grep` 加每個 Skill 一次 `git log`，約 10 個命令）
- 使用者實際用清單排定驗證順序或做繳交前檢查（定性；基準：unknown）

## 不做的代價

不做時，使用者仍可以用 `grep` 與 `git log` 手動得到清單，主要成本是每次多花幾分鐘，並有漏掉 `steve` 這類寫法變體、或誤列內文提到「未驗證」的 Skill 的風險。若繳交或分享前漏看未驗證的 Skill，可能違反「未驗證要標明」的專案規則；目前只有 9 個 Skill，影響有限。

## 待確認問題

- [NEEDS CLARIFICATION: 清單的用途與使用頻率：排驗證順序、繳交前守門，或定期檢查]
- [NEEDS CLARIFICATION: 「（未經使用者驗證）」等變體是否算未驗證，或要先統一寫法]
- [NEEDS CLARIFICATION: 「最後修改」以整個 Skill 目錄還是只以 SKILL.md 為準，是否包含尚未 commit 的修改]
- [NEEDS CLARIFICATION: 是否要同時核對 README 表格與 `description` 標示是否一致]
