import { defineStore } from 'pinia'
import { reactive } from 'vue'
export const paymentMethodsStore = defineStore('payment-methods-store', () => {
  const paymentForm = reactive({
    method: {
      value: '',
      required: true
    }
  })
  const termsAndCondition = reactive({
    accept: {
      value: false,
      required: true
    }
  })
  const resetPaymentForm = () => {
   paymentForm.method = { value: '', required: true }
   termsAndCondition.accept = { value: false, required: true }
  }
  return {
    paymentForm,
    termsAndCondition,
    resetPaymentForm
  }
}, { persist: false })
