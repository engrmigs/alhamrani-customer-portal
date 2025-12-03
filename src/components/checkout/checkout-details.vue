<template>
<v-container class="container">
  <div class="size-18 w-700 mt-12">
    {{ account.accountType === 'business' ? $lang('Business Owner') : $lang('Freelance') }}
  </div>
  <v-row class="justify-center">
    <v-col
      cols="12"
      sm="12"
      md="6"
      lg="6">
      <BaseLineStepper
        class="my-6"
        :data="stepper?.list" />
      <AccountInformation v-if="stepper.current === 1"/>
      <ShippingInformation v-if="stepper.current === 2"/>
      <Requirements v-if="stepper.current === 3"/>
      <ReviewAndPay v-if="stepper.current === 4"/>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="6"
      lg="6">
      <OrderItems />
    </v-col>
  </v-row>
  <SuccessDialog />
</v-container>
</template>
<script setup>
import BaseLineStepper from '@/components/reusables/BaseLineStepper.vue'
import SuccessDialog from './success-dialog.vue'
import AccountInformation from './account-information'
import ShippingInformation from './shipping-information'
import Requirements from './requirements'
import OrderItems from './order-items'
import ReviewAndPay from './review-and-pay.vue'
import { AccountStore } from '@/stores/account'
import { formStepper } from './store/stepper.js'
import { onBeforeRouteLeave } from 'vue-router'
const { stepper, resetStepper } = formStepper()
const { account } = AccountStore()
onBeforeRouteLeave((to, from, next) => {
  if(to.name !== 'Privacy Policy Version 2') resetStepper()
  next()
})
</script>
<style>
.container {
  min-height: 100vh;
}
</style>