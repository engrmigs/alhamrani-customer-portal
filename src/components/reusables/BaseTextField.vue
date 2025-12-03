<template>
  <v-skeleton-loader
    class="loading"
    v-if="loading"
    type="list-item-two-line" />
  <v-text-field
    v-else
    variant="outlined"
    color="primary"
    density="comfortable"
    v-model="input"
    v-bind="$attrs"
    @keypress="validateKey">
    <template
      v-for="(label, index) in activeSlots"
      :key="index"
      v-slot:[label]="{props, item}">
      <slot
        :props="props"
        :item="item"
        :name="label" />
    </template>
  </v-text-field>
</template>
<script setup>
import { useSlots, computed } from "vue"
const props = defineProps({
  modelValue: {
    type: [Object, String, Number],
    default: () => {}
  },
  loading: Boolean,
  regEx: {
    type: [String, Object],
    default: ''
  },
  max: {
    type: [String, Number],
    default: ''
  }
})
const emit = defineEmits(['update:model-value'])
const activeSlots = computed(() => {
  const slots = useSlots()
  return Object.keys(slots).filter(item => item)
})
const input = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val)
})
const validateKey = (event) => {
  validateLength(event)
  let key = window.event ? event.keyCode : event.which
  key = String.fromCharCode(key)
  const newRegEx = new RegExp(getRegExKey(props.regEx))
  if(!newRegEx.test(key)) event.preventDefault()
}
/**
  * Will check input value via @keypress
  * Will fire event prevent default if the length condition is true @param length
  * @param { * } event
  * @param { string } regEx value
  */
const validateLength = (event) => {
  const valLen = event.target.value.length + 1
  if(!props.max) return
  if(valLen > props.max) event.preventDefault()
}
const getRegExKey = (key = '') => {
  switch (key) {
    case 'numbers':
      return /^[0-9 ]+$/ 
    case 'letters':
      return /^[a-zA-Z ]+$/
    case 'alpha-num':
      return /[A-Za-z0-9_ ]/
    default:
      return props.regEx
  }
}
</script>
<style scoped>
:deep(.v-skeleton-loader) {
  background: red !important;
}
:deep(input) {
  padding: 15px;
  color: black !important;
}
:deep(.v-field) {
  background-color: white;
}
</style>