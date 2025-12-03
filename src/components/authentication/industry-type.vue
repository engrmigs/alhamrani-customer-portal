<template>
<v-container
  data-aos="fade-up"
  data-aos-duration="1500"
  data-aos-once="true">
  <v-row class="justify-center align-center mt-6">
    <v-col
      cols="12"
      sm="10"
      md="6"
      lg="6">
      <v-row class="justify-center">
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="12"
          class="text-center">
          <div class="size-36 w-700">{{ $lang("What's your industry type?") }}</div>
          <div class="mt-1 text-grey">{{ $lang('This helps us guide your experience') }}</div>
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="11"
          lg="10"
          class="my-6">
          <LineStepper
            @step-to="stepTo"
            :data="stepper?.list" />
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="11"
          lg="10"
          class="mt-4">
          <div class="size-16 mb-1">{{ $lang('Industry Type') }} <span class="text-red">*</span></div>
          <BaseSelect
            :items="options"
            :clearable="false"
            v-model="form.industry.value"
            :placeholder="$lang('Select your industry type')"
            :error-messages="form.industry.msg"
            @update:model-value="validateInput(form, 'industry')"
            @blur="validateInput(form, 'industry')" />
          <BaseInlineError
            class="mt-n12"
            v-model="submit.errorMsg"/>
          <BaseButton
            block
            color="black"
            class="py-6 mt-3"
            :loading="submit.loading"
            :disabled="!form.industry.value"
            @click="registerAccount">
            <template #default>
              <div class="size-16 text-capitalize">{{ $lang('Continue') }}</div>
            </template>
          </BaseButton>
        </v-col>
      </v-row>
    </v-col>
    <Banner />
  </v-row>
</v-container>
</template>
<script setup>
import Api from '@/api'
import Banner from './banner'
import { onBeforeMount, reactive } from "vue"
import { AccountStore } from '@/stores/account'
import LineStepper from "./line-stepper.vue"
import BaseSelect from '@/components/reusables/BaseSelect.vue'
import BaseButton from "@/components/reusables/BaseButton.vue"
import BaseInlineError from "@/components/reusables/BaseInlineError.vue"
import { formStepperSignUp } from './store/stepper'
import { useRouter } from 'vue-router'
import { validateInput } from "@/utility/helpers"
import { PasswordSignUpStore } from './store/password' 
import { AccountSignUpStore } from './store/account'
import { AccountProfile } from "@/components/account/store/profile"
const { form, setAccountProfile } = AccountProfile()
const { formAccount, resetFormAccount } = AccountSignUpStore()
const { formPassword, resetFormPassword } = PasswordSignUpStore()
const { stepper, stepTo, resetStepper } = formStepperSignUp()
const router = useRouter()
const { account } = AccountStore()
const API = new Api()
const props = defineProps({
  modelValue: Boolean
})
const options = [
  'Retail',
  'Supermarket',
  'Insurance',
  'Construction',
  'Automotive',
  'Food and Beverages',
  'Healthcare'
]
const submit = reactive({
  loading: false,
  errorMsg: ''
})
onBeforeMount(() => {
  if(!formPassword.contactId) router.push('/sign-up')
})
const registerAccount = async () => {
  let payload = {
    countryCode: 'SAR',
    crNumber: form.crNumber.value || '',
    freelanceId: form.freelanceId.value || '',
    industryType: form.industry.value,
    businessType: account.accountType,
    contactId: formPassword.contactId,
    otpCode: formPassword.otp,
    firstName: formAccount.firstName.value,
    lastName: formAccount.lastName.value,
    mobileNumber: `${formAccount.mobile.dialCode} ${formAccount.mobile.value}`,
    password: formPassword.password.value,
    verificationCode: formPassword.verificationCode,
    projectId: account.projectId
  }
  submit.loading = true
  const { ok, error } = await API.call({
    method: "POST",
    endPoint: 'api/v1/auth/sign-up',
    data: payload
  })
  formPassword.otpCreated = ''
  if (!ok) {
    data.loading = false
    data.errorMsg = error.data.message
    return
  }
  resetStepper()
  validateLogin()
}
const validateLogin = async () => {
  submit.loading = true
  const { ok, error, data } = await API.call({
    method: 'post',
    endPoint: 'api/v1/auth/login',
    data: {
      mobileNumber: `${formAccount.mobile.dialCode} ${formAccount.mobile.value}`,
      password: formPassword.password.value,
      projectId: account.projectId,
    }
  })
  submit.loading = false
  if(!ok) {
    submit.errorMsg = error.data.data.description
    return
  }
  const profile = data.data
  account.branches = profile.branches
  account.modules = profile.modules
  account.initial = `${profile?.firstName[0]?.toUpperCase()}${profile?.lastName[0]?.toUpperCase()}`
  account.profile = {
    firstName: profile.firstName,
    lastName: profile.lastName,
    email: profile.email,
    mobile: profile.mobileNumber,
    role: profile.roleName,
    roleId: profile.roleId,
    status: profile.status,
  }
  account.projectId = profile.projectId
  account.projectName = profile.projectName
  account.token = profile.token
  account.accountType = profile.businessType
  setAccountProfile(profile)
  resetFormAccount()
  resetFormPassword()
  router.push('/products')
}
</script>
