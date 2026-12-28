<template>
    <section class="banner-box">
        <img class="banner-login" src="/images/banner-login.jpg" alt="banner">
    </section>

    <main class="main">
        <section class="verification-section">
            <form id="resetPassword" class="verification-area" novalidate @submit.prevent="reset">
                <div>重設密碼</div>
                <div class="verification-input">
                    <div class="email-block">
                        <div>請設定新密碼，使用 6 到 20 個英文、數字或符號。</div>
                        <input v-model="password" type="password" placeholder="新密碼" maxlength="20" autocomplete="new-password" aria-label="新密碼" ref="password">
                        <input v-model="again" type="password" placeholder="再輸入一次新密碼" maxlength="20" autocomplete="new-password" aria-label="再輸入一次新密碼" ref="again">
                    </div>
                    <button type="submit" class="verification-submit" :disabled="busy">更新密碼</button>
                    <div class="verification-back"><router-link to="/member/forget-password">重新寄送連結</router-link></div>
                </div>
            </form>
        </section>
    </main>
</template>

<script>
import { memberService } from '@/service/MemberService'
import { warning } from '@/utils/notification'
import { passwordRules, validate } from '@/utils/validate'
import '@/assets/plugins/sweetalert/sweetalert.css'
import '@/assets/plugins/sweetalert/sweetalert.min.js'
import '@/css/verification.css'

export default {
    name: 'ResetPassword',
    data() {
        return {
            password: '',
            again: '',
            busy: false
        }
    },
    methods: {
        async reset() {
            if (this.busy || !validate(this, passwordRules('password', this.password, 'again', this.again))) return
            this.busy = true
            try {
                const { STATUS, MSG } = await memberService.resetPassword(this.$route.query.code, this.password)
                if (STATUS === 'T') {
                    window.swal({ title: MSG, type: 'success', confirmButtonColor: '#3085d6', confirmButtonText: '前往登入' },
                        () => this.$router.push('/member/login'))
                } else {
                    warning(MSG)
                }
            } catch (error) {
                warning('執行失敗，請稍後再試')
            }
            this.busy = false
        }
    }
}
</script>
