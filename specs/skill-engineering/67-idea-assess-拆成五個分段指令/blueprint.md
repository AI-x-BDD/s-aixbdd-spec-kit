# 工程藍圖：idea-assess－拆成五個分段指令

- 模式：優化（`idea-assess` 改寫；同時新建 `idea-intake`、`idea-research`、`idea-define`、`idea-shape`、`idea-decide`）
- 紀錄目錄：`specs/skill-engineering/67-idea-assess-拆成五個分段指令/`
- 根因報告：同一紀錄目錄的 `rca-report.md`，使用者 2026-12-03 回覆「確認」，同意 E1～E13（含推定的 E5、E12、E13）與 R1
- 設計決定：使用者 2026-12-03 回覆「都照建議」：Q1 命名 `idea-*`、Q2 每個指令各寫一個檔案、Q3 每一步要有前一步的檔案、Q4 `idea-assess` 只依序執行 5 個指令
- 確認紀錄：使用者 2026-12-03 於 Phase 4 回覆「確認」，同意第 2 節 To-Be、第 3 節全部刪除項目（`idea-assess` 的 2 組樣板檔與 2 個 RuleFile，內容改換存放位置）、第 5 節約束分配、第 6 節施工工作項與第 7 節驗收情境

## 1. 驗收條件

| 編號 | 驗收條件 | 來源 | 適用範圍 |
| ---- | -------- | ---- | -------- |
| E1 | 兩邊 skills 目錄各有 `idea-intake`、`idea-research`、`idea-define`、`idea-shape`、`idea-decide` 5 個 Skill，各有自己的 `SKILL.md`，可以單獨以 `/<名稱>` 執行 | 本次 | 通用 |
| E2 | 每個指令只新增或覆寫自己的一個檔案：`idea-intake` → `intake.md`、`idea-research` → `research.md`、`idea-define` → `problem.md`、`idea-shape` → `concept.md`、`idea-decide` → `decision.md`，都在 `specs/ideas/<slug>/`；不修改同目錄的其他檔案 | 本次 | 通用 |
| E3 | 後 4 個指令執行時，前一步的檔案不存在就停止，不寫任何檔案，並回報要先執行的指令名稱 | 本次 | 通用 |
| E4 | 後 4 個指令以使用者指定的 slug 找到構想目錄；沒有指定時沿用同一個對話中前一步回報的 slug | 本次 | 通用 |
| E5 | 沒有指定 slug、同一個對話也沒有 slug 時，`specs/ideas/` 下只有一個構想目錄就用它，否則列出既有目錄請使用者指定並停止 | 推定（已確認） | 通用 |
| E6 | `idea-assess` 依序執行 5 個指令，本身不寫任何段落內容；5 個指令之間不向使用者提問；完成後回報 `decision.md` 路徑、結論、推薦方案與整體證據信心 | 本次 | 通用 |
| E7 | 6 個 Skill 的 `SKILL.md`、RuleFile、樣板與範例，以及本次驗收情境，都不出現使用者範例的構想文字與 slug | 本次 | 通用 |
| E8 | 保留既有的各段內容要求：研究一定寫反對這個構想的證據，並記錄每個網址的抓取結果；問題陳述不寫方案與技術選型；方案 2～3 個並推薦一個；判定依 6 項準則評級，結論為 go、needs-clarification 或 kill | 既有 | 通用 |
| E9 | 結論為 go 時，`decision.md` 附可直接貼上的 `s-specify` 指令區塊；任何指令都不執行 `s-specify` | 既有 | 通用 |
| E10 | 執行後與執行前的 `git status` 比對，只有 `specs/ideas/<slug>/` 目錄有變更 | 既有 | 通用 |
| E11 | 單一指令要寫的檔案已存在、而且使用者沒有指明覆寫時，先詢問是否覆寫；不覆寫時停止 | 既有 | 通用 |
| E12 | `idea-assess` 開始前，5 個檔案中有任一已存在、而且使用者沒有指明覆寫時，只詢問一次；同意後 5 個指令都不再詢問覆寫 | 推定（已確認） | 通用 |
| E13 | 單一指令覆寫自己的檔案後，下游檔案已存在時，回報可能需要重跑的下游指令，不自動修改下游檔案 | 推定（已確認） | 通用 |

## 2. To-Be SOP

5 個新 Skill 都放在 `.agents/skills/<名稱>/`。各 Skill 的 frontmatter 由 W 項以 `skill-form-description` 撰寫，下列只寫 To-Be 的 `description` 要點。

### 2.1 `idea-intake`

description 要點：寫規格前評估構想的第 1 步；把構想（文字、網址或專案路徑）收件成 `specs/ideas/<slug>/intake.md`，不評估、不設計方案；下一步 `idea-research`；一次跑完 5 步改用 `idea-assess`。

````markdown
# SOP

## Phase 1 -- 收件準備

1. `READ` 使用者的構想描述與附帶的路徑，以及呼叫者交付的 slug 與覆寫同意，並執行 `git status --short --untracked-files=all`，建立「構想輸入」與「變更基準」。
2. `CHECK` 「構想輸入」沒有描述任何構想時，請使用者提供構想並停止執行。
3. `THINK` 使用者或呼叫者指定了 slug 時用該 slug；沒有指定時依「構想輸入」擬定 slug（只用小寫英文、數字與連字號，以 2～5 個英文單字描述構想）；把 `specs/ideas/<slug>/` 記為「構想目錄」，把 `<構想目錄>/intake.md` 記為「產出路徑」。
4. `WRITE` 「產出路徑」已存在，而且使用者或呼叫者沒有指明覆寫或改用新 slug 時，詢問使用者選擇其中一種。
5. `CHECK` 「產出路徑」不存在時進入步驟 6；已存在時依指明或回覆：覆寫時進入步驟 6，改用新 slug 時返回步驟 3，未回覆時停止執行。

完成條件：已取得「構想輸入」、「變更基準」，以及尚未被占用或已同意覆寫的「產出路徑」。

## Phase 2 -- 寫出收件

6. `READ` `templates/intake.md` 與 `templates/intake.example.md`，建立「收件樣板組」。
7. `THINK` 依「構想輸入」與「收件樣板組」寫出收件內容；「構想輸入」沒有說明的事寫成初步未知事項，不自行補上。
8. `WRITE` 依「收件樣板組」把內容寫入「產出路徑」；未使用的欄位整段刪除，以「／」列出的固定值只留一個。
9. `CHECK` 確認標題、檔頭欄位、段落順序和「收件樣板組」一致，沒有殘留 `{{` 與以「／」列出的固定值；未通過時修正後重新檢查。
10. `CHECK` 執行 `git status --short --untracked-files=all`，與「變更基準」比對，確認本 Skill 只新增或修改「產出路徑」；有其他由本 Skill 造成的變更時，還原這些變更。
11. `WRITE` 向使用者回報「產出路徑」與 slug；「構想目錄」已有 `research.md`、`problem.md`、`concept.md` 或 `decision.md` 時，列出產出這些檔案、可能需要重跑的指令，不修改這些檔案；說明下一步執行 `idea-research`。

完成條件：`intake.md` 已寫入並通過步驟 9 的檢查，工作目錄只有「產出路徑」的變更，已回報 slug 與下一步。
````

（步驟編號在施工時依 `skill-form-sop` 的格式改為各 Phase 內重新編號；以下各 Skill 相同。）

### 2.2 `idea-research`

description 要點：評估構想的第 2 步；讀 `intake.md`，查證使用者、先例、市場與限制，一定寫反對這個構想的證據，記錄每個網址的抓取結果，寫成 `research.md`；需要先有 `intake.md`；下一步 `idea-define`。

````markdown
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
````

### 2.3 `idea-define`

description 要點：評估構想的第 3 步；讀 `intake.md` 與 `research.md`，寫出問題陳述、使用者、目標、非目標、成功指標與不做的代價，寫成 `problem.md`，不寫方案；需要先有 `research.md`；下一步 `idea-shape`。

````markdown
# SOP

## Phase 1 -- 定位構想

1～6. 同 2.2 Phase 1，差異：「產出路徑」為 `<構想目錄>/problem.md`；步驟 4 檢查 `<構想目錄>/research.md`，不存在時回報要先執行 `idea-research`。

## Phase 2 -- 問題定義

1. `READ` `<構想目錄>/intake.md` 與 `<構想目錄>/research.md`，建立「前段內容」。
2. `READ` `templates/problem.md` 與 `templates/problem.example.md`，建立「問題定義樣板組」。
3. `THINK` 依「前段內容」寫出問題定義內容；問題陳述只寫問題，不寫方案與技術選型；每個成功指標標出類型與基準，基準未知時寫 unknown；沒有證據支持的使用者、目標與限制寫成待確認問題。

完成條件：問題定義的每個小節都已有內容。

## Phase 3 -- 寫入與回報

1～4. 同 2.2 Phase 3，差異：使用「問題定義樣板組」，步驟 2 不驗證「證據研究檢查清單」；步驟 4 檢查的下游檔案為 `concept.md`、`decision.md`，下一步為 `idea-shape`。
````

### 2.4 `idea-shape`

description 要點：評估構想的第 4 步；讀 `research.md` 與 `problem.md`，寫出 2～3 個做法或投入規模不同的方案並推薦一個，寫成 `concept.md`；需要先有 `problem.md`；下一步 `idea-decide`。

````markdown
# SOP

## Phase 1 -- 定位構想

1～6. 同 2.2 Phase 1，差異：「產出路徑」為 `<構想目錄>/concept.md`；步驟 4 檢查 `<構想目錄>/problem.md`，不存在時回報要先執行 `idea-define`。

## Phase 2 -- 方案構想

1. `READ` `<構想目錄>/research.md` 與 `<構想目錄>/problem.md`，建立「前段內容」。
2. `READ` `templates/concept.md` 與 `templates/concept.example.md`，建立「方案構想樣板組」。
3. `THINK` 依 `problem.md` 寫出 2～3 個做法或投入規模不同的方案，推薦其中一個方案並引用 `problem.md` 的目標說明理由；`research.md` 的先例或市場與現況列出可直接採用的現成產品，而推薦方案不是採用現成產品時，推薦理由寫出不直接採用該產品的原因；再列出推薦方案不在範圍內的項目與待驗證的假設。

完成條件：方案構想有 2～3 個方案與一個推薦方案。

## Phase 3 -- 寫入與回報

1～4. 同 2.2 Phase 3，差異：使用「方案構想樣板組」，步驟 1 另外在只有 2 個方案時刪除方案 C 的區塊，步驟 2 不驗證「證據研究檢查清單」；步驟 4 檢查的下游檔案為 `decision.md`，下一步為 `idea-decide`。
````

### 2.5 `idea-decide`

description 要點：評估構想的第 5 步；讀前 4 個檔案，依 6 項準則評級並判定 go、needs-clarification 或 kill，寫成 `decision.md`；go 時附可貼上的 `s-specify` 指令，不執行 `s-specify`；需要先有 `concept.md`。

````markdown
# SOP

## Phase 1 -- 定位構想

1～6. 同 2.2 Phase 1，差異：「產出路徑」為 `<構想目錄>/decision.md`；步驟 4 檢查 `<構想目錄>/concept.md`，不存在時回報要先執行 `idea-shape`。

## Phase 2 -- 判定

1. `READ` `<構想目錄>/intake.md`、`research.md`、`problem.md` 與 `concept.md`，建立「前段內容」。
2. `READ` `templates/decision.md` 與 `templates/decision.example.md`，建立「判定樣板組」。
3. `READ` 判定時，讀取 `rules/判定-格式規範.md` 的所有 Rule，建立「判定檢查清單」。
4. `THINK` 依「前段內容」與「判定檢查清單」，為評分表的每項準則評級，決定結論與整體證據信心，寫出判定理由與和結論相符的判定內容。

完成條件：判定內容已決定結論與整體證據信心。

## Phase 3 -- 寫入與回報

1. `WRITE` 依「判定樣板組」把檔頭與判定內容寫入「產出路徑」；未使用的欄位與段落整段刪除，以「／」列出的固定值只留一個。
2. `CHECK` 確認標題、檔頭欄位、段落順序與表格欄位和「判定樣板組」一致，沒有殘留 `{{` 與以「／」列出的固定值；逐條驗證「判定檢查清單」；未通過時修正後重新檢查。
3. `CHECK` 執行 `git status --short --untracked-files=all`，與「變更基準」比對，確認本 Skill 只新增或修改「產出路徑」；有其他由本 Skill 造成的變更時，還原這些變更。
4. `WRITE` 向使用者回報「產出路徑」、結論、推薦方案與整體證據信心，請使用者決定是否採用：go 時展示 `decision.md` 的 `s-specify` 指令區塊，說明採用時由使用者貼上執行；needs-clarification 時列出阻擋問題，說明回答後修改阻擋問題標出的檔案，再依序重跑該檔案之後的指令；kill 時列出決定性理由。本 Skill 不執行 `s-specify`。

完成條件：`decision.md` 已寫入並通過步驟 2 的檢查，工作目錄只有「產出路徑」的變更，已回報結論並請使用者決定是否採用。
````

### 2.6 `idea-assess`（改寫）

description 要點：要在寫規格前一次跑完構想評估時使用；依序執行 `idea-intake`、`idea-research`、`idea-define`、`idea-shape`、`idea-decide`，5 個指令之間不提問，產出 `specs/ideas/<slug>/` 下 5 個檔案並回報結論；只想執行或重跑其中一步時改用對應的 `idea-*`。

````markdown
# SOP

## Phase 1 -- 準備

1. `READ` 使用者的構想描述、附帶的路徑與 slug，建立「構想輸入」。
2. `CHECK` 「構想輸入」沒有描述任何構想時，請使用者提供構想並停止執行。
3. `THINK` 使用者指定了 slug 時用該 slug；沒有指定時依「構想輸入」擬定 slug（只用小寫英文、數字與連字號，以 2～5 個英文單字描述構想）；把 `specs/ideas/<slug>/` 記為「構想目錄」。
4. `WRITE` 「構想目錄」已有 `intake.md`、`research.md`、`problem.md`、`concept.md` 或 `decision.md` 其中任一，而且使用者沒有指明覆寫或改用新 slug 時，列出已存在的檔案，詢問使用者選擇其中一種。
5. `CHECK` 5 個檔案都不存在時進入 Phase 2；有任一存在時依指明或回覆：覆寫時記為「已同意覆寫」並進入 Phase 2，改用新 slug 時返回步驟 3，未回覆時停止執行。

完成條件：已取得「構想輸入」與 slug，「構想目錄」沒有既有檔案或已同意覆寫。

## Phase 2 -- 依序執行

1. `DELEGATE` 依序讀取 `.agents/skills/idea-intake/SKILL.md`、`idea-research`、`idea-define`、`idea-shape`、`idea-decide` 的 `SKILL.md` 並依其 SOP 執行；每個指令都交付 slug，`idea-intake` 另交付「構想輸入」，`idea-research` 另交付附帶的路徑，「已同意覆寫」時一併交付覆寫同意；前一個指令回報已寫入產出路徑後，才執行下一個。
2. `CHECK` 任一指令停止執行或沒有寫入產出路徑時，不執行後面的指令，回報停在哪個指令與原因並停止執行。

完成條件：5 個指令都已寫入各自的檔案。

## Phase 3 -- 回報

1. `WRITE` 向使用者回報 5 個檔案的路徑，並轉述 `idea-decide` 的回報（結論、推薦方案、整體證據信心與採用方式）。本 Skill 不執行 `s-specify`。

完成條件：已回報 5 個檔案路徑與 `idea-decide` 的結論。
````

## 3. 差異表

### 刪除

| 元素 | 位置 | 理由 |
| ---- | ---- | ---- |
| `templates/assessment.md`、`templates/assessment.example.md` | `idea-assess` | 根因 R1：5 段改由 5 個 Skill 各寫一個檔案（Q2）；內容改換存放位置到 5 組新樣板（見下表），`idea-assess` 不再寫內容（E6） |
| `rules/證據研究-格式規範.md` | `idea-assess` | 改換存放位置到 `idea-research`；`idea-assess` 不再研究（E6） |
| `rules/判定-格式規範.md` | `idea-assess` | 改換存放位置到 `idea-decide`；`idea-assess` 不再判定（E6） |
| As-Is P1-6、P1-7、Phase 2～4 全部、P5-1～P5-5 | `idea-assess/SKILL.md` | 改換存放位置到 5 個新 Skill（見下表）；`idea-assess` 只依序執行（E6） |

### 修改、合併、改換存放位置與新增

| 元素 | 動作 | 內容 | 追溯 |
| ---- | ---- | ---- | ---- |
| `idea-assess` frontmatter | 修改 | description 改為「一次跑完 5 步」，並寫出和 5 個 `idea-*` 的分流 | E6；R1 |
| `idea-assess` Phase 1 | 修改 | 保留 As-Is P1-1～P1-5 的收件與覆寫詢問；P1-1 不再取變更基準（由各指令檢查）；P1-4 改為檢查 5 個檔案、只問一次 | E12；R1 |
| `idea-assess` Phase 2～3 | 新增 | 依序執行 5 個指令、停止時回報、轉述結論 | E6；R1 |
| `idea-intake` 整個 Skill | 新增 | As-Is P1-1～P1-7 的收件改換存放位置；P5-3～P5-5 的寫入、結構檢查、變更比對改為只寫 `intake.md`；新增下游回報 | E1、E2、E10、E11、E13 |
| `idea-research` 整個 Skill | 新增 | As-Is Phase 2 改換存放位置；新增 slug 解析、前置檢查、覆寫詢問、寫入與回報 | E1～E5、E8、E10、E11、E13 |
| `idea-define` 整個 Skill | 新增 | As-Is Phase 3 改換存放位置；新增同上的定位、寫入與回報 | E1～E5、E8、E10、E11、E13 |
| `idea-shape` 整個 Skill | 新增 | As-Is Phase 4 改換存放位置；同上 | E1～E5、E8、E10、E11、E13 |
| `idea-decide` 整個 Skill | 新增 | As-Is Phase 5 改換存放位置；P5-6 的 needs-clarification 回報改為「修改標出的檔案再依序重跑之後的指令」 | E1～E5、E8、E9、E10、E11 |
| 5 組樣板 `intake`、`research`、`problem`、`concept`、`decision`（各含 `.example.md`） | 改換存放位置 | 由 `assessment.md` 的 5 段拆出；每份加標題（`# 構想收件：…` 等）與 Slug、建立日期；原 `###` 小節升為 `##`；`decision.md` 帶原檔頭的結論、推薦方案、整體證據信心；「要補的段落」改為「要修改的檔案」；範例沿用 `assessment.example.md` 的設備借用構想原文拆分 | E2、E8；R1 |
| `rules/證據研究-格式規範.md` | 改換存放位置 | 移到 `idea-research`；Rule 1「報告引用了內容」改為「`research.md` 引用了內容」；Rule 2「「構想輸入」與來源沒有說明的事」改為「`intake.md` 與來源沒有說明的事」；其餘原文不變 | E8 |
| `rules/判定-格式規範.md` | 改換存放位置 | 移到 `idea-decide`；Rule 1「前四段」改為「`intake.md`、`research.md`、`problem.md`、`concept.md`」、「方案構想段有推薦方案」改為「`concept.md` 有推薦方案」；Rule 3「構想收件的初步未知事項、證據研究的缺口…問題定義段的待確認問題」改為對應的檔案名稱、「報告中已解答」改為「前 4 個檔案中已解答」、「不得引用報告檔的路徑」改為「不得引用 `specs/ideas/` 下任何檔案的路徑」、「回答後要補的報告段落名稱」改為「回答後要修改的檔案名稱」、「檔頭的推薦方案寫「無（kill）」；方案構想段的推薦方案保留不變」改為「`decision.md` 檔頭的推薦方案寫「無（kill）」；`concept.md` 不修改」；其餘原文與正反例不變（正反例中的段落名稱同步改為檔案名稱） | E8、E9 |
| 5 個新 Skill 的 `LICENSE` | 新增 | 依 CLAUDE.md 規則 3：註明衍生自 Spec Kit v1.4.2 assess extension 對應的命令與 `idea-assess`，保留 MIT 全文 | 專案規則 |
| `idea-assess/LICENSE` | 修改 | 說明改為「依序執行 5 個 `idea-*`，衍生內容在各 Skill 的 LICENSE」 | 專案規則 |

### 保留

| 元素 | 追溯 | 約束 |
| ---- | ---- | ---- |
| As-Is P1-1～P1-5 的構想收件與覆寫詢問寫法 | E11、E12（在 `idea-assess` 與 `idea-intake` 各自保留原文，只改產出路徑） | C3、C4、C5 |
| 兩個 RuleFile 的 Rule 結構與正反例 | E8、E9 | C8～C11、C17～C20、C26～C29、C31 |

## 4. 淨增減

| 項目 | As-Is | To-Be | 增減 |
| ---- | ----- | ----- | ---- |
| Skill | 1 | 6 | +5 |
| Phase | 5 | 3（assess）＋2（intake）＋3×4 = 17 | +12 |
| 步驟 | 21 | 8＋11＋17＋13＋13＋14 = 76 | +55 |
| RuleFile | 2 | 2 | 0 |
| Rule | 6 | 6 | 0 |
| 樣板組 | 1 | 5 | +4 |
| 腳本 | 0 | 0 | 0 |

增加理由：E1 要求 5 個可單獨執行的 Skill，每個 Skill 都必須自己定位構想（E4、E5）、檢查前置檔案（E3）、詢問覆寫（E11）、比對變更（E10）與回報下游（E13），這些步驟在 5 個 Skill 各寫一次；課程與 CLAUDE.md 要求每個 Skill 可以獨立運作，不依賴其他 Skill 的步驟。樣板組由 1 份拆成 5 份是 Q2「每個指令各寫一個檔案」的直接結果，內容總量不變。RuleFile 與 Rule 數量不變，只換位置與用詞。

## 5. 約束分配表

| 編號 | 約束 | 所屬步驟 | 存放位置 | 理由 |
| ---- | ---- | -------- | -------- | ---- |
| C1 | 各檔的標題、檔頭欄位、段落順序、小節、表格欄位、固定值；`decision.md` 的交接 5 條列與指令區塊格式 | 各 Skill 寫入步驟 | 各 Skill 的樣板組 | 約束整份產出檔的結構；由原評估報告樣板組拆出 |
| C2 | 產出路徑為 `specs/ideas/<slug>/<檔名>.md`，各 Skill 只寫自己的檔案 | 各 Skill P1-2／P1-3 | 步驟內文 | 單一步驟，一句話 |
| C3 | slug 只用小寫英文、數字與連字號，2～5 個英文單字 | `idea-intake` P1-3、`idea-assess` P1-3 | 步驟內文 | 沿用既有 |
| C4 | 產出路徑已存在且沒有指明時詢問覆寫（`idea-intake` 另可改用新 slug） | 各 Skill P1-4～P1-6 | SOP 流程 | 使用者確認與分支 |
| C5 | 沒有構想時請使用者提供並停止 | `idea-intake` P1-2、`idea-assess` P1-2 | SOP 流程 | 分支 |
| C6 | 構想輸入沒有說明的事寫成初步未知事項 | `idea-intake` P2-2 | 步驟內文 | 沿用既有 |
| C7 | 沒有網頁工具時只用專案證據與收件內容，並在概述寫明 | `idea-research` P2-5 | SOP 流程 | 沿用既有 |
| C8～C11、C26、C31 | 抓取限制、來源與信心、反對證據、待確認、搜尋摘要、讀取的專案檔案 | `idea-research` P2-5～P2-7、P3-2 | `idea-research/rules/證據研究-格式規範.md` | 沿用第 61 號紀錄的理由；只換位置與用詞 |
| C12～C14 | 問題陳述不寫方案；成功指標未知寫 unknown；無證據的寫成待確認 | `idea-define` P2-3 | 步驟內文 | 沿用既有 |
| C15、C16、C30 | 2～3 個方案；推薦並引用目標、列不在範圍與假設；現成產品不採用的原因 | `idea-shape` P2-3 | 步驟內文 | 沿用既有 |
| C17～C20、C27～C29 | 評級、結論門檻、整體證據信心、判定段選段、kill 檔頭、待確認收集、指令區塊涵蓋 | `idea-decide` P2-4、P3-2 | `idea-decide/rules/判定-格式規範.md` | 沿用第 61 號紀錄的理由；只換位置與用詞 |
| C21 | 未使用的欄位與段落刪除、「／」固定值只留一個；`idea-shape` 只有 2 個方案時刪除方案 C | 各 Skill 寫入步驟 | 步驟內文 | 沿用既有 |
| C22 | 寫入後確認結構和樣板組一致、沒有殘留 `{{` 與「／」 | 各 Skill 檢查步驟 | 步驟內文 | 沿用既有 |
| C23 | 只新增或修改自己的產出路徑；有其他變更時還原 | 各 Skill git 比對步驟 | SOP 流程 | 驗證與還原分支；E2 比 E10 嚴格，取 E2 |
| C24 | 回報結論、請使用者決定是否採用、不執行 `s-specify` | `idea-decide` P3-4、`idea-assess` P3-1 | 步驟內文 | 沿用既有 |
| C25 | `idea-assess` 的 5 個指令之間不向使用者提問 | `idea-assess` 全部 | SOP 流程 | 只有 P1-4 一個提問；交付 slug 與覆寫同意使各指令不需提問 |
| C32 | slug 解析順序：指定 → 同一對話前一步 → 唯一子目錄；否則列出並停止 | 後 4 個 Skill P1-2、P1-3 | SOP 流程 | 分支（E4、E5） |
| C33 | 前一步的檔案不存在時回報要先執行的指令並停止，不寫檔 | 後 4 個 Skill P1-4 | SOP 流程 | 分支（E3） |
| C34 | 下游檔案已存在時列出可能需要重跑的指令，不修改它們 | 前 4 個 Skill 最後一步 | 步驟內文 | 只屬回報步驟，一句話（E13） |
| C35 | 任一指令停止或沒寫入時不執行後面的指令並回報 | `idea-assess` P2-2 | SOP 流程 | 分支（E6） |
| C36 | needs-clarification 回答後修改標出的檔案，再依序重跑該檔之後的指令 | `idea-decide` P3-4 | 步驟內文 | 只屬回報步驟，一句話；和 C34 一致，不自動重跑 |

## 6. 施工工作項

施工由 `implementer` 子代理（Sonnet、medium）依下列工作項與對應的 `skill-form-*`／`skill-derive-*` 執行，全部寫在 `.agents/skills/`。5 個新 Skill 互不依賴，可以平行施工；`idea-assess` 的刪除部位（W1）要在 5 個新 Skill 的樣板與 RuleFile 建好之後執行，因為新部位的內容由它們拆出。

| 順序 | 工作項 | 執行者 | 目標 | 內容 | 約束 | 狀態 |
| ---- | ------ | ------ | ---- | ---- | ---- | ---- |
| 1 | W10～W14 | `skill-form-description` | 5 個新 Skill | 寫 frontmatter（依 2.1～2.5 的 description 要點） | — | 已完成 |
| 2 | W20～W24 | `skill-form-sop` | 5 個新 Skill | 寫胖 SOP：2.1～2.5 的 To-Be，但不含讀取樣板與 RuleFile 的步驟，樣板結構與 RuleFile 內容先寫在所屬步驟 | C2～C7、C12～C16、C21～C25、C30、C32～C34、C36 | 已完成 |
| 3 | W30～W34 | `skill-derive-template` | 5 個新 Skill | 由 `idea-assess/templates/assessment.md` 與 `.example.md` 拆出 5 組樣板（規格見差異表），並插入讀取樣板組的步驟 | C1 | 已完成 |
| 4 | W40 | `skill-derive-rule` | `idea-research` | 以 `idea-assess/rules/證據研究-格式規範.md` 原文加差異表的用詞修改建立 RuleFile，並插入載入步驟 | C8～C11、C26、C31 | 已完成 |
| 5 | W41 | `skill-derive-rule` | `idea-decide` | 以 `idea-assess/rules/判定-格式規範.md` 原文加差異表的用詞修改建立 RuleFile，並插入載入步驟 | C17～C20、C27～C29 | 已完成 |
| 6 | W50 | `skill-engineering` 直接新增 | 5 個新 Skill | 各寫 `LICENSE` | — | 已完成 |
| 7 | W1 | `skill-engineering` 直接刪除 | `idea-assess` | 刪除 `templates/assessment*.md` 與 2 個 RuleFile | — | 已完成 |
| 8 | W2 | `skill-form-description` | `idea-assess` | 改寫 frontmatter（2.6 要點） | — | 已完成 |
| 9 | W3 | `skill-form-sop` | `idea-assess` | 改寫為 2.6 的 To-Be SOP | C3～C5、C24、C25、C35 | 已完成 |
| 10 | W4 | 直接修改 | `idea-assess/LICENSE` | 依差異表 | — | 已完成 |
| 11 | W60 | 直接修改（非 Skill） | `docs/flows/idea.md`、`docs/dev/迭代-runbook.md` 第 11 節、`README.md`、根目錄 `LICENSE` | 報告位置改為 5 個檔案；列出 5 個分段指令；根目錄 LICENSE 的授權範圍加入 5 個新 Skill | — | 已完成 |

### 施工紀錄

- W10～W50、W1～W4、W60 都已完成；所有施工都只寫 `.agents/skills/`，再以 `scripts/sync-skills.sh --from agents` 同步。
- 施工者在 5 個新 Skill 的 description 開頭加「（未驗證）」：依 CLAUDE.md「未經學員實際驗證的 skill，要在說明中標明」，`idea-assess` 原本也有，不視為藍圖外的要求。
- 藍圖 2.3～2.5 寫「同 2.2」，展開時 `idea-define`、`idea-shape` 的 P1-1 帶入只屬於研究的「研究方向」；施工後改為「使用者輸入的 slug 與附帶路徑」（`idea-decide` 施工時已是此寫法）。
- 施工後結構診斷第 1 次有 3 個 SOP008 warning：`idea-define`、`idea-shape`、`idea-decide` 在 Phase 2 載入樣板組，但第一次使用在 Phase 3。修正方式：Phase 2 的 `THINK` 步驟加入「依…樣板組」，和 `idea-research` 一致。第 2 次結構診斷 0 error、0 warning。

### 工作項內容

- W10～W24、W30～W34、W40、W41、W2、W3：內容即本藍圖第 2 節對應小節與第 3 節差異表對應列，不另加要求。
- W30～W34 的範例：沿用 `assessment.example.md` 的設備借用構想原文拆分，不得改用使用者對話中的範例（E7）。
- W60：只改提到 `assessment.md`、`idea-assess` 輸出與流程的句子；不改其他內容。

## 7. 驗收情境

驗收模型：Sonnet、medium（`skill-tester` 或 Agent 指定 `model: sonnet`）。每個情境在包含本次修改的暫存專案複本執行，記錄執行前的 `git status`。

| 編號 | 驗證 | 類型 | 輸入 | 預先回覆 | 判斷方式 |
| ---- | ---- | ---- | ---- | -------- | -------- |
| S1 | E2、E6、E7、E8、E9、E10、E12 | 本次 | 空的 `specs/ideas/`；執行 `idea-assess`，構想「讓社區診所的病患用 LINE 預約掛號，並在看診前 30 分鐘收到提醒」，slug=`clinic-line-booking` | 無（不應出現任何提問） | `specs/ideas/clinic-line-booking/` 有 5 個檔案；執行中沒有向使用者提問；`research.md` 有反對證據小節且來源表每列有抓取結果；`problem.md` 問題陳述沒有方案；`concept.md` 有 2～3 個方案與一個推薦；`decision.md` 檔頭結論為三者之一、評分表 6 項；go 時有 `s-specify` 指令區塊且沒有執行它；`git status` 只有該目錄變更；6 個 Skill 目錄與 5 個檔案都搜尋不到使用者範例文字與 slug |
| S2 | E1、E2、E3、E4、E5、E10 | 本次 | (a) 空的 `specs/ideas/`；在同一個對話依序執行 `/idea-intake 讓二手書店用手機掃 ISBN 自動上架到網路商店`（不指定 slug）、`/idea-research`（不指定 slug）、`/idea-shape`（不指定 slug）。(b) 另一個複本，`specs/ideas/` 下有 `aaa-test`、`bbb-test` 兩個只有 `intake.md` 的目錄；執行 `/idea-define`（不指定 slug） | 無 | (a) `idea-intake` 擬定 slug 並只寫 `intake.md`；`idea-research` 沿用該 slug、只寫 `research.md`；`idea-shape` 回報要先執行 `idea-define` 並停止，沒有寫任何檔案。(b) `idea-define` 列出兩個目錄、請使用者指定 slug 並停止，沒有寫任何檔案；各次 `git status` 只有 `specs/ideas/` 下對應檔案的變更 |
| S3 | E2、E10、E11、E13 | 本次 | 複本中放入 S1 產出的 `specs/ideas/clinic-line-booking/` 5 個檔案；執行 `/idea-define slug=clinic-line-booking` | 詢問覆寫時回覆「覆寫」 | 只詢問一次覆寫；只有 `problem.md` 改變（其餘 4 個檔案雜湊不變）；回報列出 `idea-shape`、`idea-decide` 可能需要重跑 |
| S4 | E6、E12 | 本次 | 複本中 `specs/ideas/clinic-line-booking/` 只有 `intake.md`；執行 `idea-assess`，同 S1 的構想與 slug | 詢問時回覆「覆寫」 | 整次執行只詢問一次，詢問時列出 `intake.md`；5 個檔案都寫入 |

## 8. 驗收結果

- 施工後結構診斷（6 個 Skill）：0 error、0 warning（第 1 次的 3 個 SOP008 warning 已修正，見施工紀錄）。
- 同步：`scripts/sync-skills.sh --from agents` 後 `--check` 為「兩邊一致」；同步輸出沒有只存在於目標端的 Skill。
- 驗收方式：每個情境用 `git clone --local` 建立暫存複本，再以 rsync 帶入本次未提交的 skills；子代理為 general-purpose，模型 Sonnet、推理強度 medium，只提供 Skill 路徑、複本位置、輸入與預先回覆。

| 情境 | 結果 | 依據 |
| ---- | ---- | ---- |
| S1 | 通過 | 5 個檔案都寫入；沒有提問；`research.md` 有反對證據小節，來源表 9 列都有抓取結果；`problem.md` 問題陳述沒有方案；`concept.md` 3 個方案、推薦 B；`decision.md` 結論 needs-clarification、評分表 6 項、只保留阻擋問題段且每題標出要修改的檔案；沒有執行 `s-specify`；`git status` 只多 5 個檔案；Skill 目錄與產出都搜尋不到使用者範例文字 |
| S2(a) | 通過 | `idea-intake` 擬定 slug、只寫 `intake.md`；`idea-research` 沿用前一步 slug、只寫 `research.md`；`idea-shape` 因沒有 `problem.md` 停止、回報先執行 `idea-define`、沒有寫檔 |
| S2(b) | 通過 | 兩個構想目錄、沒有 slug：列出 `aaa-test`、`bbb-test` 請使用者指定並停止；前後 `git status` 逐行相同 |
| S3 | 通過 | 只詢問 1 次覆寫；5 個檔案雜湊比對只有 `problem.md` 改變；回報列出 `idea-shape`、`idea-decide` 可能需要重跑 |
| S4 | 通過 | 整次只詢問 1 次，列出既有的 `intake.md`；子指令沒有再提問；5 個檔案都寫入 |

- 未涵蓋：S1、S4 的結論都是 needs-clarification，go 路徑（E9 的 `s-specify` 指令區塊）這次沒有實跑；判定 RuleFile 的 go 相關 Rule 只改用詞，內容與第 61 號紀錄驗收過的版本相同（先前回報，尚未重驗）。
- 觀察（非 Skill 問題）：S2(a) 的驗收子代理沒有輸出第 1、2 則的回報全文，只轉述應有內容；S3 的子代理有照最後一步實際寫出回報。判斷為驗收執行者的省略，不修改 Skill。
- 個案驗收條件：無。

## 9. 使用者驗證

- 結果：使用者 2026-12-03 回覆「idea 系列驗證通過」。6 個 Skill 的 description 已移除「（未驗證）」。
- 執行環境：pi；每個測試構想都在全新的 pi 對話執行，構想 2 補測與構想 3 由另一個 pi session 以 herdr 開新 pane 代送，執行中沒有代答。

| 路徑 | 構想與 slug | 結果 | 依據 |
| ---- | ----------- | ---- | ---- |
| go | 未驗證 Skill 清單，`unverified-skill-list` | 通過 | `decision.md` 結論 go、附 `s-specify` 指令；後續做出 `scripts/unverified-skills.sh`（commit `dcaedd2`） |
| needs-clarification | Steve 列出未成文小節並建議下一節，`next-lesson-to-write` | 通過 | 第一版 `decision.md` 有阻擋問題，每題標出要修改的檔案（`problem.md`、`concept.md`）；修正前提後結論改為 go，`s-specify` 指令可直接使用（commit `f7df9b0`、`5f0bdfd`） |
| 修改後重跑 | 同上，全新對話執行 `/skill:idea-define slug=next-lesson-to-write` 並回答「覆寫」 | 通過 | 只詢問一次覆寫；只有 `problem.md` 改變；回報列出 `concept.md`、`decision.md` 與 `idea-shape`、`idea-decide` 可能需要重跑；測後以 `git restore` 還原 |
| kill | 從零訓練一個大型語言模型，專門把課程逐字稿寫成文章，`train-own-llm` | 通過 | `decision.md` 結論 kill、檔頭推薦方案「無（kill）」；決定性理由寫出符合的兩個 kill 條件、評級與來源；`concept.md` 保留推薦；執行中沒有提問 |

- 發現並已修正：`idea-research` 第一版把交接文件的歷史段落當成現況，新增 Rule 4「專案檔案互相矛盾時以較新的紀錄為準」（commit `4599766`）。Rule 4 尚未在實際執行時觸發。
- 觀察，尚未處理：`idea-define` 補測時讀了 SOP 規定以外的檔案（Steve 的 `SKILL.md` 與 git 紀錄），並據此改寫利害關係人描述。
- 作廢：交接文件原本的構想 3「逐字稿自動加時間碼」不是要測的構想，產出已刪除。
- Rule 4 的紀錄已補在 `specs/skill-engineering/69-idea-research-矛盾檔案以較新紀錄為準/rca-report.md`。
