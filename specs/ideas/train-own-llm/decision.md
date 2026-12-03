# 判定：從零訓練專門把課程逐字稿寫成文章的大型語言模型

- **Slug**：train-own-llm
- **建立日期**：2026-12-03
- **結論**：kill
- **推薦方案**：無（kill）
- **整體證據信心**：medium

## 評分表

| 準則 | 評級 | 理由 |
| ---- | ---- | ---- |
| 問題成立度 | unknown | 「把逐字稿寫成文章」的需求存在，但 `research.md` 顯示專案已有 `course-article` 以現成模型完成同一件事；`problem.md` 的問題陳述指出，現有做法哪裡不夠沒有說明，「需要自己的模型」這個問題沒有證據（ASSUMPTION，信心 low）。 |
| 證據強度 | strong | 反對證據都已直接查證：Llama 3 官方 model card（15 兆 token、770 萬 H100 GPU 小時）、nanochat README（個人預算只到 GPT-2 等級，會幻覺）、Chinchilla 論文（參數與 token 等比例增加），以及私有 repo 只有 2 份逐字稿（專案檔案）。 |
| 價值與不做的代價 | weak | `problem.md` 的不做的代價：不做時現有能力不會減少；`concept.md` 方案 C 即使做成，產出也無法用於對外文章。 |
| 可行性與投入規模 | weak | 原構想對應 `concept.md` 方案 C（large）：從零訓練「大型」模型需約 2,300 萬美元等級算力（`research.md` 依 Llama 3 GPU 小時推算）；縮小到個人可負擔的 GPT-2 等級後，又無法寫出只用課程內容的文章；資料只有約 50 KB，與預訓練需要的數十億 token 相差 5 個數量級以上。 |
| 策略契合度 | weak | `AGENTS.md` 的順序是先驗證 `course-article`、再定義 Steve 交接路徑；`problem.md` 的非目標寫明不取代這個順序，從零訓練模型不在專案目標中。 |
| 風險掌握度 | weak | `concept.md` 方案 C 的範圍失控風險（繁體中文預訓練資料、擴大規模的成本、花大量時間卻沒有可用文章）沒有緩解做法；課程授權是否允許用逐字稿訓練也未查證（`research.md` 缺口）。 |

## 判定理由

結論為 kill。依門檻先判斷 kill：符合「反對證據顯示構想無法達成目標」。`research.md` 的反對證據顯示，「從零訓練」與「寫出只用課程內容、沒有幻覺的文章」兩者在個人規模下無法同時成立：真正大型的模型個人負擔不起，負擔得起的小模型又會幻覺。另外，可行性與投入規模為 weak，從零訓練的唯一方案（`concept.md` 方案 C）縮小規模後仍達不到 `problem.md` 的目標。`concept.md` 推薦的方案 A 是「不訓練模型」，等於放棄原構想，因此不把它當作本構想的推薦方案。

## 決定性理由

符合 kill 條件「反對證據顯示構想無法達成目標」，並同時符合「可行性與投入規模為 weak，而且所有方案都無法縮小到可行的規模」（只計從零訓練的方案）：

- 可行性與投入規模評為 weak：Llama 3 預訓練使用超過 15 兆 token 與約 770 萬 H100 GPU 小時（來源：https://raw.githubusercontent.com/meta-llama/llama3/main/MODEL_CARD.md ）。
- 縮小到個人預算時，nanochat 約 48 美元可訓練出 GPT-2 等級模型，但作者形容它像幼稚園小孩、會出現幻覺（來源：https://github.com/karpathy/nanochat ），違反 `problem.md` 的目標「文章不出現課程以外的事實或幻覺」。
- 可用資料只有 2 份逐字稿、約 50 KB（來源：`../lesson-preparation-perspective/materials/`），而 Chinchilla 論文的實驗用了 50 億到 5,000 億 token（來源：https://arxiv.org/abs/2203.15556 ）。

另提構想時可參考的方案（取自 `concept.md`）：

- 要得到可用的文章：沿用現成模型，先完成 `course-article` 的使用者驗證，找出不合格的具體原因（方案 A）。
- 要掌控模型或讓逐字稿留在私有環境：累積經核准的「逐字稿 → 文章」範例後，以 LoRA 微調 Breeze-7B 等繁體中文開源模型（方案 B），另提一個新構想評估。
- 要學會訓練模型：把「用 nanochat 從零訓練小模型」另立為學習專案，不和文章產出綁在一起（方案 C 的學習部分）。
