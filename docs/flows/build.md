我要新增的功能：

<在這一行寫要新增的功能：給誰用、要做到什麼、為什麼。延續既有系統時，寫出既有 spec 目錄、程式位置，以及必須保持不變的行為。有技術限制時一併寫出>

在目前的 repo 執行以下流程（建立功能）。每一步用路徑指定專案 Skill：讀取 `.agents/skills/<Skill 名稱>/SKILL.md` 並依其 SOP 執行，不使用全域的同名 Skill。

提問規則（每一步都適用）：

- 問題有推薦選項時：採用推薦選項，把「問題、採用的選項、理由」記進決策清單，不停下。Skill 委派 `clarify` 提問時也照這條規則。
- 問題沒有辦法推薦、只有我知道答案時（例如業務規則、外部帳號）：停下問我。
- 覆寫既有產出、刪除檔案、commit、push、打 tag：停下問我。

1. 載入專案背景
   讀取 `CLAUDE.md` 或 `AGENTS.md`、`.agents/constitution/`，執行 `git status`。延續既有系統時，再讀既有 spec 目錄的 `spec.md` 與 `techstack.md`。通過就進第 2 步。

2. 寫規格（`s-specify`）
   把上面的功能描述寫成 `specs/<NNN>-<short-name>/spec.md` 與 `checklists/requirements.md`。寫完後顯示 spec 路徑與決策清單，然後停下等我回覆。我回覆「繼續」就進第 3 步；我糾正時，修改 `spec.md` 後再顯示一次。這是本流程唯一的固定檢查點。

3. 補齊規格缺口（`clarify-over-specs`，視需要）
   `spec.md` 有推定需求、未確認事項，或品質清單有未通過項時才執行。完成後進第 4 步。

4. 技術選型（`technical-research`）
   產出 `research.md` 與 `techstack.md`。延續既有系統時，沿用既有的 `techstack.md`，只研究本次新增的技術主題。完成後進第 5 步。

5. 系統分析（`system-analysis`，委派 `ui-plan`、`api-plan`、`data-plan`）
   產出 `plan.md`、`contracts/`、`data/`、`ui/`。既有系統已有視覺風格時沿用，不重選。有 Planner 停止或沒有產出時，單獨重跑該 Planner 一次。`plan.md` 有沒有 Planner 的通知類介面時，接著執行 `notification-plan`。完成後進第 6 步。

6. 拆任務（`tasks`）
   產出 `tasks.md`。完成後進第 7 步。

7. 檢查一致性（`analyze`）
   產出 `analysis.md`。有 CRITICAL 時，依 `analysis.md` 指名的處理 Skill 修正上游文件，再重跑本步。沒有 CRITICAL 就進第 8 步。

8. 實作（`implement`）
   依 `tasks.md` 開發並跑測試。從第 10 步回來時，只執行新的 Convergence Phase。測試全部通過就進第 9 步；有受阻任務時，把它寫進交付報告，仍進第 9 步。

9. 對照規格找缺口（`converge`）
   產出或更新 `convergence.md`。使用和主 session 相同等級的模型。
   - 結果為「已收斂」：進第 11 步。
   - 缺口的處理為「上游缺口」：依指名的 Skill 修正上游文件，再重跑本步。
   - 缺口的處理為「附加任務」：進第 10 步。

10. 附加任務（`tasks` 附加模式）
    依 `convergence.md` 把缺口寫成 `tasks.md` 檔尾的 Convergence Phase。完成後回第 8 步。

11. 交付
    回報：產出的文件與程式位置、執行過的測試與結果、完整的決策清單、受阻或未完成的項目。再寫出啟動方式與驗證情境（成功操作、關鍵失敗、舊功能回歸），每個預期結果附依據位置。不寫「已驗證」，實際操作驗證由我來做。本次交付本機改動與報告，不 commit。

停止條件：`convergence.md` 的結果為「已收斂」並交付報告後就停止。如果依提問規則需要我決定、缺少驗證所需的環境，或同一問題修正兩次仍失敗，就停在當前步驟，列出卡點和已取得的證據。
