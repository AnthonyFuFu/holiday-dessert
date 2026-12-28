import { API_PATHS, BACKEND_URL } from '@/constants/Env'
import { post } from './http'

/** 登入、註冊、信箱驗證與忘記密碼，回傳 { STATUS, MSG } */
export const memberService = {
    login: (memEmail, memPassword) => post(API_PATHS.LOGIN, { memEmail, memPassword }),
    register: form => post(API_PATHS.REGISTER, form),
    checkEmail: memEmail => post(API_PATHS.CHECK_MEMBER_ACCOUNT_EMAIL, { memEmail }),
    reSendEmail: memEmail => post(API_PATHS.RESEND_EMAIL, { memEmail }),
    forgetPassword: memEmail => post(API_PATHS.FORGET_PASSWORD, { memEmail }),
    resetPassword: (code, password) => post(API_PATHS.RESET_PASSWORD, { code, password }),
    // 離開本站，由後端導向 Google 登入
    googleLogin() {
        window.location.href = BACKEND_URL + API_PATHS.GOOGLE_LOGIN
    }
}
