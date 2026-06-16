<script setup>
import { computed } from 'vue'
import { sidebarGroups } from '@/config/navigation'
import { useScrollSpy } from '@/composables/useScrollSpy'

const props = defineProps({
  groups: {
    type: Array,
    default: () => sidebarGroups,
  },
})

// 收集所有 section ID
const sectionIds = computed(() => {
  const ids = []
  props.groups.forEach(group => {
    group.items.forEach(item => {
      const id = item.anchor.replace('#', '')
      if (id) ids.push(id)
    })
  })
  return ids
})

// 使用滚动监听
const { activeSection } = useScrollSpy(sectionIds.value)

// 平滑滚动到指定锚点
const scrollToAnchor = (anchor) => {
  // 移除 # 符号
  const id = anchor.replace('#', '')
  const element = document.getElementById(id)
  
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
    // 不改变 URL，仅滚动
  }
}

// 检查菜单项是否激活
const isActive = (anchor) => {
  const id = anchor.replace('#', '')
  return activeSection.value === id
}
</script>

<template>
  <section v-for="group in groups" :key="group.title" class="nav-group">
    <p>{{ group.title }}</p>
    <a 
      v-for="item in group.items" 
      :key="item.name" 
      :href="item.anchor"
      :class="['nav-link', { active: isActive(item.anchor) }]"
      @click.prevent="scrollToAnchor(item.anchor)"
    >
      <span>{{ item.icon }}</span>
      {{ item.name }}
    </a>
  </section>
</template>
