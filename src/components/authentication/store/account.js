import { defineStore } from 'pinia'
import { reactive } from 'vue'
export const AccountSignUpStore = defineStore('account-signup-store', () => {
  const formAccount = reactive({
    firstName: {
      value: '',
      min: 2,
      required: true
    },
    lastName: {
      value: '',
      min: 2,
      required: true
    },
    mobile: {
      value: '',
      required: true,
      dialCode: '+966'
    }
  })
  const resetFormAccount = () => {
    formAccount.firstName = { value: '', required: true }
    formAccount.lastName = { value: '', required: true }
    formAccount.mobile = {
      value: '',
      required: true,
      dialCode: '+966'
    }
  }
  return {
    formAccount,
    resetFormAccount
  }
}, { persist: false })
