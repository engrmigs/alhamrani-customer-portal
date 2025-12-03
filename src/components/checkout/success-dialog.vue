<template>
  <v-dialog
    v-model="success.show"
    :width="$vuetify.display.smAndDown ? '100%%' : '35%'"
    persistent>
    <v-card class="pa-0">
      <v-img
        contain
        src="/order-form/success.png">
        <BaseButton
          class="float-right mt-5 mr-5"
          color="dark-blue"
          size="25px"
          icon
          @click="goTo">
          <template #default>
            <v-icon size="18px">mdi-close</v-icon>
          </template>
        </BaseButton>
      </v-img>
      <div
        class="text-center py-10">
        <div class="size-17 font-weight-bold">{{ $lang('Order Created Successfully') }}</div>
        <div
          :class="{'px-12': $vuetify.display.mdAndUp}"
          class="my-4 text-grey px-5 size-14">
          {{ $lang('You can keep track of the order and the transaction details in order summary page') }}
        </div>
        <BaseButton
          color="black"
          class="mt-5"
          variant="outlined"
          @click="goTo">
          <template #default>
            <div class="text-capitalize w-700 size-14">{{ $lang('Order Details') }}</div>
          </template>
        </BaseButton>
      </div>
    </v-card>
  </v-dialog>
</template>
<script setup>
import BaseButton from '@/components/reusables/BaseButton.vue'
import { formStepper } from './store/stepper'
import { useRouter } from 'vue-router';
const { success } = formStepper()
const router = useRouter()
const goTo = () => {
  router.push(`/my-orders/${success.trackingNumber}`)
  success.show = false
  success.trackingNumber = ''
}
</script>