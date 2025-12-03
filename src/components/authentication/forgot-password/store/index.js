import { defineStore } from 'pinia'
import { reactive } from 'vue'
export const ForgotPasswordStore = defineStore('forgot-password-store', () => {
  const formForgotPassword = reactive({
    mobile: {
      value: '',
      required: true,
      dialCode: '+966'
    }
  })
  const resetFormForgotPassword = () => {
    formForgotPassword.mobile = {
      value: '',
      required: true,
      dialCode: '+966'
    }
  }
  return {
    formForgotPassword,
    resetFormForgotPassword
  }
}, { persist: false })

export const OtpStore = defineStore('forgot-password-otp-store', () => {
  const otpForm = reactive({
    contactId: {
      value: '',
      required: true
    },
    otp: {
      value: '',
      required: true
    },
    otpCreated: { value: '' }
  })
  const resetOtpForm = () => {
    otpForm.contactId = {
      value: '',
      required: true
    }
    otpForm.otp = {
      value: '',
      required: true
    },
    otpForm.otpCreated.value = ''
  }
  return {
    otpForm,
    resetOtpForm
  }
}, { persist: false })

export const resetPasswordForm = defineStore('reset-password-store', () => {
  const resetForm = reactive({
    password: {
      value: '',
      show: false,
      min: 8,
      required: true
    },
    confirmPassword: {
      value: '',
      show: false,
      min: 8,
      required: true
    },
    forgotPasswordToken: {
      value: '',
      required: true
    },
    acceptTerms: {
      value: false,
      required: true
    },
    userId: {
      value: '',
      required: true
    }
  })
  const resetFormPassword = () => {
    resetForm.password = {
      value: '',
      show: false,
      min: 8,
      required: true
    }
    resetForm.confirmPassword = {
      value: '',
      show: false,
      min: 8,
      required: true
    }
    resetForm.forgotPasswordToken = {
      value: '',
      required: true
    }
    resetForm.acceptTerms = {
      value: false,
      required: true
    }
    resetForm.userId = {
      value: '',
      required: true
    }
  }
  return {
    resetForm,
    resetFormPassword
  }
}, { persist: false })