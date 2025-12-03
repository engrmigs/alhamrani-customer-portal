<template>
  <v-container
    class="h-100"
    :fluid="$vuetify.display.mdAndDown">
    <v-row class="align-center justify-center text-center h-100">
      <v-col v-if="!form.errMsg && form.loading">
        <div class="size-14">{{ $lang('Please wait while validating your order.') }}</div>
        <v-progress-linear
          class="mt-3"
          color="primary"
          height="6"
          indeterminate
          model-value="20" />
      </v-col>
      <v-col
        v-else
        cols="12"
        sm="12"
        md="6"
        lg="6">
        <v-img
          cover
          src="/order-form/success.png" />
        <div class="size-25 w-700 my-10 text-teal">{{ $lang('Paytabs payment successful!') }}</div>
        <div class="size-17 w-700">{{ $lang('Order Created Successfully') }}</div>
        <div class="my-1 text-grey size-14">
          {{ $lang('You can keep track of the order and the transaction details in order summary page') }}
        </div>
        <div>
          <BaseButton
            color="black"
            class="mt-5"
            variant="outlined"
            @click="$router.push(`/my-orders/${$route.query?.trackingNumber || ''}`)">
            <template #default>
              <div class="text-capitalize w-700 size-14">{{ $lang('Order Details') }}</div>
            </template>
          </BaseButton>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>
<script setup>
import API from '@/api'
import { onMounted, reactive } from 'vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import { AccountStore } from '@/stores/account'
import { formStepper } from './store/stepper'
import { useRoute } from 'vue-router'
const route = useRoute()
const { resetStepper } = formStepper()
const { cart } = AccountStore()
const Api = new API()
const form = reactive({
  loading: false,
  errMsg: '',
  trackingNumber: ''
})
onMounted(() => {
  checkCartItems()
})
const checkCartItems = async () => {
  form.loading = true
  const { ok, data } = await Api.call({
    private: true,
    endPoint: 'api/v1/my-cart',
  })
  form.loading = false
  if(!ok) return
  // const { ok, error } = await Api.call({
  //   private: true,
  //   method: 'POST',
  //   endPoint: `api/v1/public/paytabs/${route.query.trackingNumber}`,
  // })
  // if(!ok) {
  //   form.errMsg = error.data.message
  //     ? `${error.data.message.charAt(0).toUpperCase()}${error.data.message.slice(1)}`
  //     : 'Something went wrong'
  //   return
  // }
  cart.count = data.data.numItems
  cart.discountCode = {
    value: '',
    msg: '',
    name: ''
  }
  setTimeout(() => {
    resetStepper()
  }, 500)
}
</script>
