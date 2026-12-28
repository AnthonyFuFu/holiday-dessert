<template>
    <main id="guide" class="hs hs-member">
        <h1>購物說明</h1>
        <article id="order" class="hs-card hs-article">
            <h2>訂購方式</h2>
            <ol>
                <li><router-link to="/member/register">註冊會員</router-link>並完成信箱認證，或用 Google 帳號登入。</li>
                <li>在<router-link to="/products">商品頁</router-link>選擇甜點，按「加入購物車」。</li>
                <li>到<router-link to="/cart">購物車</router-link>確認數量，填寫收件資料後送出訂單。</li>
                <li>在會員選單的「我的訂單」查看訂單狀態。</li>
            </ol>
        </article>
        <article id="delivery" class="hs-card hs-article">
            <h2>付款與配送</h2>
            <ul>
                <li>付款方式：貨到付款。</li>
                <li>取貨方式：宅配到府或超商取貨。</li>
                <li v-if="site.ready">運費：每筆訂單 ${{ site.deliveryFee }}。</li>
                <li>需要修改或取消訂單時，請使用線上客服或撥打 <a href="tel:034782389">(03)4782389</a>。</li>
            </ul>
        </article>
    </main>
</template>

<script>
import { site } from '@/store/site'

export default {
    name: 'GuideView',
    data() {
        return {
            site
        }
    }
}
</script>
