<template>
	<section class="banner-box">
		<img class="banner-login" src="/images/banner-login.jpg" alt="banner">
	</section>
	<main class="main">
		<section class="login-section">
			<form id="login" class="login-area" @submit.prevent="login">
				<div>登入</div>
				<div class="login-input">
					<div class="email-block">
						<div>帳號</div>
						<input v-model="memEmail" type="email" placeholder="請輸入Email帳號" maxlength="30"
							autocomplete="username">
					</div>
					<div class="pwd-block">
						<div>密碼</div>
						<input v-model="memPassword" :type="passwordType" placeholder="請輸入密碼" maxlength="25"
							autocomplete="current-password">
						<span class="material-icons vision" @mousedown="passwordVision(true)"
							@mouseup="passwordVision(false)" @mouseleave="passwordVision(false)">visibility_off</span>
					</div>
					<div>
						<span><router-link to="/member/forget-password">忘記密碼？</router-link></span>
						<span class="separator"></span>
						<span><a href="./register">前往註冊<span
									class="material-symbols-outlined">arrow_circle_right</span></a></span>
					</div>
					<button type="submit" class="login-submit">登入</button>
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
import { go, loadSite, nextPath } from '@/store/site'
import { warning } from '@/utils/notification'
import '@/assets/plugins/sweetalert/sweetalert.css'
import '@/assets/plugins/sweetalert/sweetalert.min.js'
import '@/css/login.css'

export default {
    name: 'Login',
    data() {
        return {
            memEmail: '',
            memPassword: '',
            passwordType: 'password'
        }
    },
    methods: {
        async login() {
            try {
                const { STATUS, MSG } = await memberService.login(this.memEmail, this.memPassword)
                if (STATUS === 'Y') {
                    await loadSite()
                    go(nextPath())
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
        }
    }
}
</script>
