# 構想收件：列出標示「（未驗證）」的 Skill 與最後修改日期的指令

- **Slug**：unverified-skill-list
- **建立日期**：2026-12-03
- **來源**：貼上的文字
- **類型**：new-capability

## 構想原文

> 在本 repo 加一個指令，列出所有說明標示「（未驗證）」的 Skill，以及每個 Skill 最後一次修改的日期

## 重述

提案者想在本 repo 新增一個指令。執行後，指令列出說明中標示「（未驗證）」的每個 Skill，並為每個 Skill 顯示最後一次修改的日期。

## 提出者與背景

- **提出者**：本 repo 的使用者（以 `/idea-intake` 指令提交）；角色 [NEEDS CLARIFICATION: 構想原文沒有提到]
- **觸發原因**：[NEEDS CLARIFICATION: 構想原文沒有說明為什麼需要這份清單]

## 初步未知事項

- [NEEDS CLARIFICATION: 「指令」指什麼形式？例如 shell 腳本、Python 腳本、Skill 或 slash command。]
- [NEEDS CLARIFICATION: 「說明」指哪個位置？例如 SKILL.md frontmatter 的 description、README，或兩者都算。]
- [NEEDS CLARIFICATION: 標示的寫法是否只認「（未驗證）」？類似寫法（例如「（未經使用者驗證）」）是否也算？]
- [NEEDS CLARIFICATION: 要掃描哪些目錄？只有 `.claude/skills/`、只有 `.agents/skills/`，還是兩邊都要？]
- [NEEDS CLARIFICATION: 「最後一次修改的日期」以 git commit 日期還是檔案系統修改時間為準？以 SKILL.md 還是整個 Skill 目錄為準？]
- [NEEDS CLARIFICATION: 輸出格式為何？例如純文字表格、Markdown 或 JSON。]
