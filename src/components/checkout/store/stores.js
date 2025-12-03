import { defineStore } from 'pinia'
import { reactive } from 'vue'
export const StoresStore = defineStore('shipping-stores-store', () => {
  const storeOptions = [
    {
      id: 1,
      name: 'Riyadh POS Workshop',
      country: 'Saudi Arabia',
      province: '',
      city: 'Riyadh',
      address: 'AL-malaz District / Alahsaa St - Alhamrani Universal Co',
    },
    {
      id: 2,
      name: 'Jeddah Workshop',
      country: 'Saudi Arabia',
      province: '',
      city: 'Jeddah',
      address: 'ALkuomra District - King Faisal St - Alhamrani Warehouse',
    }
  ]
  const formStore = reactive({
    deliveryOption: {
      value: { id: "delivery", name: "For Delivery" },
      required: false
    },
    store: {
      value: [],
      required: false
    }
  })
  const deliveryOptions = [
    { id: 'delivery', name: 'For Delivery' },
    { id: 'pickup', name: 'For Pickup' }
  ]
  return {
    formStore,
    storeOptions,
    deliveryOptions
  }
}, { persist: false })
