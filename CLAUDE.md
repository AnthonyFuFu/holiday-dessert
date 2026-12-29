# 假日甜點 Vue 版前台 holiday-dessert

Vue 3、Vue Router 4、Vue CLI 5 的單頁網站，資料全部來自後端專案 `HolidayDessert`（Spring Boot，大小寫不同）。功能說明見 `README.md`。

## 開發憲法

- 版型決定位置，頁面（`views/`）組合內容，元件負責呈現，`store/` 與 `service/` 負責資料。一個檔案只做其中一件事。
- 這是純瀏覽器產生（CSR）的單頁網站。需要被搜尋的內容以 Java 版前台為準，不在這裡加 SSR。
- 每個會讀取資料的畫面都要處理四種狀態：載入中、沒有資料、失敗、成功。四種都要實際看過。
- 規範互相衝突時的順序：安全與資料正確、使用者能不能用（含無障礙）、效能、寫法一致。
- 先用最簡單的做法。同樣的東西出現第二次才抽共用，真的有多種做法才用設計模式。
- 新寫的程式必須符合規範。各份規範最後的「尚未達到」是舊程式的落差：改到那裡時提出來，由使用者決定要不要一起改；補好後刪掉那一行。

各主題的規範，改到相關檔案時會自動載入；設計新功能前，先讀相關的幾份：

- `.claude/rules/architecture.md`：系統設計：分層與資料流
- `.claude/rules/components.md`：元件化與版型分離
- `.claude/rules/rendering.md`：SPA 與渲染方式
- `.claude/rules/performance.md`：程式碼分割、懶載入與效能
- `.claude/rules/state.md`：狀態管理
- `.claude/rules/errors.md`：錯誤邊界與錯誤處理
- `.claude/rules/responsive.md`：響應式設計與版面
- `.claude/rules/accessibility.md`：無障礙設計
- `.claude/rules/seo.md`：SEO 與 Meta 管理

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
