// 各頁在搜尋結果與分享連結時顯示的文字，key 是路由名稱。修改時 Java 專案各頁 <head> 裡的 SEO 要一起改
// 沒有 description 的是個人頁面，不出現在搜尋結果
export const SITE_URL = 'https://holiday-dessert.anthonyfu.duckdns.org'

export const SEO = {
    index: { title: '假日甜點 HolidayDessert｜可麗露、蛋糕、馬卡龍線上訂購', path: '/', description: '假日甜點是只營業於假日的神秘小店，提供可麗露、蛋糕、馬卡龍與杯子甜點。線上訂購，可宅配到府或超商取貨，貨到付款。' },
    products: { title: '甜點商品｜假日甜點', path: '/products.html', description: '瀏覽假日甜點的可麗露、蛋糕、馬卡龍與杯子甜點，查看價格與優惠，加入購物車就能線上訂購。' },
    news: { title: '最新消息與優惠｜假日甜點', path: '/news.html', description: '假日甜點的最新消息：新品上架、優惠活動與甜點保存小提醒。' },
    guide: { title: '購物說明｜假日甜點', path: '/guide.html', description: '假日甜點的訂購方式、貨到付款、宅配與超商取貨、運費，以及修改訂單的聯絡方式。' },
    cart: { title: '購物車｜假日甜點' },
    center: { title: '會員中心｜假日甜點' },
    login: { title: '會員登入｜假日甜點' },
    register: { title: '會員註冊｜假日甜點' },
    verification: { title: '信箱驗證｜假日甜點' },
    verificationSuccess: { title: '信箱驗證成功｜假日甜點' },
    forgetPassword: { title: '忘記密碼｜假日甜點' },
    resetPassword: { title: '重設密碼｜假日甜點' },
    notFound: { title: '找不到頁面｜假日甜點' }
}
