<template>
<v-container
  data-aos="fade-up"
  data-aos-duration="1500"
  data-aos-once="true">
  <v-row class="mt-8 justify-center">
    <Banner />
    <v-col
      cols="12"
      sm="12"
      md="6"
      lg="6">
      <v-row class="justify-end">
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="11"
          class="text-center">
          <div class="size-28 w-700">{{ $lang('Create an Account') }}</div>
          <div class="size-16 text-grey">{{ $lang('Please fill in the basic information') }}</div>
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="11"
          class="my-3">
          <LineStepper
            @step-to="stepTo"
            :data="stepper?.list" />
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="11"
          class="mt-n2">
          <BaseInput
            required
            reg-ex="letters"
            :title="$lang('First Name')"
            placeholder="e.g John"
            :min="formAccount.firstName.min"
            :error-messages="formAccount.firstName.msg"
            @blur="validateInput(formAccount, 'firstName')"
            @keyup="validateInput(formAccount, 'firstName')"
            v-model="formAccount.firstName.value"
            :loading="formAccount.firstName.loading" />
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="11"
          class="mt-n5">
          <BaseInput
            required
            reg-ex="letters"
            :title="$lang('Last Name')"
            placeholder="e.g John"
            :min="formAccount.lastName.min"
            :error-messages="formAccount.lastName.msg"
            @blur="validateInput(formAccount, 'lastName')"
            @keyup="validateInput(formAccount, 'lastName')"
            v-model="formAccount.lastName.value"
            :loading="formAccount.lastName.loading" />
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="11">
          <v-row>
            <v-col
              cols="5"
              sm="4"
              md="4"
              lg="4">
              <div class="size-15 mt-n5">{{ $lang('Mobile Number') }} <span class="text-red">*</span></div>
              <BaseSelect
                class="mobile-code"
                item-value="dialCodes"
                item-title="name"
                variant="underlined"
                :clearable="false"
                :return-object="false"
                v-model="formAccount.mobile.dialCode"
                :items="countryCodes"
                @blur="changeNumber('mobile')"
                @keyup="changeNumber('mobile')">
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
            <v-col
              cols="7"
              sm="8"
              md="8"
              lg="8">
              <BaseInput
                label="e.g 11 12345678"
                reg-ex="numbers"
                :max="10"
                :error-messages="formAccount.mobile.msg"
                @blur="validateInput(formAccount, 'mobile')"
                @keyup="validateInput(formAccount, 'mobile')"
                v-model="formAccount.mobile.value"
                :loading="formAccount.mobile.loading" />
            </v-col>
          </v-row>
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="11"
          class="mt-n3 text-center">
          <BaseInlineError
            class="mt-n12"
            v-model="form.errorMsg"/>
          <BaseButton
            block
            color="black"
            class="py-6"
            :loading="form.loading"
            :disabled="!validateInput(formAccount)"
            @click="validateRegistration">
            <template #default>
              <div class="size-16 text-capitalize">{{ $lang('Continue') }}</div>
            </template>
          </BaseButton>
          <div class="mt-3 size-15">
            {{ $lang('Already have an account? Log in') }}
            <span
              @click="$router.push('/login')"
              class="link">
              {{ $lang('here') }}
            </span>
          </div>
        </v-col>
      </v-row>
    </v-col>
  </v-row>
</v-container>
</template>
<script setup>
import Api from '@/api'
import { countryCodes } from '@/utility/country-code'
import LineStepper from "./line-stepper.vue"
import BaseInput from '@/components/reusables/BaseInput.vue'
import BaseSelect from '@/components/reusables/BaseSelect.vue'
import BaseButton from "@/components/reusables/BaseButton.vue"
import BaseInlineError from "@/components/reusables/BaseInlineError.vue"
import Banner from './banner'
import { validateInput } from "@/utility/helpers"
import { AccountSignUpStore } from './store/account'
import { formStepperSignUp } from './store/stepper'
import { useRouter } from 'vue-router'
import { reactive, computed } from 'vue'
const router = useRouter()
const { formAccount } = AccountSignUpStore()
const { stepper, next, stepTo } = formStepperSignUp()
const form = reactive({
  loading: false,
  errorMsg: ''
})
const API = new Api()
const emit = defineEmits(['success'])
const changeNumber = () => formAccount.mobile.value = ''
const validateRegistration = async () => {
  form.loading = true
  if(await validateMobile()) {
    form.errorMsg = 'Mobile Number is already used.'
    setTimeout(() => {
      form.errorMsg = ''
    }, 3000)
    form.loading = false
    return
  }
  form.loading = false
  router.push(`/set-password`)
  next(2)
}
const validateMobile = async () => {
  const { ok, error, data } = await API.call({
    endPoint: `api/v1/auth/sign-up/mobile?mobileNumber=${encodeURIComponent(`${formAccount.mobile.dialCode} ${formAccount.mobile.value}`)}`
  })
  if(!ok) {
    form.errorMsg = error.data.message
    return true
  }
  if(data.data.exists) return true
  return false
}
</script>
<style lang="scss" scoped>
.mobile-code :deep(.v-field) {
  padding: 5px 0px;
}
</style>