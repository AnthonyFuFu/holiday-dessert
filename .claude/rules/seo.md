---
paths:
  - "src/constants/seo.js"
  - "src/utils/seo.js"
  - "src/router/**"
  - "src/views/**"
  - "public/**"
---

# SEO 與 Meta 管理

- 每個路由都要在 `constants/seo.js` 有一筆，key 是路由的 `name`；由 `utils/seo.js` 在換頁後更新標題、description、canonical 與 og。元件不要自己改 `document.title`。
- 公開頁面寫 description；個人頁面（購物車、會員、登入）不寫，會自動變成 `noindex`。
- canonical 指向 Java 版前台對應的網址，兩個版本才不會互相競爭。
- 文字與 Java 專案各頁的 `<head>` 相同，改一邊就要改另一邊。
- 預設內容寫在 `public/index.html`：分享服務不執行 JavaScript，只會看到這一份。
- 標題格式為「頁面名稱｜假日甜點」，每頁不同；不堆疊關鍵字，不寫不實的評價或價格。
