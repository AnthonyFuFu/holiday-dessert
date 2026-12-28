// 導覽列、商品頁、購物車、會員中心與客服共用的狀態。登入狀態以後端的 session 為準，不存在瀏覽器
import { reactive } from 'vue'
import router from '@/router'
import { BACKEND_URL, API_PATHS } from '@/constants/Env'

const NEWS_SEEN_KEY = 'newsSeen'

export const site = reactive({
    ready: false,        // 已向後端確認登入狀態
    member: null,        // 登入中的會員，未登入為 null
    cart: null,          // { items, count, subtotal }，未登入為 null
    categories: [],
    news: [],
    newsSeen: Number(localStorage.getItem(NEWS_SEEN_KEY)) || 0,
    deliveryFee: 0,
    chatOnline: true,    // 客服是否在線上，由後台設定
    chatOpen: false,
    toast: null          // { text, error }
})

// 舊版把會員資料（含密碼）存在瀏覽器，已經不使用，直接清掉
localStorage.removeItem('memberSession')

let toastTimer = 0

export function toast(text, error = false) {
    site.toast = { text, error }
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => { site.toast = null }, 3000)
}

export function go(path) {
    router.push(path)
}

export function currentPath() {
    return router.currentRoute.value.path
}

/** 登入後回到目前這一頁 */
export function loginPath() {
    const { path, fullPath } = router.currentRoute.value
    return path.startsWith('/member/') && path !== '/member/center' ? '/member/login' : '/member/login?next=' + encodeURIComponent(fullPath)
}

/** 登入頁的 ?next=，只接受本站的路徑 */
export function nextPath() {
    const next = query('next')
    return /^\/(?![/\\])/.test(next) ? next : '/index'
}

export function query(name) {
    return String(router.currentRoute.value.query[name] || '')
}

export function imageUrl(picture) {
    return picture ? BACKEND_URL + '/' + picture : '/images/no-image.svg'
}

function signedOut() {
    site.member = null
    site.cart = null
    site.chatOpen = false
}

/**
 * 成功時回傳 result；失敗時丟出可以直接顯示的訊息，登入過期會先導向登入頁。
 * 沒有資料時預設用 GET，有資料時預設用 POST；修改與刪除請指定 'put'、'delete'
 */
export async function api(path, data, method = data === undefined ? 'get' : 'post') {
    try {
        const response = await window.axios({ url: BACKEND_URL + path, method, data })
        return response.data.result
    } catch (error) {
        const response = error.response
        if (response && response.status === 401) {
            signedOut()
            go(loginPath())
        }
        throw new Error((response && response.data && response.data.message) || '連線失敗，請稍後再試')
    }
}

export async function loadSite() {
    try {
        Object.assign(site, await api(API_PATHS.SHOP_STATE), { ready: true })
    } catch (error) {
        toast(error.message, true)
    }
}

export async function addToCart(pdId) {
    if (!site.ready) await loadSite()
    if (!site.member) {
        toast('請先登入再加入購物車')
        go(loginPath())
        return
    }
    try {
        site.cart = await api(API_PATHS.CART_ADD, { pdId, quantity: 1 })
        toast('已加入購物車')
    } catch (error) {
        toast(error.message, true)
    }
}

export async function logout() {
    try {
        await window.axios.post(BACKEND_URL + API_PATHS.LOGOUT)
        signedOut()
        go('/index')
    } catch (error) {
        toast('登出失敗，請稍後再試', true)
    }
}

export async function openChat() {
    if (!site.ready) await loadSite()
    if (site.member) {
        site.chatOpen = true
    } else {
        toast('請先登入再使用線上客服')
        go(loginPath())
    }
}

export function markNewsSeen() {
    site.newsSeen = Math.max(site.newsSeen, ...site.news.map(item => item.NEWS_ID))
    localStorage.setItem(NEWS_SEEN_KEY, site.newsSeen)
}
