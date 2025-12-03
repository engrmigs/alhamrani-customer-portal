<template>
<div class="d-flex justify-space-between">
  <slot name="label">
    <div class="size-15">{{ label }}</div>
  </slot>
  <v-skeleton-loader
    v-if="loading"
    class="mt-2"
    width="100px"
    height="10px"
    type="ossein" />
  <slot
    v-else
    name="value">
    <span class="size-15 my-0" v-html="value" />
  </slot>
</div>
</template>
<script setup>
defineProps({
  loading: Boolean,
  label: [String, Number],
  value: [String, Number]
})
</script>
