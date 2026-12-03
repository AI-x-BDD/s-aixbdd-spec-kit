# 證據研究：從零訓練專門把課程逐字稿寫成文章的大型語言模型

- **Slug**：train-own-llm
- **建立日期**：2026-12-03

訓練成本與資料量有一手來源可查證（nanochat 官方 README、Chinchilla 論文、Llama 3 官方 model card）。「使用者需求」只能從本專案檔案推論，構想原文沒有說明需求來源。資料量只盤點了本機的私有課程 repo，沒有其他課程資料的證據。讀取的專案檔案：`AGENTS.md`、`.agents/constitution/shared.md`、`.agents/constitution/skills/api-plan/openapi.md`、`.agents/constitution/skills/data-plan/data-model.md`、`.agents/skills/course-article/SKILL.md`、`../lesson-preparation-perspective/materials/`（只列出檔案與大小）、`../lesson-preparation-perspective/articles/`（只列出檔案與大小）。

## 使用者與需求

- 本專案已有「把課程逐字稿寫成文章」的做法：`course-article` Skill 以現成的大型語言模型（agent）讀逐字稿，只用課程內容寫出短文或中型文章，並用腳本檢查引句。 — [來源：`.agents/skills/course-article/SKILL.md`（2026-11-26）]（信心：high）
- 專案目前的目標是讓使用者驗證 `course-article` 後，再定義 Orchestrator「Steve」的交接路徑；目標中沒有訓練模型。 — [來源：`AGENTS.md`]（信心：high）
- 提案者很可能就是本專案的開發者，需求是自己把課程逐字稿寫成文章；構想原文沒有寫出其他使用者。 — [來源：ASSUMPTION，依 `AGENTS.md` 的「個人小幫手」目標推論]（信心：medium）
- 構想原文沒有說明現有做法（`course-article`）哪裡不夠，因此「為什麼需要自己的模型」沒有證據。 — [來源：ASSUMPTION，依 `intake.md` 的未知事項]（信心：low）

## 先例

- nanochat：在單一 8XH100 節點約 2 小時（約 48 美元）可從零訓練出 GPT-2 等級的模型，涵蓋 tokenization、預訓練、微調、評估與推論；作者形容這個等級的模型「像在跟幼稚園小孩說話」，問自己是誰會出現幻覺。 — 顯示從零訓練「小模型」在技術上可行、成本低，但產出能力遠低於現有商用模型，不足以寫出只用課程內容、可對外發表的文章。 — [來源：https://github.com/karpathy/nanochat]（信心：high）
- nanoGPT：可從零訓練或微調中型 GPT，作者在 2025 年 11 月標示它已過時，建議改用 nanochat。 — 顯示個人從零訓練的工具多以學習為目的。 — [來源：https://github.com/karpathy/nanoGPT]（信心：high）
- Breeze-7B（聯發科研究）：以 Mistral-7B 為基礎，擴充 3 萬個繁體中文 token，支援 8k token 上下文；官方說明 Instruct 版可直接用於摘要等常見任務，Base 版適合有大量微調資料時再微調。 — 顯示已有可直接使用或微調的繁體中文開源模型，不必從零開始。 — [來源：https://huggingface.co/MediaTek-Research/Breeze-7B-Instruct-v1_0]（信心：high）
- LoRA：凍結預訓練模型權重，只訓練插入的低秩矩陣；以 GPT-3 175B 為例，可訓練參數減少約 10,000 倍、GPU 記憶體需求減少約 3 倍，品質與完整微調相當或更好。 — 顯示「讓模型專門做一件事」的常見做法是微調既有模型，不是從零訓練。 — [來源：https://arxiv.org/abs/2106.09685]（信心：high）

## 市場與現況

- 現成的大型語言模型（例如本專案使用的 agent）已能依 Skill 指示把逐字稿寫成文章；本專案已有這條路徑。 — [來源：`.agents/skills/course-article/SKILL.md`]（信心：high）
- 「大型」模型的現況規模：Llama 3 以超過 15 兆個 token 預訓練，使用約 770 萬 H100 GPU 小時，微調另用超過 1,000 萬筆人工標註範例。 — [來源：https://raw.githubusercontent.com/meta-llama/llama3/main/MODEL_CARD.md]（信心：high）
- 依 nanochat 引用的約每 GPU 小時 3 美元估算，770 萬 GPU 小時約為 2,300 萬美元等級的算力成本。 — [來源：ASSUMPTION，依 https://github.com/karpathy/nanochat 的單價與 Llama 3 model card 的 GPU 小時推算]（信心：medium）
- 不做的成本：維持以現成模型加 `course-article` 寫文章，不會失去目前的能力。 — [來源：ASSUMPTION，依 `.agents/skills/course-article/SKILL.md`]（信心：medium）

## 資料與限制

- Chinchilla 論文：在固定算力下，模型參數量與訓練 token 數應等比例增加；實驗範圍為 7,000 萬到 160 億參數、50 億到 5,000 億 token。 — [來源：https://arxiv.org/abs/2203.15556]（信心：high）
- 本機私有課程 repo 目前只有 2 份逐字稿（約 9 KB 與 6 KB）與 3 份左右的文章成品，`materials/` 與 `articles/` 合計約 50 KB。 — [來源：`../lesson-preparation-perspective/materials/`、`../lesson-preparation-perspective/articles/`（最後提交 2026-11-26）]（信心：high）
- 依上兩項推論：約 50 KB 的資料只有數萬個 token，與預訓練需要的數十億到數兆 token 相差 5 個數量級以上；這些資料最多只能當微調或評估範例。 — [來源：ASSUMPTION，依 Chinchilla 論文的 token 範圍與 repo 檔案大小推算]（信心：medium）
- 付費課程逐字稿只能放在私有 repo；用它訓練模型、再公開或分享模型權重，可能違反課程授權。 — [來源：`AGENTS.md`「Skill 可公開，付費逐字稿只放私有 repo」；授權條款本身未查證]（信心：low）
- 單人、個人預算的限制：構想原文沒有提供預算與硬體。 — [來源：ASSUMPTION]（信心：low）

## 反對這個構想的證據

- 從零預訓練一個「大型」模型需要兆級 token 與數百萬 GPU 小時（Llama 3：15 兆 token、770 萬 H100 GPU 小時），遠超出個人專案的資料與預算。 — [來源：https://raw.githubusercontent.com/meta-llama/llama3/main/MODEL_CARD.md]
- 個人預算能從零訓練的模型只到 GPT-2 等級，作者自己形容像幼稚園小孩並會幻覺；這與「只用課程內容」的文章要求衝突。 — [來源：https://github.com/karpathy/nanochat]
- 可用的課程資料只有 2 份逐字稿，遠不足以預訓練，甚至不足以穩定微調。 — [來源：`../lesson-preparation-perspective/materials/`]
- 讓模型專門做一件事的標準做法是微調既有模型（LoRA），且已有繁體中文開源模型可直接用於摘要。 — [來源：https://arxiv.org/abs/2106.09685 、https://huggingface.co/MediaTek-Research/Breeze-7B-Instruct-v1_0]
- 專案已有 `course-article` 以現成模型完成同一件事，且專案目標中沒有訓練模型；這個構想與「先驗證 course-article、再做 Steve」的順序衝突。 — [來源：`.agents/skills/course-article/SKILL.md`、`AGENTS.md`]

## 缺口與待確認問題

- [NEEDS CLARIFICATION: 目的是得到可用的文章，還是學習訓練模型的過程本身？兩者會導向完全不同的方案]
- [NEEDS CLARIFICATION: `course-article` 寫出的文章哪裡不滿意？沒有這個資訊，無法判斷自訓模型要解決什麼問題]
- [NEEDS CLARIFICATION: 課程授權是否允許用逐字稿訓練模型？未查證課程條款]
- [NEEDS CLARIFICATION: 預算、GPU 與可投入時間]
- [NEEDS CLARIFICATION: Llama 3 Hugging Face model card 抓取失敗，改用 GitHub 上的官方 model card；兩者內容是否一致未比對]

## 來源

| 網址 | host | 抓取結果 | 性質 |
| ---- | ---- | -------- | ---- |
| https://github.com/karpathy/nanochat | github.com | 已抓取 | 開源專案 |
| https://github.com/karpathy/nanoGPT | github.com | 已抓取 | 開源專案 |
| https://arxiv.org/abs/2203.15556 | arxiv.org | 已抓取 | 學術論文 |
| https://arxiv.org/abs/2106.09685 | arxiv.org | 已抓取 | 學術論文 |
| https://huggingface.co/MediaTek-Research/Breeze-7B-Instruct-v1_0 | huggingface.co | 已抓取 | 官方 model card |
| https://huggingface.co/meta-llama/Meta-Llama-3-8B | huggingface.co | 抓取失敗：頁面解析錯誤，沒有取得 model card 內容 | 官方 model card |
| https://raw.githubusercontent.com/meta-llama/llama3/main/MODEL_CARD.md | raw.githubusercontent.com | 已抓取 | 官方 model card |
