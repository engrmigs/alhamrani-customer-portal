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
          <div class="size-36 w-700">{{ $lang("What's your business type?") }}</div>
          <div class="my-1 text-grey size-16">{{ $lang('This helps us guide your experience') }}</div>
        </v-col>
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="12"
          class="my-4">
          <LineStepper
            @step-to="stepTo"
            :data="stepper?.list" />
        </v-col>
        <v-col
          v-if="data.loading"
          cols="12"
          sm="12"
          md="11"
          lg="11">
          <v-skeleton-loader type="card" />
        </v-col>
        <v-col
          v-else
          cols="12"
          sm="12"
          md="12"
          lg="11"
          class="mt-3">
          <div
            @click="registerAccount('business')"
            class="d-flex justify-space-between pa-4 align-center border-button">
            <div class="d-flex align-center">
              <img
                class="icon"
                src="/v2/business.png" />
              <div class="ml-3 size-15 w-700">{{ $lang('Business (Unified Number)') }}</div>
            </div>
            <v-icon class="arrow">mdi-arrow-right-thin-circle-outline</v-icon>
          </div>
          <div
            @click="registerAccount('freelance')"
            class="d-flex justify-space-between pa-4 align-center mt-7 border-button">
            <div class="d-flex align-center">
              <img
                class="icon"
                src="/v2/freelance.png" />
              <div class="ml-3 size-15 w-700">{{ $lang('Freelance (Freelancer license)') }}</div>
            </div>
            <v-icon class="arrow">mdi-arrow-right-thin-circle-outline</v-icon>
          </div>
        </v-col>
      </v-row>
    </v-col>
    <Banner />
  </v-row>
</v-container>
</template>
<script setup>
import Banner from './banner'
import LineStepper from "./line-stepper.vue"
import { onBeforeMount, reactive } from "vue"
import { formStepperSignUp } from './store/stepper'
import { AccountStore } from '@/stores/account'
import { useRouter } from 'vue-router'
import { PasswordSignUpStore } from './store/password' 
import { AccountProfile } from "@/components/account/store/profile"
const { form } = AccountProfile()
const { formPassword } = PasswordSignUpStore()
const router = useRouter()
const { account } = AccountStore()
const { stepper, next, stepTo } = formStepperSignUp()
const props = defineProps({
  modelValue: Boolean
})
const data = reactive({
  loading: false,
  errorMsg: ''
})
onBeforeMount(() => {
  if(!formPassword.contactId) router.push('/sign-up')
})
const registerAccount = (args = '') => {
  if(args === 'business') form.freelanceId.value = ''
  if(args === 'freelance') form.crNumber.value = ''
  account.accountType = args
  next(3)
  router.push('/set-id-number')
}
</script>
<style lang="scss" scoped>
.icon {
  width: 32px;
  height: 30px;
  background-color: rgb(var(--v-theme-light-gray));
  padding: 3px;
  border-radius: 50%;
}
.border-button {
  border-radius: 8px;
  cursor: pointer;
  border: 1px solid rgb(var(--v-theme-light-gray));
}
.border-button:hover {
  border: 1px solid rgb(var(--v-theme-primary));
  .arrow {
    color: rgb(var(--v-theme-primary)) !important;
  }
  .icon {
    background-color: rgb(var(--v-theme-light-blue)) !important;
  }
}
</style>