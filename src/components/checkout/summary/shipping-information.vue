<template>
  <v-row>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12">
      <div class="summary-divider"/>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="d-flex justify-space-between mt-2">
      <div class="size-17 w-700">{{ $lang('Shipping Information') }}</div>
      <BaseButton
        class="pointer mt-n2"
        variant="text"
        color="default"
        @click="stepTo(2)">
        <template #default>
          <img src="/order-form/edit.svg" />
        </template>
      </BaseButton>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n4">
      <BaseGroupRadioButton
        readonly
        v-model="formStore.deliveryOption.value"
        :options="deliveryOptions" />
      <div
        v-if="formStore.store.value?.constructor === Object"
        class="store-bg">
        <div>{{ $lang('Store Name') }}: {{ formStore.store.value?.name }}</div>
        <div class="mt-2">{{ $lang('Store Address') }}: {{ formStore.store.value?.address }}</div>
      </div>
      <v-divider class="my-6" />
    </v-col>
  </v-row>
  <v-row v-if="formStore.deliveryOption.value?.id === 'delivery'">
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n6">
      <div class="size-17 w-700">{{ $lang('Shipping Information') }}</div>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n5">
      <BaseSwitch
        readonly
        v-model="formAddress.isSameWithShipping.value"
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
        readonly
        v-model="formAddress.addressType.value"
        :options="addressTypeList" />
    </v-col>
  </v-row>
  <v-row>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n4">
      <BaseSelect
        :label="$lang('Country')"
        v-model="formAddress.country.value"
        readonly>
        <template #prepend>
          <img src="/order-form/address.svg" />
        </template>
      </BaseSelect>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n4">
      <BaseInput
        :label="$lang('Province')"
        variant="outlined"
        readonly
        v-model="formAddress.province.value">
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
      class="mt-n4">
      <BaseInput
        :label="$lang('City')"
        variant="outlined"
        readonly
        v-model="formAddress.city.value">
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
      class="mt-n4">
      <BaseInput
        :label="$lang('Street Number')"
        variant="outlined"
        readonly
        v-model="formAddress.street.value">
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
      class="mt-n4">
      <BaseInput
        :label="$lang('Short Address')"
        variant="outlined"
        readonly
        v-model="formAddress.nationalAddress.value">
        <template #prepend>
          <img src="/order-form/address.svg" />
        </template>
      </BaseInput>
    </v-col>
  </v-row>
</template>
<script setup>
import BaseSwitch from '@/components/reusables/BaseSwitch.vue'
import BaseGroupRadioButton from '@/components/reusables/BaseGroupRadioButton.vue'
import BaseInput from '@/components/reusables/BaseInput.vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import BaseSelect from '@/components/reusables/BaseSelect.vue'
import { formStepper } from '../store/stepper.js'
import { StoresStore } from '../store/stores'
import { AddressStore } from '@/components/account/store/address'
import { validateInput } from '@/utility/helpers.js'
const { formAddress, addressTypeList } = AddressStore()
const { formStore, deliveryOptions } = StoresStore()
const { stepTo } = formStepper()
</script>
<style lang="scss" scoped>
.store-bg {
  background-color: #EDF4FA;
  padding: 15px;
  font-size: 0.875em;
}
</style>