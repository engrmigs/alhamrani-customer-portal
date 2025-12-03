<template>
<v-autocomplete
  v-model="selected"
  :color="color"
  :item-title="itemTitle"
  :item-value="itemValue"
  :no-data-text="emptyMsg"
  :multiple="multiple"
  :items="options"
  variant="outlined"
  density="compact"
  persistent
  clearable
  persistent-clear
  v-bind="$attrs">
  <template #label>
    <slot name="label">{{ label }}</slot>
  </template>
  <template #prepend-item>
    <slot name="select-all">
      <div
        v-if="multiple"
        class="d-flex checkbox">
        <v-checkbox
          v-model="checkAll"
          :color="color"
          @update:model-value="setAlCheckbox" />
        <div class="mt-4">Select All</div>
      </div>
    </slot>
  </template>
  <template #selection="data">
    <div v-if="!isChip">
      <div v-if="data.index <= elepsisCount - 1">{{ data.item.title }}</div>
    </div>
    <div v-else>
      <v-chip
        class="chips"
        size="xs"
        variant="flat"
        closable
        :color="color"
        @click:close="removeChip(data)"
        v-if="data.index <= elepsisCount - 1">
        <span class="mr-1">{{ data.item.title }}</span>
      </v-chip>
    </div>
    <template v-if="data.index === elepsisCount && multiple">
      <div class="count-chip">{{ `+${selected.length - elepsisCount}` }}</div>
    </template>
  </template>
</v-autocomplete>
</template>
<script setup>
import { computed, ref, watch } from 'vue'
const props = defineProps({
  modelValue: {
    type: Array,
    default: () => []
  },
  label: {
    type: String,
    default: 'Select',
  },
  options: {
    type: Array,
    default: () => []
  },
  multiple: {
    type: Boolean,
    default: true
  },
  itemTitle: {
    type: String,
    default: 'name'
  },
  itemValue: {
    type: String,
    default: 'id'
  },
  color: {
    type: String,
    default: 'primary'
  },
  emptyMsg: {
    type: String,
    default: 'No matching records found.'
  },
  elepsisCount: {
    type: [Number, String],
    default: 3
  },
  isChip: {
    type: Boolean,
    default: true
  }
})
const checkAll = ref(false)
const emit = defineEmits(['update:model-value'])
const selected = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:model-value', !value ? [] : !props.multiple ? [value] : value)
})
watch(() => selected.value.length, (val) => {
  checkAll.value = val === props.options.length
})
const setAlCheckbox = (args) => {
  checkAll.value = args
  if(args) emit('update:model-value', props.options.map(item => item.id))
  else emit('update:model-value', [])
}
const removeChip = (args) => {
  props.modelValue.splice(args.index, 1)
  emit('update:model-value', selected.value)
}
</script>
<style scoped>
.checkbox {
  height: 70px;
  margin-bottom: -15px;
  margin-top: -10px;
  padding-left: 15px;
}
.chips {
  font-size: 12px;
  padding: 1px 7px;
}
.count-chip {
  position: relative;
  top: 0px;
  left: 8px;
  color: #152536 !important;
  font-size: 14px
}
</style>