<template>
  <div>
    <v-skeleton-loader
      v-if="loading"
      type="list-item-two-line" />
    <div v-else>
      <slot name="label">
        <div class="size-14 w-700">{{ label }}</div>
      </slot>
      <slot name="value">
        <div class="size-14 w-400">{{ value }}</div>
      </slot>
    </div>
  </div>
</template>
<script setup>
defineProps({
  label: String,
  value: String,
  loading: Boolean
})
</script>