# 證據研究：設備借用與預約審核系統（含外部通知整合）

- **Slug**：equipment-loan-notify
- **建立日期**：2026-11-20

本構想是練習專案，「使用者需求」多為假設。技術限制有 Discord 官方文件可查證；先例與通知可靠性的證據多來自第三方或廠商文章。讀取的專案檔案：沒有。

## 使用者與需求

- 本專案的主要「使用者」是開發者自己：目的是產生可重複的 SDD 迭代，檢驗工作流 Skill 的不足。 — [來源：ASSUMPTION，依構想原文的自述]（信心：medium）
- 設備借用、預約、借出與歸還是常見需求，已有開源專案專門處理（見「先例」）。 — [來源：https://github.com/JSY-Ben/KitGrab 、https://github.com/ecausp/librebooking]（信心：medium）
- 成員與管理員是否有真實使用者與真實痛點，沒有任何資料。 — [來源：ASSUMPTION]（信心：low）

## 先例

- KitGrab（PHP／MySQL，GPL-3.0）：使用者瀏覽目錄並送出預約；借出與歸還由專人處理；排程腳本把逾時未領取的預約標為 missed（預設 1 小時），另有腳本以 email 通知逾期使用者與管理員；頁面沒有描述審核步驟；專案 2 stars、0 forks。 — 顯示「逾期通知」常以排程腳本實作，且這類專案規模不大。 — [來源：https://github.com/JSY-Ben/KitGrab]（信心：high）
- Booked Scheduler：原開發者已不再開發 2.8.5.x 版，最後一版 2.8.5.5 是安全性修正；社群以 LibreBooking 接手，ecausp/librebooking 是 LibreBooking 的 fork，授權 GPLv3，0 stars、1 fork。 — 顯示既有開源預約系統的維護依賴社群，採用前要評估維護狀態。 — [來源：https://github.com/ecausp/librebooking]（信心：medium）
- Booked Scheduler 的審核功能（依資源開啟審核、新預約待審直到核准、未領取自動取消）：只有搜尋摘要提到，官方頁面抓取時只回傳機器人驗證頁，內容未能查證。 — [來源：https://www.bookedscheduler.com/features/ 、https://www.bookedscheduler.com/help/administration/managing-reservations 、https://bookedscheduler.com/?p=548]（信心：low）
- 本專案先前的 1A2B 猜數字遊戲（Socket.IO 即時對戰）：評估環境內沒有該專案資料，無法比較複雜度。 — [來源：ASSUMPTION，只有構想原文自述]（信心：low）

## 市場與現況

- 商業設備預約軟體很多，例如 Cheqroom、Skedda、Booqable、EQ Checkout、MyTurn；這份清單來自廠商共同出資、含分潤連結的行銷文章，不是中立評比。 — [來源：https://gitnux.org/best/equipment-reservation-software/]（信心：low）
- 使用者現在常用的替代方案：試算表、行事曆預約，或上述開源／商業預約軟體。 — [來源：ASSUMPTION]（信心：low）
- 不做這個專案的成本：少一個可拆成多次迭代的練習題；可改用既有開源系統當分析對象。 — [來源：ASSUMPTION]（信心：low）

## 資料與限制

- Discord 官方文件：限制依 bot 與使用者、依路由與全域套用，全域上限每秒 50 次；限制值不應寫死，要依回應的 `Retry-After` 標頭或 `retry_after` 欄位等待；webhook 以 `webhook_id` 加 token 計算路由限制，官方沒有公布 webhook 專屬的限制值；回應 404 的 webhook 不應再使用。 — [來源：https://docs.discord.com/developers/topics/rate-limits.md]（信心：high）
- 第三方指南：每個 webhook 每 2 秒可送 5 次，失敗的請求也計入限制；指南引用 Discord 官方文件，但這個數字官方沒有公布。 — [來源：https://birdie0.github.io/discord-webhooks-guide/other/rate_limits.html]（信心：medium）
- Webhook 送達保證：一般是至少一次（at-least-once）送達，接收方要容忍重複；「exactly-once」實務上是至少一次加接收方的冪等處理；Stripe 的冪等鍵保留 24 小時可作為去重期間的參考，超出去重期間的重複仍是風險。 — [來源：https://hookdeck.com/webhooks/guides/webhook-delivery-guarantees （webhook 基礎設施廠商的教學文章）]（信心：medium）
- 送出方的重試做法：指數退避加抖動（約在一天內重試 8 次），持續失敗的端點以斷路器暫停送出，重試用完的送出進入死信佇列，之後可重送。 — [來源：https://www.svix.com/resources/webhook-university/reliability/ （廠商文章）]（信心：medium）
- 對「逾期通知」的啟示：同一筆逾期借用需要通知紀錄與去重，避免重複提醒；送出要依 Discord 的限制標頭等待與重試，並分類失敗原因（例如 404 不再重試）。 — [來源：ASSUMPTION，依上列資料推論]（信心：medium）
- 單人開發的規模與時程限制；是否有部署環境、是否需要本機替身（stub）來模擬通知服務。 — [來源：ASSUMPTION]（信心：low）

## 反對這個構想的證據

- 已有開源專案涵蓋預約、借出、歸還與逾期通知（KitGrab、LibreBooking）；若目標是真實使用，直接採用現成產品更划算。 — [來源：https://github.com/JSY-Ben/KitGrab 、https://github.com/ecausp/librebooking]
- 沒有任何真實使用者需求的證據；需求完全來自練習目的。 — [來源：ASSUMPTION]
- 「每次迭代都能暴露 Skill 不足」無法事先保證；迭代拆太細可能變成人為切割。 — [來源：ASSUMPTION]
- 維修、領取、歸還、審核、通知五條線同時做，單人開發可能超出預期工作量。 — [來源：ASSUMPTION]
- Discord 沒有公布 webhook 專屬的限制值，通知的送出節奏只能依回應標頭動態調整，測試時難以重現限制情境。 — [來源：https://docs.discord.com/developers/topics/rate-limits.md]

## 缺口與待確認問題

- [NEEDS CLARIFICATION: 有沒有真實的借用團體與設備清單？]
- [NEEDS CLARIFICATION: 1A2B 專案的迭代數與遇到的 Skill 問題，作為「更複雜」的基準]
- [NEEDS CLARIFICATION: 通知是否要有本機替身，讓測試不依賴真實 Discord]
- [NEEDS CLARIFICATION: Snipe-IT 是否內建預約與申請審核？官方文件網址回傳 404，備用網址重新導向到其他主機，未查證]

## 來源

| 網址 | host | 抓取結果 | 性質 |
| ---- | ---- | -------- | ---- |
| https://github.com/JSY-Ben/KitGrab | github.com | 已抓取 | 開源專案 |
| https://github.com/ecausp/librebooking | github.com | 已抓取 | 開源專案 |
| https://docs.discord.com/developers/topics/rate-limits.md | docs.discord.com | 已抓取 | 官方文件 |
| https://birdie0.github.io/discord-webhooks-guide/other/rate_limits.html | birdie0.github.io | 已抓取 | 第三方指南 |
| https://hookdeck.com/webhooks/guides/webhook-delivery-guarantees | hookdeck.com | 已抓取 | 廠商教學文章 |
| https://www.svix.com/resources/webhook-university/reliability/ | www.svix.com | 已抓取 | 廠商文章 |
| https://gitnux.org/best/equipment-reservation-software/ | gitnux.org | 已抓取 | 廠商出資的行銷文章 |
| https://www.bookedscheduler.com/features/ | www.bookedscheduler.com | 抓取失敗：只回傳機器人驗證頁 | 產品網站 |
| https://www.bookedscheduler.com/help/administration/managing-reservations | www.bookedscheduler.com | 抓取失敗：只回傳機器人驗證頁 | 產品說明文件 |
| https://bookedscheduler.com/?p=548 | bookedscheduler.com | 抓取失敗：只回傳機器人驗證頁 | 無法判斷 |
| https://snipe-it.readme.io/docs/requestable-items | snipe-it.readme.io | 抓取失敗：HTTP 404 | 官方文件 |
| https://docs.snipeitapp.com/ | docs.snipeitapp.com | 未跟隨：重新導向到其他主機 | 官方文件 |
