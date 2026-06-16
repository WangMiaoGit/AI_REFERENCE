import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  // State
  const theme = ref('light')
  const sidebarOpen = ref(true)

  // Actions
  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  function toggleSidebar() {
    sidebarOpen.value = !sidebarOpen.value
  }

  return {
    theme,
    sidebarOpen,
    toggleTheme,
    toggleSidebar,
  }
})
