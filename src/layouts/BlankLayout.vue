<script setup>
// 空白布局，仅包含内容区域
</script>

<template>
  <div class="blank-layout">
    <main class="page-content">
      <slot></slot>
    </main>
  </div>
</template>

<style scoped>
.blank-layout {
  min-height: 100vh;
  background:
    radial-gradient(circle at 15% 12%, rgba(255, 111, 60, 0.22), transparent 30%),
    radial-gradient(circle at 85% 5%, rgba(125, 240, 197, 0.16), transparent 24%),
    linear-gradient(135deg, #100f0b 0%, #17120d 48%, #090b0d 100%);
}

.page-content {
  padding-top: 80px; /* 为全局固定导航栏留出空间 */
  min-height: calc(100vh - 80px);
}
</style>
