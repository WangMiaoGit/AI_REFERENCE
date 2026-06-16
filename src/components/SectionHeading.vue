<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  eyebrow: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  badge: {
    type: String,
    default: '',
  },
  badgeType: {
    type: String,
    default: 'warm',
  },
})
</script>

<template>
  <div class="section-heading split">
    <div>
      <p v-if="eyebrow">{{ eyebrow }}</p>
      <h2>{{ title }}</h2>
    </div>
    <span v-if="description" class="section-description">{{ description }}</span>
    <span v-if="badge" :class="['section-badge', badgeType]">{{ badge }}</span>
  </div>
</template>
