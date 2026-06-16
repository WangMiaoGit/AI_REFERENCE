<script setup>
defineProps({
  sites: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <div class="site-grid">
    <a v-for="site in sites" :key="site.name" class="site-card" :href="site.url" target="_blank" rel="noreferrer">
      <div class="site-avatar">{{ site.name.slice(0, 1) }}</div>
      <div>
        <h3>{{ site.name }}</h3>
        <p>{{ site.note }}</p>
        <div class="tag-row compact-tags">
          <span v-for="tag in site.tags" :key="tag">{{ tag }}</span>
        </div>
      </div>
    </a>
  </div>
</template>
