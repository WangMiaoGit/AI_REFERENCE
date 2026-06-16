<script setup>
defineProps({
  models: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <div class="model-grid">
    <a v-for="model in models" :key="model.name" class="model-card" :href="model.url" target="_blank" rel="noreferrer">
      <div class="card-topline">
        <span>{{ model.region }}</span>
        <span>{{ model.type }}</span>
      </div>
      <h3>{{ model.name }}</h3>
      <p class="maker">{{ model.maker }}</p>
      <p>{{ model.summary }}</p>
      <div class="tag-row">
        <span v-for="tag in model.tags" :key="tag">{{ tag }}</span>
      </div>
    </a>
  </div>
</template>
