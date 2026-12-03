---
name: idea-decide
description: （未驗證）評估構想的第 5 步，要對已有方案構想的構想下判定時使用：讀 intake.md、research.md、problem.md 與 concept.md，為 6 項準則評級並判定 go、needs-clarification 或 kill，寫成 specs/ideas/ 底下各 slug 目錄中的 decision.md；go 時附可直接貼上的 s-specify 指令，由使用者決定是否採用並手動交接，本 Skill 不執行 s-specify；需要先有 concept.md。觸發關鍵字：idea-decide、構想判定、go／kill 判定、值不值得做、decision.md。分流：還沒有 concept.md 時改用 idea-shape（更前面的檔案缺少時改用 idea-intake、idea-research 或 idea-define）；一次跑完收件到判定 5 步改用 idea-assess；已決定要做、要寫 spec.md 時改用 s-specify；只需訪談釐清需求改用 clarify；評估錯誤回報改用 bug-assess。
---

# SOP

## Phase 1 -- 定位構想

1. `READ` 使用者輸入的 slug 與附帶路徑，以及呼叫者交付的 slug 與覆寫同意，並執行 `git status --short --untracked-files=all`，建立「指令輸入」與「變更基準」。
2. `THINK` 依序決定 slug：使用者或呼叫者指定時用該 slug；沒有時沿用同一個對話中前一個 `idea-*` 指令回報的 slug；仍沒有時，`specs/ideas/` 下只有一個子目錄就用它；把 `specs/ideas/<slug>/` 記為「構想目錄」，把 `<構想目錄>/decision.md` 記為「產出路徑」。
3. `CHECK` 無法決定 slug，或「構想目錄」不存在時，列出 `specs/ideas/` 下既有的子目錄，請使用者指定 slug 並停止執行。
4. `CHECK` `<構想目錄>/concept.md` 不存在時，回報要先執行 `idea-shape`，不寫任何檔案並停止執行。
5. `WRITE` 「產出路徑」已存在，而且使用者或呼叫者沒有指明覆寫時，詢問使用者是否覆寫。
6. `CHECK` 「產出路徑」不存在時進入 Phase 2；已存在時依指明或回覆：覆寫時進入 Phase 2，不覆寫或未回覆時停止執行。

完成條件：已取得「指令輸入」、「變更基準」、存在的「構想目錄」與 `concept.md`，以及尚未被占用或已同意覆寫的「產出路徑」。

## Phase 2 -- 判定

1. `READ` `<構想目錄>/intake.md`、`research.md`、`problem.md` 與 `concept.md`，建立「前段內容」。
2. `READ` `templates/decision.md` 與 `templates/decision.example.md`，建立「判定樣板組」。
3. `READ` 判定時，讀取 `rules/判定-格式規範.md` 的所有 Rule，建立「判定檢查清單」。
4. `THINK` 依「前段內容」、「判定樣板組」與「判定檢查清單」，為評分表的每項準則評級，決定結論與整體證據信心，寫出判定理由與和結論相符的判定內容。

完成條件：判定內容已決定結論與整體證據信心。

## Phase 3 -- 寫入與回報

1. `WRITE` 依「判定樣板組」把檔頭與判定內容寫入「產出路徑」；未使用的欄位與段落整段刪除，以「／」列出的固定值只留一個。
2. `CHECK` 確認標題、檔頭欄位、段落順序與表格欄位和「判定樣板組」一致，沒有殘留 `{{` 與以「／」列出的固定值；逐條驗證「判定檢查清單」；未通過時修正後重新檢查。
3. `CHECK` 執行 `git status --short --untracked-files=all`，與「變更基準」比對，確認本 Skill 只新增或修改「產出路徑」；有其他由本 Skill 造成的變更時，還原這些變更。
4. `WRITE` 向使用者回報「產出路徑」、結論、推薦方案與整體證據信心，請使用者決定是否採用：go 時展示 `decision.md` 的 `s-specify` 指令區塊，說明採用時由使用者貼上執行；needs-clarification 時列出阻擋問題，說明回答後修改阻擋問題標出的檔案，再依序重跑該檔案之後的指令；kill 時列出決定性理由。本 Skill 不執行 `s-specify`。

完成條件：`decision.md` 已寫入並通過步驟 2 的檢查，工作目錄只有「產出路徑」的變更，已回報結論並請使用者決定是否採用。
