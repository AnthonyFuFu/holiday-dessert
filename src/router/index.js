import { createRouter, createWebHistory } from 'vue-router'
import MemberLayout from '@/layouts/MemberLayout.vue'
import MainLayout from '@/layouts/MainLayout.vue'
import ROUTE_URL from '@/constants/routes-url';
import { applySeo } from '@/utils/seo'

const routes = [
    {
        path: ROUTE_URL.HOME,
        component: MainLayout,
        children: [{
                path: '',
                redirect: ROUTE_URL.INDEX,
                pathMatch: 'full'
            },
            {
                path: ROUTE_URL.INDEX,
                name: 'index',
                component: () =>
                    import ('@/views/IndexView.vue')
            },
            {
                path: ROUTE_URL.PRODUCTS,
                name: 'products',
                component: () =>
                    import ('@/views/ProductsView.vue')
            },
            {
                path: ROUTE_URL.NEWS,
                name: 'news',
                component: () =>
                    import ('@/views/NewsView.vue')
            },
            {
                path: ROUTE_URL.GUIDE,
                name: 'guide',
                component: () =>
                    import ('@/views/GuideView.vue')
            },
            {
                path: ROUTE_URL.CART,
                name: 'cart',
                component: () =>
                    import ('@/views/CartView.vue')
            }
        ]
    },
    {
        path: ROUTE_URL.HOME + ROUTE_URL.MEMBER,
        component: MemberLayout,
        children: [{
                path: '',
                redirect: ROUTE_URL.MEMBER + '/' + ROUTE_URL.LOGIN
            },
            {
                path: ROUTE_URL.LOGIN,
                name: 'login',
                component: () =>
                    import ('@/views/member/Login.vue')
            },
            {
                path: ROUTE_URL.REGISTER,
                name: 'register',
                component: () =>
                    import ('@/views/member/Register.vue')
            },
            {
                path: ROUTE_URL.VERIFICATION,
                name: 'verification',
                component: () =>
                    import ('@/views/member/Verification.vue')
            },
            {
                path: ROUTE_URL.VERIFICATION_SUCCESS,
                name: 'verificationSuccess',
                component: () =>
                    import ('@/views/member/VerificationSuccess.vue')
            },
            {
                path: ROUTE_URL.FORGET_PASSWORD,
                name: 'forgetPassword',
                component: () =>
                    import ('@/views/member/ForgetPassword.vue')
            },
            {
                path: ROUTE_URL.RESET_PASSWORD,
                name: 'resetPassword',
                component: () =>
                    import ('@/views/member/ResetPassword.vue')
            },
            {
                path: ROUTE_URL.CENTER,
                name: 'center',
                component: () =>
                    import ('@/views/member/Center.vue')
            }
        ]
    },
    {
        // 其他網址都顯示「找不到頁面」
        path: '/:pathMatch(.*)*',
        component: MemberLayout,
        children: [{
            path: '',
            name: 'notFound',
            component: () =>
                import ('@/views/NotFound.vue')
        }]
    }
]

// 頁面是點選後才載入的，等目標出現再捲動；位置由 CSS 的 scroll-margin-top 避開導覽列
function waitForElement(selector, tries = 20) {
    return new Promise(resolve => {
        const el = document.querySelector(selector)
        if (el) {
            el.scrollIntoView()
            resolve()
        } else if (tries > 0) {
            setTimeout(() => resolve(waitForElement(selector, tries - 1)), 100)
        } else {
            resolve()
        }
    })
}

const router = createRouter({
    // history: createWebHistory(process.env.BASE_URL),
    // CI 部署 GitHub Pages 時由 VUE_APP_ROUTER_BASE 指定子路徑；本機與正式環境為根目錄 /
    history: createWebHistory(process.env.VUE_APP_ROUTER_BASE || '/'),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) return savedPosition
        if (to.hash) return waitForElement(to.hash)
        return to.path === from.path ? undefined : { top: 0 }
    }
})

router.afterEach(to => applySeo(to.name))

export default router