# 根因報告：idea-assess－拆成五個分段指令

- 紀錄目錄：`specs/skill-engineering/67-idea-assess-拆成五個分段指令/`
- 問題證據：本次對話使用者的要求與 4 項設計決定（2026-12-03 回覆「都照建議」）；`.agents/skills/idea-assess/SKILL.md`；`.agents/skills/idea-assess/templates/assessment.md`；原版 `.spec-kit/v1.4.7/extensions/assess/README.md` 與 `commands/speckit.assess.*.md`；`audit_skill.py --graph` 結構診斷（0 error、0 warning）

## 1. 使用者回報的問題

使用者要求：把 `idea-assess` 改成和 Spec-Kit 原版一樣、可以分開執行的 5 個指令（收件、研究、定義、方案、判定），每個指令以 slug 銜接同一個構想；最後再用這 5 個指令組合成 `idea-assess`。使用者貼的構想文字與 slug 只是說明用的範例，不得寫進 Skill。

使用者 2026-12-03 確認的設計決定：

- Q1：5 個指令命名為 `idea-intake`、`idea-research`、`idea-define`、`idea-shape`、`idea-decide`。
- Q2：每個指令各寫一個檔案，放在 `specs/ideas/<slug>/`：`intake.md`、`research.md`、`problem.md`、`concept.md`、`decision.md`。
- Q3：每一步都要有前一步的檔案才能執行；`idea-intake` 沒有前置。
- Q4：`idea-assess` 不自己寫內容，只依序執行 5 個指令，中間不提問，最後回報結論。

## 2. 驗收條件

| 編號 | 驗收條件 | 來源 | 適用範圍 | 驗收情境 |
| ---- | -------- | ---- | -------- | -------- |
| E1 | 兩邊 skills 目錄各有 `idea-intake`、`idea-research`、`idea-define`、`idea-shape`、`idea-decide` 5 個 Skill，各有自己的 `SKILL.md`，可以單獨以 `/<名稱>` 執行 | 本次 | 通用 | S2 |
| E2 | 每個指令只新增或覆寫自己的一個檔案：`idea-intake` → `intake.md`、`idea-research` → `research.md`、`idea-define` → `problem.md`、`idea-shape` → `concept.md`、`idea-decide` → `decision.md`，都在 `specs/ideas/<slug>/`；不修改同目錄的其他檔案 | 本次 | 通用 | S1、S2、S3 |
| E3 | `idea-research`、`idea-define`、`idea-shape`、`idea-decide` 執行時，前一步的檔案不存在就停止，不寫任何檔案，並回報要先執行的指令名稱 | 本次 | 通用 | S2 |
| E4 | 後 4 個指令以使用者指定的 slug 找到構想目錄；沒有指定時沿用同一個對話中前一步回報的 slug | 本次 | 通用 | S2 |
| E5 | 沒有指定 slug、同一個對話也沒有 slug 時，`specs/ideas/` 下只有一個構想目錄就用它，否則列出既有目錄請使用者指定並停止 | 推定 | 通用 | S2 |
| E6 | `idea-assess` 依序執行 5 個指令，本身不寫任何段落內容；5 個指令之間不向使用者提問；完成後回報 `decision.md` 路徑、結論、推薦方案與整體證據信心 | 本次 | 通用 | S1 |
| E7 | 5 個 Skill 與 `idea-assess` 的 `SKILL.md`、RuleFile、樣板與範例，以及本次驗收情境，都不出現使用者範例的構想文字與 slug | 本次 | 通用 | S1、S2、S3 |
| E8 | 保留既有的各段內容要求：研究段一定寫反對這個構想的證據，並記錄每個網址的抓取結果；問題陳述不寫方案與技術選型；方案 2～3 個並推薦一個；判定依 6 項準則評級，結論為 go、needs-clarification 或 kill | 既有 | 通用 | S1 |
| E9 | 結論為 go 時，`decision.md` 附可直接貼上的 `s-specify` 指令區塊；任何指令都不執行 `s-specify` | 既有 | 通用 | S1 |
| E10 | 執行後與執行前的 `git status` 比對，只有 `specs/ideas/<slug>/` 目錄有變更 | 既有 | 通用 | S1、S2、S3 |
| E11 | 單一指令要寫的檔案已存在、而且使用者沒有指明覆寫時，先詢問是否覆寫；不覆寫時停止 | 既有 | 通用 | S3 |
| E12 | `idea-assess` 開始前，5 個檔案中有任一已存在、而且使用者沒有指明覆寫時，只詢問一次；同意後 5 個指令都不再詢問覆寫 | 推定 | 通用 | S1 |
| E13 | 單一指令覆寫自己的檔案後，下游檔案已存在時，回報可能需要重跑的下游指令，不自動修改下游檔案 | 推定 | 通用 | S3 |

推定理由：

- E5：原版 research 的 slug 解析在自動模式下「只有一個目錄就用它，否則停止詢問」；使用者沒有說明這個情況，但每個指令都必須決定。
- E12：E11 若照用，`idea-assess` 可能連續詢問 5 次，違反 E6「中間不提問」；必須決定在哪裡詢問。
- E13：分開執行後，重跑上游會讓下游內容過時；使用者沒有說明，但每次覆寫都會遇到。

## 3. 落差

| 驗收條件 | 預期 | 實際 | 證據 |
| -------- | ---- | ---- | ---- |
| E1 | 有 5 個可單獨執行的 Skill | 只有一個 `idea-assess`，5 段是它的 Phase 1～5 | 觀察：`.agents/skills/` 沒有 `idea-intake` 等 5 個目錄；`idea-assess/SKILL.md` 只有一組 frontmatter |
| E2 | 每一步各寫一個檔案 | 5 段全部寫進同一份 `assessment.md`，只在 Phase 5 步驟 3 一次寫入 | 觀察：`idea-assess/SKILL.md` Phase 1 步驟 3、Phase 5 步驟 3；`templates/assessment.md` 含 5 段 |
| E3、E4、E5 | 後 4 步檢查前一步檔案並以 slug 銜接 | 沒有這些檢查；Phase 2～5 只在同一次執行中沿用前一段的內容 | 觀察：`idea-assess/SKILL.md` Phase 2～5 的步驟都沒有讀取檔案或解析 slug |
| E6、E12 | `idea-assess` 只負責依序執行 5 個指令 | `idea-assess` 自己寫全部內容 | 觀察：`idea-assess/SKILL.md` Phase 1 步驟 7、Phase 2 步驟 5、Phase 3～4 步驟 1、Phase 5 步驟 2～3 都是自己 `THINK`／`WRITE` |
| E11、E13 | 只重跑一步，只覆寫那一步的檔案 | 報告已存在時，只能選覆寫整份或改用新 slug | 觀察：`idea-assess/SKILL.md` Phase 1 步驟 4～5 |
| E7 | 不出現使用者範例 | 目前沒有出現 | 觀察：在 `.agents/skills/idea-assess/` 搜尋範例文字，沒有結果（施工時須維持） |
| E8、E9、E10 | 既有要求 | 已滿足，由 `rules/證據研究-格式規範.md`、`rules/判定-格式規範.md`、Phase 5 步驟 4～6 負責 | 觀察：上列檔案與步驟（第 61 號紀錄驗收通過，先前回報，尚未重驗） |

## 4. 演練表

輸入：使用者只想對已收件的構想執行「證據研究」這一步。

| 步驟 | 應載入 | 實際載入 | 應產出 | 實際產出 | 判定 |
| ---- | ------ | -------- | ------ | -------- | ---- |
| 觸發 | 一個只負責研究的 Skill | 只能觸發 `idea-assess`（frontmatter 只有一個入口） | 進入研究步驟 | 從 Phase 1 構想收件開始 | 偏離 |
| P1-1～P1-7 | 前一步的 `intake.md` | 重新讀使用者輸入；P1-4 因報告已存在而詢問覆寫整份 | 跳過收件 | 重做收件，或停在覆寫問題 | 偏離 |
| P2-1～P2-6 | `intake.md` 與研究規則 | 研究規則 | `research.md` | 只在記憶中寫出研究段 | 偏離 |
| P5-3 | — | — | — | 5 段一起寫入 `assessment.md` | 偏離 |

第一個偏離點：觸發。`idea-assess/SKILL.md` 只有一組 frontmatter 與一條從 Phase 1 開始的 SOP，研究這一步沒有自己的入口。

## 5. 根因

| 編號 | 位置 | 缺陷類型 | 說明與證據 | 反事實檢驗 |
| ---- | ---- | -------- | ---------- | ---------- |
| R1 | `idea-assess`／`SKILL.md`／整份 SOP 結構（frontmatter、Phase 1～5）與 `templates/assessment.md` | 流程缺陷（Phase 切分不當） | 觀察：5 段是同一個 Skill 的 Phase，只能從 Phase 1 依序執行（演練表第 1 列）；5 段共用一份 `assessment.md`，只在 P5-3 一次寫入（落差 E2）；P1-4～P1-5 只能覆寫整份（落差 E11）。推論：使用者要求的「分開執行、各自重跑」無法在這個切分下達成（依據上列觀察） | 假設 5 段各是一個 Skill、各讀前一步檔案並寫自己的檔案，`idea-assess` 只依序執行它們：演練「只執行研究」時直接觸發 `idea-research`，讀 `intake.md`，寫 `research.md`，滿足 E1～E5、E11、E13；`idea-assess` 依序執行 5 個 Skill 滿足 E6、E12；既有規則隨段落搬到對應 Skill，滿足 E8～E10 |

## 6. 被排除的假設

| 假設 | 缺陷類型 | 排除依據 |
| ---- | -------- | -------- |
| `idea-assess` 的 description 沒有寫「只執行某一步」的觸發詞，所以使用者無法單獨執行某一步 | 觸發缺陷 | 觀察：`idea-assess/SKILL.md` 的 SOP 沒有任何從 Phase 2～5 開始的分支。推論：即使觸發詞補齊，Skill 仍從 Phase 1 開始，演練表第 2 列照樣偏離（依據上列觀察） |
| 分開執行只是個人偏好，不需要修改 Skill | 非 Skill 問題 | 觀察：使用者明確要求 5 個可分開執行的指令，並以「都照建議」確認 4 項通用的設計決定（Q1～Q4）。推論：這是每次執行都要滿足的通用驗收條件，不是只針對單次產出的偏好（依據上列觀察） |

## 7. 影響範圍

- 直接或間接委派 `idea-assess` 的 Skill：無（結構診斷 `callers.idea-assess` 為空）。
- 引用 `idea-assess` 或 `assessment.md` 的非 Skill 文件：`docs/flows/idea.md`、`docs/dev/迭代-runbook.md` 第 11 節、`README.md`、根目錄 `LICENSE`。
- 既有產出：`specs/ideas/` 目前不存在，沒有既有的 `assessment.md` 要搬移。

## 8. 待確認事項

1. 驗收條件 E1～E13 是否正確、完整？
2. 推定的 E5、E12、E13 是否同意？
3. 是否同意根因 R1？
4. 仍缺少的證據：無。

## 確認紀錄

- 使用者 2026-12-03 回覆「確認」：同意驗收條件 E1～E13（含推定的 E5、E12、E13）與根因 R1。
