# s-aixbdd-spec-kit

## 結構說明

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

## 道館三完成條件對照

依 [`docs/挑戰3/readme.md`](docs/挑戰3/readme.md)「道館三完成條件」逐點列出證據位置。

1. **第一題八支主要 Skills**：[`.claude/skills/`](.claude/skills/) 下的 `s-specify`（題目的 `/specify`）、`technical-research`、`system-analysis`、`api-plan`、`data-plan`、`ui-plan`、`tasks`、`implement`。`system-analysis` 依 Wave 委派三支 Planner。
2. **第二題三支輔助 Skills**：[`.claude/skills/`](.claude/skills/) 下的 `constitution`、`analyze`，以及題目的 `/clarify`：`clarify`（上游原樣，負責提問）與 `clarify-over-specs`（自建，負責把答案寫回 `spec.md`）。憲法檔在 [`.agents/constitution/`](.agents/constitution/)。
3. **第三題前後端系統**：原始碼在 [`apps/equipment-loan/`](apps/equipment-loan/)，執行方式見 [`apps/equipment-loan/README.md`](apps/equipment-loan/README.md)。
4. **5～10 次迭代紀錄**：共 6 次，紀錄在 [`docs/iterations/iter-1.md`](docs/iterations/iter-1.md)～[`iter-6.md`](docs/iterations/iter-6.md)，每次的 spec、研究、系統分析、tasks 與 analysis 在 `specs/003-equipment-loan-booking/`～`specs/008-overdue-discord-notification/`。
5. **`/skill-engineering` 優化紀錄與 git commits**：[`specs/skill-engineering/`](specs/skill-engineering/)（根因報告、工程藍圖、驗收結果）；優化 commit 的訊息寫明問題、預期、根因、修改部位與重跑結果，例如 `6669ebd`。
6. **SDD workflow 優化紀錄**：[`docs/report/SDD流程不足總整理.md`](docs/report/SDD流程不足總整理.md)，寫出每個流程不足發生在哪一步、造成的影響與已嘗試的優化。
7. **第四題新 Skill**：[`.claude/skills/notification-plan/`](.claude/skills/notification-plan/)，放在 `system-analysis` 與三支 Planner 之後、`tasks` 之前；問題、加入位置、實際執行結果與前後比較見 [`docs/iterations/iter-6-ab-比較.md`](docs/iterations/iter-6-ab-比較.md)。

## Skills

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
| `clarify` | [Waterball-Software-Academy/aixbdd](https://github.com/Waterball-Software-Academy/aixbdd)，Apache-2.0，原樣複製 | 需求訪談，供其他 Skill 委派 |

### 四種流程的入口

每種流程有一個流程檔。把第 2 行改成你的內容，再用 `/goal` 搭配整個檔案的內容執行。（未驗證：流程檔還沒有實際跑過。）

| 流程 | 什麼時候用 | 流程檔 | 用到的 Skill |
|---|---|---|---|
| 建立功能 | 已決定要做一個新功能 | [`docs/flows/build.md`](docs/flows/build.md) | `s-specify` → `technical-research` → `system-analysis` → `tasks` → `analyze` → `implement` → `converge` |
| 修復異常 | 既有行為壞了，要找原因並修正 | [`docs/flows/bugfix.md`](docs/flows/bugfix.md) | `bug-assess` → `bug-fix` → `bug-test` |
| 評估構想 | 有一個構想，還沒決定要不要做 | [`docs/flows/idea.md`](docs/flows/idea.md) | `idea-assess` |
| 自訂流程 | 要新增或改變流程、Skill 或產出物的規則 | [`docs/flows/custom.md`](docs/flows/custom.md) | `skill-engineering`、`constitution` |

課程作業的迭代另有 [迭代 runbook](docs/dev/迭代-runbook.md)，多了迭代紀錄、Skill 表現檢查與小變更路徑（第 4 節）。

### SDD 流程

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

## 待確認

還有 2 項尚未確認：001 的 `spec.md` 沒有 NFR 段落、opencode／agy／cursor-agent 讀哪個 skills 目錄。細節與後續處理見 [docs/待確認.md](docs/待確認.md)。

## 授權

自建內容採 MIT，`clarify`、`.spec-kit/` 與課程官方內容保留各自授權，範圍見 [LICENSE](LICENSE)。

## 交流

這些 skills 歡迎直接取用，或依你的專案調整。如果有使用上的問題或改進建議，歡迎開 issue 與我討論。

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
