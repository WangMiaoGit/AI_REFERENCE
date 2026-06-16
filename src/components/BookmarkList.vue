<script setup>
defineProps({
  tools: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <div class="bookmark-list">
    <a v-for="tool in tools" :key="tool.name" class="bookmark-row" :href="tool.url" target="_blank" rel="noreferrer">
      <span class="bookmark-category">{{ tool.category }}</span>
      <strong>{{ tool.name }}</strong>
      <span>{{ tool.note }}</span>
      <em>打开 →</em>
    </a>
  </div>
</template>
