<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()

const interactiveSelectors = '.model-card, .site-card, .bookmark-row, .section-block, .hero-section'
let pointerFrame = 0
let latestPointerEvent = null

const updatePointerEffects = () => {
  pointerFrame = 0
  if (!latestPointerEvent) return

  document.documentElement.style.setProperty('--cursor-x', `${latestPointerEvent.clientX}px`)
  document.documentElement.style.setProperty('--cursor-y', `${latestPointerEvent.clientY}px`)

  document.querySelectorAll(interactiveSelectors).forEach((element) => {
    const rect = element.getBoundingClientRect()
    const localX = latestPointerEvent.clientX - rect.left
    const localY = latestPointerEvent.clientY - rect.top
    const distanceX = latestPointerEvent.clientX - (rect.left + rect.width / 2)
    const distanceY = latestPointerEvent.clientY - (rect.top + rect.height / 2)
    const distance = Math.hypot(distanceX, distanceY)
    const influence = Math.max(0, 1 - distance / 520)

    element.style.setProperty('--mouse-x', `${localX}px`)
    element.style.setProperty('--mouse-y', `${localY}px`)
    element.style.setProperty('--glow-strength', influence.toFixed(3))

    if (element.matches('.model-card, .site-card, .bookmark-row')) {
      const rotateY = ((localX / rect.width) - 0.5) * 8 * influence
      const rotateX = -((localY / rect.height) - 0.5) * 8 * influence
      element.style.setProperty('--tilt-x', `${rotateX.toFixed(2)}deg`)
      element.style.setProperty('--tilt-y', `${rotateY.toFixed(2)}deg`)
    }
  })
}

const handlePointerMove = (event) => {
  latestPointerEvent = event
  if (!pointerFrame) {
    pointerFrame = requestAnimationFrame(updatePointerEffects)
  }
}

const resetPointerEffects = () => {
  document.querySelectorAll(interactiveSelectors).forEach((element) => {
    element.style.setProperty('--glow-strength', '0')
    element.style.setProperty('--tilt-x', '0deg')
    element.style.setProperty('--tilt-y', '0deg')
  })
}

onMounted(() => {
  window.addEventListener('pointermove', handlePointerMove, { passive: true })
  window.addEventListener('pointerleave', resetPointerEffects)
})

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', handlePointerMove)
  window.removeEventListener('pointerleave', resetPointerEffects)
  if (pointerFrame) cancelAnimationFrame(pointerFrame)
})
</script>

<template>
  <div class="app-layout">
    <aside class="sidebar" aria-label="左侧分类导航">
      <a class="side-brand" href="#top">
        <span class="brand-mark">AI</span>
        <span>
          <strong>AI Atlas</strong>
          <small>个人 AI 导航</small>
        </span>
      </a>

      <nav class="side-nav">
        <slot name="sidebar"></slot>
      </nav>

      <div class="sidebar-note">
        <strong>菜单一一对应</strong>
        <span>左侧每个菜单都对应右侧独立内容区，点击会滚动定位。</span>
      </div>
    </aside>

    <main id="top" class="page-shell">
      <slot></slot>
    </main>
  </div>
</template>
