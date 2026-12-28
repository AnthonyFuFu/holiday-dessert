<template>
  <div id="newArrival" class="new-arrival-block">
    <div class="new-arrival-background">
      <img src="/images/new-arrival-background.jpg" />
    </div>
    <div class="new-arrival-title">新品上市</div>
    <div class="new-arrival-carousel">
      <div v-for="product in products" :key="product.PD_ID" class="new-arrival-item">
        <div class="new-arrival-images">
          <img :src="imageUrl(product.PD_PICTURE)" :alt="product.PD_NAME">
        </div>
        <div class="new-arrival-info">
          <div class="new-arrival-name"><router-link class="product-link" :to="{ path: '/products', query: { q: product.PD_NAME } }">{{ product.PD_NAME }}</router-link></div>
          <div class="new-arrival-price">${{ product.PD_PRICE }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { indexService } from '@/service/IndexService'
import { imageUrl } from '@/store/site'

export default {
    name: 'NewArrival',
    data() {
        return {
            products: []
        }
    },
    methods: {
        imageUrl
    },
    async created() {
        this.products = await indexService.getNewArrivalList()
    }
}
</script>
