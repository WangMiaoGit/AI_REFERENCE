import { ref } from 'vue'

/**
 * 滚动到指定元素
 * @param {string} selector - CSS 选择器
 * @param {Object} options - 滚动选项
 */
export function useScrollTo(selector, options = { behavior: 'smooth' }) {
  const scrollTo = () => {
    const element = document.querySelector(selector)
    if (element) {
      element.scrollIntoView(options)
    }
  }

  return {
    scrollTo,
  }
}

/**
 * 响应式窗口尺寸
 * @returns {Object} 包含 width 和 height 的响应式对象
 */
export function useWindowSize() {
  const width = ref(window.innerWidth)
  const height = ref(window.innerHeight)

  const updateSize = () => {
    width.value = window.innerWidth
    height.value = window.innerHeight
  }

  window.addEventListener('resize', updateSize)

  // 注意：在实际使用中应该在 onUnmounted 中移除事件监听
  // 这里简化处理

  return {
    width,
    height,
  }
}

/**
 * 复制文本到剪贴板
 * @param {string} text - 要复制的文本
 * @returns {Promise<boolean>} 是否复制成功
 */
export async function useCopyToClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    } else {
      // 降级方案
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      return true
    }
  } catch (error) {
    console.error('Copy to clipboard failed:', error)
    return false
  }
}

/**
 * 加载状态管理
 * @param {boolean} initialValue - 初始加载状态
 * @returns {Object} 包含 loading 状态和控制方法
 */
export function useLoading(initialValue = false) {
  const loading = ref(initialValue)

  const startLoading = () => {
    loading.value = true
  }

  const stopLoading = () => {
    loading.value = false
  }

  const toggleLoading = () => {
    loading.value = !loading.value
  }

  return {
    loading,
    startLoading,
    stopLoading,
    toggleLoading,
  }
}
