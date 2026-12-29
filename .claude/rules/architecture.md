# 系統設計：分層與資料流

| 層 | 位置 | 負責 | 不可以 |
| --- | --- | --- | --- |
| 版型 | `layouts/` | 導覽列、頁尾、`<router-view>` | 查詢某一頁的資料 |
| 頁面 | `views/` | 取得資料、組合元件、對應網址 | 被其他頁面 import |
| 元件 | `components/` | 接收 props、送出事件、呈現畫面 | 修改 props |
| 共用狀態 | `store/site.js` | 會員、購物車、客服、提示訊息 | 操作 DOM |
| 後端 | `service/`、`api()` | 呼叫 API、轉換錯誤 | 決定畫面 |
| 設定 | `constants/` | 路徑、路由、SEO 文字 | 放邏輯 |

- 依賴方向固定往下，下層不能 import 上層。
- 金額、折扣、庫存、權限一律以後端回傳為準，前端只負責顯示。
- 不使用 `v-html` 顯示使用者或後台輸入的內容。

## 本專案的做法

- 後端路徑只寫在 `src/constants/Env.js` 的 `API_PATHS`，前端路由只寫在 `src/constants/routes-url.js`。
- 呼叫後端用 `store/site.js` 的 `api()` 或 `src/service/` 的函式，會處理錯誤訊息與登入過期；元件不要直接用 axios。
- 導覽列、購物車、會員與客服的共用狀態放在 `store/site.js`（`reactive`），新功能不要另外加 Vuex 模組。
- 登入狀態以後端 session 為準，會員資料不能存進 `localStorage`。
- 元件沿用現有的 Options API 寫法。
- jQuery、axios、SockJS、STOMP 由 `public/index.html` 以 CDN 載入成全域變數；換版本時要一起更新 `integrity`。
- `src/assets/plugins/` 是第三方程式，不要修改或整理。
