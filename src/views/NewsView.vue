<template>
    <main id="news" class="hs hs-member">
        <h1>最新消息</h1>
        <article v-for="item in site.news" :id="'news-' + item.NEWS_ID" :key="item.NEWS_ID" class="hs-card hs-article">
            <img v-if="item.BAN_PICTURE" :src="imageUrl(item.BAN_PICTURE)" alt="" loading="lazy">
            <small>{{ item.NEWS_START }}<span v-if="item.NEWS_END"> 至 {{ item.NEWS_END }}</span></small>
            <h2>{{ item.NEWS_NAME }}</h2>
            <p>{{ item.NEWS_CONTENT }}</p>
        </article>
        <div v-if="!site.news.length" class="hs-empty">{{ site.ready ? '目前沒有新消息' : '載入中' }}</div>
    </main>
</template>

<script>
import { site, imageUrl } from '@/store/site'

export default {
    name: 'NewsView',
    data() {
        return {
            site
        }
    },
    methods: {
        imageUrl
    }
}
</script>
