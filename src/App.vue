<script setup>
import TopNavigation from '@/components/TopNavigation.vue'
// App.vue 是根组件，负责渲染全局头部和路由视图
</script>

<template>
  <div class="app-root">
    <!-- 全局顶部导航栏 -->
    <header class="global-header">
      <TopNavigation />
    </header>
    
    <!-- 路由内容区域 -->
    <router-view />
  </div>
</template>

<style scoped>
.app-root {
  min-height: 100vh;
}

.global-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
}
</style>