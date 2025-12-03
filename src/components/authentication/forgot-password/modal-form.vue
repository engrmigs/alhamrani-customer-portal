<template>
<div>
  <BaseModal
    v-model="show"
    transition="dialog-bottom-transition"
    :width="$vuetify.display.smAndDown ? '100%' : '40%'"
    persistent>
    <template #content>
      <v-row class="px-2 py-4">
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="12"
          class="text-center mb-5">
          <div class="size-28 w-700 d-flex justify-center justify-space-between">
            <div class="w-100">{{ $lang('New help with your account?') }}</div>
            <BaseButton
              @click="closeModal"
              color="black"
              icon

              size="40px"
              variant="text">
              <template #default>
                <v-icon size="25px">mdi-close-circle</v-icon>
              </template>
            </BaseButton>
          </div>
          <div class="size-15 mt-2 px-5">
            {{ $lang('Enter the mobile number associated with your account and we will send you the 6 digits OTP code') }}
          </div>
        </v-col>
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
            v-model="formForgotPassword.mobile.dialCode"
            :items="countryCodes"
            @blur="changeNumber('mobile')"
            @update:model-value="changeNumber('mobile')">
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
            :error-messages="formForgotPassword.mobile.msg"
            @blur="validateInput(formForgotPassword, 'mobile')"
            @keyup="validateInput(formForgotPassword, 'mobile')"
            v-model="formForgotPassword.mobile.value"
            :loading="formForgotPassword.mobile.loading" />
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="12"
          class="mt-n4 text-center">
          <BaseInlineError
            class="mt-n12"
            v-model="form.errorMsg"/>
          <BaseButton
            block
            color="black"
            class="py-6"
            :loading="form.loading"
            :disabled="!validateInput(formForgotPassword)"
            @click="validateMobile">
            <template #default>
              <div class="size-16 text-capitalize">{{ $lang('Continue') }}</div>
            </template>
          </BaseButton>
        </v-col>
      </v-row>
    </template>
  </BaseModal>
  <VerifyOtp
    v-model="showOtp"
    @close="show = true"/>
</div>
</template>
<script setup>
import Api from '@/api'
import BaseModal from '@/components/reusables/BaseModal.vue'
import BaseInput from '@/components/reusables/BaseInput.vue'
import BaseButton from "@/components/reusables/BaseButton.vue"
import BaseInlineError from "@/components/reusables/BaseInlineError.vue"
import BaseSelect from '@/components/reusables/BaseSelect.vue'
import VerifyOtp from './verify-otp'
import { countryCodes } from '@/utility/country-code'
import { validateInput } from "@/utility/helpers"
import { AccountStore } from "@/stores/account"
import { computed, reactive, ref } from 'vue'
import { ForgotPasswordStore, resetPasswordForm, OtpStore } from './store'
const { resetFormForgotPassword, formForgotPassword } = ForgotPasswordStore()
const { otpForm, resetOtpForm } = OtpStore()
const { resetFormPassword } = resetPasswordForm()
const API = new Api()
const { account } = AccountStore()
const emit = defineEmits(['update:model-value'])
const showOtp = ref(false)
const props = defineProps({
  modelValue: Boolean
})
const form = reactive({
  loading: false,
  errorMsg: ''
})
const show = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val)
})
const validateMobile = async () => {
  form.loading = true
  const { ok, error, data } = await API.call({
    method: 'post',
    endPoint: 'api/v1/auth/forgot-password',
    data: {
      mobileNumber: `${formForgotPassword.mobile.dialCode} ${formForgotPassword.mobile.value}`,
      projectId: account.projectId,
    }
  })
  form.loading = false
  if(!ok) {
    form.errorMsg = error.data.data.description
    return
  }
  otpForm.contactId.value = data.data.contactId
  otpForm.otpCreated.value = new Date()
  setTimeout(() => {
    showOtp.value = true
    show.value = false
  }, 200);
}
const closeModal = () => {
  show.value = false
  resetFormForgotPassword()
  resetOtpForm()
  resetFormPassword()
}
</script>
