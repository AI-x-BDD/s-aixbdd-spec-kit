# 證據研究：Steve 列出未成文小節並建議下一節

- **Slug**：next-lesson-to-write
- **建立日期**：2026-12-03

本構想是個人工作流的內部功能，主要證據來自本 repo 與相鄰私有 repo `lesson-preparation-perspective` 的實際檔案與 git 提交紀錄。專案檔案互相矛盾時，以提交日期較新的紀錄為準；交接文件 §1 檔頭標示為歷史、可能已過時，不當成現況。本次平台沒有網頁搜尋工具，只用 `curl` 抓取 1 個公開 https 網頁作為先例，市場與先例沒有做廣泛搜尋。讀取的專案檔案：`specs/ideas/next-lesson-to-write/intake.md`、`.agents/constitution/shared.md`、`.agents/constitution/skills/data-plan/data-model.md`、`.agents/constitution/skills/api-plan/openapi.md`、`.agents/skills/steve/SKILL.md`、`.agents/skills/course-article/SKILL.md`、`AGENTS.md`、`.handoff/next.md`、`specs/skill-engineering/66-steve-建立/blueprint.md`（§4～§6）、`docs/handoff/Steve與課程筆記-目前狀態.md`（前 150 行）、`../lesson-preparation-perspective/AGENTS.md`、`../lesson-preparation-perspective/materials/courses/README.md`、`../lesson-preparation-perspective/materials/courses/ai-agents-fundamentals-v2/README.md`、`../lesson-preparation-perspective/articles/create-an-agent-with-openai-sdk/steve-v1/notes.md`（前 30 行）、`../lesson-preparation-perspective/articles/intro-to-ai-agents/workflow/progress.md`（前 15 行），另以 `find` 列出 `materials/` 與 `articles/` 的檔案，以 `git log` 查兩個 repo 的提交日期。

## 使用者與需求

- 唯一使用者是 repo 擁有者本人；AGENTS.md 把「依判準選 Skill、交接素材」定為 Steve 的最終目標，課程文章是第一條路徑。 — [來源：`AGENTS.md`「個人小幫手（Steve）目標」]（信心：high）
- 使用者的需求是「輸入是一個大章節底下每個小節的逐字稿，各小節都要能轉成文章」，並要求「不得自行把未成文內容永久略過」；追蹤哪些小節未成文與此需求一致。 — [來源：`docs/handoff/Steve與課程筆記-目前狀態.md` §1「使用者最新需求」；需求內容沒有被較新的紀錄推翻]（信心：high）
- 課程 README 標示 11 章、43 節，可辨識 37 個節名；目前只有 2 節有逐字稿。 — [來源：`../lesson-preparation-perspective/materials/courses/ai-agents-fundamentals-v2/README.md`]（信心：high）
- 使用者曾回報投入約 50～51 小時、成果未達預期；之後改用 `course-article` 與 Steve，已寫出兩節文章。新功能若不能直接幫助產出文章，可能不被接受。 — [來源：`docs/handoff/Steve與課程筆記-目前狀態.md`「最新停點」（2026-11-24 以前的歷史）；影響為 ASSUMPTION]（信心：medium）

## 先例

- Obsidian Dataview：在個人筆記庫上建立即時索引，可用查詢列出、篩選、排序筆記，例如「找出沒有標籤的頁面以便後續處理」。 — 顯示「依檔案與中繼資料列出待處理項目」是常見做法，但它依賴每篇筆記有中繼資料。 — [來源：https://blacksmithgu.github.io/obsidian-dataview/]（信心：high）
- 課程 repo 的 `articles/intro-to-ai-agents/workflow/progress.md` 是單篇文章內的步驟進度（列出第 1～8 步檔案，記錄「第 8 步等待作者勾選」），不是跨小節的進度清單。 — 顯示目前只有「篇內進度」，沒有「課程層級進度」。 — [來源：`../lesson-preparation-perspective/articles/intro-to-ai-agents/workflow/progress.md`（讀前 15 行）]（信心：high）

## 市場與現況

- 有逐字稿的 2 節都已寫成文章：
  - 第 2 章第 1 節 Intro to AI Agents：`course-article` 產出在 `articles/intro-to-ai-agents/course-article-s1/`（2026-11-23 新增、2026-11-25 以原逐字稿重寫、2026-11-26 校正筆記引文）；使用者已確認這份試稿的文風可以。 — [來源：私有 repo 提交 `cbe1d3b`、`4641c3e`、`bd59afb`；`.handoff/next.md`「使用者已確認先前試稿的文風可以」]（信心：high）
  - 第 2 章第 2 節 Create an Agent with OpenAI SDK：Steve 委派 `course-article` 產出在 `articles/create-an-agent-with-openai-sdk/steve-v1/`（2026-11-26）；使用者覺得內容偏少，確認先保留；操作課要寫成重點摘要或可跟做的教學還沒決定。 — [來源：私有 repo 提交 `9827ec0`；`specs/skill-engineering/66-steve-建立/blueprint.md` §6]（信心：high）
- 依課程順序，下一個未成文的小節是第 3 章第 1 節 What is Tool Calling?，但它還沒有逐字稿；第 1 章兩節也沒有逐字稿。 — [來源：`../lesson-preparation-perspective/materials/courses/ai-agents-fundamentals-v2/README.md`、`find materials`]（信心：high）
- 課程順序由 `materials/courses/<課程>/README.md` 的章節列表表示，有逐字稿的小節以連結標出；素材目錄使用「章編號-名稱/節編號-名稱/transcript.md」。 — [來源：`../lesson-preparation-perspective/materials/courses/README.md`、`find materials` 結果]（信心：high）
- 文章目錄是 `articles/<小節 slug>/<版本目錄>/`，沒有課程與章編號。 — [來源：`find articles` 結果]（信心：high）
- 兩節的狀態（文風已確認、內容偏少待決定形式）分散在 `.handoff/next.md` 與 `specs/skill-engineering/66-steve-建立/blueprint.md` §6，沒有一個固定位置記錄課程每節的狀態。本次評估的第一版因此讀錯：把交接文件 §1 的歷史段落（舊流程 `lesson-prep-workflow` 的初稿被判定失敗）當成 `course-article` 版本的現況。 — [來源：本次評估的修正紀錄；`docs/handoff/Steve與課程筆記-目前狀態.md` 檔頭「下方段落是歷史，可能已過時」；最後修改提交 `d49ed5a`（2026-11-24），早於 `.handoff/next.md` 的 `f1952c7`（2026-11-26）]（信心：high）

## 資料與限制

- 小節與文章可以用「去掉編號的素材節目錄名 = 文章目錄名」對應：兩個現有例子都符合；但這是慣例，沒有文件規定。 — [來源：`find materials articles` 結果；「沒有文件規定」依 `materials/courses/README.md` 與課程 repo `AGENTS.md` 沒有提到文章命名]（信心：medium）
- 一個小節可能有多個文章版本：`articles/intro-to-ai-agents/` 下同時有舊流程的 `demo-article.md`、`workflow/`，以及 `course-article` 的 `course-article-s1/`。只看「有沒有 article.md」無法判斷哪一份是現行版本。 — [來源：`find articles` 結果、私有 repo 提交紀錄]（信心：high）
- 文章存在不代表狀態已定：OpenAI SDK 這節的形式還沒決定，可能改稿。 — [來源：`specs/skill-engineering/66-steve-建立/blueprint.md` §6]（信心：high）
- Steve 第一版只處理「單節逐字稿轉文章」；其他任務回報「尚無交接路徑」。新增本功能需要擴充 Steve 的路由。 — [來源：`.agents/skills/steve/SKILL.md` Phase 1 步驟 1～2]（信心：high）
- AGENTS.md 規定 Steve「只做選路與交接，不放寫作 SOP」；列清單與建議下一節屬於選路前的判斷，沒有違反這條限制。 — [來源：`AGENTS.md`；是否屬於選路為 ASSUMPTION]（信心：medium）
- 逐字稿與文章在私有 repo，Steve 在公開 repo；Steve 已有「在上層目錄找相鄰私有 repo」的做法可沿用。 — [來源：`.agents/skills/steve/SKILL.md` Phase 1 步驟 3、`AGENTS.md`]（信心：high）

## 反對這個構想的證據

- 有逐字稿的 2 節都已寫過；現在跑這個功能，結果只會是「下一節是 What is Tool Calling?，但沒有逐字稿」，短期實際用處小。 — [來源：`find materials articles` 結果、課程 README]
- 使用者不滿先前花在流程與測試上的時間；進度功能不直接產出文章，可能重演「偏向流程、未交付真實文章」的問題。 — [來源：`docs/handoff/Steve與課程筆記-目前狀態.md`「最新停點」]
- 「已成文」的判定需要使用者決定的狀態（文風確認、形式待決定），但目前沒有固定位置記錄；只看檔案存在會誤判。 — [來源：`find articles` 結果、`.handoff/next.md`、`specs/skill-engineering/66-steve-建立/blueprint.md` §6]
- 對使用者本人而言，用 `ls` 對照 README 只需幾分鐘；手動做法的成本可能低於建置與維護成本。 — [來源：ASSUMPTION，依目前只有 1 門課、2 份逐字稿推論]

## 缺口與待確認問題

- [NEEDS CLARIFICATION: 「已成文」以什麼為準？檔案存在、引句檢查通過，還是使用者已確認？]
- [NEEDS CLARIFICATION: 同一小節有多個版本目錄時，以哪個版本判斷？]
- [NEEDS CLARIFICATION: 形式待決定的小節（例如 OpenAI SDK）要列為已成文還是待處理？]
- [NEEDS CLARIFICATION: 沒有逐字稿的小節要列為「未成文」還是「缺素材」？]
- [NEEDS CLARIFICATION: 之後是否會有多門課？文章目錄沒有課程層級，不同課程同名小節會撞名]

## 來源

| 網址 | host | 抓取結果 | 性質 |
| ---- | ---- | -------- | ---- |
| https://blacksmithgu.github.io/obsidian-dataview/ | blacksmithgu.github.io | 已抓取 | 開源專案官方文件 |
