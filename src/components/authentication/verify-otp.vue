<template>
<BaseModal
  :width="$vuetify.display.smAndDown ? '100%' : '45%'"
  v-model="show">
  <template #content>
    <BaseButton
      color="default"
      variant="text"
      icon
      class="close-btn"
      @click="show = false">
      <template #default>
        <v-icon>mdi-close-circle</v-icon>
      </template>
    </BaseButton>
    <v-row class="justify-center text-center my-3">
      <v-col
        cols="12"
        sm="12"
        md="12"
        lg="12">
        <div class="size-28 w-700">{{ $lang('Enter OTP Code') }}</div>
        <div class="mt-1 mb-4">{{ $lang('The one time verification code was sent to your mobile number') }}</div>
        <v-otp-input
          class="otp-input"
          v-model="form.otp"/>
        <v-row class="justify-center">
          <v-col
            cols="12"
            md="10"
            sm="7"
            lg="8">
            <BaseInlineError
              v-model="form.errorMsg"/>
            <BaseButton
              class="py-5"
              color="black"
              block
              :disabled="form.otp.length < 6"
              :loading="form.loading"
              @click="validateOtp">
              <template #default>
                <div class="btn-label w-700">{{ $lang('Verify') }}</div>
              </template>
            </BaseButton>
            <div>
              <BaseInlineError
                class="otp-error"
                v-model="form.resendErrorMsg"/>
              <BaseButton
                class="mt-2"
                block
                variant="outlined"
                color="default"
                :loading="form.otpLoading"
                :disabled="resend.show"
                @click="requestOtp">
                <template #default>
                  <div class="size-16 text-capitalize">{{ $lang('Resend OTP') }}</div>
                </template>
              </BaseButton>
              <div class="mt-3">{{ $lang("Didn't receive a verification code?") }}</div>
              <div
                v-if="resend.show"
                class="my-2">
                {{ $lang('Resend OTP code in') }} <span class="w-700 notranslate">00:{{ resend.counter }}</span>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </template>
</BaseModal>
</template>
<script setup>
import Api from '@/api'
import moment from 'moment'
import { onMounted, reactive, onBeforeMount, computed } from "vue"
import BaseModal from '@/components/reusables/BaseModal.vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import BaseInlineError from '@/components/reusables/BaseInlineError.vue'
import { AccountStore } from '@/stores/account'
import { formStepperSignUp } from './store/stepper'
import { PasswordSignUpStore } from './store/password' 
import { AccountSignUpStore } from './store/account'
import { useRoute, useRouter } from 'vue-router'
const route = useRoute()
const router = useRouter()
const { formAccount } = AccountSignUpStore()
const { formPassword } = PasswordSignUpStore()
const { account } = AccountStore()
const { next } = formStepperSignUp()
const API = new Api()
const props = defineProps({
  modelValue: Boolean
})
const resend = reactive({
  show: false,
  counter: ''
})
const form = reactive({
  loading: false,
  otpLoading: false,
  resendErrorMsg: '',
  otp: '',
  errorMsg: '',
  interval: ''
});
const emit = defineEmits(['update:model-value'])
const show = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val)
})
onBeforeMount(() => {
  if(!formAccount.mobile.value) router.push('/sign-up')
})
onMounted(() => {
  otpResentCountDown()
})
const otpResentCountDown = () => {
  const endDate = formPassword.otpCreated
  const format = "MMMM Do YYYY, h:mm:ss a"
  const expTime = moment(endDate).add(1, 'minute').format(format)
  const timeNow = moment().format(format)
  if(timeNow > expTime || !expTime) return
  resend.show = true
  resend.interval = setInterval(() => {
    const end = moment(endDate).add(1, 'minute')
    const timeLeft = moment(end.diff(moment(), true))
    resend.counter = timeLeft.format("ss")
    if (!parseInt(resend.counter)) {
      resend.counter = ''
      resend.show = false
      clearInterval(resend.interval)
    }
  }, 1000)
}
const requestOtp = async () => {
  form.otpLoading = true
  const { ok, error, data } = await API.call({
    method: 'POST',
    endPoint: 'api/v1/auth/verification-request/mobile',
    data: {
      grec: formPassword.captchaToken.value,
      mobileNumber: `${formAccount.mobile.dialCode} ${route.query.mobile}`,
      projectId: account.projectId
    }
  })
  form.otpLoading = false
  if(!ok) {
    form.resendErrorMsg = error.data.data.description
    return
  }
  formPassword.contactId = data.data.contactId
  formPassword.otpCreated = new Date()
  otpResentCountDown()
}
const validateOtp = async () => {
  form.loading = true
  const { ok, error, data } = await API.call({
    method: "POST",
    endPoint: 'api/v1/auth/verification-confirmation/mobile',
    data: {
      contactId: formPassword.contactId,
      otpCode: form.otp,
    },
  })
  if (!ok) {
    form.loading = false
    const errors = ['Please input the required fields', 'Not found']
    if(errors.includes(error.data.data.description)) {
      form.errorMsg = 'Invalid OTP. Please try again.'
      return
    }
    form.errorMsg = error.data.message
    return
  }
  clearInterval(resend.interval)
  formPassword.verificationCode = data.data.verificationCode
  formPassword.otp = form.otp
  next(3)
  router.push('/business-type')
}
</script>
<style scoped lang="scss">
.close-btn {
  position: absolute;
  right: 0;
  top: 25px;
  margin-right: 10px;
}
.otp-input :deep(input) {
  font-size: 1.5em !important;
}
</style>
