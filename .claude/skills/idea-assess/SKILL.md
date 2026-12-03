---
name: idea-assess
description: （未驗證）有一個產品或功能構想、要在寫規格之前一次跑完構想評估時使用：依序執行 idea-intake、idea-research、idea-define、idea-shape、idea-decide 5 個指令，5 個指令之間不向使用者提問，在 specs/ideas/ 底下各 slug 目錄產出 intake.md、research.md、problem.md、concept.md、decision.md，最後回報結論（go、needs-clarification 或 kill）、推薦方案與整體證據信心；本 Skill 自己不寫評估內容，也不執行 s-specify。觸發關鍵字：idea-assess、構想評估、評估構想、選題評估、值不值得做、一次跑完構想評估。分流：只想執行或重跑其中一步時改用對應的 idea-intake、idea-research、idea-define、idea-shape 或 idea-decide；已決定要做、要寫 spec.md 時改用 s-specify；只需訪談釐清需求、不產出評估檔案時改用 clarify；已有 spec 要做技術選型改用 technical-research；評估錯誤回報改用 bug-assess。
---

# SOP

## Phase 1 -- 準備

1. `READ` 使用者的構想描述、附帶的路徑與 slug，建立「構想輸入」。
2. `CHECK` 「構想輸入」沒有描述任何構想時，請使用者提供構想並停止執行。
3. `THINK` 使用者指定了 slug 時用該 slug；沒有指定時依「構想輸入」擬定 slug（只用小寫英文、數字與連字號，以 2～5 個英文單字描述構想）；把 `specs/ideas/<slug>/` 記為「構想目錄」。
4. `WRITE` 「構想目錄」已有 `intake.md`、`research.md`、`problem.md`、`concept.md` 或 `decision.md` 其中任一，而且使用者沒有指明覆寫或改用新 slug 時，列出已存在的檔案，詢問使用者選擇其中一種。
5. `CHECK` 5 個檔案都不存在時進入 Phase 2；有任一存在時依指明或回覆：覆寫時記為「已同意覆寫」並進入 Phase 2，改用新 slug 時返回步驟 3，未回覆時停止執行。

完成條件：已取得「構想輸入」與 slug，「構想目錄」沒有既有檔案或已同意覆寫。

## Phase 2 -- 依序執行

1. `DELEGATE` 依序讀取 `.agents/skills/idea-intake/SKILL.md`、`.agents/skills/idea-research/SKILL.md`、`.agents/skills/idea-define/SKILL.md`、`.agents/skills/idea-shape/SKILL.md`、`.agents/skills/idea-decide/SKILL.md` 並依其 SOP 執行；每個指令都交付 slug，`idea-intake` 另交付「構想輸入」，`idea-research` 另交付附帶的路徑，「已同意覆寫」時一併交付覆寫同意；前一個指令回報已寫入產出路徑後，才執行下一個。
2. `CHECK` 任一指令停止執行或沒有寫入產出路徑時，不執行後面的指令，回報停在哪個指令與原因並停止執行。

完成條件：5 個指令都已寫入各自的檔案。

## Phase 3 -- 回報

1. `WRITE` 向使用者回報 5 個檔案的路徑，並轉述 `idea-decide` 的回報（結論、推薦方案、整體證據信心與採用方式）。本 Skill 不執行 `s-specify`。

完成條件：已回報 5 個檔案路徑與 `idea-decide` 的結論。
