<template>
<v-checkbox
  v-model="checked"
  color="primary"
  v-bind="$attrs">
  <template #label>
   <slot>
     <div v-text="label" />
   </slot>
  </template>
  </v-checkbox>
</template>
<script setup>
import { computed } from 'vue'
const props = defineProps({
  modelValue: {
    type: [String, Number, Boolean],
    default: ''
  },
  label: {
    type: [String, Number, Boolean],
    default: () => ''
  }
})
const emit = defineEmits(['update:model-value'])
const checked = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val)
})
</script>
