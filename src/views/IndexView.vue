<template>
    <section class="banner-box home">
        <img class="banner-login" src="/images/banner-login.jpg" alt="banner">
    </section>
    <main class="main home">
        <MainProduct />
        <Popular />
        <NewArrival />
        <Comment />
    </main>
    <Form />
</template>

<script>
import '@/css/index.css'
import '@/assets/plugins/sweetalert/sweetalert.css'
import '@/assets/plugins/sweetalert/sweetalert.min.js'
import MainProduct from '@/components/MainProduct.vue'
import Popular from '@/components/Popular.vue'
import NewArrival from '@/components/NewArrival.vue'
import Comment from '@/components/Comment.vue'
import Form from '@/components/Form.vue'

export default {
    name: 'IndexView',
    components: {
        MainProduct,
        Popular,
        NewArrival,
        Comment,
        Form
    }
}

</script>
