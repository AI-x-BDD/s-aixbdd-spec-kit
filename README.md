# s-aixbdd-spec-kit

一套給 Claude Code 和 Codex 使用的規格驅動開發（SDD）Skills。從一句需求開始，讓 AI 寫規格、研究技術選項、規劃畫面與資料，再拆解任務、實作，最後逐項對照程式與規格。

這是水球軟體學院《AI x BDD》第三章的作品。我以 [Spec Kit](https://github.com/github/spec-kit) 為起點，用六次迭代做出「精密實驗設備借用中心」。從成員預約到管理員追蹤逾期借用，每一輪都留下規格、設計與驗證紀錄。

[快速開始](#quick-start) · [Skills 與產出](#features) · [六次迭代](#六次迭代) · [用法範例](#用法範例) · [道館三完成條件](#道館三完成條件對照)

![SDD 主流程。需求經過規格、技術研究與系統分析，分別規劃 UI、API 和資料，再拆任務、檢查文件、實作和比對程式。](assets/readme-banner.png)

## Demo 影片

| [自己做一套 SDD Skills，從一句需求跑六輪做出設備借用系統](https://youtu.be/q_Y18L94j9E) | 章節 |
| --- | --- |
| [![播放道館三介紹影片](https://img.youtube.com/vi/q_Y18L94j9E/hqdefault.jpg)](https://youtu.be/q_Y18L94j9E) | [00:00](https://youtu.be/q_Y18L94j9E?t=0) 這套 Skills 怎麼運作<br>[00:20](https://youtu.be/q_Y18L94j9E?t=20) 審核、領取與改期<br>[00:38](https://youtu.be/q_Y18L94j9E?t=38) 從規格到頁面<br>[01:02](https://youtu.be/q_Y18L94j9E?t=62) 用 `converge` 找出漏做的需求<br>[01:19](https://youtu.be/q_Y18L94j9E?t=79) 新增 `notification-plan`<br>[01:42](https://youtu.be/q_Y18L94j9E?t=102) 比較規劃與實際送出結果<br>[02:08](https://youtu.be/q_Y18L94j9E?t=128) 總結 |

影片使用展示資料。限流與自動重試由本機模擬器重現，最後的 Discord 畫面來自實際送出紀錄。

## Quick Start

**看一輪完整的開發過程**，可以直接從第六輪的[逾期通知需求](specs/008-overdue-discord-notification/spec.md)開始，接著看[通知設計](specs/008-overdue-discord-notification/notification/plan.md)、[實作任務](specs/008-overdue-discord-notification/tasks.md)和[實作後檢查](specs/008-overdue-discord-notification/convergence.md)。

**在本機操作設備借用系統**，請先安裝 Node.js 24 以上、Docker 和 Docker Compose。以下步驟會啟動 PostgreSQL 18，並重設展示資料。請使用獨立的本機展示資料庫。

```bash
git clone https://github.com/AI-x-BDD/s-aixbdd-spec-kit.git
cd s-aixbdd-spec-kit/apps/equipment-loan
npm install
npm --prefix backend install
npm --prefix frontend install
cp -n backend/.env.example backend/.env
docker compose up -d --wait
npm run db:migrate
npm run db:seed
```

在 `apps/equipment-loan/` 開三個終端機，各執行一行。先啟動本機 Discord 模擬器，再啟動後端與前端。

```bash
npm --prefix backend run discord:sim
npm --prefix backend run dev
npm --prefix frontend run dev
```

開啟 [http://localhost:5173](http://localhost:5173)，用「預建展示帳號快速帶入」選擇角色，再輸入驗證碼。試著用一般視窗以成員身分預約需審核的設備，再用無痕視窗以管理員身分開啟「審核與借用管理」，核准同一筆申請。

[系統操作、測試與模擬器設定](apps/equipment-loan/README.md) · [前端原始碼](apps/equipment-loan/frontend/) · [後端原始碼](apps/equipment-loan/backend/)

## Features

以下用「設備逾期未還時，通知管理員」示範每個 Skill 解決的問題。點選右欄可以直接查看該輪的文件。

| 開發階段 | Skill 與工作 | 第六輪產出 |
| --- | --- | --- |
| 定義需求 | `s-specify` 寫出逾期條件、通知狀態與驗收情境。有歧義時，`clarify-over-specs` 透過 `clarify` 訪談並寫回答案。 | [功能規格](specs/008-overdue-discord-notification/spec.md) |
| 研究技術 | `technical-research` 比較排程、傳送及重試方式。 | [技術研究](specs/008-overdue-discord-notification/research.md) |
| 設計系統 | `system-analysis` 確認介面依賴，再分批委派 `ui-plan`、`api-plan`、`data-plan`。 | [系統分析](specs/008-overdue-discord-notification/plan.md) · [畫面](specs/008-overdue-discord-notification/ui/plan.md) · [API](specs/008-overdue-discord-notification/contracts/openapi.yaml) · [資料模型](specs/008-overdue-discord-notification/data/data-model.dbml) |
| 規劃通知 | 在拆任務前另行執行 `notification-plan`，定義排程、送出結果與失敗處理。 | [通知規劃](specs/008-overdue-discord-notification/notification/plan.md) |
| 拆解與檢查 | `tasks` 拆出可執行的任務。`analyze` 檢查文件是否一致、需求是否都有對應任務。 | [任務](specs/008-overdue-discord-notification/tasks.md) · [分析報告](specs/008-overdue-discord-notification/analysis.md) |
| 實作與核對 | `implement` 依任務修改程式。`converge` 逐項比對文件與程式，列出仍需處理的缺口。 | [程式碼](apps/equipment-loan/) · [檢查紀錄](specs/008-overdue-discord-notification/convergence.md) |

跨功能的共用規則由 [`constitution`](.agents/skills/constitution/) 維護，集中放在[專案憲法](.agents/constitution/)。

### 六次迭代

| 迭代紀錄 | 使用者可以做什麼 | 規格與設計 |
| --- | --- | --- |
| [01 預約](docs/iterations/iter-1.md) | 成員登入、查看設備、預約或取消固定時段。 | [003](specs/003-equipment-loan-booking/) |
| [02 審核](docs/iterations/iter-2.md) | 管理員指定哪些設備需要人工審核，再核准或駁回申請。 | [004](specs/004-equipment-approval-review/) |
| [03 借還](docs/iterations/iter-3.md) | 管理員登記領取與歸還，成員查看借用狀態。 | [005](specs/005-equipment-pickup-return/) |
| [04 改期](docs/iterations/iter-4.md) | 成員申請新時段。需要審核時，原預約在核准前仍然有效。 | [006](specs/006-reservation-reschedule/) |
| [05 送修與停用](docs/iterations/iter-5.md) | 管理員先確認受影響的預約數，再變更設備狀態。 | [007](specs/007-equipment-maintenance-retire/) |
| [06 逾期通知](docs/iterations/iter-6.md) | 管理員在 Discord 收到提醒，也能查詢送出結果、手動重送。 | [008](specs/008-overdue-discord-notification/) |

## Why

### 任務都打勾了，程式還漏了什麼？

第六輪的規格要求後端在啟動時檢查 Webhook 設定。第一版程式直到送出第一則通知才檢查。管理員可能要等到設備逾期，才發現設定有誤。

[`converge` 第一輪檢查](specs/008-overdue-discord-notification/convergence.md)找出這個問題，也發現狀態徽章用色和更新者欄位有落差。三項缺口都交給 `tasks` 補列任務。修正後，第二輪比對已無缺口。這項檢查只比對文件和程式，實際執行結果另見[第六輪驗證紀錄](docs/iterations/iter-6.md)。

### 為什麼需要 notification-plan？

原本三支 Planner 分別處理畫面、API 和資料。新增 Discord 通知時，三個排程介面和兩個通知介面都缺少專門的設計文件。我用同一份技術研究，比較兩種規劃方式。

| 比較項目 | A 組沿用原流程 | B 組在拆任務前加入 `notification-plan` |
| --- | --- | --- |
| 追查設計依據 | `analyze` 標出缺少規劃的介面。 | 五個介面都能追溯到[通知規劃](specs/008-overdue-discord-notification/notification/plan.md)的對應章節。 |
| 模擬器的限制 | 測試任務未列出模擬器無法重現的四類回應。 | 列出這四類回應，逐項指定驗證方式。 |
| 傳送途中停機 | 送出請求後停止後端再重啟，較接近實際停機。 | 直接呼叫恢復函式，檢查中斷後的狀態。 |

這次只實作 B 組。真實 Discord 驗證了四則通知成功送出。失敗、重試與結果不明的證據來自模擬器和自動測試。

[完整 A/B 比較](docs/iterations/iter-6-ab-比較.md) · [兩組原始文件](docs/ab-test/) · [SDD 流程改善紀錄](docs/report/SDD流程不足總整理.md)

## 用法範例

在專案根目錄開啟 Claude Code 或 Codex。以下是可直接貼上的範例。執行時，Skill 可能會在 `specs/` 建立或更新文件。

**評估構想**（假設情境）

> 請用 idea-assess 評估「設備時段被取消時，通知候補成員」是否值得做。列出支持與反對的證據，先停在評估結論。

**檢查既有功能**

> 請用 converge 比對 specs/008-overdue-discord-notification/ 和 apps/equipment-loan/，檢查通知重送後的狀態是否符合規格。只追加檢查紀錄，保留前幾輪結果。

**評估錯誤回報**（假設情境）

> 請用 bug-assess 評估這則回報「管理員核准改期後，原時段仍無法預約」。先列出重現步驟、預期行為和可能原因，等我確認修法。

## Installation / Usage

Claude Code 使用 [`.claude/skills/`](.claude/skills/)，Codex 使用 [`.agents/skills/`](.agents/skills/)。在這個 repo 使用時，直接開啟專案即可。移植到其他專案時，請一併檢查各支 `SKILL.md` 引用的規則、樣板、腳本和專案憲法。

### 四種流程的入口

每種流程有一個流程檔。把第 2 行改成你的內容，再用 `/goal` 搭配整個檔案的內容執行。（未驗證：流程檔還沒有實際跑過。）

| 流程 | 什麼時候用 | 流程檔 | 用到的 Skill |
|---|---|---|---|
| 建立功能 | 已決定要做一個新功能 | [`docs/flows/build.md`](docs/flows/build.md) | `s-specify` → `technical-research` → `system-analysis` → `tasks` → `analyze` → `implement` → `converge` |
| 修復異常 | 既有行為壞了，要找原因並修正 | [`docs/flows/bugfix.md`](docs/flows/bugfix.md) | `bug-assess` → `bug-fix` → `bug-test` |
| 評估構想 | 有一個構想，還沒決定要不要做 | [`docs/flows/idea.md`](docs/flows/idea.md) | `idea-assess` |
| 自訂流程 | 要新增或改變流程、Skill 或產出物的規則 | [`docs/flows/custom.md`](docs/flows/custom.md) | `skill-engineering`、`constitution` |

課程作業的迭代另有 [迭代 runbook](docs/dev/迭代-runbook.md)，多了迭代紀錄、Skill 表現檢查與小變更路徑（第 4 節）。

<details>
<summary>查看完整流程圖，包含補列任務與錯誤修正</summary>

```mermaid
flowchart TD
  idea["idea-assess<br/>（構想評估）"] -- go，使用者決定採用 --> specify
  specify[s-specify] --> research[technical-research]
  research --> analysis["system-analysis<br/>（委派 ui-plan、api-plan、data-plan）"]
  analysis --> tasks[tasks]
  tasks --> analyze[analyze]
  analyze --> implement[implement]
  implement --> converge[converge]
  converge -- 附加任務 --> append[tasks 附加模式<br/>新增 Convergence Phase]
  append -- 只執行新 Phase --> implement
  converge -- 上游缺口 --> upstream[處理欄指名的 Skill<br/>修正上游文件]
  upstream --> converge
  converge -- 已收斂 --> verify[使用者驗證]
  verify -- 程式錯誤 --> bug["bug-assess<br/>（錯誤評估）"]
  bug -- 使用者核准修法 --> fix[bug-fix]
  fix --> btest[bug-test]
  btest --> bverify[使用者驗證修正]
  bug -- 意圖改變 --> back["轉回 SDD 流程<br/>（由寫出該內容的 Skill 修改）"]
```

</details>

<details>
<summary>其他 Skills 與來源</summary>

| Skill | 來源 | 說明 |
|---|---|---|
| `skill-engineering` | 自建（第二份作業） | 建立或優化 Skill，編排下列 `skill-form-*`、`skill-derive-*` |
| `skill-form-description`、`skill-form-sop`、`skill-form-rule`、`skill-form-template`、`skill-form-script` | 自建（第二份作業） | 撰寫 Skill 單一部位 |
| `skill-derive-rule`、`skill-derive-template`、`skill-derive-script` | 自建（第二份作業） | 為 SOP 步驟抽出部位 |
| `bug-assess`、`bug-fix`、`bug-test` | 自建，含 [github/spec-kit](https://github.com/github/spec-kit) bug extension 的衍生內容（MIT） | 錯誤修正流程：評估、修正、實測 |
| `converge` | 自建，含 [github/spec-kit](https://github.com/github/spec-kit) v1.4.2 `speckit.converge` 的衍生內容（MIT） | 實作後對照程式找出缺口，寫成 `convergence.md`；缺口由 `tasks` 附加模式寫成 Convergence Phase |
| `idea-assess` | 自建，含 [github/spec-kit](https://github.com/github/spec-kit) v1.4.2 assess extension 的衍生內容（MIT） | 依序執行 5 個 `idea-*` 指令，寫規格前評估構想值不值得做；判定寫在 `specs/ideas/<slug>/decision.md`，結論為 go、needs-clarification 或 kill；go 時附可貼上的 `s-specify` 指令 |
| `idea-intake` | 自建，含 [github/spec-kit](https://github.com/github/spec-kit) v1.4.2 assess extension 的衍生內容（MIT） | 構想評估第 1 步：收件，寫成 `specs/ideas/<slug>/intake.md` |
| `idea-research` | 自建，含 [github/spec-kit](https://github.com/github/spec-kit) v1.4.2 assess extension 的衍生內容（MIT） | 構想評估第 2 步：證據研究（含反對證據），寫成 `research.md` |
| `idea-define` | 自建，含 [github/spec-kit](https://github.com/github/spec-kit) v1.4.2 assess extension 的衍生內容（MIT） | 構想評估第 3 步：問題定義，寫成 `problem.md` |
| `idea-shape` | 自建，含 [github/spec-kit](https://github.com/github/spec-kit) v1.4.2 assess extension 的衍生內容（MIT） | 構想評估第 4 步：2～3 個方案並推薦一個，寫成 `concept.md` |
| `idea-decide` | 自建，含 [github/spec-kit](https://github.com/github/spec-kit) v1.4.2 assess extension 的衍生內容（MIT） | 構想評估第 5 步：判定 go、needs-clarification 或 kill，寫成 `decision.md`；go 時附可貼上的 `s-specify` 指令 |
| `clarify` | [Waterball-Software-Academy/aixbdd](https://github.com/Waterball-Software-Academy/aixbdd)，Apache-2.0，[調整訪談題數上限](.agents/skills/clarify/LICENSE) | 需求訪談，供其他 Skill 委派 |

</details>

## 道館三完成條件對照

依 [`docs/挑戰3/readme.md`](docs/挑戰3/readme.md)「道館三完成條件」逐點列出證據位置。

1. **第一題八支主要 Skills**：[`.claude/skills/`](.claude/skills/) 下的 `s-specify`（題目的 `/specify`）、`technical-research`、`system-analysis`、`api-plan`、`data-plan`、`ui-plan`、`tasks`、`implement`。`system-analysis` 依 Wave 委派三支 Planner。
2. **第二題三支輔助 Skills**：[`.claude/skills/`](.claude/skills/) 下的 `constitution`、`analyze`，以及題目的 `/clarify`：`clarify`（負責提問，已調整題數上限）與 `clarify-over-specs`（自建，負責把答案寫回 `spec.md`）。憲法檔在 [`.agents/constitution/`](.agents/constitution/)。
3. **第三題前後端系統**：原始碼在 [`apps/equipment-loan/`](apps/equipment-loan/)，執行方式見 [`apps/equipment-loan/README.md`](apps/equipment-loan/README.md)。
4. **5～10 次迭代紀錄**：共 6 次，紀錄在 [`docs/iterations/iter-1.md`](docs/iterations/iter-1.md)～[`iter-6.md`](docs/iterations/iter-6.md)，每次的 spec、研究、系統分析、tasks 與 analysis 在 `specs/003-equipment-loan-booking/`～`specs/008-overdue-discord-notification/`。
5. **`/skill-engineering` 優化紀錄與 git commits**：[`specs/skill-engineering/`](specs/skill-engineering/)（根因報告、工程藍圖、驗收結果）；優化 commit 的訊息寫明問題、預期、根因、修改部位與重跑結果，例如 `6669ebd`。
6. **SDD workflow 優化紀錄**：[`docs/report/SDD流程不足總整理.md`](docs/report/SDD流程不足總整理.md)，寫出每個流程不足發生在哪一步、造成的影響與已嘗試的優化。
7. **第四題新 Skill**：[`.claude/skills/notification-plan/`](.claude/skills/notification-plan/)，放在 `system-analysis` 與三支 Planner 之後、`tasks` 之前；問題、加入位置、實際執行結果與前後比較見 [`docs/iterations/iter-6-ab-比較.md`](docs/iterations/iter-6-ab-比較.md)。

<details>
<summary>專案結構與固定路徑</summary>

| 路徑 | 內容 |
|---|---|
| `.claude/skills/` | Claude Code 格式的 skills |
| `.agents/skills/` | Codex／.agents 格式的 skills，與 `.claude/skills/` 實體相同 |
| `.spec-kit/` | Spec-Kit 基因庫（Skills、commands、`.specify` 設定，版本 `1.2.2.dev0`），MIT 授權；`v1.4.2/` 子目錄放調整計畫用到的 v1.4.2 部分（bug、assess extension 與 converge、tasks、analyze 等），來源見該目錄的 README |
| `specs/001-photo-album-organizer/` | 用 Spec-Kit 實際跑出的照片相簿 artifacts，作為基因樣本 |
| [`apps/equipment-loan/`](apps/equipment-loan/) | 第三題作品「精密實驗設備借用中心」的原始碼；執行方式見該目錄的 [`README.md`](apps/equipment-loan/README.md) |
| `specs/003-equipment-loan-booking/`～`specs/008-overdue-discord-notification/` | 6 次迭代的 SDD 產出（spec、技術研究、系統分析與 Planner 產出、tasks、analysis） |
| [`docs/iterations/`](docs/iterations/) | 6 次迭代的紀錄：步驟、Skill 問題、驗證紀錄與影片素材 |
| [`docs/iterations/iter-6-ab-比較.md`](docs/iterations/iter-6-ab-比較.md) | 第四題新 Skill `notification-plan` 的 A/B 比較報告 |
| [`docs/ab-test/`](docs/ab-test/) | A/B 比較的原始產出歸檔（A 組、B 組與共用輸入） |
| [`specs/bugs/`](specs/bugs/) | 錯誤修正流程的報告（`assessment.md`、`fix.md`、`test.md`） |
| `specs/ideas/` | 構想評估流程的報告（`<slug>/` 下 5 個檔案：`intake.md`、`research.md`、`problem.md`、`concept.md`、`decision.md`），由 `idea-assess` 依序執行 5 個 `idea-*` 指令產生 |
| [`specs/skill-engineering/`](specs/skill-engineering/) | 用 `skill-engineering` 建立與優化 Skill 的紀錄（根因報告、工程藍圖、驗收結果） |
| `docs/待確認.md` | 建立 repo 時尚未確認的事項 |
| `scripts/sync-skills.sh` | 同步兩邊的 skills 與 `CLAUDE.md`／`AGENTS.md` |
| `VERSION` | template 版本 |

> `.claude/skills/`、`.agents/skills/`、`VERSION` 是《AI x BDD》課程平台抓取與展示 skills 的固定位置，請勿更名、搬移或刪除。

</details>

## 待確認

還有 2 項尚未確認：001 的 `spec.md` 沒有 NFR 段落、opencode／agy／cursor-agent 讀哪個 skills 目錄。細節與後續處理見 [docs/待確認.md](docs/待確認.md)。

## Contributing

歡迎在 [Issues](https://github.com/AI-x-BDD/s-aixbdd-spec-kit/issues) 分享使用情境、預期結果與實際結果。請先移除個資、憑證與私有專案內容。

修改 Skill 後，請從編輯的那一側同步。修改 `.agents/skills/` 時執行 `scripts/sync-skills.sh --from agents`，修改 `.claude/skills/` 時執行 `scripts/sync-skills.sh --from claude`。最後執行 `scripts/sync-skills.sh --check` 確認兩邊一致。

## 授權

自建內容採 MIT，`clarify`、`.spec-kit/` 與課程官方內容保留各自授權，範圍見 [LICENSE](LICENSE)。

## Acknowledgments

感謝 [GitHub Spec Kit](https://github.com/github/spec-kit) 提供規格驅動開發的流程與樣板，以及[水球軟體學院](https://github.com/Waterball-Software-Academy/aixbdd)提供課程方法與 `clarify` 的原始設計。

---

## 官方宣告（以下區塊請保留）

本 repo 為[水球軟體學院](https://world.waterballsa.tw)《AI x BDD：規格驅動全自動化開發術》課程的學員產出，用於公告課程中道館作業的展示，並依[官方 Template](https://github.com/AI-x-BDD/aixbdd-skill-homework-template) 建立。

《AI x BDD：規格驅動全自動化開發術》課程四大特色：

1. **【軟工方法論＋結果導向】**
   只談 AI coding 不談軟工方法論，是不學無術！課程中強調結果導向的開發方法：只要訂好驗收標準，就可以 One-Shot 開發到位！
2. **【最完整的 SDD 概念與實作】**
   市面上最完整的 SDD 課程，一次教你 Skills、SDD、TDD、BDD 的知識與實踐，輕鬆實踐高效可靠全自動開發。
3. **【企業級實戰導入】**
   用企業級實踐導入高規格，不只學會工具，更知道如何舉一反三完全客製化企業專案需求。
4. **【課程教學方式與物超所值】**
   這是一堂理論、實務跟實戰三者兼具的 SDD 線上課程，用工作坊級別的學習體驗，不是只是教概念，而是直接帶著做！

[了解更多課程內容說明](https://waterballs.tw/Ghl6O)

## 開源專案：AI x BDD

水球老師把這套 AI x BDD 的方法論做成開源 pipeline skill：把產品迭代寫成 Gherkin，再一路帶到 RED → GREEN → REFACTOR。

覺得有幫助，歡迎給它一顆 Star：

[![Star Waterball-Software-Academy/aixbdd](https://img.shields.io/github/stars/Waterball-Software-Academy/aixbdd?style=social)](https://github.com/Waterball-Software-Academy/aixbdd)

## 相關問題洽詢管道

1. [水球軟體學院 LINE 官方帳號](https://lin.ee/STIsOLZ)
2. 客服信箱：[support@waterballsa.tw](mailto:support@waterballsa.tw)
3. [水球軟體學院（社群）Discord](https://discord.gg/Ymjz7NmZXn)

---

© 2026 水球球特務有限公司版權所有，侵害必究。
