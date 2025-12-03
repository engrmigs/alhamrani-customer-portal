<template>
<div
  data-aos="fade-up"
  data-aos-duration="2000"
  data-aos-once="true">
  <v-row
    :no-gutters="!isEdit"
    class="mt-5">
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="d-flex"
      :class="{'px-12': $vuetify.display.mdAndUp}">
      <div class="size-19 w-700">{{ $lang('Addresses') }}</div>
      <BaseSwitch
        class="mt-n3 ml-12"
        :readonly="!isEdit"
        v-model="formAddress.isSameWithShipping.value"
        :label="$lang('Shipping Address is same with Billing Address')"
        color="dark-blue"/>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      :class="{'px-12': $vuetify.display.mdAndUp}">
      <BaseGroupRadioButton
        :readonly="!isEdit"
        class="mt-n4 ml-n2"
        v-model="formAddress.addressType.value"
        :options="addressTypeList"
        @update:model-value="setAddressType"/>
    </v-col>
  </v-row>
  <v-row :no-gutters="!isEdit">
    <v-col
      cols="12"
      sm="6"
      md="6"
      lg="6"
      :class="{'px-12': $vuetify.display.mdAndUp}">
      <BaseSelect
        :readonly="!isEdit"
        :clearable="isEdit"
        :items="countries.list"
        :loading="countries.loading"
        :disabled="countries.loading"
        v-model="formAddress.country.value"
        :error-messages="formAddress.country.msg"
        @blur="validateInput(formAddress, 'country')">
        <template #prepend>
          <img src="/order-form/address.svg" />
        </template>
        <template #label>
          <div>{{ $lang('Country') }} <span class="text-red">*</span></div>
        </template>
      </BaseSelect>
    </v-col>
    <v-col
      cols="12"
      sm="6"
      md="6"
      lg="6"
      :class="{'px-12': $vuetify.display.mdAndUp}">
      <BaseInput
        required
        :readonly="!isEdit"
        :label="$lang('Province')"
        variant="outlined"
        reg-ex="alpha-num"
        :error-messages="formAddress.province.msg"
        @blur="inputChecker('province')"
        @keyup="inputChecker('province')"
        v-model="formAddress.province.value">
        <template #prepend>
          <img src="/order-form/address.svg" />
        </template>
      </BaseInput>
    </v-col>
    <v-col
      cols="12"
      sm="6"
      md="6"
      lg="6"
      :class="{'px-12': $vuetify.display.mdAndUp}">
      <BaseInput
        variant="outlined"
        reg-ex="alpha-num"
        :readonly="!isEdit"
        :error-messages="formAddress.city.msg"
        @blur="inputChecker('city')"
        @keyup="inputChecker('city')"
        v-model="formAddress.city.value">
        <template #prepend>
          <img src="/order-form/address.svg" />
        </template>
        <template #label>
          <div>{{ $lang('City') }} <span class="text-red">*</span></div>
        </template>
      </BaseInput>
    </v-col>
    <v-col
      cols="12"
      sm="6"
      md="6"
      lg="6"
      :class="{'px-12': $vuetify.display.mdAndUp}">
      <BaseInput
        variant="outlined"
        reg-ex="alpha-num"
        :readonly="!isEdit"
        :error-messages="formAddress.street.msg"
        @blur="inputChecker('street')"
        @keyup="inputChecker('street')"
        v-model="formAddress.street.value">
        <template #prepend>
          <img src="/order-form/address.svg" />
        </template>
        <template #label>
          <div>{{ $lang('Street Number') }} <span class="text-red">*</span></div>
        </template>
      </BaseInput>
    </v-col>
    <v-col
      cols="12"
      sm="6"
      md="6"
      lg="6"
      :class="{'px-12': $vuetify.display.mdAndUp}">
      <BaseInput
        variant="outlined"
        :readonly="!isEdit"
        :error-messages="formAddress.nationalAddress.msg"
        @blur="inputChecker('nationalAddress')"
        @keyup="inputChecker('nationalAddress')"
        v-model="formAddress.nationalAddress.value"
        :hide-details="!!formAddress.nationalAddress.value">
        <template #prepend>
          <img src="/order-form/address.svg" />
        </template>
        <template #label>
          <div>{{ $lang('National Address') }} <span class="text-red">*</span></div>
        </template>
      </BaseInput>
      <div class="size-14 text-grey ml-12 mt-1">
        <div>Ex. ABCD1234</div>
        <div>Starts with 4 letters and 4 numbers</div>
      </div>
    </v-col>
  </v-row>
</div>
</template>
<script setup>
import Api from '@/api'
import BaseSwitch from '@/components/reusables/BaseSwitch.vue'
import BaseGroupRadioButton from '@/components/reusables/BaseGroupRadioButton.vue'
import BaseInput from '@/components/reusables/BaseInput.vue'
import BaseSelect from '@/components/reusables/BaseSelect.vue'
import { validateInput } from "@/utility/helpers"
import { onBeforeMount, reactive } from 'vue'
import { AddressStore } from '@/components/account/store/address'
const { formAddress, resetAddressForm, addressTypeList } = AddressStore()
const API = new Api()
const props = defineProps({
  isEdit: Boolean
})
const countries = reactive({
  list: [],
  loading: false
})
onBeforeMount(() => {
  fetchAddress()
  fetchCountries()
})
const setAddressType = () => {
  resetAddressForm()
  fetchAddress()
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
  formAddress.city = {
    value: address.cityCode,
    required: true
  }
  formAddress.street = {
    value: address.addressLine1,
    required: true
  }
  formAddress.nationalAddress = {
    value: address.addressLine2,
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
const inputChecker = (key) => {
  if(!props.isEdit) return
  validateInput(formAddress, key)
}
</script>
