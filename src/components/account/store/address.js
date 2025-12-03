import { defineStore } from 'pinia'
import { reactive } from 'vue'
import Api from '@/api'
export const AddressStore = defineStore('Address-store', () => {
  const API = new Api()
  const formAddress = reactive({
    loading: false,
    id: '',
    crnTriggered: false,
    isSameWithShipping: {
      value: true
    }, 
    addressType: {
      value: { id: 'ShippingAddress', name: 'Shipping Address' },
      required: true
    },
    country: {
      value: {
        id: "611f65096e9451056f214ddc",
        name: "Saudi Arabia",
        code: "SA"
      },
      required: true
    },
    province: {
      value: '',
      required: true
    },
    city: {
      value: '',
      required: true
    },
    street: {
      value: '',
      required: true
    },
    nationalAddress: {
      value: '',
      nationalAddress: true,
      min: 8,
      max: 8,
      nationalAddressMsg: 'Starts with 4 letters followed by 4 numbers (e.g. ABCD1234)',
      required: true
    }
  })
  const addressTypeList = [
    { id: 'ShippingAddress', name: 'Shipping Address' },
    { id: 'BillingAddress', name: 'Billing Address' }
  ]
  const countries = reactive({
    list: [],
    loading: false
  })
  const resetAddressForm = () => {
    formAddress.id = ''
    formAddress.country = {
      value: {
        id: "611f65096e9451056f214ddc",
        name: "Saudi Arabia",
        code: "SA"
      },
      required: true
    }
    formAddress.province = {
      value: ''
    }
    formAddress.city = {
      value: '',
      required: true
    }
    formAddress.street = {
      value: '',
      required: true
    }
    formAddress.nationalAddress = {
      value: '',
      nationalAddress: true,
      min: 8,
      max: 8,
      nationalAddressMsg: 'Starts with 4 letters followed by 4 numbers (e.g. ABCD1234)',
      required: true
    }
  }
  const fetchAddress = async() => {
    const { ok, data } = await API.call({
      private: true,
      endPoint: `api/v1/my-info/addresses?label=${formAddress.addressType.value?.id}`
    })
    if(!data.data || !ok) return
    const address = data?.data[0]
    formAddress.id = address._id
    formAddress.country = {
      value: {
        id: address.country?.code,
        name: address.country?.name
      },
      required: true
    }
    formAddress.province = {
      value: address.provinceCode
    }
    if(!formAddress.crnTriggered) {
      formAddress.city = {
        value: address.cityCode,
        required: true
      }
    }
    formAddress.street = {
      value: address.addressLine1,
      required: true
    }
    formAddress.nationalAddress = {
      value: address.addressLine2,
      nationalAddress: true,
      min: 8,
      max: 8,
      nationalAddressMsg: 'Starts with 4 letters followed by 4 numbers (e.g. ABCD1234)',
      required: true
    }
  }
  const fetchCountries = async() => {
    countries.loading = true
    const { ok, data } = await API.call({
      private: true,
      endPoint: 'api/v1/addresses/countries?limit=999&sortOrder=asc&sortBy=name'
    })
    countries.loading = false
    if(!ok) return
    countries.list = data?.data.map(item => {
      return {
        id: item._id,
        name: item.name,
        code: item.code
      }
    })
  }
  return {
    formAddress,
    countries,
    addressTypeList,
    resetAddressForm,
    fetchAddress,
    fetchCountries
  }
}, { persist: false })
