import { onBeforeUnmount, onMounted, ref } from 'vue'

/** 目前的視窗寬度，改變視窗大小時會跟著更新 */
export function useWindowWidth() {
    const width = ref(window.innerWidth)
    const update = () => { width.value = window.innerWidth }

    onMounted(() => window.addEventListener('resize', update))
    onBeforeUnmount(() => window.removeEventListener('resize', update))

    return width
}
