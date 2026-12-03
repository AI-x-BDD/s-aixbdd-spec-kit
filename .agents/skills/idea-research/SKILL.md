---
name: idea-research
description: （未驗證）評估構想的第 2 步，要為已收件的構想查證證據時使用：讀 intake.md，查證使用者與需求、先例、市場與現況、資料與限制，一定寫出反對這個構想的證據，可抓取公開的 https 網頁並記錄每個網址的抓取結果，寫成 specs/ideas/ 底下各 slug 目錄中的 research.md；需要先有 intake.md，完成後下一步是 idea-define。觸發關鍵字：idea-research、構想研究、證據研究、反對證據、research.md。分流：還沒有 intake.md、要先把構想收件時改用 idea-intake；要寫問題定義改用 idea-define；要一次跑完收件到判定 5 步改用 idea-assess；只需訪談釐清需求改用 clarify；已有 spec 要做技術選型改用 technical-research。
---

# SOP

## Phase 1 -- 定位構想

1. `READ` 使用者輸入的 slug、研究方向與附帶路徑，以及呼叫者交付的 slug 與覆寫同意，並執行 `git status --short --untracked-files=all`，建立「指令輸入」與「變更基準」。
2. `THINK` 依序決定 slug：使用者或呼叫者指定時用該 slug；沒有時沿用同一個對話中前一個 `idea-*` 指令回報的 slug；仍沒有時，`specs/ideas/` 下只有一個子目錄就用它；把 `specs/ideas/<slug>/` 記為「構想目錄」，把 `<構想目錄>/research.md` 記為「產出路徑」。
3. `CHECK` 無法決定 slug，或「構想目錄」不存在時，列出 `specs/ideas/` 下既有的子目錄，請使用者指定 slug 並停止執行。
4. `CHECK` `<構想目錄>/intake.md` 不存在時，回報要先執行 `idea-intake`，不寫任何檔案並停止執行。
5. `WRITE` 「產出路徑」已存在，而且使用者或呼叫者沒有指明覆寫時，詢問使用者是否覆寫。
6. `CHECK` 「產出路徑」不存在時進入 Phase 2；已存在時依指明或回覆：覆寫時進入 Phase 2，不覆寫或未回覆時停止執行。

完成條件：已取得「指令輸入」、「變更基準」、存在的「構想目錄」與 `intake.md`，以及尚未被占用或已同意覆寫的「產出路徑」。

## Phase 2 -- 證據研究

1. `READ` `<構想目錄>/intake.md`、「指令輸入」附帶的專案檔案，以及 `.agents/constitution/` 存在時其中的所有檔案，建立「收件內容」與「專案證據」。
2. `READ` `templates/research.md` 與 `templates/research.example.md`，建立「研究樣板組」。
3. `THINK` 依「收件內容」與「研究樣板組」的小節，擬定要查證的主題與搜尋詞。
4. `READ` 研究證據時，讀取 `rules/證據研究-格式規範.md` 的所有 Rule，建立「證據研究檢查清單」。
5. `READ` 依「證據研究檢查清單」，以網頁搜尋與網頁抓取工具查證每個主題，記錄每個網址的抓取結果，建立「研究證據」；平台沒有網頁工具時，只用「專案證據」與「收件內容」研究，並在證據概述寫明沒有上網查證。
6. `THINK` 依「研究證據」、「專案證據」與「證據研究檢查清單」，寫出研究內容。
7. `CHECK` 逐條驗證「證據研究檢查清單」；缺少證據時返回步驟 5 補查，其他未通過時修正研究內容。

完成條件：研究內容通過「證據研究檢查清單」。

## Phase 3 -- 寫入與回報

1. `WRITE` 依「研究樣板組」把內容寫入「產出路徑」；未使用的欄位整段刪除，以「／」列出的固定值只留一個。
2. `CHECK` 確認標題、檔頭欄位、段落順序與表格欄位和「研究樣板組」一致，沒有殘留 `{{` 與以「／」列出的固定值；逐條驗證「證據研究檢查清單」；未通過時修正後重新檢查。
3. `CHECK` 執行 `git status --short --untracked-files=all`，與「變更基準」比對，確認本 Skill 只新增或修改「產出路徑」；有其他由本 Skill 造成的變更時，還原這些變更。
4. `WRITE` 向使用者回報「產出路徑」與 slug；「構想目錄」已有 `problem.md`、`concept.md` 或 `decision.md` 時，列出產出這些檔案、可能需要重跑的指令，不修改這些檔案；說明下一步執行 `idea-define`。

完成條件：`research.md` 已寫入並通過步驟 2 的檢查，工作目錄只有「產出路徑」的變更，已回報 slug 與下一步。
