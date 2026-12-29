---
paths:
  - "src/router/**"
  - "src/views/**"
  - "src/components/**"
  - "public/index.html"
  - "vue.config.js"
  - "package.json"
---

# 程式碼分割、懶載入與效能

- 每個頁面都用 `() => import('@/views/...')` 載入；路由檔只能直接 import 兩個版型。
- 只有少數頁面用到的大型套件，在該頁載入，不要放進 `main.js` 或 `App.vue`。
- 新增套件前先看能不能用瀏覽器內建功能完成；加了之後比較 `npm run build` 的大小。
- 清單圖片加 `loading="lazy"` 並預留尺寸或比例；第一個畫面的主圖不要懶載入。
- 搜尋輸入先在已載入的資料篩選；要查後端時延遲送出。
- 多個互不相關的請求同時送出，不要排隊等待。
- 目標（手機，Lighthouse）：LCP 2.5 秒內、CLS 0.1 以下、INP 200 毫秒內。沒有量過就不要說「變快了」。

## 尚未達到

- jQuery、axios、SockJS、STOMP 在每一頁都會載入，也沒有加 `defer`。
- `package.json` 有 `axios`、`jquery`，實際使用的卻是 CDN 版本，兩邊版本不同。
