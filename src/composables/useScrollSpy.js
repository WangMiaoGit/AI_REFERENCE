import { ref, onMounted, onBeforeUnmount } from 'vue'

/**
 * 监听页面滚动，返回当前可见的 section ID
 * @param {Array} sectionIds - 需要监听的 section ID 列表
 * @returns {Object} 包含 activeSection 响应式引用
 */
export function useScrollSpy(sectionIds = []) {
  const activeSection = ref('')

  const handleScroll = () => {
    // 获取所有 section 元素
    const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean)
    
    if (sections.length === 0) return

    // 找到当前可见的 section
    let currentSection = ''
    const scrollPosition = window.scrollY + 150 // 偏移量，考虑顶部导航栏高度

    for (const section of sections) {
      const sectionTop = section.offsetTop
      const sectionHeight = section.offsetHeight

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSection = section.id
        break
      }
    }

    // 如果滚动到页面底部，标记最后一个 section 为激活
    if (!currentSection && window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
      currentSection = sections[sections.length - 1].id
    }

    activeSection.value = currentSection
  }

  onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    // 初始检查
    setTimeout(handleScroll, 100)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', handleScroll)
  })

  return {
    activeSection,
  }
}
