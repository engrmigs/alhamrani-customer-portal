<template>
<v-radio-group
  class="radio"
  color="dark-blue"
  inline
  v-model="radio"
  v-bind="$attrs">
  <v-radio
    v-for="(item, i) in options"
    :key="i"
    :value="item">
    <template #label>
      <div class="size-15">{{ $lang(item.name) }}</div>
    </template>
  </v-radio>
</v-radio-group>
</template>
<script setup>
import { computed } from 'vue'
const props = defineProps({
  modelValue: {
    type: [String, Boolean, Object],
    default: ''
  },
  options: {
    type: Array,
    default: () => []
  }
})
const emit = defineEmits(['update:model-value'])
const radio = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val)
})
</script>
<style scoped>
.radio :deep(.v-label) {
  font-size: 14px;
  opacity: 1 !important;
}
</style>