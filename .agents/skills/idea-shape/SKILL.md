---
name: idea-shape
description: （未驗證）評估構想的第 4 步：已有 specs/ideas/ 底下某個構想的 research.md 與 problem.md，要寫出方案時使用；讀兩個檔案，寫出 2～3 個做法或投入規模不同的方案、推薦一個並說明理由，列出不在範圍內的項目與待驗證的假設，寫成同目錄的 concept.md，只新增或覆寫這一個檔案；需要先有 problem.md，沒有時回報先執行 idea-define 並停止，完成後下一步執行 idea-decide。使用者提到 idea-shape、方案構想、構想方案、推薦方案、concept.md 時使用。分流：要寫問題陳述、目標與成功指標時改用 idea-define；要判定 go／needs-clarification／kill 時改用 idea-decide；要一次跑完收件到判定 5 步時改用 idea-assess；已決定要做、要寫 spec.md 時改用 s-specify。
---

# SOP

## Phase 1 -- 定位構想

1. `READ` 使用者輸入的 slug 與附帶路徑，以及呼叫者交付的 slug 與覆寫同意，並執行 `git status --short --untracked-files=all`，建立「指令輸入」與「變更基準」。
2. `THINK` 依序決定 slug：使用者或呼叫者指定時用該 slug；沒有時沿用同一個對話中前一個 `idea-*` 指令回報的 slug；仍沒有時，`specs/ideas/` 下只有一個子目錄就用它；把 `specs/ideas/<slug>/` 記為「構想目錄」，把 `<構想目錄>/concept.md` 記為「產出路徑」。
3. `CHECK` 無法決定 slug，或「構想目錄」不存在時，列出 `specs/ideas/` 下既有的子目錄，請使用者指定 slug 並停止執行。
4. `CHECK` `<構想目錄>/problem.md` 不存在時，回報要先執行 `idea-define`，不寫任何檔案並停止執行。
5. `WRITE` 「產出路徑」已存在，而且使用者或呼叫者沒有指明覆寫時，詢問使用者是否覆寫。
6. `CHECK` 「產出路徑」不存在時進入 Phase 2；已存在時依指明或回覆：覆寫時進入 Phase 2，不覆寫或未回覆時停止執行。

完成條件：已取得「指令輸入」、「變更基準」、存在的「構想目錄」與 `problem.md`，以及尚未被占用或已同意覆寫的「產出路徑」。

## Phase 2 -- 方案構想

1. `READ` `<構想目錄>/research.md` 與 `<構想目錄>/problem.md`，建立「前段內容」。
2. `READ` `templates/concept.md` 與 `templates/concept.example.md`，建立「方案構想樣板組」。
3. `THINK` 依「前段內容」中的 `problem.md` 與「方案構想樣板組」，寫出 2～3 個做法或投入規模不同的方案，推薦其中一個方案並引用 `problem.md` 的目標說明理由；`research.md` 的先例或市場與現況列出可直接採用的現成產品，而推薦方案不是採用現成產品時，推薦理由寫出不直接採用該產品的原因；再列出推薦方案不在範圍內的項目與待驗證的假設。

完成條件：方案構想有 2～3 個方案與一個推薦方案。

## Phase 3 -- 寫入與回報

1. `WRITE` 依「方案構想樣板組」把內容寫入「產出路徑」；未使用的欄位整段刪除，以「／」列出的固定值只留一個；只有 2 個方案時刪除方案 C 的區塊。
2. `CHECK` 確認標題、檔頭欄位、段落順序與表格欄位和「方案構想樣板組」一致，沒有殘留 `{{` 與以「／」列出的固定值；未通過時修正後重新檢查。
3. `CHECK` 執行 `git status --short --untracked-files=all`，與「變更基準」比對，確認本 Skill 只新增或修改「產出路徑」；有其他由本 Skill 造成的變更時，還原這些變更。
4. `WRITE` 向使用者回報「產出路徑」與 slug；「構想目錄」已有 `decision.md` 時，列出產出該檔案、可能需要重跑的指令，不修改該檔案；說明下一步執行 `idea-decide`。

完成條件：`concept.md` 已寫入並通過步驟 2 的檢查，工作目錄只有「產出路徑」的變更，已回報 slug 與下一步。
