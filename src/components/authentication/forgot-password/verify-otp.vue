<template>
<div>
  <BaseModal
    v-model="show"
    transition="dialog-bottom-transition"
    :width="$vuetify.display.smAndDown ? '100%' : '37%'"
    persistent>
    <template #content>
      <BaseButton
        @click="closeModal"
        color="black"
        icon
        class="close-modal-btn mt-n2"
        size="40px"
        variant="text">
        <template #default>
          <v-icon size="25px">mdi-close-circle</v-icon>
        </template>
      </BaseButton>
      <v-row
        data-aos="fade-up"
        data-aos-duration="2000"
        data-aos-once="true"
        class="justify-center text-center mt-n1">
        <v-col cols="12">
          <div class="size-28 w-700">{{ $lang('Enter OTP Code') }}</div>
          <div class="mt-1 mb-4">{{ $lang('The one time verification code was sent to your mobile number') }}</div>
          <v-otp-input v-model="otpForm.otp.value"/>
          <v-row class="justify-center">
            <v-col
              cols="12"
              md="11"
              sm="7"
              lg="8">
              <BaseInlineError
                class="otp-error"
                v-model="form.errorMsg"/>
              <BaseButton
                class="py-5"
                color="black"
                block
                :disabled="otpForm.otp.value.length < 6"
                :loading="form.loading"
                @click="validateOtp">
                <template #default>
                  <div class="btn-label w-700">{{ $lang('Verify') }}</div>
                </template>
              </BaseButton>
              <div>
                <BaseInlineError
                  class="otp-error"
                  v-model="form.otpErrorMsg"/>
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
                <div
                  @click="closeModal"
                  class="my-4 link">
                  {{ $lang('Re-enter Mobile Number') }}
                </div>
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </template>
  </BaseModal>
  <SetPassword
    v-model="showSetPassword"
    @close="show = true"/>
</div>
</template>
<script setup>
import Api from '@/api'
import moment from 'moment'
import { reactive, computed, onMounted, watch, ref } from "vue"
import BaseModal from '@/components/reusables/BaseModal.vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import BaseInlineError from '@/components/reusables/BaseInlineError.vue'
import { AccountStore } from '@/stores/account'
import SetPassword from './set-password.vue'
import { ForgotPasswordStore, OtpStore, resetPasswordForm } from './store'
const { formForgotPassword } = ForgotPasswordStore()
const { otpForm } = OtpStore()
const { resetForm } = resetPasswordForm()
const { account } = AccountStore()
const API = new Api()
const props = defineProps({
  modelValue: Boolean
})
const showSetPassword = ref(false)
const resend = reactive({
  show: false,
  counter: '00',
  interval: ''
})
const form = reactive({
  loading: false,
  otp: '',
  errorMsg: '',
  otpLoading: false,
  otpErrorMsg: ''
});
const emit = defineEmits(['update:model-value', 'close'])
const show = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val)
})
watch(() => show.value, (val) => {
  if(val) otpResentCountDown()
})
onMounted(() => {
  otpResentCountDown()
})
const otpResentCountDown = () => {
  const endDate = otpForm.otpCreated.value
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
const validateOtp = async () => {
  form.loading = true
  const { ok, error, data } = await API.call({
    method: "POST",
    endPoint: 'api/v1/auth/forgot-password/confirm-otp',
    data: {
      contactId: otpForm.contactId.value,
      projectId: account.projectId,
      otpCode: otpForm.otp.value
    },
  })
  form.loading = false
  if (!ok) {
    form.errorMsg = error.data.data.description
    return
  }
  resetForm.forgotPasswordToken.value = data.data.forgotPasswordToken
  resetForm.userId.value = data.data.userId
  showSetPassword.value = true
  show.value = false
  clearInterval(resend.interval)
  resend.show = false
  resend.counter = ''
  otpForm.otpCreated.value = ''
}
const requestOtp = async () => {
  form.otpLoading = true
  const { ok, error, data } = await API.call({
    method: 'POST',
    endPoint: 'api/v1/auth/forgot-password',
    data: {
      mobileNumber: `${formForgotPassword.mobile.dialCode} ${formForgotPassword.mobile.value}`,
      projectId: account.projectId,
    }
  })
  form.otpLoading = false
  if(!ok) {
    form.otpErrorMsg = error.data.data.description
    return
  }
  otpForm.contactId.value = data.data.contactId
  otpForm.otpCreated.value = new Date()
  otpResentCountDown()
}
const closeModal = () => {
  show.value = false
  clearInterval(resend.interval)
  resend.show = false
  resend.counter = ''
  otpForm.otpCreated.value = ''
  emit('close')
}
</script>
