<template>
  <div>
    <BaseLabel
      class="mb-1 text-capitalize"
      :required="required"
      :label="title"/>
    <v-skeleton-loader
      class="loading"
      v-if="loading"
      type="list-item-two-line" />
    <v-text-field
      v-else
      v-bind="$attrs"
      variant="outlined"
      color="black"
      density="comfortable"
      @blur="checkInputValue"
      @keypress="validateKey"
      @paste="validatePaste"
      v-model="input">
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
    <div
      v-if="invalidPaste"
      class="text-caption float-right mt-n5 text-red">
      Invalid characters detected on paste.
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import BaseLabel from './BaseLabel.vue'
import { useSlots, computed } from "vue"
const props = defineProps({
  modelValue: {
    type: [Object, String, Number],
    default: () => {}
  },
  title: String,
  required: Boolean,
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
const invalidPaste = ref(false)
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
const validatePaste = (event) => {
  const value = event.clipboardData.getData('text')
  if(value.length > props.max && props.max) event.preventDefault()
  const newRegEx = new RegExp(getRegExKey(props.regEx))
  if(!newRegEx.test(value)) {
    invalidPaste.value = true
    event.preventDefault()
  } else invalidPaste.value = false
}
const checkInputValue = () => {
  if(input.value) invalidPaste.value = false
}
/**
* Will check input value via @keypress
* Will fire event prevent default if the length condition is true @param length
* @param { * } event
* @param { string } regEx value
* ^[A-Za-z0-9-_|@+./~!#$%&‘{}=^]+$/ Custom sample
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
