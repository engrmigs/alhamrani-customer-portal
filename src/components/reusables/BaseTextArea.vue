<template>
<div>
  <v-textarea
    class="mt-4"
    v-model="input"
    row-height="25"
    rows="3"
    variant="outlined"
    auto-grow
    shaped
    v-bind="$attrs">
    <template
      v-for="(item, index) in activeSlots"
      :key="index"
      v-slot:[item]="props">
      <slot
        :props="props"
        :name="item" />
    </template>
  </v-textarea>
  <div
    v-if="showCounter"
    :class="{'mt-n4': !input.msg}"
    class="hint text-right">
    {{ remainingChar }} Character(s) Remaining
  </div>
</div>
</template>
<script setup>
import { useSlots, computed } from "vue"
const props = defineProps({
  modelValue: [String, Number],
  showCounter: Boolean
})
const remainingChar = computed(() => 50 - input.value.length)
const activeSlots = computed(() => {
  const slots = useSlots()
  return Object.keys(slots).filter(item => item)
})
const emit = defineEmits(['update:model-value'])
const input = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:model-value', value)
})
</script>
