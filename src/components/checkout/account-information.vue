<template>
  <v-row
    data-aos="fade-up"
    data-aos-duration="2000"
    data-aos-once="true"
    class="mt-4 justify-end">
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12">
      <div class="size-16 w-700">{{ $lang('Account Information') }}</div>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12">
      <BaseInput
        variant="outlined"
        reg-ex="letters"
        v-model.trim="form.firstName.value"
        :error-messages="form.firstName.msg"
        @keyup="validateInput(form, 'firstName')">
        <template #prepend>
          <img src="/order-form/user.svg" />
        </template>
        <template #label>
          <div>{{ $lang('First Name') }} <span class="text-red">*</span></div>
        </template>
      </BaseInput>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12">
      <BaseInput
        variant="outlined"
        reg-ex="letters"
        v-model.trim="form.lastName.value"
        :error-messages="form.lastName.msg"
        @keyup="validateInput(form, 'lastName')">
        <template #prepend>
          <img src="/order-form/user.svg" />
        </template>
        <template #label>
          <div>{{ $lang('Last Name') }} <span class="text-red">*</span></div>
        </template>
      </BaseInput>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="9"
      class="mt-n2"
      v-if="account.accountType === 'business'">
      <BaseInput
        variant="outlined"
        reg-ex="alpha-num"
        :error-messages="form.crNumber.msg"
        @blur="validateInput(form, 'crNumber')"
        @keyup="validateInput(form, 'crNumber')"
        v-model.trim="form.crNumber.value">
        <template #prepend>
          <img src="/order-form/brief-case.svg" />
        </template>
        <template #label>
          <div>{{ $lang('Commercial Registration Number') }} <span class="text-red">*</span></div>
        </template>
      </BaseInput>
    </v-col>
    <v-col
      cols="6"
      sm="3"
      md="5"
      lg="3"
      class="mt-n2"
      :class="{ 'mt-n9': $vuetify.display.mdAndDown }"
      v-if="account.accountType === 'business'">
      <BaseButton
        block
        :class="{'mt-4': form.crNumber.msg}"
        class="py-6"
        :color="!form.crNumber.value ? 'grey' : 'black'"
        :disabled="!form.crNumber.value"
        @click="fetchCrnDetails">
        <template #default>
          <v-progress-circular
            v-if="loading"
            color="white"
            size="25"
            width="2"
            indeterminate />
          <div
            v-else
            class="size-14 w-500 text-capitalize">
            {{ $lang('Get Details') }}
          </div>
        </template>
      </BaseButton>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n2"
      v-if="account.accountType === 'freelance'">
      <BaseInput
        variant="outlined"
        reg-ex="alpha-num"
        :error-messages="form.freelanceId.msg"
        @blur="validateInput(form, 'freelanceId')"
        @keyup="validateInput(form, 'freelanceId')"
        v-model.trim="form.freelanceId.value">
        <template #prepend>
          <img src="/order-form/brief-case.svg" />
        </template>
        <template #label>
          <div>{{ $lang('Freelance ID') }} <span class="text-red">*</span></div>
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
        :error-messages="form.arabicName.msg"
        @blur="validateInput(form, 'arabicName')"
        @keyup="validateInput(form, 'arabicName')"
        v-model.trim="form.arabicName.value">
        <template #prepend>
          <img src="/order-form/user.svg" />
        </template>
        <template #label>
          <div>{{ $lang('Business Name (Arabic)') }} <span class="text-red">*</span></div>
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
        :error-messages="form.businessName.msg"
        @blur="validateInput(form, 'businessName')"
        @keyup="validateInput(form, 'businessName')"
        v-model.trim="form.businessName.value">
        <template #prepend>
          <img src="/order-form/brief-case.svg" />
        </template>
        <template #label>
          <div>{{ $lang('Business Name (English)') }} <span class="text-red">*</span></div>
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
        disabled
        variant="outlined"
        reg-ex="alpha-num"
        :error-messages="form.industry.msg"
        @blur="validateInput(form, 'industry')"
        @keyup="validateInput(form, 'industry')"
        v-model.trim="form.industry.value">
        <template #prepend>
          <img src="/order-form/industry.svg" />
        </template>
        <template #label>
          <div>{{ $lang('Industry Type') }} <span class="text-red">*</span></div>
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
        :disabled="isEmail"
        variant="outlined"
        v-model.trim="form.email.value"
        :error-messages="form.email.msg"
        @blur="validateInput(form, 'email')"
        @keyup="validateInput(form, 'email')">
        <template #prepend>
          <img src="/order-form/brief-case.svg" />
        </template>
        <template #label>
          <div>{{ $lang('Email Address') }} <span class="text-red">*</span></div>
        </template>
      </BaseInput>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n2">
      <v-row>
        <v-col
          cols="4"
          sm="4"
          md="4"
          lg="4">
          <BaseSelect
            class="mt-2"
            item-value="dialCodes"
            item-title="name"
            variant="underlined"
            :clearable="false"
            :return-object="false"
            v-model.trim="form.mobile.dialCode"
            :items="countryCodes"
            @blur="changeNumber('mobile')"
            @keyup="changeNumber('mobile')">
            <template #prepend>
              <img src="/order-form/mobile.svg" />
            </template>
            <template #item="{props, item}">
              <v-list-item
                class="country-item"
                v-bind="props">
                <img
                  class="flag-option"
                  :src="item.raw.image" />
                <span class="country-code">{{ item.raw.dialCodes }}</span>
              </v-list-item>
            </template>
            <template #selection="{item}">
              <img
                class="flag mt-n2"
                :src="item.raw.image" />
              <span class="ml-12 mt-n2">{{ item.raw.dialCodes }}</span>
            </template>
          </BaseSelect>
        </v-col>
        <v-col>
          <BaseInput
            reg-ex="numbers"
            :error-messages="form.mobile.msg"
            @blur="validateInput(form, 'mobile')"
            @keyup="validateInput(form, 'mobile')"
            v-model.trim="form.mobile.value"
            variant="outlined"
            :loading="form.mobile.loading">
            <template #label>
              <div>{{ $lang('Contact Number') }} <span class="text-red">*</span></div>
            </template>
          </BaseInput>
        </v-col>
      </v-row>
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
        :error-messages="form.nationalId.msg"
        @blur="validateInput(form, 'nationalId')"
        @keyup="validateInput(form, 'nationalId')"
        v-model.trim="form.nationalId.value">
        <template #prepend>
          <img src="/order-form/passport.svg" />
        </template>
        <template #label>
          <div>{{ $lang('National ID') }} <span class="text-red">*</span></div>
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
        :error-messages="form.iban.msg"
        @blur="validateInput(form, 'iban')"
        @keyup="validateInput(form, 'iban')"
        v-model.trim="form.iban.value">
        <template #prepend>
          <img src="/order-form/iban.svg" />
        </template>
        <template #label>
          <div>IBAN <span class="text-red">*</span></div>
        </template>
      </BaseInput>
    </v-col>
    <Actions
      :form="form"
      :loading="form.loading"
      @next="nextAndValidateEmail" />
  </v-row>
</template>
<script setup>
import { computed, onBeforeMount, ref } from 'vue'
import Api from "@/api"
import BaseInput from '@/components/reusables/BaseInput.vue'
import BaseSelect from '@/components/reusables/BaseSelect.vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import Actions from './actions.vue'
import { formStepper } from './store/stepper.js'
import { validateInput, isEmailValid } from "@/utility/helpers"
import { countryCodes } from '@/utility/country-code'
import { AccountStore } from '@/stores/account'
import { AccountProfile } from "@/components/account/store/profile"
import { AddressStore } from '@/components/account/store/address'
const { form } = AccountProfile()
const { account } = AccountStore()
const { formAddress} = AddressStore()
const ApiCall = new Api()
const { next } = formStepper()
const loading = ref(false)
const isEmail = computed(() => isEmailValid(account.profile.email))
onBeforeMount(() => {
  form.crNumber.required = account.accountType === 'business'
  form.freelanceId.required = account.accountType === 'freelance'
})
const changeNumber = (key = '') => {
  validateInput(form, key)
  form[key].value = ''
}
const fetchCrnDetails = async() => {
  if(!form.crNumber.value) return
  loading.value = true
  const { ok, error, data } = await ApiCall.call({
    method: 'GET',
    url: `https://api.wathq.sa/commercial-registration/fullinfo/${form.crNumber.value}?language=en`,
    externalApi: true,
    headers: { apiKey: import.meta.env.VITE_CRN_KEY }
  })
  loading.value = false
  if(!ok) {
    form.crNumber.msg = error.data.message
    form.arabicName.value = ''
    // form.industry.value = ''
    form.nationalId.value = ''
    return
  }
  form.arabicName.value = data.name
  // form.industry.value = data.entityType?.name
  form.nationalId.value = data.crNationalNumber
  if(data.headquarterCityName) {
    formAddress.crnTriggered = true
    formAddress.city.value = data.headquarterCityName
  }
}
const nextAndValidateEmail = async () => {
  console.log(account.profile.email, isEmail.value);
  if(isEmail.value) {
    next(2)
    return
  }
  form.loading = true
  const { ok, error } = await ApiCall.call({
    private: true,
    endPoint: `api/v1/auth/verify/admin?email=${form.email.value}`,
  })
  form.loading = false
  if(!ok) {
    if(error.status === 409) {
      form.email.msg = 'Email address already exists.'
    }
    return
  }
  next(2)
}
</script>
<style scoped>
.btn-label {
  font-size: 78%;
}
</style>