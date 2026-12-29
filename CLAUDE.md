# 假日甜點 Vue 版前台 holiday-dessert

Vue 3、Vue Router 4、Vue CLI 5 的單頁網站，資料全部來自後端專案 `HolidayDessert`（Spring Boot，大小寫不同）。功能說明見 `README.md`。

## 指令

- 安裝：`npm ci`
- 啟動：`npm run serve`，網址 http://localhost:8081 ，需要先在 8080 啟動後端
- 完成前必跑：`npm run build`，CI 也只檢查這一項
- 沒有單元測試；`npm run lint` 沒有安裝套件，不能使用。改完要開瀏覽器實際操作

## 必須遵守

- **先問再做**：push 與部署每次都要使用者同意。GitHub Pages 目前刻意停用，不要自行恢復。
- **拉下來就要能跑**：這是面試展示專案，`BACKEND_URL` 預設維持 `http://localhost:8080`，不要改成必須先設定才能啟動。
- 前端程式碼全部公開，不能放密碼或金鑰。

## 與 Java 專案同步

- 前台功能要兩邊一起改：這裡的 `src/views/` 與 `src/store/site.js`，對應 `HolidayDessert` 的 `static/` 頁面與 `static/front/js/site.js`。
- `src/css/` 的 `header`、`chat`、`shop`、`index`、`login` 五個檔案與 Java 專案的 `static/front/css/` 內容相同（`index`、`login` 只差換行格式），改一邊就要改另一邊。

## 程式慣例

- 後端路徑只寫在 `src/constants/Env.js` 的 `API_PATHS`，前端路由只寫在 `src/constants/routes-url.js`。
- 呼叫後端用 `store/site.js` 的 `api()` 或 `src/service/` 的函式，會處理錯誤訊息與登入過期；元件不要直接用 axios。
- 導覽列、購物車、會員與客服的共用狀態放在 `store/site.js`（`reactive`），新功能不要另外加 Vuex 模組。
- 登入狀態以後端 session 為準，會員資料不能存進 `localStorage`。
- 元件沿用現有的 Options API 寫法。
- jQuery、axios、SockJS、STOMP 由 `public/index.html` 以 CDN 載入成全域變數；換版本時要一起更新 `integrity`。
- `src/assets/plugins/` 是第三方程式，不要修改或整理。

## 畫面

改畫面要在 1440、768、375 寬度各看一次，確認對齊且沒有橫向捲動；導覽列在 960px 以下會變成側邊選單，兩種都要檢查。介面不新增 emoji。
