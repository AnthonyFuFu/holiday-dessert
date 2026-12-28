<template>
    <div class="commenter-block">
        <div class="commenter">
            <div class="commenter-images">
                <img :src="comment.CMT_PICTURE ? imageUrl(comment.CMT_PICTURE) : '/images/no-avatar.svg'" alt="">
            </div>
            <div class="commenter-details">
                <div class="commenter-name">{{ comment.CMT_CREATE_BY }}</div>
                <div class="commenter-time">{{ comment.CMT_CREATE_TIME }}</div>
            </div>
        </div>
        <div class="commenter-message">{{ comment.CMT_CONTENT }}</div>
    </div>
</template>

<script>
import { imageUrl } from '@/store/site'

export default {
    name: 'CommentCard',
    props: {
        comment: { type: Object, required: true }
    },
    methods: {
        imageUrl
    }
}
</script>
