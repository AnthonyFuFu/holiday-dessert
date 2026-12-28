<template>
  <div id="mainProduct" class="slice-block">
    <div class="gray-block">
      <div class="gray-title">
        <img src="/images/logo.svg" alt="HolidayDessertLogo" />
      </div>
      <div class="gray-description">Please Relax & Enjoy Our Desserts</div>
      <div class="gray-text">
        <div class="gray-text-inside">我們在桃園楊梅區的小巷弄裡，是只營業於假日的神秘小店，在這裡想要邀請你一起品嘗我們簡單而愜意的生活。</div>
      </div>
    </div>

    <div class="white-block">
      <div class="white-inside">
        <div class="white-left">
          <img :src="imageUrl(active && active.PD_PICTURE)" :alt="active ? active.PD_NAME : '尚無圖片'">
        </div>
        <div class="white-right">
          <div class="white-right-top">
            <div v-for="(product, index) in products" :key="index" class="white-right-btn"
                 :class="{ active: activeIndex === index }" @click="activeIndex = index">{{ product.PD_NAME }}</div>
          </div>
          <div v-if="active" class="white-right-body">
            <div class="white-right-title">甜點描述</div>
            <div class="white-right-description">
              <li v-for="(description, index) in descriptions" :key="index">{{ description }}</li>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { indexService } from '@/service/IndexService'
import { imageUrl } from '@/store/site'

export default {
    name: 'MainProduct',
    data() {
        return {
            products: [],
            activeIndex: 0
        }
    },
    computed: {
        active() {
            return this.products[this.activeIndex] || null
        },
        descriptions() {
            return this.active ? (this.active.PD_DESCRIPTION || '').split('\n') : []
        }
    },
    methods: {
        imageUrl
    },
    async created() {
        this.products = await indexService.getMainProductList()
    }
}
</script>
