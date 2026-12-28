<template>
    <main id="products" class="hs">
        <h1>商品</h1>
        <div class="hs-filter">
            <div class="hs-chips" role="group" aria-label="商品分類">
                <button type="button" :class="{ active: !category }" :aria-pressed="String(!category)" @click="category = ''">全部</button>
                <button v-for="item in site.categories" :key="item.PDC_ID" type="button" :class="{ active: category === String(item.PDC_ID) }" :aria-pressed="String(category === String(item.PDC_ID))" @click="category = String(item.PDC_ID)">{{ item.PDC_NAME }}</button>
            </div>
            <div class="hs-find">
                <input v-model="keyword" type="search" maxlength="30" placeholder="搜尋商品" aria-label="搜尋商品">
                <select v-model="sort" aria-label="排序方式">
                    <option value="new">最新上架</option>
                    <option value="low">價格低到高</option>
                    <option value="high">價格高到低</option>
                </select>
            </div>
        </div>
        <div class="hs-grid">
            <article v-for="product in shown" :key="product.PD_ID" class="hs-product">
                <img :src="imageUrl(product.PD_PICTURE)" :alt="product.PD_NAME" loading="lazy">
                <div>
                    <small>{{ product.PDC_NAME }}</small>
                    <h2>{{ product.PD_NAME }}</h2>
                    <p>{{ product.PD_DESCRIPTION }}</p>
                    <div class="hs-price">${{ product.SALE_PRICE }}<del v-if="product.SALE_PRICE < product.PD_PRICE">${{ product.PD_PRICE }}</del></div>
                    <button type="button" class="hs-btn" @click="addToCart(product.PD_ID)"><i class="material-icons" aria-hidden="true">add_shopping_cart</i>加入購物車</button>
                </div>
            </article>
        </div>
        <div v-if="!shown.length" class="hs-empty">{{ status }}</div>
    </main>
</template>

<script>
import { site, api, addToCart, imageUrl, query } from '@/store/site'
import { API_PATHS } from '@/constants/Env'

export default {
    name: 'ProductsView',
    data() {
        return {
            site,
            products: [],
            category: query('category'),
            keyword: query('q'),
            sort: 'new',
            status: '載入中'
        }
    },
    computed: {
        shown() {
            const keyword = this.keyword.trim().toLowerCase()
            const list = this.products.filter(item => (!this.category || String(item.PDC_ID) === this.category) &&
                (item.PD_NAME + ' ' + item.PDC_NAME + ' ' + (item.PD_DESCRIPTION || '')).toLowerCase().includes(keyword))
            if (this.sort === 'low') list.sort((a, b) => a.SALE_PRICE - b.SALE_PRICE)
            if (this.sort === 'high') list.sort((a, b) => b.SALE_PRICE - a.SALE_PRICE)
            return list
        }
    },
    watch: {
        // 已經在商品頁時，從導覽列選分類或搜尋
        '$route.query'() {
            this.category = query('category')
            this.keyword = query('q')
        }
    },
    methods: {
        addToCart,
        imageUrl
    },
    async created() {
        try {
            this.products = await api(API_PATHS.PRODUCTS)
            this.status = '找不到符合的商品'
        } catch (error) {
            this.status = error.message
        }
    }
}
</script>
