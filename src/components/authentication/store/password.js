import { defineStore } from 'pinia'
import { reactive } from 'vue'
export const PasswordSignUpStore = defineStore('password-signup-store', () => {
  const formPassword = reactive({
    contactId: '',
    password: {
      value: '',
      show: false,
      min: 8,
      required: true
    },
    confirmPassword: {
      value: '',
       min: 8,
      show: false,
      required: true
    },
    captchaToken: {
      value: '',
      required: true
    },
    acceptTerms: {
      value: false,
      required: true
    },
    otpCreated: '',
    verificationCode: '',
    otp: ''
  })
  const resetFormPassword = () => {
    formPassword.password = {
      value: '',
      show: false,
      required: true
    }
    formPassword.confirmPassword = {
      value: '',
      show: false,
      required: true
    }
    formPassword.acceptTerms = {
      value: false,
      required: true
    }
    formPassword.captchaToken = { value: '', required: true }
    formPassword.contactId = ''
    formPassword.otpCreated = ''
  }
  return {
    formPassword,
    resetFormPassword
  }
}, { persist: false })
