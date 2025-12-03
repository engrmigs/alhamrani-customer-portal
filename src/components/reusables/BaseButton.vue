<template>
<v-btn
  color="primary"
  variant="flat"
  class="text-none"
  v-bind="$attrs">
  <template
    v-for="(item, index) in activeSlots"
    :key="index"
    v-slot:[item]>
    <slot :name="item" />
  </template>
</v-btn>
</template>
<script setup>
import { useSlots, computed } from "vue"
const activeSlots = computed(() => {
  return Object.keys(useSlots()).filter(item => item)
})
</script>
<style lang="scss" scoped>
:deep(.v-btn__content) {
  font-size: 1.125em;
}
</style>