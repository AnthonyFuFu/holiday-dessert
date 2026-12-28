<template>
    <div class="popular-block">
        <div class="popular-title">熱門推薦</div>

        <Carousel v-if="products.length" ref="carousel" :items-to-show="itemsToShow" :wrap-around="true"
            :center-mode="true" :transition="300" :mouseDrag="true" :touchDrag="true" :pagination="true"
            :itemsToScroll="1" :snapAlign="'center'" class="popular-carousel owl-carousel owl-theme">
            <Slide v-for="(product, index) in products" :key="index" :data-position="index" class="item">
                <div class="popular-item" @click="$refs.carousel.slideTo(index)">
                    <div class="popular-images">
                        <img :src="imageUrl(product.PD_PICTURE)" :alt="product.PD_NAME">
                    </div>
                    <div class="popular-info">
                        <div class="popular-name"><router-link class="product-link" :to="{ path: '/products', query: { q: product.PD_NAME } }">{{ product.PD_NAME }}</router-link></div>
                        <div class="popular-price">${{ product.PD_PRICE }}</div>
                    </div>
                </div>
            </Slide>

            <template #addons>
                <Pagination />
            </template>
        </Carousel>
    </div>
</template>

<script>
import { indexService } from '@/service/IndexService'
import { imageUrl } from '@/store/site'
import { useWindowWidth } from '@/composables/useWindowWidth'
import { Carousel, Slide, Pagination } from 'vue3-carousel'
import 'vue3-carousel/dist/carousel.css'

// 視窗寬度達到 minWidth 時，一次顯示幾項
const LAYOUTS = [
    { minWidth: 1600, items: 7 },
    { minWidth: 1024, items: 5 },
    { minWidth: 768, items: 3 },
    { minWidth: 0, items: 2 }
]

export default {
    name: 'Popular',
    components: {
        Carousel,
        Slide,
        Pagination
    },
    setup() {
        return { windowWidth: useWindowWidth() }
    },
    data() {
        return {
            products: []
        }
    },
    computed: {
        itemsToShow() {
            return LAYOUTS.find(layout => this.windowWidth >= layout.minWidth).items
        }
    },
    methods: {
        imageUrl
    },
    async created() {
        this.products = await indexService.getPopularList()
    }
}
</script>
