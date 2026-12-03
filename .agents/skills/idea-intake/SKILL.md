---
name: idea-intake
description: （未驗證）寫規格前評估構想的第 1 步：有一個構想（文字、網址或專案路徑），要先收件成 specs/ideas/ 底下各 slug 目錄中的 intake.md 時使用；只整理構想原文、重述、提出者與背景和初步未知事項，不評估、不設計方案。完成後下一步執行 idea-research。觸發關鍵字：idea-intake、構想收件、收件構想、intake.md。分流：要查證研究改用 idea-research；要一次跑完收件、研究、問題定義、方案構想與判定 5 步改用 idea-assess；已決定要做、要寫 spec.md 時改用 s-specify；只需訪談釐清需求、不產出收件檔案時改用 clarify。
---

# SOP

## Phase 1 -- 收件準備

1. `READ` 使用者的構想描述與附帶的路徑，以及呼叫者交付的 slug 與覆寫同意，並執行 `git status --short --untracked-files=all`，建立「構想輸入」與「變更基準」。
2. `CHECK` 「構想輸入」沒有描述任何構想時，請使用者提供構想並停止執行。
3. `THINK` 使用者或呼叫者指定了 slug 時用該 slug；沒有指定時依「構想輸入」擬定 slug（只用小寫英文、數字與連字號，以 2～5 個英文單字描述構想）；把 `specs/ideas/<slug>/` 記為「構想目錄」，把 `<構想目錄>/intake.md` 記為「產出路徑」。
4. `WRITE` 「產出路徑」已存在，而且使用者或呼叫者沒有指明覆寫或改用新 slug 時，詢問使用者選擇其中一種。
5. `CHECK` 「產出路徑」不存在時進入 Phase 2；已存在時依指明或回覆：覆寫時進入 Phase 2，改用新 slug 時返回步驟 3，未回覆時停止執行。

完成條件：已取得「構想輸入」、「變更基準」，以及尚未被占用或已同意覆寫的「產出路徑」。

## Phase 2 -- 寫出收件

1. `READ` `templates/intake.md` 與 `templates/intake.example.md`，建立「收件樣板組」。
2. `THINK` 依「構想輸入」與「收件樣板組」寫出收件內容；「構想輸入」沒有說明的事寫成初步未知事項，不自行補上。
3. `WRITE` 依「收件樣板組」把內容寫入「產出路徑」；未使用的欄位整段刪除，以「／」列出的固定值只留一個。
4. `CHECK` 確認標題、檔頭欄位、段落順序和「收件樣板組」一致，沒有殘留 `{{` 與以「／」列出的固定值；未通過時修正後重新檢查。
5. `CHECK` 執行 `git status --short --untracked-files=all`，與「變更基準」比對，確認本 Skill 只新增或修改「產出路徑」；有其他由本 Skill 造成的變更時，還原這些變更。
6. `WRITE` 向使用者回報「產出路徑」與 slug；「構想目錄」已有 `research.md`、`problem.md`、`concept.md` 或 `decision.md` 時，列出產出這些檔案、可能需要重跑的指令，不修改這些檔案；說明下一步執行 `idea-research`。

完成條件：`intake.md` 已寫入並通過步驟 4 的檢查，工作目錄只有「產出路徑」的變更，已回報 slug 與下一步。
