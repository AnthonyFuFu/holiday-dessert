---
paths:
  - "src/router/**"
  - "src/constants/routes-url.js"
  - "src/views/**"
  - "src/App.vue"
  - "public/index.html"
---

# SPA 與渲染方式

- 渲染方式固定為 CSR。要改成 SSR、SSG 是架構決定，先提出理由與影響，不要自行加入 Nuxt 或預渲染套件。
- 站內換頁用 `<router-link>` 或 `router.push`，不用 `<a href>` 或 `location`，避免整頁重載。
- 每個網址都要能直接打開與重新整理。使用 history 模式，靜態主機要把找不到的路徑轉到 `index.html`。
- 使用者會想分享或按上一頁回來的狀態（分類、搜尋字）放在網址查詢參數。
- 查詢參數改變時元件不會重新建立，要用 `watch` 重新讀取。
- 計時器、WebSocket 與 `window` 的事件，在 `beforeUnmount` 清除。
- 需要登入的頁面由後端回傳 401 判斷，`api()` 會導向登入頁並在登入後回來。
