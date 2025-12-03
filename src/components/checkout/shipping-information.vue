<template>
  <v-row>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n2">
      <div class="font-weight-bold text-subtitle-2 mb-3">{{ $lang('Delivery Options') }}</div>
      <BaseGroupRadioButton
        v-model.trim="formStore.deliveryOption.value"
        :options="deliveryOptions"
        hide-details
        @update:model-value="setDeliveryOptions"/> 
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      v-if="formStore.deliveryOption.value?.id === 'pickup'">
      <BaseSelect
        persistent
        :items="storeOptions"
        v-model.trim="formStore.store.value"
        @update:model-value="validateInput(formStore, 'store')"
        :error-messages="formStore.store.msg"
        @blur="validateInput(formStore, 'store')">
        <template #prepend>
          <img src="/order-form/address.svg" />
        </template>
        <template #label>
          <div>{{ $lang('Store') }} <span class="text-red">*</span></div>
        </template>
      </BaseSelect>
      <div
        v-if="formStore.store.value?.constructor === Object"
        class="store-bg size-15">
        <div>
          <span class="w-700">{{ $lang('Store Name') }}:</span>
          <span class="ml-1">{{ formStore.store.value?.name }}</span>
        </div>
        <div class="mt-2 size-15">
          <span class="w-700">{{ $lang('Store Address') }}:</span>
          <span class="ml-1">{{ `${formStore.store.value?.address}` }},</span>
          <span>{{ ` ${formStore.store.value?.city}` }},</span>
          <span v-if="formStore.store.value?.province">{{ ` ${formStore.store.value?.province}` }},</span>
          <span>{{ ` ${formStore.store.value?.country}` }}</span>
        </div>
      </div>
      <v-divider class="my-5" />
    </v-col>
  </v-row>
  <v-row v-if="formStore.deliveryOption.value?.id === 'delivery'">
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12">
      <div class="size-16 w-700">{{ $lang('Shipping Information') }}</div>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n5">
      <BaseSwitch
        v-model.trim="formAddress.isSameWithShipping.value"
        :label="$lang('Shipping Address is same with Billing Address')"
        color="dark-blue"/> 
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n10">
      <BaseGroupRadioButton
        v-model.trim="formAddress.addressType.value"
        :options="addressTypeList"
        @update:model-value="setAddressType"/>
    </v-col>
  </v-row>
  <v-row>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12">
      <BaseSelect
        :items="countries.list"
        :loading="countries.loading"
        :disabled="countries.loading"
        v-model.trim="formAddress.country.value"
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
      sm="12"
      md="12"
      lg="12"
      class="mt-n2">
      <BaseInput
        required
        :label="$lang('Province')"
        variant="outlined"
        reg-ex="alpha-num"
        :error-messages="formAddress.province.msg"
        @blur="validateInput(formAddress, 'province')"
        @keyup="validateInput(formAddress, 'province')"
        v-model.trim="formAddress.province.value">
        <template #prepend>
          <img src="/order-form/address.svg" />
        </template>
      </BaseInput>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n2">
      <BaseInput
        variant="outlined"
        reg-ex="alpha-num"
        :error-messages="formAddress.city.msg"
        @blur="validateInput(formAddress, 'city')"
        @keyup="validateInput(formAddress, 'city')"
        v-model.trim="formAddress.city.value">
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
      sm="12"
      md="12"
      lg="12"
      class="mt-n2">
      <BaseInput
        variant="outlined"
        reg-ex="alpha-num"
        :error-messages="formAddress.street.msg"
        @blur="validateInput(formAddress, 'street')"
        @keyup="validateInput(formAddress, 'street')"
        v-model.trim="formAddress.street.value">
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
      sm="12"
      md="12"
      lg="12"
      class="mt-n2">
      <BaseInput
        variant="outlined"
        reg-ex="alpha-num"
        max="8"
        :error-messages="formAddress.nationalAddress.msg"
        @blur="validateInput(formAddress, 'nationalAddress')"
        @keyup="validateInput(formAddress, 'nationalAddress')"
        v-model.trim="formAddress.nationalAddress.value">
        <template #prepend>
          <img src="/order-form/address.svg" />
        </template>
        <template #label>
          <div>{{ $lang('Short Address') }} <span class="text-red">*</span></div>
        </template>
      </BaseInput>
      <div
        :class="{'mt-n4': !formAddress.nationalAddress.msg}"
        class="size-14 text-grey ml-8">
        <div>Ex. ABCD1234</div>
        <div>{{ $lang('Starts with 4 letters and 4 numbers') }}</div>
      </div>
    </v-col>
  </v-row>
  <Actions class="mt-5">
    <template #next>
      <BaseButton
        variant="text"
        color="default"
        :disabled="isFormValid"
        @click="next(3)">
        <template #default>
          <div class="label w-700 mr-2">{{ $lang('Next') }}</div>
          <img src="/order-form/right.svg" />
        </template>
      </BaseButton>
    </template>
  </Actions>
</template>
<script setup>
import BaseSwitch from '@/components/reusables/BaseSwitch.vue'
import BaseGroupRadioButton from '@/components/reusables/BaseGroupRadioButton.vue'
import BaseInput from '@/components/reusables/BaseInput.vue'
import BaseSelect from '@/components/reusables/BaseSelect.vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import Actions from './actions.vue'
import { computed, onMounted } from 'vue'
import { validateInput } from "@/utility/helpers"
import { AddressStore } from '@/components/account/store/address'
import { formStepper } from './store/stepper.js'
import { StoresStore } from './store/stores'
import { LanguagesStore } from '@/stores/language.js'
const { language } = LanguagesStore()
const { 
  formAddress,
  countries,
  addressTypeList,
  resetAddressForm,
  fetchAddress,
  fetchCountries
} = AddressStore()
const { isStepDone, next } = formStepper()
const { formStore, storeOptions, deliveryOptions } = StoresStore()
const isFormValid = computed(() => {
  return formStore.deliveryOption.value?.id === 'pickup'
    ? !formStore.store.value?.id ? true : false || !validateInput(formAddress)
    : !validateInput(formAddress)
})
onMounted(() => {
  if(!isStepDone) {
    fetchAddress()
    fetchCountries()
  }
})
const setDeliveryOptions =  (args) => {
  formStore.store = {
    value: [],
    required: args === 'pickup'
  }
}
const setAddressType = () => {
  resetAddressForm()
  resetStore()
  fetchAddress()
}
const resetStore = () => {
  formStore.deliveryOption = {
    value: { id: "delivery", name: language('For Delivery') },
    required: true
  }
  formStore.store.value = []
}
</script>
<style scoped lang="scss">
.store-bg {
  background-color: #EDF4FA;
  padding: 15px;
  border-radius: 3px;
}
</style>