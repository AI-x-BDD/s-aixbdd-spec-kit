# 構想收件：設備借用與預約審核系統（含外部通知整合）

- **Slug**：equipment-loan-notify
- **建立日期**：2026-11-20
- **來源**：貼上的文字
- **類型**：new-capability

## 構想原文

> 構想：做一個『設備借用與預約審核系統，加一項外部通知整合』，當作 AI x BDD 課程第三題的練習專案。成員預約設備，管理員審核，追蹤領取、歸還、維修；借用逾期時呼叫外部通知服務（例如 Discord）提醒。我一個人開發，題目要能拆成 5～10 次 SDD 迭代，每次跑完 specify → research → plan → tasks → analyze → implement，並且每次都能暴露 SDD 工作流 Skill 的不足，讓我用來優化 Skill。複雜度要比之前做過的 1A2B 猜數字遊戲（Socket.IO 即時對戰）高。

## 重述

提案者想做一個讓成員預約設備、由管理員審核，並追蹤設備領取、歸還與維修的系統；借用逾期時，系統呼叫外部通知服務（例如 Discord）提醒。這個系統同時是課程練習題，目的是產生足夠多的 SDD 迭代，用來檢驗並優化 SDD 工作流 Skill。

## 提出者與背景

- **提出者**：專案開發者本人（構想原文自述「我一個人開發」）；姓名與角色 [NEEDS CLARIFICATION: 無法從構想原文確認]
- **觸發原因**：AI x BDD 課程第三題的練習；先前做過 1A2B 猜數字遊戲（Socket.IO 即時對戰），這次要更複雜。其他觸發事件（真實使用者需求、組織內的借用痛點）[NEEDS CLARIFICATION: 構想原文沒有提到]

## 初步未知事項

- [NEEDS CLARIFICATION: 「成員」與「管理員」是哪個團體？有真實使用者，還是只有開發者自己扮演？]
- [NEEDS CLARIFICATION: 要管理的設備種類與數量為何？每項設備是單件還是有多件庫存？]
- [NEEDS CLARIFICATION: 審核規則是什麼？例如是否每次預約都要審核、預約時段是否可重疊。]
- [NEEDS CLARIFICATION: 「逾期」如何定義？只在逾期當下通知一次，還是持續提醒？]
- [NEEDS CLARIFICATION: 外部通知服務是否限定 Discord？通知對象是借用人、管理員，還是頻道？]
- [NEEDS CLARIFICATION: 使用者身分驗證與權限要做到什麼程度？]
- [NEEDS CLARIFICATION: 「5～10 次 SDD 迭代」的判斷標準是什麼？是否有時間預算？]
- [NEEDS CLARIFICATION: 「複雜度比 1A2B 高」要如何衡量？]
