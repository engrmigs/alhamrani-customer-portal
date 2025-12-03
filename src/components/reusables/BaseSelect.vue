<template>
  <v-select
    v-model="selected"
    item-title="name"
    item-value="id"
    density="comfortable"
    variant="outlined"
    class="select"
    persistent
    clearable
    return-object
    v-bind="$attrs">
    <template
      v-for="(label, index) in activeSlots"
      :key="index"
      v-slot:[label]="{props, item}">
      <slot
        :props="props"
        :item="item"
        :name="label" />
    </template>
  </v-select>
</template>
<script setup>
import { useSlots, computed } from "vue"
const props = defineProps({
  modelValue: [Object, String, Number]
})
const activeSlots = computed(() => {
  const slots = useSlots()
  return Object.keys(slots).filter(item => item)
})
const emit = defineEmits(['update:model-value'])
const selected = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:model-value', !value ? [] : value)
})
</script>
