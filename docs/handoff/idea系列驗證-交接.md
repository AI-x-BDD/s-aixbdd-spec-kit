# idea 系列驗證交接

- 建立日期：2026-12-03
- 狀態：**已完成**。使用者 2026-12-03 回覆「idea 系列驗證通過」，6 個 Skill 已移除「（未驗證）」；驗證紀錄見 67 號藍圖第 9 節。以下內容保留為歷史。
- 目的：使用者實際驗證 6 個構想評估 Skill（`idea-intake`、`idea-research`、`idea-define`、`idea-shape`、`idea-decide`、`idea-assess`），確認後移除說明開頭的「（未驗證）」。

## 1. 已完成

- 拆分與施工：commit `9ab5873`。設計、驗收條件與 Sonnet 驗收結果（S1～S4 通過）見 [`specs/skill-engineering/67-idea-assess-拆成五個分段指令/blueprint.md`](../../specs/skill-engineering/67-idea-assess-拆成五個分段指令/blueprint.md) 第 8 節。驗收沒有跑到 go 路徑。
- 測試構想 1（go 路徑）：使用者已跑完。產出在 [`specs/ideas/unverified-skill-list/`](../../specs/ideas/unverified-skill-list/)，`decision.md` 結論為 go，推薦方案 B。之後再走 SDD 流程做出 `scripts/unverified-skills.sh`，見 commit `dcaedd2` 與 `specs/009-unverified-skill-list/`。
- Spec-Kit 基因庫已比對到 v1.4.7，和 v1.4.2 相同，沒有要補的內容（commit `f78474c`，`.spec-kit/v1.4.7/README.md`）。

## 2. 還沒做

使用者還沒有回覆「idea 系列驗證通過」，所以 6 個 Skill 仍標「（未驗證）」。剩下 2 個測試構想（2026-12-03 對話中的提案），各自測不同的結論路徑：

| # | 構想 | 預估結論 | 要看的地方 |
| - | ---- | -------- | ---------- |
| 2 | 讓 Steve 讀取課程逐字稿目錄，列出還沒寫成文章的小節，並依課程順序建議下一節要寫哪一節 | needs-clarification | `decision.md` 的阻擋問題與「要修改的檔案」；回答後修改該檔案，再依序重跑之後的指令（例如改 `problem.md` 後重跑 `idea-shape`、`idea-decide`），各指令只詢問一次覆寫並提醒下游 |
| 3 | 從零訓練一個大型語言模型，專門把課程逐字稿寫成文章（slug `train-own-llm`；2026-12-03 更正，原本誤寫為「逐字稿自動加時間碼」） | kill | 構想要超出目前環境能力；kill 時 `decision.md` 檔頭推薦方案寫「無（kill）」 |

預估結論只是提案，實際判定依證據。以下是原本誤寫的構想 3 的依據，已不適用：課程平台的課程內容有時間碼（2026-12-03 查詢課程內容時看到）；私有 repo `lesson-preparation-perspective` 的逐字稿檔案有沒有時間碼沒有檢查過，若沒有，結論不是 kill 也合理。

## 3. 下一個 session 怎麼做

1. 先跑 `git log -5`，確認停在 `dcaedd2` 或之後。
2. 請使用者在新對話試跑構想 2（建議分段執行，方便練習補答後重跑）：

   ```
   /idea-intake "讓 Steve 讀取課程逐字稿目錄，列出還沒寫成文章的小節，並依課程順序建議下一節要寫哪一節" slug=next-lesson-to-write
   /idea-research
   /idea-define
   /idea-shape
   /idea-decide
   ```

3. 構想 3 用一次跑完（2026-12-03 更正；原本的時間碼構想 `transcript-timecode` 已作廢）：

   ```
   /skill:idea-assess "從零訓練一個大型語言模型，專門把課程逐字稿寫成文章" slug=train-own-llm
   ```

4. 使用者回覆「idea 系列驗證通過」後：用 `skill-form-description` 移除 6 個 Skill 說明開頭的「（未驗證）」，在 `.agents/skills/` 修改後執行 `scripts/sync-skills.sh --from agents` 與 `--check`；README 的 Skill 表同步移除「未驗證」；在 67 號藍圖記下使用者驗證紀錄。commit 前先問使用者。
5. 使用者指出某個檔案不對時：用 `skill-engineering` 優化模式處理，新開紀錄目錄，不在 67 號紀錄上追加。本次發現的 `idea-research` 問題已補記在 [`specs/skill-engineering/69-idea-research-矛盾檔案以較新紀錄為準/rca-report.md`](../../specs/skill-engineering/69-idea-research-矛盾檔案以較新紀錄為準/rca-report.md)。

## 4. 建議使用的 Skill

- `idea-intake`、`idea-research`、`idea-define`、`idea-shape`、`idea-decide`、`idea-assess`：由使用者執行測試構想。
- `skill-engineering`：驗證發現 Skill 問題時。
- `skill-form-description`：驗證通過後移除「（未驗證）」。
- `conventional-commits`：寫 commit message。

## 5. 注意

- 在 pi 一次貼上多行 `/skill:` 時，只有第 1 行會載入 Skill，其餘各行只是一般文字。分段執行時，每次只貼一個 `/skill:` 指令，完成後再貼下一個。
- 用 `herdr agent wait` 等 pi 完成時，不要只指定 `--until idle`；pi 完成後的狀態是 `done`。不指定 `--until` 時會等到 idle、done 或 blocked。
- 使用者貼過的 Spec-Kit 範例（offline 構想與其 slug）只是說明用，不得寫進任何 Skill、樣板或驗收情境。
- 範例與驗收用過的構想（設備借用、診所 LINE 掛號、二手書店 ISBN）不要再拿來當驗證輸入。
- `dcaedd2` 的提交訊息寫「使用者已在本機執行清單腳本並確認有用」，這是那個 session 的紀錄，本交接沒有重驗。
