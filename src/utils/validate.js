// 表單檢查（對應 Java 專案的 front/js/form.js，修改時兩邊要一起改）
import { isCellphone, isEmail } from '@/utils/regex'
import { warning } from '@/utils/notification'

export function phoneRules(field, value) {
    return [
        { field, valid: value, message: '請輸入行動電話' },
        { field, valid: isCellphone(value), message: '行動電話格式不正確，請確認行動電話號碼' }
    ]
}

export function emailRules(field, value) {
    return [
        { field, valid: value, message: '請輸入電子信箱' },
        { field, valid: isEmail(value), message: '電子信箱格式錯誤，請確認您的電子信箱' }
    ]
}

/** 規則與後端相同 */
export function passwordRules(field, password, againField, again) {
    return [
        { field, valid: password, message: '請輸入新密碼' },
        { field, valid: /^[\x21-\x7e]{6,20}$/.test(password), message: '新密碼請使用 6 到 20 個英文、數字或符號' },
        { field: againField, valid: password === again, message: '兩次輸入的新密碼不一樣' }
    ]
}

/** 依序檢查，第一個沒有通過的會跳出提示，並把游標移到該欄位（field 是欄位的 ref）；全部通過時回傳 true */
export function validate(component, rules) {
    const failed = rules.find(rule => !rule.valid)
    if (!failed) return true
    warning(failed.message)
    component.$refs[failed.field].focus()
    return false
}
