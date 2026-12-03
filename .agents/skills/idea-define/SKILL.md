---
name: idea-define
description: （未驗證）評估構想的第 3 步，寫規格之前使用：讀 intake.md 與 research.md，寫出問題陳述、使用者、目標、非目標、成功指標與不做的代價，不寫方案，寫成 specs/ideas/ 底下各 slug 目錄中的 problem.md；需要先有 research.md，下一步執行 idea-shape。觸發關鍵字：idea-define、問題定義、定義問題、成功指標、problem.md。分流：還沒有 intake.md 時改用 idea-intake；還沒有 research.md 時改用 idea-research；要寫方案構想改用 idea-shape；要判定 go 或 kill 改用 idea-decide；一次跑完收件到判定 5 步改用 idea-assess；已決定要做、要寫 spec.md 時改用 s-specify。
---

# SOP

## Phase 1 -- 定位構想

1. `READ` 使用者輸入的 slug 與附帶路徑，以及呼叫者交付的 slug 與覆寫同意，並執行 `git status --short --untracked-files=all`，建立「指令輸入」與「變更基準」。
2. `THINK` 依序決定 slug：使用者或呼叫者指定時用該 slug；沒有時沿用同一個對話中前一個 `idea-*` 指令回報的 slug；仍沒有時，`specs/ideas/` 下只有一個子目錄就用它；把 `specs/ideas/<slug>/` 記為「構想目錄」，把 `<構想目錄>/problem.md` 記為「產出路徑」。
3. `CHECK` 無法決定 slug，或「構想目錄」不存在時，列出 `specs/ideas/` 下既有的子目錄，請使用者指定 slug 並停止執行。
4. `CHECK` `<構想目錄>/research.md` 不存在時，回報要先執行 `idea-research`，不寫任何檔案並停止執行。
5. `WRITE` 「產出路徑」已存在，而且使用者或呼叫者沒有指明覆寫時，詢問使用者是否覆寫。
6. `CHECK` 「產出路徑」不存在時進入 Phase 2；已存在時依指明或回覆：覆寫時進入 Phase 2，不覆寫或未回覆時停止執行。

完成條件：已取得「指令輸入」、「變更基準」、存在的「構想目錄」與 `research.md`，以及尚未被占用或已同意覆寫的「產出路徑」。

## Phase 2 -- 問題定義

1. `READ` `<構想目錄>/intake.md` 與 `<構想目錄>/research.md`，建立「前段內容」。
2. `READ` `templates/problem.md` 與 `templates/problem.example.md`，建立「問題定義樣板組」。
3. `THINK` 依「前段內容」與「問題定義樣板組」寫出問題定義內容；問題陳述只寫問題，不寫方案與技術選型；每個成功指標標出類型與基準，基準未知時寫 unknown；沒有證據支持的使用者、目標與限制寫成待確認問題。

完成條件：問題定義的每個小節都已有內容。

## Phase 3 -- 寫入與回報

1. `WRITE` 依「問題定義樣板組」把內容寫入「產出路徑」；未使用的欄位整段刪除，以「／」列出的固定值只留一個。
2. `CHECK` 確認標題、檔頭欄位、段落順序與表格欄位和「問題定義樣板組」一致，沒有殘留 `{{` 與以「／」列出的固定值；未通過時修正後重新檢查。
3. `CHECK` 執行 `git status --short --untracked-files=all`，與「變更基準」比對，確認本 Skill 只新增或修改「產出路徑」；有其他由本 Skill 造成的變更時，還原這些變更。
4. `WRITE` 向使用者回報「產出路徑」與 slug；「構想目錄」已有 `concept.md` 或 `decision.md` 時，列出產出這些檔案、可能需要重跑的指令，不修改這些檔案；說明下一步執行 `idea-shape`。

完成條件：`problem.md` 已寫入並通過步驟 2 的檢查，工作目錄只有「產出路徑」的變更，已回報 slug 與下一步。
