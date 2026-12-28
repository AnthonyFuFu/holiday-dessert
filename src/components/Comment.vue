<template>
    <div class="comment-block">
        <div class="comment-title">假日甜點<br>Holiday Desserts</div>
        <div class="comment-description">只屬於你的快樂時光，請你和我們一起悠閒品嘗。</div>

        <!-- 較寬的畫面用輪播，手機直接列出 -->
        <Carousel v-if="isWide && comments.length" ref="carousel" :items-to-show="itemsToShow"
            :wrap-around="true" :center-mode="true" :transition="300" :autoplay="3000" :mouseDrag="true"
            :touchDrag="true" :autoWidth="true" :itemsToScroll="1" :snapAlign="'center'"
            class="comment-message owl-carousel owl-theme">
            <Slide v-for="(comment, index) in comments" :key="index" :data-position="index" class="item">
                <CommentCard :comment="comment" @click="$refs.carousel.slideTo(index)" />
            </Slide>
        </Carousel>
        <div v-else-if="comments.length" class="comment-message">
            <CommentCard v-for="(comment, index) in comments" :key="index" :comment="comment" class="item" />
        </div>
    </div>
</template>

<script>
import { indexService } from '@/service/IndexService'
import { useWindowWidth } from '@/composables/useWindowWidth'
import CommentCard from '@/components/CommentCard.vue'
import { Carousel, Slide } from 'vue3-carousel'
import 'vue3-carousel/dist/carousel.css'

export default {
    name: 'Comment',
    components: {
        Carousel,
        CommentCard,
        Slide
    },
    setup() {
        return { windowWidth: useWindowWidth() }
    },
    data() {
        return {
            comments: []
        }
    },
    computed: {
        isWide() {
            return this.windowWidth >= 480
        },
        itemsToShow() {
            return this.windowWidth >= 768 ? 3 : 2
        }
    },
    async created() {
        this.comments = await indexService.getCommentList()
    }
}
</script>
