import { defineStore } from 'pinia'
import { reactive } from 'vue'
export const AccountProfile = defineStore('account-profile', () => {
  const form = reactive({
    firstName: {
      value: '',
      min: 2,
      max: 20,
      required: true
    },
    lastName: {
      value: '',
      min: 2,
      max: 20,
      required: true
    },
    email: {
      value: '',
      email: true,
      required: true
    },
    crNumber: {
      value: '',
      required: false,
      loading: false
    },
    arabicName: {
      value: '',
      required: true
    },
    industry: {
      value: [],
      required: true
    },
    mobile: {
      value: '',
      required: true,
      dialCode: '+966'
    },
    businessName: {
      value: '',
      required: true
    },
    nationalId: {
      value: '',
      required: true
    },
    iban: {
      value: '',
      required: true
    },
    freelanceId: {
      value: '',
      required: false,
      loading: false
    },
    ownersName: {
      value: '',
      required: false
    },
    loading: false,
    isAcountVeridied: false,
    hasApproveContract: false
  })
  const shipping = reactive({
    address: '',
    isChange: false
  })
  const setAccountProfile = (data) => {
    if(!data) return
    form.firstName.value = data.firstName
    form.lastName.value = data.lastName
    if(data.crNumber) form.crNumber.value = data.crNumber
    if(data?.freelanceId) form.freelanceId.value = data?.freelanceId
    form.email.value = data.email
    form.businessName.value = data.businessName
    form.arabicName.value = data.businessNameTranslation?.sa
    form.industry.value = data.industryType
    form.nationalId.value = data.nationalId
    form.iban.value = data.iban
    form.mobile.value = data.mobileNumber?.split(' ')[1]
    form.hasApproveContract = data.hasApproveContract
    form.isAcountVeridied = data.isVerified || false
  }
  return {
    form,
    shipping,
    setAccountProfile
  }
}, { persist: false })
