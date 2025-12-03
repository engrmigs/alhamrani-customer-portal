<template>
<div>
  <BaseInlineError
    class="mt-n10"
    v-model="error.msg"/>
  <div class="d-flex justify-space-between">
    <BaseButton
      class="py-5"
      color="dark"
      variant="outlined"
      :disabled="hasVariant || error.disabled || loadingMinus || loadingAdd"
      @click="decrement">
      <template #default>
        <v-progress-circular
          v-if="loadingMinus"
          color="black"
          size="23"
          :width="2"
          indeterminate />
        <v-icon
          v-else
          class="adjuster"
          color="black">
          mdi-minus
        </v-icon>
      </template>
    </BaseButton>
    <div class="mt-2 mx-2">{{ order.quantity }}</div>
    <BaseButton
      variant="flat"
      class="py-5"
      color="dark-blue"
      :disabled="hasVariant || error.disabled || loadingMinus || loadingAdd"
      @click="increment">
      <template #default>
        <v-progress-circular
          v-if="loadingAdd"
          color="white"
          size="23"
          :width="2"
          indeterminate />
        <v-icon
          v-else
          class="adjuster"
          color="white">
          mdi-plus
        </v-icon>
      </template>
    </BaseButton>
  </div>
</div>
</template>
<script setup>
import { computed, reactive, watch } from 'vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import BaseInlineError from '@/components/reusables/BaseInlineError.vue'
const props = defineProps({
  modelValue: Object,
  loadingAdd: Boolean,
  loadingMinus: Boolean,
  hasVariant: Boolean
})
const error = reactive({
  msg: '',
  disabled: false
})
const order = computed({
  get: () =>  props.modelValue,
  set: (val) => emit('update:model-value', val)
})
watch(() => order.value, (val) => {
 if(val.stocktQty < val.quantity) {
    error.msg = `This product is out of stock.`
    error.disabled = true
  }
}, { deep: true, immediate: true})
const emit = defineEmits(['update:model-value', 'plus', 'minus'])
const decrement = () => {
  if(order.value.quantity <= order.value.minQuantity) {
    setErrorMsg(`Minimum number of order is ${order.value.minQuantity}`)
    return
  }
  order.value.quantity--
  emit('minus')
}
const increment = () => {
  if(order.value.quantity >= order.value.maxQuantity) {
    setErrorMsg(`Maximum number of order is ${order.value.maxQuantity}`)
    return
  }
  order.value.quantity++
  emit('plus')
}
const setErrorMsg = (errorMsg = '') => {
  error.msg = errorMsg
  setTimeout(() => { error.msg = '' }, 3000)
}
</script>
<style scoped lang="scss">
.input :deep(input) {
  background-color: #0d0d0d;
  text-align: center;
  color: white;
  font-size: var(--16px);
  font-weight: 700;
}
.input :deep(.v-field__field) {
  width: 75%;
  margin: auto;
}
.input :deep(.v-input__details) {
  display: none;
}
.adjuster {
  margin-top: -9px;
}
</style>