<template>
  <BaseModal
    v-model="show"
    transition="dialog-bottom-transition"
    :width="$vuetify.display.smAndDown ? '100%' : '40%'"
    persistent>
  <template #content>
    <div
      data-aos="fade-up"
      data-aos-duration="2000"
      data-aos-once="true">
      <v-row class="justify-center px-2 py-4">
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="12"
          class="text-center">
          <div class="size-28 w-700 d-flex justify-center justify-space-between">
            <div class="w-100">{{ $lang('Create New Password') }}</div>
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
          <div class="size-16">{{ $lang('Enter your account password. You can also update this later.') }}</div>
        </v-col>
      </v-row>
      <v-row class="mt-6">
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="12"
          class="mt-n5">
          <div class="d-flex justify-space-between">
            <div class="size-15">{{ $lang('Password') }} <span class="text-red">*</span></div>
            <BaseButton
              @click="showPassowrd('password')"
              class="mt-n3"
              variant="text"
              color="black"
              :icon="resetForm.password.show ? 'mdi-eye' : 'mdi-eye-off-outline'" />
          </div>
          <BaseInput
            class="mt-n2"
            required
            :label="$lang('Enter new password')"
            :type="resetForm.password.show ? 'text' : 'password'"
            :error-messages="resetForm.password.msg"
            v-model="resetForm.password.value"
            @keyup="isPasswordMatch(resetForm.password.value, 'password', 'confirmPassword')"
            @blur="isPasswordMatch(resetForm.password.value, 'password', 'confirmPassword')"
            :loading="resetForm.password.loading" />
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="12"
          class="mt-n5">
          <div class="d-flex justify-space-between">
            <div class="size-15">{{ $lang('Confirm New Password') }} <span class="text-red">*</span></div>
            <BaseButton
              @click="showPassowrd('confirmPassword')"
              class="mt-n3"
              variant="text"
              color="black"
              :icon="resetForm.confirmPassword.show ? 'mdi-eye' : 'mdi-eye-off-outline'" />
          </div>
          <BaseInput
            class="mt-n2"
            required
            :label="$lang('Retype new password')"
            :type="resetForm.confirmPassword.show ? 'text' : 'password'"
            :error-messages="resetForm.confirmPassword.msg"
            @keyup="isPasswordMatch(resetForm.confirmPassword.value, 'confirmPassword', 'password')"
            @blur="isPasswordMatch(resetForm.confirmPassword.value, 'confirmPassword', 'password')"
            v-model="resetForm.confirmPassword.value"
            :loading="resetForm.confirmPassword.loading" />
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="12"
          class="mt-n4">
          <BasePasswordStrength
            :cols="12"
            :password="resetForm.password"
            @is-valid="setPassword"/>
          <BaseCheckbox
            v-model="resetForm.acceptTerms.value"
            color="black"
            class="ml-n2">
            <template #default>
              <div class="text-black size-14">
                {{ $lang('By ticking the box, you agree to our') }}
                <span
                  @click.stop="showTermsCondition = true"
                  class="link size-14">
                  {{ $lang('Terms & Conditions  and Privacy Policy.') }}
                </span>
              </div>
            </template>
          </BaseCheckbox> 
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="12"
          class="mt-n8 text-center">
          <Recaptcha
            class="mt-n1 mb-3 recaptcha"
            :sitekey="recaptchaKey"
            size="normal" 
            theme="light"
            hl="en"
            @verify="recaptchaVerified"
            @expire="recaptchaExpired"
            ref="recaptcha" />
          <BaseInlineError v-model="form.errorMsg"/>
          <BaseButton
            block
            color="black"
            class="py-6"
            :loading="form.loading"
            :disabled="isFormValid || !form.valid || !form.recaptcha"
            @click="validatePassword">
            <template #default>
              <div class="size-16 text-capitalize">{{ $lang('Continue') }}</div>
            </template>
          </BaseButton>
        </v-col>
      </v-row>
      <PrivacyPolicy v-model="showTermsCondition" />
    </div>
  </template>
</BaseModal>
</template>
<script setup>
import Api from '@/api'
import Recaptcha from 'vue3-recaptcha2'
import PrivacyPolicy from '@/components/privacy-policy/modal-policy.vue'
import BaseModal from '@/components/reusables/BaseModal.vue'
import BaseInput from '@/components/reusables/BaseInput.vue'
import BasePasswordStrength from '@/components/reusables/BasePasswordStrength.vue'
import BaseCheckbox from "@/components/reusables/BaseCheckbox.vue"
import BaseButton from "@/components/reusables/BaseButton.vue"
import BaseInlineError from "@/components/reusables/BaseInlineError.vue"
import { validateInput } from "@/utility/helpers"
import { SnackbarStore } from '@/stores/snackbar'
import { computed, onBeforeMount, reactive, ref, watch } from "vue"
import { ForgotPasswordStore, resetPasswordForm, OtpStore } from './store'
const { resetFormForgotPassword } = ForgotPasswordStore()
const { resetOtpForm } = OtpStore()
const { resetFormPassword, resetForm } = resetPasswordForm()
const { showSnackbar } = SnackbarStore()
const API = new Api()
const emit = defineEmits(['update:model-value', 'close'])
const props = defineProps({
  modelValue: Boolean
})
const showTermsCondition = ref(false)
const form = reactive({
  valid: false,
  loading: false,
  errorMsg: '',
  recaptcha: ''
})
const show = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val)
})
const recaptchaKey = computed(() => import.meta.env.VITE_RECAPTCHA_KEY)
const isFormValid = computed(() => {
  let hasError = false
  Object.keys(resetForm).map(i => {
    const value = resetForm[i]
    if(value?.msg) hasError = true
    else if (!value?.value && value?.required) hasError = true
  })
  return hasError
})
watch(() => show.value, (val) => {
  if(val) form.recaptcha = ''
})
onBeforeMount(() => {
  form.recaptcha = ''
})
const showPassowrd = (args) => resetForm[args].show = !resetForm[args].show
const validatePassword = async () => {
  form.loading = true
  const { ok, error } = await API.call({
    method: 'PUT',
    endPoint: 'api/v1/auth/reset-password',
    data: {
      forgotPasswordToken: resetForm.forgotPasswordToken.value,
      isPortal: true,
      newPassword: resetForm.password.value,
      confirmPassword: resetForm.confirmPassword.value,
      userId: resetForm.userId.value
    }
  })
  form.loading = false
  if(!ok) {
    form.errorMsg = error.data.data.description
    return
  }
  showSnackbar({
    color: 'primary',
    msg: 'Password successfully updated.'
  })
  resetFormForgotPassword()
  resetOtpForm()
  resetFormPassword()
  show.value = false
}
const recaptchaVerified = (args) => {
  form.recaptcha = args
}
const recaptchaExpired = () => {
  console.log(form.recaptcha)
}
const isPasswordMatch = (value, key1 = '', key2 = '') => {
  const isInputLengthMeet = value.length >= resetForm[key1].min && resetForm[key2].value.length >= resetForm[key2].min
  if(value !== resetForm[key2].value && isInputLengthMeet) {
    resetForm[key1].msg = 'New Password and Confirm Password do not match.'
    return
  }
  if(value === resetForm[key2].value && isInputLengthMeet) {
    resetForm[key2].msg = ''
    resetForm[key1].msg = ''
  }
  validateInput(resetForm, key1)
}
const setPassword = (args) => form.valid = args
const closeModal = () => {
  show.value = false
  emit('close')
}
</script>
<style lang="scss" scoped>
.recaptcha {
  transform:scale(1);
  transform-origin:0 0;
}
</style>