<template>
  <div
    v-if="message"
    :class="{'error-msg': $vuetify.display.smAndUp}"
    class="error-pop">
    <div>{{ message }}</div>
  </div>
</template>
<script setup>
import { computed, watch } from 'vue'
const props = defineProps({
  modelValue: String,
  timeOut: {
    type: [String, Number],
    default: 3000
  }
})
const emit = defineEmits(['update:model-value'])
const message = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val)
})
watch(() => message.value, (val) => {
  if(val) {
    setTimeout(() => {
      message.value = ''
    }, props.timeOut)
  }
})
</script>
<style scoped>
.error-pop {
  position: relative;
  padding: 10px 20px;
  background-color: rgb(255, 212, 212);
  color: red;
  z-index: 5;
  font-size: 12px;
  border-radius: 5px;
  margin: auto;
  width: 300px;
  top: -10px;
}
.error-pop:after {
  content: " ";
  position: absolute;
  bottom: -10px;
  border-top: 15px solid rgb(255, 212, 212);
  border-right: 15px solid transparent;
  border-left: 15px solid transparent;
  border-bottom: none;
  color: white;
  left: 45%;
}
</style>