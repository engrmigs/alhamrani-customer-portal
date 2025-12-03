<template>
<v-container>
  <v-row class="mt-6">
    <Banner
      data-aos="fade-up"
      data-aos-duration="1500"
      data-aos-once="true"/>
    <v-col
      cols="12"
      sm="12"
      md="6"
      lg="6"
      class="wrapper"
      data-aos="fade-up"
      data-aos-duration="1500"
      data-aos-delay="400"
      data-aos-once="true">
      <v-row class="justify-end">
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="11"
          class="text-center">
          <div class="size-28 w-700">{{ $lang('Create Password') }}</div>
          <div class="size-16 text-grey">{{ $lang('Create a password for your account.') }}</div>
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
          class="mt-1">
          <div class="d-flex justify-space-between">
            <div class="size-15">{{ $lang('Password') }} <span class="text-red">*</span></div>
            <BaseButton
              @click="showPassowrd('password')"
              class="mt-n3"
              variant="text"
              color="black"
              :icon="formPassword.password.show ? 'mdi-eye' : 'mdi-eye-off-outline'" />
          </div>
          <BaseInput
            class="mt-n2"
            required
            :label="$lang('Enter new password')"
            :type="formPassword.password.show ? 'text' : 'password'"
            :error-messages="formPassword.password.msg"
            v-model="formPassword.password.value"
            @keyup="isPasswordMatch(formPassword.password.value, 'password', 'confirmPassword')"
            @blur="isPasswordMatch(formPassword.password.value, 'password', 'confirmPassword')"
            :loading="formPassword.password.loading" />
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="11"
          class="mt-n3">
          <div class="d-flex justify-space-between">
            <div class="size-15">{{ $lang('Confirm New Password') }} <span class="text-red">*</span></div>
            <BaseButton
              @click="showPassowrd('confirmPassword')"
              class="mt-n3"
              variant="text"
              color="black"
              :icon="formPassword.confirmPassword.show ? 'mdi-eye' : 'mdi-eye-off-outline'" />
          </div>
          <BaseInput
            class="mt-n2"
            required
            :label="$lang('Retype new password')"
            :type="formPassword.confirmPassword.show ? 'text' : 'password'"
            :error-messages="formPassword.confirmPassword.msg"
            @keyup="isPasswordMatch(formPassword.confirmPassword.value, 'confirmPassword', 'password')"
            @blur="isPasswordMatch(formPassword.confirmPassword.value, 'confirmPassword', 'password')"
            v-model="formPassword.confirmPassword.value"
            :loading="formPassword.confirmPassword.loading" />
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="11"
          class="mt-n3">
          <BasePasswordStrength
            :cols="12"
            :password="formPassword.password"
            @is-valid="setPassword"/>
          <BaseCheckbox
            v-model="formPassword.acceptTerms.value"
            color="dark-blue">
            <template #default>
              <div class="text-black size-15">
                {{ $lang('By ticking the box, you agree to our') }}
                <span
                  @click.stop="showTermsCondition = true"
                  class="link size-15">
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
          lg="11"
          class="text-center mt-n3">
          <Recaptcha
            class="mt-n5 mb-4 recaptcha"
            :sitekey="recaptchaKey"
            size="normal" 
            theme="light"
            hl="en"
            @verify="recaptchaVerified"
            @expire="recaptchaExpired"
            :load-recaptcha-script="true"
            ref="recaptcha" />
          <BaseInlineError v-model="form.errorMsg"/>
          <BaseButton
            block
            color="black"
            class="py-6"
            :loading="form.loading"
            :disabled="isFormValid || !form.valid"
            @click="validatePassword">
            <template #default>
              <div class="size-16 text-capitalize">{{ $lang('Continue') }}</div>
            </template>
          </BaseButton>
        </v-col>
      </v-row>
    </v-col>
  </v-row>
  <VerifyOtp v-model="showOtp" />
  <PrivacyPolicy v-model="showTermsCondition" />
</v-container>
</template>
<script setup>
import Api from '@/api'
import Recaptcha from 'vue3-recaptcha2'
import LineStepper from "./line-stepper.vue"
import BaseInput from '@/components/reusables/BaseInput.vue'
import BasePasswordStrength from '@/components/reusables/BasePasswordStrength.vue'
import BaseButton from "@/components/reusables/BaseButton.vue"
import BaseCheckbox from "@/components/reusables/BaseCheckbox.vue"
import BaseInlineError from "@/components/reusables/BaseInlineError.vue"
import Banner from './banner'
import { formStepperSignUp } from './store/stepper'
import { validateInput } from "@/utility/helpers"
import { AccountStore } from '@/stores/account'
import { computed, ref, onBeforeMount, reactive } from "vue"
import { PasswordSignUpStore } from './store/password'
import { AccountSignUpStore } from './store/account'
import { useRouter } from 'vue-router'
import PrivacyPolicy from '@/components/privacy-policy/modal-policy.vue'
import VerifyOtp from './verify-otp.vue'
const router = useRouter()
const { formAccount } = AccountSignUpStore()
const { stepper, stepTo } = formStepperSignUp()
const { formPassword } = PasswordSignUpStore()
const { account } = AccountStore()
const API = new Api()
const emit = defineEmits(['success'])
const showOtp = ref(false)
const showTermsCondition = ref(false)
const form = reactive({
  valid: false,
  loading: false,
  errorMsg: ''
})
const recaptcha = ref(null)
const recaptchaKey = computed(() => import.meta.env.VITE_RECAPTCHA_KEY)
const isFormValid = computed(() => {
  let hasError = false
  Object.keys(formPassword).map(i => {
    const value = formPassword[i]
    if(value?.msg) hasError = true
    else if (!value?.value && value?.required) hasError = true
  })
  return hasError
})
onBeforeMount(() => {
  if(!formAccount.mobile.value) router.push('/sign-up')
  formPassword.captchaToken = {
    value: '',
    required: true
  }
})
const showPassowrd = (args) => formPassword[args].show = !formPassword[args].show
const validatePassword = async () => {
  form.loading = true
  const mobile = formAccount.mobile.value
    ? `${formAccount.mobile.dialCode} ${formAccount.mobile.value}`
    : ''
  const { ok, error, data } = await API.call({
    method: 'POST',
    endPoint: 'api/v1/auth/verification-request/mobile',
    data: {
      grec: formPassword.captchaToken.value,
      mobileNumber: mobile,
      projectId: account.projectId
    }
  })
  form.loading = false
  if(!ok) {
    form.errorMsg = error.data.data.description
    return
  }
  recaptchaExpired()
  formPassword.contactId = data.data.contactId
  formPassword.otpCreated = new Date()
  showOtp.value = true
}
const recaptchaVerified = (args) => {
  formPassword.captchaToken.value = args
}
const recaptchaExpired = () => recaptcha.value.reset()
const isPasswordMatch = (value, key1 = '', key2 = '') => {
  const isInputLengthMeet = value.length >= formPassword[key1].min && formPassword[key2].value.length >= formPassword[key2].min
  if(value !== formPassword[key2].value && isInputLengthMeet) {
    formPassword[key1].msg = 'New Password and Confirm Password do not match.'
    return
  }
  if(value === formPassword[key2].value && isInputLengthMeet) {
    formPassword[key2].msg = ''
    formPassword[key1].msg = ''
  }
  validateInput(formPassword, key1)
}
const setPassword = (args) => form.valid = args
</script>
<style lang="scss" scoped>
.mobile-code :deep(.v-field) {
  padding: 5px 0px;
}
.recaptcha {
  transform:scale(1);
  transform-origin:0 0;
}
</style>