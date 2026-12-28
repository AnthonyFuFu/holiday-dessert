import { SEO, SITE_URL } from '@/constants/seo'

/** 切換頁面時更新標題與搜尋引擎讀取的文字；預設內容寫在 public/index.html */
export function applySeo(routeName) {
    const { title, path, description } = SEO[routeName] || SEO.index
    document.title = title
    setTag('meta[name="robots"]', 'content', description ? 'index, follow' : 'noindex')
    setTag('meta[property="og:title"]', 'content', title)
    if (!description) return
    setTag('meta[name="description"]', 'content', description)
    setTag('meta[property="og:description"]', 'content', description)
    setTag('meta[property="og:url"]', 'content', SITE_URL + path)
    setTag('link[rel="canonical"]', 'href', SITE_URL + path)
}

function setTag(selector, attribute, value) {
    document.head.querySelector(selector).setAttribute(attribute, value)
}
