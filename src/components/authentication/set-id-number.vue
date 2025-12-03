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
          <div class="size-36 w-700">
            {{ $lang(account.accountType === 'business' ? `What's your commercial registration number?` : `What's your freelance ID?`) }}
          </div>
          <div class="mt-1 text-grey">{{ $lang('This helps us guide your experience') }}</div>
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="11"
          lg="10"
          class="my-6">
          <LineStepper
            @step-to="resetAccountType"
            :data="stepper?.list" />
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="11"
          lg="10"
          class="mt-4">
          <BaseInput
            v-if="account.accountType === 'business'"
            variant="outlined"
            reg-ex="alpha-num"
            :error-messages="form.crNumber.msg"
            @blur="validateInput(form, 'crNumber')"
            @keyup="validateInput(form, 'crNumber')"
            v-model="form.crNumber.value">
            <template #prepend>
              <img src="/order-form/brief-case.svg" />
            </template>
            <template #label>
              <div>{{ $lang('Commercial Registration Number') }} <span class="text-red">*</span></div>
            </template>
          </BaseInput>
          <BaseInput
            v-if="account.accountType === 'freelance'"
            variant="outlined"
            reg-ex="alpha-num"
            :error-messages="form.freelanceId.msg"
            @blur="validateInput(form, 'freelanceId')"
            @keyup="validateInput(form, 'freelanceId')"
            v-model="form.freelanceId.value">
            <template #prepend>
              <img src="/order-form/brief-case.svg" />
            </template>
            <template #label>
              <div>{{ $lang('Freelance ID') }} <span class="text-red">*</span></div>
            </template>
          </BaseInput>
          <BaseInlineError
            class="mt-n12"
            v-model="submit.errorMsg"/>
          <BaseButton
            block
            color="black"
            class="py-6 mt-2"
            :loading="submit.loading"
            :disabled="isFormValid"
            @click="continueTo">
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
import { computed, onBeforeMount, reactive } from "vue"
import { AccountStore } from '@/stores/account'
import LineStepper from "./line-stepper.vue"
import BaseInput from '@/components/reusables/BaseInput.vue'
import BaseButton from "@/components/reusables/BaseButton.vue"
import BaseInlineError from "@/components/reusables/BaseInlineError.vue"
import { formStepperSignUp } from './store/stepper'
import { useRouter } from 'vue-router'
import { validateInput } from "@/utility/helpers"
import { PasswordSignUpStore } from './store/password' 
import { AccountProfile } from "@/components/account/store/profile"
const { form } = AccountProfile()
const { formPassword } = PasswordSignUpStore()
const { stepper, stepTo, next } = formStepperSignUp()
const router = useRouter()
const { account } = AccountStore()
const API = new Api()
const props = defineProps({
  modelValue: Boolean
})
const submit = reactive({
  loading: false,
  errorMsg: ''
})
const isFormValid = computed(() => {
  return account.accountType === 'business' && !form.crNumber.value
    ? true
    : account.accountType === 'freelance' && !form.freelanceId.value
     ? true
     : false
})
onBeforeMount(() => {
  if(!formPassword.contactId) router.push('/sign-up')
  form.crNumber.required = account.accountType === 'business'
  form.freelanceId.required = account.accountType === 'freelance'
})
const resetAccountType = (args) => {
  stepTo(args)
  if(account.accountType === 'business') {
    form.freelanceId = {
      value: '',
      required: account.accountType === 'freelance',
      loading: false
    }
  }
  if(account.accountType === 'freelance') {
    form.crNumber = {
      value: '',
      required: account.accountType === 'business',
      loading: false
    }
  }
}
const continueTo =  () => {
  next(4)
  router.push('/industry-type')
}
</script>
