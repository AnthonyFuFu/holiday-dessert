<template>
    <section class="banner-box">
        <img class="banner-login" src="/images/banner-login.jpg" alt="banner">
    </section>

    <main class="main">
        <section class="verification-section">
            <form id="forgetPassword" class="verification-area" novalidate @submit.prevent="send">
                <div>忘記密碼</div>
                <div class="verification-input">
                    <div class="email-block">
                        <div>請輸入註冊時使用的電子信箱，我們會寄出<span class="gold">重設密碼的連結</span>，連結在 30 分鐘內有效。若沒有收到信，請檢查您的<span class="gold">垃圾郵件</span>。</div>
                        <input v-model="memEmail" type="email" placeholder="請輸入Email帳號" maxlength="30" autocomplete="username" aria-label="電子信箱" ref="memEmail">
                    </div>
                    <button type="submit" class="verification-submit" :disabled="busy">{{ busy ? '寄送中' : '寄送重設連結' }}</button>
                    <div class="verification-back"><router-link to="/member/login">返回登入</router-link></div>
                </div>
            </form>
        </section>
    </main>
</template>

<script>
import { memberService } from '@/service/MemberService'
import { success, warning } from '@/utils/notification'
import { emailRules, validate } from '@/utils/validate'
import '@/assets/plugins/sweetalert/sweetalert.css'
import '@/assets/plugins/sweetalert/sweetalert.min.js'
import '@/css/verification.css'

export default {
    name: 'ForgetPassword',
    data() {
        return {
            memEmail: '',
            busy: false
        }
    },
    methods: {
        async send() {
            if (this.busy || !validate(this, emailRules('memEmail', this.memEmail))) return
            this.busy = true
            try {
                const { STATUS, MSG } = await memberService.forgetPassword(this.memEmail)
                const show = STATUS === 'T' ? success : warning
                show(MSG)
            } catch (error) {
                warning('執行失敗，請稍後再試')
            }
            this.busy = false
        }
    }
}
</script>
