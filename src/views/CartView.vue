<template>
    <main id="cart" class="hs">
        <h1>購物車</h1>
        <div v-if="orderId" class="hs-empty">
            <i class="material-icons" aria-hidden="true">check_circle</i>
            <h2>訂單已成立</h2>
            <p>訂單編號 {{ orderId }}，付款方式為貨到付款。</p>
            <router-link to="/member/center?tab=orders" class="hs-btn">查看我的訂單</router-link>
        </div>
        <div v-else-if="!site.ready" class="hs-empty">載入中</div>
        <div v-else-if="!site.member" class="hs-empty">
            <i class="material-icons" aria-hidden="true">shopping_cart</i>
            <p>登入後就能查看購物車</p>
            <router-link to="/member/login?next=/cart" class="hs-btn">登入</router-link>
        </div>
        <div v-else-if="!site.cart.items.length" class="hs-empty">
            <i class="material-icons" aria-hidden="true">shopping_cart</i>
            <p>購物車還是空的</p>
            <router-link to="/products" class="hs-btn">去逛逛商品</router-link>
        </div>
        <div v-else class="hs-cart">
            <section aria-label="購物車的商品">
                <div v-for="item in site.cart.items" :key="item.PD_ID" class="hs-line">
                    <img :src="imageUrl(item.PD_PICTURE)" :alt="item.PD_NAME">
                    <div><b>{{ item.PD_NAME }}</b><small>單價 ${{ item.SALE_PRICE }}</small></div>
                    <div class="hs-qty">
                        <button type="button" :disabled="busy || item.QUANTITY <= 1" :aria-label="'減少 ' + item.PD_NAME" @click="change(item, -1)"><i class="material-icons">remove</i></button>
                        <span>{{ item.QUANTITY }}</span>
                        <button type="button" :disabled="busy || item.QUANTITY >= 99" :aria-label="'增加 ' + item.PD_NAME" @click="change(item, 1)"><i class="material-icons">add</i></button>
                    </div>
                    <div class="total">${{ item.SALE_PRICE * item.QUANTITY }}</div>
                    <button type="button" class="hs-remove" :disabled="busy" :aria-label="'移除 ' + item.PD_NAME" @click="remove(item)"><i class="material-icons">delete</i></button>
                </div>
            </section>
            <form class="hs-card hs-form" @submit.prevent="checkout">
                <h2>收件資料</h2>
                <label v-if="recipients.length"><span>常用收貨資訊</span>
                    <select v-model="recipientId" @change="useRecipient">
                        <option :value="null">自行填寫</option>
                        <option v-for="item in recipients" :key="item.id" :value="item.id">{{ item.name }}（{{ item.delivery === 1 ? '宅配' : '超商' }}：{{ item.address }}）</option>
                    </select>
                </label>
                <label><span>收件人</span><input v-model="form.recipient" type="text" maxlength="20" autocomplete="name" required></label>
                <label><span>聯絡電話</span><input v-model="form.phone" type="tel" maxlength="20" autocomplete="tel" required></label>
                <fieldset>
                    <legend>取貨方式</legend>
                    <div class="hs-radio">
                        <label><input v-model="form.delivery" type="radio" name="delivery" :value="1">宅配到府</label>
                        <label><input v-model="form.delivery" type="radio" name="delivery" :value="0">超商取貨</label>
                    </div>
                </fieldset>
                <label v-if="form.delivery === 1"><span>收件地址</span><input v-model="form.address" type="text" maxlength="100" autocomplete="street-address" required></label>
                <label v-else><span>取貨門市</span><input v-model="form.store" type="text" maxlength="100" placeholder="超商名稱與門市" required></label>
                <label><span>備註（選填）</span><input v-model="form.note" type="text" maxlength="100"></label>
                <label v-if="coupons.length"><span>優惠券</span>
                    <select v-model="form.couponId">
                        <option :value="null">不使用</option>
                        <option v-for="coupon in coupons" :key="coupon.MEM_CP_ID" :value="coupon.MEM_CP_ID">{{ coupon.CP_NAME }}（折 ${{ coupon.CP_DISCOUNT }}）</option>
                    </select>
                </label>
                <dl class="hs-sum">
                    <div><dt>商品小計</dt><dd>${{ site.cart.subtotal }}</dd></div>
                    <div v-if="discount"><dt>優惠券</dt><dd>-${{ discount }}</dd></div>
                    <div><dt>運費</dt><dd>${{ site.deliveryFee }}</dd></div>
                    <div class="pay"><dt>應付金額</dt><dd>${{ payable }}</dd></div>
                </dl>
                <button type="submit" class="hs-btn wide" :disabled="busy">{{ busy ? '處理中' : '送出訂單（貨到付款）' }}</button>
            </form>
        </div>
    </main>
</template>

<script>
import { site, api, toast, imageUrl, loadSite } from '@/store/site'
import { API_PATHS } from '@/constants/Env'

export default {
    name: 'CartView',
    data() {
        return {
            site,
            coupons: [],
            recipients: [],
            recipientId: null,
            form: { recipient: '', phone: '', delivery: 1, address: '', store: '', note: '', couponId: null },
            busy: false,
            orderId: null
        }
    },
    computed: {
        discount() {
            const coupon = this.coupons.find(item => item.MEM_CP_ID === this.form.couponId)
            return coupon ? Math.min(coupon.CP_DISCOUNT, this.site.cart.subtotal) : 0
        },
        payable() {
            return this.site.cart.subtotal - this.discount + this.site.deliveryFee
        }
    },
    watch: {
        // 重新整理後要等後端確認登入狀態，才有會員資料可以帶入
        'site.member': {
            immediate: true,
            handler(member) {
                if (!member) return
                this.form.recipient = this.form.recipient || member.memName.slice(0, 20)
                this.form.phone = this.form.phone || member.memPhone || ''
                this.form.address = this.form.address || member.memAddress || ''
                this.loadCoupons()
                this.loadRecipients()
            }
        }
    },
    methods: {
        imageUrl,
        async loadCoupons() {
            try {
                this.coupons = await api(API_PATHS.COUPONS)
                if (!this.coupons.some(item => item.MEM_CP_ID === this.form.couponId)) this.form.couponId = null
            } catch (error) {
                toast(error.message, true)
            }
        },
        async loadRecipients() {
            try {
                this.recipients = await api(API_PATHS.RECIPIENTS)
            } catch (error) {
                toast(error.message, true)
            }
        },
        /** 把選到的常用收貨資訊填進表單 */
        useRecipient() {
            const recipient = this.recipients.find(item => item.id === this.recipientId)
            if (!recipient) return
            const { name, phone, delivery, address } = recipient
            Object.assign(this.form, { recipient: name, phone, delivery, [delivery === 1 ? 'address' : 'store']: address })
        },
        async save(path, data) {
            this.busy = true
            try {
                this.site.cart = await api(path, data)
            } catch (error) {
                toast(error.message, true)
            }
            this.busy = false
        },
        change(item, step) {
            this.save(API_PATHS.CART_UPDATE, { pdId: item.PD_ID, quantity: item.QUANTITY + step })
        },
        remove(item) {
            this.save(API_PATHS.CART_REMOVE, { pdId: item.PD_ID })
        },
        async checkout() {
            if (this.busy) return
            this.busy = true
            try {
                this.orderId = await api(API_PATHS.CHECKOUT, {
                    recipient: this.form.recipient,
                    phone: this.form.phone,
                    delivery: this.form.delivery,
                    address: this.form.delivery === 1 ? this.form.address : this.form.store,
                    note: this.form.note,
                    couponId: this.form.couponId,
                    payable: this.payable
                })
                window.scrollTo(0, 0)
            } catch (error) {
                toast(error.message, true)
            }
            // 成功時購物車已清空；失敗可能是價格或優惠券有變動，都要重新讀取
            await loadSite()
            this.busy = false
        }
    }
}
</script>
