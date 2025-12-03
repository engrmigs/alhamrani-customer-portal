<template>
  <v-chip
    class="text-capitalize"
    variant="flat"
    label
    :color="color"
    v-bind="$attrs">
    <template
      v-for="(item, index) in activeSlots"
      :key="index"
      v-slot:[item]>
      <slot :name="item" />
    </template>
  </v-chip>
</template>
<script setup>
import { useSlots, computed } from "vue"
defineProps({
  color: {
    type: String,
    default: ''
  }
})
const activeSlots = computed(() => {
  return Object.keys(useSlots()).filter(item => item)
})
</script>
