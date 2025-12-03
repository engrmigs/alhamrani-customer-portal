<template>
  <v-switch
    v-model="toggle"
    color="primary"
    v-bind="$attrs">
    <template
      v-for="(item, index) in activeSlots"
      :key="index"
      v-slot:[item]>
      <slot :name="item" />
    </template>
  </v-switch>
</template>
<script setup>
import { useSlots, computed } from "vue"
const props = defineProps({
  modelValue: {
    type: [String, Boolean],
    default: ''
  }
})
const emit = defineEmits(['update:model-value'])
const toggle = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val)
})
const activeSlots = computed(() => {
  const slots = useSlots()
  return Object.keys(slots).filter(item => item)
})
</script>
<style scoped lang="scss">
.border-color {
  border-color: inherit;
  border: .5px solid;
}
:deep(.v-label) {
  font-size: 14px;
  opacity: 1 !important;
}
</style>