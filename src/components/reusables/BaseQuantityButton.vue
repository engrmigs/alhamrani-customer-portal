<template>
<div>
  <BaseInlineError
    class="error"
    v-model="error.msg"/>
    <BaseInput
      class="input"
      :disabled="hasVariant || error.disabled"
      block
      v-bind="props"
      readonly
      rounded
      v-model="order.quantity">
      <template #append-inner>
        <v-progress-circular
          v-if="loadingAdd"
          color="black"
          size="23"
          :width="2"
          indeterminate />
        <BaseButton
          v-else
          size="24"
          color="black"
          icon
          variant="text"
          class="mr-2"
          :disabled="hasVariant || error.disabled || loadingMinus || loadingAdd"
          @click="increment">
          <template #default>
            <v-icon
              size="17"
              color="black">
              mdi-plus
            </v-icon>
          </template>
        </BaseButton>
      </template>
      <template #prepend-inner>
        <v-progress-circular
          v-if="loadingMinus"
          color="black"
          size="23"
          :width="2"
          indeterminate />
        <BaseButton
          v-else
          size="24"
          class="ml-2"
          color="black"
          variant="text"
          :disabled="hasVariant || error.disabled || loadingMinus || loadingAdd"
          @click="decrement">
          <template #default>
            <v-icon
              size="17"
              color="black">
              mdi-minus
            </v-icon>
          </template>
        </BaseButton>
      </template>
    </BaseInput>
</div>
</template>
<script setup>
import { computed, reactive, watch } from 'vue'
import BaseInput from '@/components/reusables/BaseInput.vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import BaseInlineError from '@/components/reusables/BaseInlineError.vue'
const props = defineProps({
  modelValue: Object,
  loadingAdd: Boolean,
  loadingMinus: Boolean,
  hasVariant: Boolean,
  isCart: {
    type: Boolean,
    default: false
  }
})
const error = reactive({
  msg: '',
  disabled: false
})
const order = computed({
  get: () =>  props.modelValue,
  set: (val) => emit('update:model-value', val)
})
watch(() => order.value, (val) =>{
 if(val.stocktQty < val.quantity) {
    error.msg = `This product is out of stock.`
    error.disabled = true
  }
}, { deep: true, immediate: true})
const emit = defineEmits(['update:model-value', 'plus', 'minus'])
const decrement = () => {
  if(order.value.quantity <= order.value.minQuantity && !props.isCart) {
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
  height: 40px !important;
}
.input :deep(.v-field__field) {
  width: 75%;
  margin: auto;
  height: 40px;
}
.input :deep(.v-field__input) {
  min-height: 30px !important;
}
.input :deep(.v-input__details) {
  display: none;
}
.error {
  

}
</style>
