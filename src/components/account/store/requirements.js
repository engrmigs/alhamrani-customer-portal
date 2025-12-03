import { defineStore } from 'pinia'
import { reactive } from 'vue'
export const requirementsStore = defineStore('requirements-store', () => {
  const requirementsForm = reactive({
    loading: false,
    list: [
      { 
        key: 'cr',
        id: '',
        value: [],
        required: true,
        error: '',
        description: 'Commercial Registration',
        label: 'Commercial Registration',
      },
      { 
        key: 'iban',
        id: '',
        value: [],
        required: true,
        error: '',
        description: 'IBAN Certificate',
        label: 'IBAN Certificate',
      },
      { 
        key: 'cal',
        id: '',
        value: [],
        required: false,
        error: '',
        description: 'CAL',
        label: 'CAL (Commercial Activity License - رخصة نشاط تجاري)',
      },
      { 
        key: 'ownerId',
        id: '',
        value: [],
        required: true,
        error: '',
        description: "Owner's ID",
        label: "Owner's ID",
      },
      { 
        key: 'signage',
        id: '',
        value: [],
        required: true,
        error: '',
        description: 'Picture of Business Signage',
        label: 'Picture of Business Signage',
      }
    ]
  })
  const resetRequirementsForm = () => {
    Object.keys(requirementsForm).forEach(index => {
      requirementsForm[index].value = []
      requirementsForm[index].error = false
      requirementsForm[index].msg = ''
    })
  }
  return {
    requirementsForm,
    resetRequirementsForm
  }
}, { persist: false })
