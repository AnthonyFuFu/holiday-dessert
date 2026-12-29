---
paths:
  - "src/**/*.vue"
---

# 元件化與版型分離

- 一般頁面用 `MainLayout`（有頁尾），會員與找不到頁面用 `MemberLayout`。新頁面掛在版型的 `children` 下，不要在頁面裡放 `Header`、`Footer`。
- 出現在兩個以上頁面的區塊才放 `components/`；重複的行為放 `composables/`，例如 `useWindowWidth`。
- props 寫明型別與是否必填；子元件用 `emits` 通知父元件。
- 單一元件超過約 200 行，或同時處理兩件不相關的事，就拆開。
- `v-for` 的 `key` 用資料的 id，不用索引；`v-if` 與 `v-for` 不寫在同一個元素。
- 樣板只放簡單判斷，計算放 `computed`。
- 不用 jQuery 操作 Vue 管理的 DOM；需要元素時用 `ref`。

## 尚未達到

- 首頁部分清單用索引當 `key`，例如 `Popular.vue`。
