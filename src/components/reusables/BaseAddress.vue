<template>
<BaseModal
  max-width="600"
  :title="title">
  <template #content>
    <v-row class="mt-1">
      <v-col cols="12">
        <BaseSelect
          variant="underlined"
          prepend-icon="mdi-map-marker-outline"
          label="Country"
          :items="countries.list"
          :loading="countries.loading"
          :disabled="countries.loading"
          v-model="form.country.value"
          :error-messages="form.country.msg"
          @blur="validateInput(form, 'country')"
          @update:model-value="setProvinces"/>
      </v-col>
      <v-col cols="12">
        <BaseSelect
          variant="underlined"
          prepend-icon="mdi-map-marker-outline"
          label="State/Provice"
          :items="provinces.list"
          :loading="provinces.loading"
          :disabled="provinces.loading || !form.country.value?.id"
          v-model="form.province.value"
          :error-messages="form.province.msg"
          @blur="validateInput(form, 'province')"
          @update:model-value="setCities"/>
      </v-col>
      <v-col cols="12">
        <BaseSelect
          variant="underlined"
          prepend-icon="mdi-map-marker-outline"
          label="City"
          :items="cities.list"
          :loading="cities.loading"
          :disabled="cities.loading || !form.province.value?.id"
          v-model="form.city.value"
          :error-messages="form.city.msg"
          @blur="validateInput(form, 'city')"
          @update:model-value="validateInput(form, 'city')"/>
      </v-col>
      <v-col cols="12">
        <BaseInput
          prepend-icon="mdi-map-marker-outline"
          label="Street Address"
          :form="[form, 'street']"
          v-model="form.street"
          :loading="form.street.loading"/>
      </v-col>
      <v-col cols="12">
        <BaseInput
          prepend-icon="mdi-map-marker-outline"
          label="Postal/Zip Code"
          :form="[form, 'zipCode', 'numbers']"
          v-model="form.zipCode"
          :loading="form.zipCode.loading"/>
      </v-col>
    </v-row>
  </template>
  <template #actions>
    <v-row class="px-12 mb-0">
      <v-col
        cols="12"
        md="6"
        class="text-center">
        <BaseButton
          block
          @click="emit('close')"
          variant="text">
          <div class="label">Cancel</div>
        </BaseButton>
      </v-col>
      <v-col
        cols="12"
        md="6">
        <v-skeleton-loader
          v-if="loading"
          width="200px"
          class="float-right"
          type="list-item-two-line" />
        <BaseButton
          v-else
          block
          class="gradiant-btn"
          variant="text"
          :disabled="isFormValid"
          @click="saveAddress">
          <div class="label">Save</div>
        </BaseButton>
      </v-col>
    </v-row>
  </template>
</BaseModal>
</template>
<script setup>
import BaseModal from '../reusables/BaseModal.vue'
import BaseSelect from '../reusables/BaseSelect.vue'
import BaseInput from '../reusables/BaseInput.vue'
import BaseButton from '../reusables/BaseButton.vue'
import { onBeforeMount, reactive, computed } from 'vue'
import AddressAPI from '@/api/address'
import { validateInput } from '@/utility/helpers'
const props = defineProps({
  title: String,
  modelValue: Object,
  loading: Boolean
})
const API = new AddressAPI()
const countries = reactive({
  list: [],
  loading: false
})
const provinces = reactive({
  list: [],
  loading: false
})
const cities = reactive({
  list: [],
  loading: false
})
const limit = reactive({
  limit: 999,
  sortOrder: 'asc'
})
const data = props.modelValue // Read Only this data will change when emitted
const form = reactive({
  country: {
    value: data.country,
    required: true,
    loading: false
  },
  province: {
    value: data.province,
    required: true,
    loading: false
  },
  city: {
    value: data.city,
    required: true,
    loading: false
  },
  street: {
    value: data.street,
    required: true
  },
  zipCode: {
    value: data.zipCode,
    min: 4,
    max: 4,
    required: true
  }
})
const isFormValid = computed(() => {
  let currentForm = {}
  Object.keys(form).map(index => {
    currentForm = {...currentForm, ...{ [index]: form[index].value } }
  })
  return !validateInput(form)
     ? true
     : JSON.stringify(currentForm) === JSON.stringify(data)
})
const emit = defineEmits(['close', 'save'])
onBeforeMount(() => {
  fetchCountries()
  if(data.province?.id) fetchProvinces(data.country?.id)
  if(data.city?.id) fetchCities(data.province?.id)
})
const saveAddress = () => {
  let payload = {}
  Object.keys(form).map(index => {
    payload = {...payload, ...{[index]: form[index].value}}
  })
  emit('save', payload)
}
const setProvinces = async (args) => {
  provinces.list = []
  cities.list = []
  form.province.value = []
  form.city.value = []
  fetchProvinces(args.code)
}
const setCities = async (args) => {
  form.city.value = []
  cities.list = []
  fetchCities(args.provinceCode)
}
const fetchCountries = async() => {
  countries.loading = true
  const { data } = await API.list('country', {...limit, sortBy: 'name'})
  countries.loading = false
  if(!data) return
  countries.list = data?.data.map(item => {
    return {
      id: item._id,
      name: item.name,
      code: item.code
    }
  })
}
const fetchProvinces = async(code) => {
  if(!code) return
  provinces.loading = true
  const { data } = await API.list('province', {
    ...limit,
    sortBy: "provinceDescription",
    countryCode: code,
  })
  provinces.loading = false
  if(!data) return
  provinces.list = data?.data.map(item => {
    return {
      id: item._id,
      provinceCode: item.provinceCode,
      name: item.provinceDescription
    }
  })
}
const fetchCities = async(code) => {
  if(!code) return
  cities.loading = true
  const { data } = await API.list('city', {
    ...limit,
    sortBy: "cityMunicipalityDescription",
    provinceCode: code,
  })
  cities.loading = false
  if(!data) return
  cities.list = data?.data.map(item => {
    return {
      id: item._id,
      name: item.cityMunicipalityDescription
    }
  })
}
</script>