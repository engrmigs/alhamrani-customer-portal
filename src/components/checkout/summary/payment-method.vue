<template>
<v-row>
  <v-col
    cols="12"
    sm="12"
    md="12"
    lg="12">
    <div class="summary-divider mb-8" />
    <div class="size-16 w-700 mb-2">{{ $lang('Payment Method') }}</div>
    <BaseGroupRadioButton
      :inline="false"
      v-model="paymentForm.method.value"
      :options="paymentMethodOptions" />
  </v-col>
  <v-col
    cols="12"
    sm="12"
    md="12"
    lg="12"
    class="mt-n5">
    <BaseCheckbox
      v-model="termsAndCondition.accept.value"
      color="dark-blue">
      <template #default>
        <div
          v-if="lang.code === 'en'"
          class="text-black size-15">
          By clicking Place Order, you are aware of and agree to the user rights 
          in the processing of personal data as outlined in 
        </div>
        <div
          v-if="lang.code === 'ar'"
          class="text-black size-15">
          من خلال النقر على "وضع الطلب"، فإنك تكون على علم بحقوق المستخدم في معالجة البيانات الشخصية وتوافق عليها كما هو موضح في
        </div>
      </template>
    </BaseCheckbox>
    <div
      @click="$router.push('/privacy-policy')"
      class="link size-15">
      {{ $lang('Privacy Policy and Terms of Use.') }}
    </div>
  </v-col>
</v-row>
</template>
<script setup>
import Api from '@/api'
import BaseGroupRadioButton from '@/components/reusables/BaseGroupRadioButton.vue'
import BaseCheckbox from '@/components/reusables/BaseCheckbox.vue';
import { paymentMethodsStore } from '../store/payment-method'
import { onMounted, ref } from 'vue'
import { AccountStore } from '@/stores/account'
import { LangStore } from '@/stores/language.js'
const { paymentForm, termsAndCondition } = paymentMethodsStore()
const { lang } = LangStore()
const { account } = AccountStore()
const API = new Api()
const paymentMethodOptions = ref([])
onMounted(() => {
  fetchPaymentMethods()
})
const fetchPaymentMethods = async () => {
  const { ok, data } = await API.call({
    private: true,
    endPoint: 'api/v1/payment-methods',
    params: {
      sortBy: 'createdAt',
      sortOrder: 'asc'
    }
  })
  if(!ok) return
  paymentMethodOptions.value = data.data.map(item => {
    return {
      id: item._id,
      name: item.name
    }
  })
}
</script>
<style scoped lang="scss">
.link {
  position: relative;
  top: -25px;
  left: 40px;
}
.description {
  font-size: 0.875em;
}
</style>