import { BACKEND_URL } from '@/constants/Env'

/** 送出 JSON 並回傳後端的內容 */
export async function post(path, data) {
    const response = await window.axios.post(BACKEND_URL + path, data)
    return response.data
}
