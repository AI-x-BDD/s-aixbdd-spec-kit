我要評估的構想：

<在這一行寫：要解決什麼問題、給誰用、已知的限制。可附專案檔案路徑或公開網址>

在目前的 repo 執行以下流程（評估構想）。用路徑指定專案 Skill：讀取 `.agents/skills/<Skill 名稱>/SKILL.md` 並依其 SOP 執行，不使用全域的同名 Skill。報告寫在 `specs/ideas/<slug>/`，共 5 個檔案：`intake.md`、`research.md`、`problem.md`、`concept.md`、`decision.md`。slug 由 `idea-assess` 擬定。本流程不修改程式，不寫 `spec.md`。

提問規則（每一步都適用）：

- 問題有推薦選項時：採用推薦選項，把「問題、採用的選項、理由」記進決策清單，不停下。
- 問題沒有辦法推薦、只有我知道答案時：停下問我。
- 覆寫既有產出、刪除檔案、commit、push、打 tag：停下問我。

1. 載入專案背景
   讀取 `CLAUDE.md` 或 `AGENTS.md`。構想和既有系統有關時，再讀相關的 spec 目錄與程式位置。通過就進第 2 步。

2. 評估（`idea-assess`）
   `idea-assess` 依序執行 5 個指令：`idea-intake`（`intake.md`）、`idea-research`（`research.md`）、`idea-define`（`problem.md`）、`idea-shape`（`concept.md`）、`idea-decide`（`decision.md`）。證據研究一定要寫反對這個構想的證據，找不到也要明寫。沒有來源的內容標為假設，不寫成事實。完成後進第 3 步。

3. 交付
   回報結論、推薦方案、整體證據信心、完整的決策清單與報告位置。
   - 結論為 go：附上可以直接貼進 `docs/flows/build.md` 第 2 行的功能描述。不執行 `s-specify`，要不要做由我決定。
   - 結論為 needs-clarification：列出阻擋判定的問題，然後停下等我回答。我回答後，修改阻擋問題標出的檔案，再依序重跑該檔案之後的指令（例如改 `problem.md` 後，重跑 `idea-shape`、`idea-decide`）。
   - 結論為 kill：寫出決定性理由。停止也是有效的結果。
   本次交付報告，不 commit。

停止條件：`decision.md` 有 go 或 kill 的結論並交付報告後就停止。如果結論為 needs-clarification、依提問規則需要我決定，或同一問題修正兩次仍失敗，就停在當前步驟，列出卡點和已取得的證據。
