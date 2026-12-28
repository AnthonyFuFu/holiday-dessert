<template>
    <main id="center" class="hs hs-member">
        <h1>會員中心</h1>
        <div v-if="!site.ready" class="hs-empty">載入中</div>
        <div v-else-if="!site.member" class="hs-empty">
            <p>請先登入</p>
            <router-link to="/member/login?next=/member/center" class="hs-btn">登入</router-link>
        </div>
        <div v-else>
            <div class="hs-chips" role="group" aria-label="會員功能">
                <button v-for="item in tabs" :key="item.key" type="button" :class="{ active: tab === item.key }" :aria-pressed="String(tab === item.key)" @click="tab = item.key">{{ item.name }}</button>
            </div>

            <form v-if="tab === 'profile'" class="hs-card hs-form hs-two" @submit.prevent="saveProfile">
                <label class="full"><span>信箱（登入帳號，不能修改）</span><input :value="site.member.memEmail" type="email" disabled></label>
                <label><span>姓名</span><input v-model="profile.memName" type="text" maxlength="45" autocomplete="name" required></label>
                <label><span>手機</span><input v-model="profile.memPhone" type="tel" maxlength="10" pattern="09[0-9]{8}" title="09 開頭的 10 碼手機號碼" autocomplete="tel"></label>
                <label><span>性別</span>
                    <select v-model="profile.memGender">
                        <option value="">不提供</option>
                        <option value="f">女</option>
                        <option value="m">男</option>
                    </select>
                </label>
                <label><span>生日</span><input v-model="profile.memBirthday" type="date" min="1900-01-01" :max="today" autocomplete="bday"></label>
                <label class="full"><span>地址</span><input v-model="profile.memAddress" type="text" maxlength="100" autocomplete="street-address"></label>
                <div class="full"><button type="submit" class="hs-btn" :disabled="busy">儲存</button></div>
            </form>

            <form v-if="tab === 'password'" class="hs-card hs-form" @submit.prevent="savePassword">
                <p v-if="!site.member.hasPassword">目前使用 Google 登入。設定密碼後，也可以用信箱和密碼登入。</p>
                <label v-if="site.member.hasPassword"><span>目前的密碼</span><input v-model="password.current" type="password" maxlength="20" autocomplete="current-password" required></label>
                <label><span>新密碼（6 到 20 個英文、數字或符號）</span><input v-model="password.password" type="password" minlength="6" maxlength="20" autocomplete="new-password" required></label>
                <label><span>再輸入一次新密碼</span><input v-model="password.again" type="password" maxlength="20" autocomplete="new-password" required></label>
                <div><button type="submit" class="hs-btn" :disabled="busy">更新密碼</button></div>
            </form>

            <div v-if="tab === 'orders'">
                <article v-for="order in orders" :key="order.ORD_ID" class="hs-card hs-order">
                    <header><b>訂單編號 {{ order.ORD_ID }}</b><span class="hs-status">{{ orderStatus[order.ORD_STATUS] }}</span></header>
                    <small>{{ order.ORD_CREATE }}</small>
                    <ul>
                        <li v-for="(item, index) in order.ITEMS" :key="index"><span>{{ item.PD_NAME }} × {{ item.ORDD_NUMBER }}</span><span>${{ item.ORDD_DISCOUNT_PRICE * item.ORDD_NUMBER }}</span></li>
                        <li v-if="order.ORD_SUBTOTAL > order.ORD_TOTAL"><span>優惠券</span><span>-${{ order.ORD_SUBTOTAL - order.ORD_TOTAL }}</span></li>
                        <li><span>運費</span><span>${{ order.ORD_DELIVERY_FEE }}</span></li>
                        <li><b>總計</b><b>${{ order.ORD_TOTAL + order.ORD_DELIVERY_FEE }}</b></li>
                    </ul>
                    <p>{{ order.ORD_PAYMENT ? '信用卡' : '貨到付款' }}，{{ order.ORD_DELIVERY ? '宅配' : '超商取貨' }}：{{ order.ORD_ADDRESS }}</p>
                    <p>收件人：{{ order.ORD_RECIPIENT }}　{{ order.ORD_RECIPIENT_PHONE }}</p>
                    <p v-if="order.ORD_NOTE">備註：{{ order.ORD_NOTE }}</p>
                </article>
                <div v-if="!orders.length" class="hs-empty">{{ status || '還沒有訂單' }}</div>
            </div>

            <div v-if="tab === 'recipients'">
                <article v-for="item in recipients" :key="item.id" class="hs-card hs-order">
                    <header><b>{{ item.name }}　{{ item.phone }}</b><span class="hs-status">{{ item.delivery === 1 ? '宅配' : '超商取貨' }}</span></header>
                    <p>{{ item.address }}</p>
                    <div class="hs-actions">
                        <button type="button" class="hs-btn plain" :disabled="busy" :aria-label="'修改 ' + item.name" @click="editRecipient(item)">修改</button>
                        <button type="button" class="hs-btn plain" :disabled="busy" :aria-label="'刪除 ' + item.name" @click="removeRecipient(item)">刪除</button>
                    </div>
                </article>
                <div v-if="!recipients.length && !recipient" class="hs-empty">{{ status || '還沒有常用收貨資訊' }}</div>
                <form v-if="recipient" ref="recipientForm" class="hs-card hs-form hs-two" @submit.prevent="saveRecipient">
                    <h2 class="full">{{ recipient.id ? '修改收貨資訊' : '新增收貨資訊' }}</h2>
                    <label><span>收件人</span><input v-model="recipient.name" type="text" maxlength="20" autocomplete="name" required></label>
                    <label><span>聯絡電話</span><input v-model="recipient.phone" type="tel" maxlength="20" autocomplete="tel" required></label>
                    <fieldset class="full">
                        <legend>取貨方式</legend>
                        <div class="hs-radio">
                            <label><input v-model="recipient.delivery" type="radio" name="delivery" :value="1">宅配到府</label>
                            <label><input v-model="recipient.delivery" type="radio" name="delivery" :value="0">超商取貨</label>
                        </div>
                    </fieldset>
                    <label class="full"><span>{{ recipient.delivery === 1 ? '收件地址' : '取貨門市' }}</span><input v-model="recipient.address" type="text" maxlength="100" :placeholder="recipient.delivery === 1 ? '' : '超商名稱與門市'" required></label>
                    <div class="full hs-actions">
                        <button type="submit" class="hs-btn" :disabled="busy">儲存</button>
                        <button type="button" class="hs-btn plain" @click="recipient = null">取消</button>
                    </div>
                </form>
                <button v-else-if="!status" type="button" class="hs-btn" @click="editRecipient()">新增收貨資訊</button>
            </div>

            <div v-if="tab === 'coupons'">
                <article v-for="coupon in coupons" :key="coupon.MEM_CP_ID" class="hs-card hs-order">
                    <header><b>{{ coupon.CP_NAME }}</b><b>折 ${{ coupon.CP_DISCOUNT }}</b></header>
                    <small>使用期限 {{ coupon.MEM_CP_END }}</small>
                </article>
                <div v-if="!coupons.length" class="hs-empty">{{ status || '目前沒有可以使用的優惠券' }}</div>
            </div>
        </div>
    </main>
</template>

<script>
import { site, api, toast, query } from '@/store/site'
import { API_PATHS } from '@/constants/Env'

const TABS = [
    { key: 'profile', name: '個人資料' },
    { key: 'orders', name: '我的訂單' },
    { key: 'recipients', name: '常用收貨' },
    { key: 'coupons', name: '優惠券' },
    { key: 'password', name: '修改密碼' }
]

// 切換到這些分頁時才讀取的清單，名稱與 data 的欄位相同
const LISTS = { orders: API_PATHS.ORDERS, recipients: API_PATHS.RECIPIENTS, coupons: API_PATHS.COUPONS }

const now = new Date()

function emptyRecipient() {
    return { id: null, name: '', phone: '', delivery: 1, address: '' }
}

export default {
    name: 'Center',
    data() {
        return {
            site,
            tabs: TABS,
            tab: '',
            orderStatus: ['處理中', '已完成', '配送中', '已取消'],
            today: new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10),
            profile: { memName: '', memPhone: '', memGender: '', memBirthday: '', memAddress: '' },
            password: { current: '', password: '', again: '' },
            orders: [],
            recipients: [],
            recipient: null,    // 新增或修改中的收貨資訊，沒有開啟表單時為 null
            coupons: [],
            status: '',
            busy: false
        }
    },
    watch: {
        // 重新整理後要等後端確認登入狀態，才能讀取資料
        'site.member': {
            immediate: true,
            handler(member) {
                if (!member) return
                Object.keys(this.profile).forEach(key => { this.profile[key] = member[key] || '' })
                this.load()
            }
        },
        '$route.query'() {
            this.selectTab()
        },
        tab() {
            this.load()
        }
    },
    methods: {
        selectTab() {
            const key = query('tab')
            this.tab = TABS.some(item => item.key === key) ? key : 'profile'
        },
        async load() {
            const tab = this.tab
            if (!this.site.member || !LISTS[tab]) return
            this.status = '載入中'
            try {
                this[tab] = await api(LISTS[tab])
                this.status = ''
            } catch (error) {
                this.status = error.message
            }
        },
        /** 送出期間停用按鈕；成功時顯示 message，失敗時顯示原因 */
        async submit(message, action) {
            this.busy = true
            try {
                await action()
                toast(message)
            } catch (error) {
                toast(error.message, true)
            }
            this.busy = false
        },
        saveProfile() {
            return this.submit('個人資料已更新', async () => {
                this.site.member = await api(API_PATHS.PROFILE, this.profile)
            })
        },
        savePassword() {
            const { current, password, again } = this.password
            if (password !== again) {
                toast('兩次輸入的新密碼不一樣', true)
                return
            }
            return this.submit('密碼已更新', async () => {
                await api(API_PATHS.PASSWORD, { current, password })
                this.site.member.hasPassword = true
                this.password = { current: '', password: '', again: '' }
            })
        },
        editRecipient(item = emptyRecipient()) {
            this.recipient = { ...item }
            this.$nextTick(() => this.$refs.recipientForm.scrollIntoView({ block: 'center' }))
        },
        saveRecipient() {
            const { id, ...form } = this.recipient
            return this.submit('收貨資訊已儲存', async () => {
                await (id ? api(API_PATHS.RECIPIENTS + '/' + id, form, 'put') : api(API_PATHS.RECIPIENTS, form))
                this.recipient = null
                await this.load()
            })
        },
        removeRecipient({ id, name }) {
            if (!confirm(`確定要刪除「${name}」的收貨資訊嗎？`)) return
            return this.submit('收貨資訊已刪除', async () => {
                await api(API_PATHS.RECIPIENTS + '/' + id, undefined, 'delete')
                this.recipient = null
                await this.load()
            })
        }
    },
    created() {
        this.selectTab()
    }
}
</script>
