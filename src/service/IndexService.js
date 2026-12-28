import { API_PATHS } from '@/constants/Env'
import { toast } from '@/store/site'
import { post } from './http'

/** 讀取首頁的一個區塊；失敗時該區塊留空，不影響其他區塊 */
async function fetchList(path) {
    try {
        return (await post(path)).result || []
    } catch (error) {
        toast('部分內容讀取失敗，請稍後再試', true)
        return []
    }
}

export const indexService = {
    getMainProductList: () => fetchList(API_PATHS.MAIN_PRODUCT_LIST),
    getPopularList: () => fetchList(API_PATHS.POPULAR_LIST),
    getNewArrivalList: () => fetchList(API_PATHS.NEW_ARRIVAL_LIST),
    getCommentList: () => fetchList(API_PATHS.COMMENT_LIST),
    sendForm: form => post(API_PATHS.SEND_FORM, form)
}
