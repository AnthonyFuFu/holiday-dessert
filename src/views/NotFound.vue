<template>
    <section class="banner-box">
        <img class="banner-login" src="/images/banner-login.jpg" alt="banner">
    </section>

    <main class="main">
        <section class="verification-section">
            <div class="verification-area error-area">
                <div class="error-status">404</div>
                <h1>找不到這個頁面</h1>
                <p>網址可能打錯了，或是頁面已經移除。</p>
                <router-link class="error-link" to="/index">回首頁</router-link>
                <router-link class="error-more" to="/products">看看甜點</router-link>
            </div>
        </section>
    </main>
</template>

<script>
import '@/css/verification.css'

export default {
    name: 'NotFound'
}
</script>
