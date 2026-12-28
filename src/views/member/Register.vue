<template>
	<section class="banner-box">
		<img class="banner-login" src="/images/banner-login.jpg" alt="banner">
	</section>
	<main class="main">
		<section class="register-section">
			<form class="register-area">
				<div>註冊</div>
                <div class="login-input">
                    <div class="name-block">
                        <div>姓名</div>
                        <input v-model="form.memName" type="text" placeholder="請輸入姓名" maxlength="30" ref="memName">
                    </div>
                    <div class="phone-block">
                        <div>電話</div>
                        <input v-model="form.memPhone" type="tel" placeholder="請輸入電話號碼" maxlength="20" ref="memPhone">
                    </div>

                    <div class="email-block">
                        <div>帳號<span v-if="emailTip" class="email-tip" :class="{ ok: emailTip.ok }">{{ emailTip.text }}</span></div>
                        <input v-model="form.memEmail" @change="checkEmail" type="email" placeholder="請輸入Email帳號" maxlength="30" autocomplete="username" ref="memEmail">
                    </div>
                    <div class="pwd-block">
                        <div>密碼</div>
                        <input v-model="form.memPassword" :type="passwordType" placeholder="請輸入密碼" maxlength="25" autocomplete="current-password" ref="memPassword">
                        <span class="material-icons vision" @mousedown="passwordVision(true)" @mouseup="passwordVision(false)" @mouseleave="passwordVision(false)">visibility_off</span>
                    </div>
                    <div class="agree-block">
                        <input v-model="agreePolicy" type="checkbox" id="agree" ref="agreePolicy">
                        <span for="agree" @click="toggleAgree"></span>
                        <label for="agree">開始使用本服務或註冊前，平台用戶應確保其已仔細參閱並同意<a href="./policy.html"
                                class="gold">隱私權政策</a>以及<a href="./terms.html" class="gold">使用者條款</a></label>
                    </div>
                    <div class="register-submit" @click="register">註冊</div>
                </div>
				<div class="horizon"></div>or<div class="horizon"></div>
				<div>
					<div class="circle-container">
						<a href="/front/member/FBLogin"><img src="/images/FB-logo.svg" alt="FB-logo"></a>
					</div>
					<div class="circle-container">
						<a href="#" @click.prevent="googleLogin"><img src="/images/google-logo.svg" alt="google-logo"></a>
					</div>
					<div class="circle-container">
						<a href="/front/member/LineLogin"><img src="/images/Line-logo.svg" alt="Line-logo"></a>
					</div>
				</div>
			</form>
		</section>
	</main>
</template>

<script>
import { memberService } from '@/service/MemberService'
import { go } from '@/store/site'
import { warning } from '@/utils/notification'
import { isEmail } from '@/utils/regex'
import { emailRules, phoneRules, validate } from '@/utils/validate'
import '@/assets/plugins/sweetalert/sweetalert.css'
import '@/assets/plugins/sweetalert/sweetalert.min.js'
import '@/css/login.css'

const PASSWORD_MIN_LENGTH = 6

export default {
    name: 'Register',
    data() {
        return {
            form: { memName: '', memPhone: '', memEmail: '', memPassword: '' },
            agreePolicy: false,
            emailTip: null,      // { text, ok }，信箱能不能使用
            passwordType: 'password',
            busy: false
        }
    },
    methods: {
        async checkEmail() {
            if (!isEmail(this.form.memEmail)) {
                this.emailTip = { text: 'email不符合格式', ok: false }
                return
            }
            try {
                const { STATUS, MSG } = await memberService.checkEmail(this.form.memEmail)
                this.emailTip = { text: MSG, ok: STATUS === 'T' }
            } catch (error) {
                this.emailTip = { text: '執行失敗，請稍後再試', ok: false }
            }
        },
        checkForm() {
            const { memName, memPhone, memEmail, memPassword } = this.form
            return validate(this, [
                { field: 'memName', valid: memName, message: '請輸入中文姓名' },
                ...phoneRules('memPhone', memPhone),
                ...emailRules('memEmail', memEmail),
                { field: 'memPassword', valid: memPassword, message: '請輸入密碼' },
                { field: 'memPassword', valid: memPassword.length >= PASSWORD_MIN_LENGTH, message: `密碼至少要 ${PASSWORD_MIN_LENGTH} 碼` },
                { field: 'agreePolicy', valid: this.agreePolicy, message: '請勾選已閱讀會員權利說明' }
            ])
        },
        async register() {
            if (this.busy || !this.checkForm()) return
            this.busy = true
            await this.checkEmail()
            if (this.emailTip.ok) {
                await this.submit()
            } else {
                warning(this.emailTip.text)
            }
            this.busy = false
        },
        async submit() {
            try {
                const { STATUS, MSG } = await memberService.register(this.form)
                if (STATUS === 'T') {
                    go('/member/verification')
                } else {
                    warning(MSG)
                }
            } catch (error) {
                warning('執行失敗，請稍後再試')
            }
        },
        googleLogin: memberService.googleLogin,
        // 按住時顯示密碼
        passwordVision(visible) {
            this.passwordType = visible ? 'text' : 'password'
        },
        toggleAgree() {
            this.agreePolicy = !this.agreePolicy
        }
    }
}
</script>
