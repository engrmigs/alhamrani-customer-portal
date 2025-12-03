<template>
<BaseCard
  elevation="3 radius-10"
  :style="$vuetify.display.mdAndUp ? styles : ''">
  <div class="d-flex align-center justify-space-between py-1">
    <div class="size-18 w-700">{{ $lang('My Items') }}</div>
    <!-- <BaseButton
      @click="showProducts = true"
      variant="text"
      icon
      color="black">
      <template #default>
        <img width="20px" src="/icons/edit.png" />
      </template>
    </BaseButton> -->
  </div>
  <v-divider
    thickness="1"
    class="my-2" />
  <div
    v-if="!order.loading && !order.items?.length"
    class="size-15 text-center text-grey my-8">
    {{ $lang('Your Cart is Empty.') }}
  </div>
  <v-row
    v-if="order.loading">
    <v-col
      cols="12"
      class="pa-1 mb-5">
      <v-skeleton-loader
        v-for="i in 2"
        :key="i"
        type="paragraph" />
    </v-col>
  </v-row>
  <div
    class="my-4 product-items px-4"
    v-else>
    <v-row
      v-for="(item, i) in order.items"
      :key="i">
      <v-col
        cols="2"
        sm="2"
        md="2"
        lg="2">
        <v-img
          cover
          :src="item.product?.images?.[0]?.thumbUrl" />
      </v-col>
      <v-col
        cols="10"
        sm="10"
        md="10"
        lg="10"
        class="d-flex justify-space-between">
        <div class="px-3">
          <div class="size-15 w-700 elepsis">
            {{
              lang.code === 'ar'
                ? item.product?.translation?.sa
                : lang.code === 'hi'
                  ? item.product?.translation?.hi
                  : item.product?.name
            }}
          </div>
          <div class="size-14 elepsis my-1">{{ item.product?.description?.replace(/(<([^>]+)>)/g, "") }}</div>
        </div>
        <div
          class="size-15 w-700"
          v-html="currency(item?.product?.price, 'SAR')" />
      </v-col>
      <v-col
        cols="10"
        sm="10"
        md="10"
        lg="10"
        offset="2">
        <div class="ml-3 mt-n3">
          <div class="size-15 w-700">{{ $lang('Package') }}</div>
          <div class="d-flex justify-space-between">
            <div class="size-15">
              <div>
                {{
                  lang.code === 'ar'
                    ? item.package?.translation?.name?.sa
                    : lang.code === 'hi'
                      ? item.package?.translation?.name?.hi
                      : item.package?.name
                }}
              </div>
              <div>{{ item.description }}</div>
            </div>
            <div
              class="size-15 w-700"
              v-html="currency(item.package.price || 0, 'SAR')"/>
          </div>
          <div v-if="item.addOns?.length">
            <div class="size-15 w-700 mt-3">{{ $lang('Add Ons') }}</div>
            <div
              v-for="(value, key) in item.addOns"
              :key="key"
              class="d-flex justify-space-between my-1">
              <div class="size-15">{{ value.name }}</div>
              <div
                class="size-15 w-700"
                v-html="currency(value.basePrice, 'SAR')"/>
            </div>
          </div>
        </div>
      </v-col>
      <v-col
        cols="12"
        sm="12"
        md="12"
        lg="12"
        class="px-5">
        <v-divider />
        <BaseKeyValue
          class="mt-4"
          :loading="summary.loading"
          :label="$lang('Discount Name')"
          :value="cart.discountCode.name"/>
        <BaseKeyValue
          class="my-1 mt-1 size-15"
          :loading="summary.loading"
          :label="$lang('Discount')"
          :value="currency(summary.data.discount || 0, 'SAR')"/>
        <BaseKeyValue
          class="my-1 size-15"
          :loading="summary.loading"
          :label="$lang('Subtotal')"
          :value="currency(summary.data.subtotal || 0, 'SAR')"/>
        <BaseKeyValue
          class="my-1 size-15"
          :loading="summary.loading"
          :label="$lang('VAT')"
          :value="currency(summary.data.tax || 0, 'SAR')"/>
        <BaseKeyValue
          class="my-1 size-15"
          :loading="summary.loading"
          :label="$lang('Shipping Charges')"
          :value="currency(0, 'SAR')"/>
        <BaseKeyValue
          class="mt-2 size-15"
          :loading="summary.loading">
          <template #label>
            <div class="w-700">{{ $lang('Total') }}</div>
          </template>
          <template #value>
            <div
              class="size-15 w-700"
              v-html="currency(summary.data.total || 0, 'SAR')" />
          </template>
        </BaseKeyValue>
      </v-col>
    </v-row>
  </div>
  <v-row no-gutters>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12">
      <BaseInlineError
        class="mt-n12"
        v-model="checkout.errorMsg"/>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="px-5">
      <BaseButton
        block
        :color="isFormValid ? 'grey' : 'black'"
        :disabled="isFormValid"
        :loading="checkout.loading"
        @click="placeOrder">
        <div class="w-700 size-16">{{ $lang('Place Order') }}</div>
      </BaseButton>
    </v-col>
  </v-row>
  <Products
    v-model="showProducts"
    :is-cart="true"
    @close="closeProducts"/>
</BaseCard>
</template>
<script setup>
import Api from '@/api'
import BaseCard from '@/components/reusables/BaseCard.vue'
import BaseInlineError from '@/components/reusables/BaseInlineError.vue'
import BaseKeyValue from '@/components/reusables/BaseKeyValue.vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import Products from "./products.vue"
import { LangStore } from '@/stores/language.js'
import { currency, validateInput } from '@/utility/helpers'
import { computed, onMounted, reactive, ref } from 'vue'
import { AccountStore, ScrollStore } from '@/stores/account'
import { AddressStore } from '@/components/account/store/address'
import { AccountProfile } from "@/components/account/store/profile"
import { requirementsStore } from '@/components/account/store/requirements.js'
import { formStepper } from './store/stepper'
import { StoresStore } from './store/stores'
import { paymentMethodsStore } from './store/payment-method'
const { paymentForm, termsAndCondition } = paymentMethodsStore()
const { requirementsForm } = requirementsStore()
const { formAddress } = AddressStore()
const { lang } = LangStore()
const { form } = AccountProfile()
const { formStore } = StoresStore()
const { success, resetStepper, stepper } = formStepper()
const { account, cart } = AccountStore()
const { scroll } = ScrollStore()
const API = new Api()
const emit = defineEmits(['close', 'update:model-value'])
const showProducts = ref(false)
const order = reactive({
  loading: false,
  items: []
})
const checkout = reactive({
  loading: false,
  errorMsg: ''
})
const summary = reactive({
  loading: false,
  data: []
})
const styles = computed(() => {
  let top = ''
  if([1,2,3].includes(stepper.current)) {
    top = scroll.count >= 430
    ?  '-100px'
    : formStore.deliveryOption.value?.id === 'pickup' && scroll.count >= 65
      ? '-95px'
      :'120px'
  }
  if(stepper.current === 4) {
    top = scroll.count >= 400 && scroll.count <= 1000
    ?  '120px'
    : scroll.count >= 2458
      ? '-100px'
      : formStore.deliveryOption.value?.id === 'pickup' && scroll.count >= 1980
        ? '-95px'
        :'120px'
  }
  return {
    top: top,
    position: 'fixed',
    width: '37%',
    'margin-left': '50px',
    '-webkit-transition': '.3s',
}})
const isFormValid = computed(() => {
  const isValid =  !validateInput(form) 
          || !validateInput(requirementsForm.list)
          || !validateInput(paymentForm)
          || !validateInput(termsAndCondition)
          || !order.items?.length
          || stepper.current < 4
  const isDeliveryValid = formStore.deliveryOption.value?.id === 'pickup'
    ? !formStore.store.value?.id ? true : false
    : !validateInput(formAddress)
  return isValid || isDeliveryValid
})
onMounted(() => {
  fetchAllCartItems()
  fetchComputePrice()
})
const fetchAllCartItems = async () => {
  order.loading = true
  const { ok, data } = await API.call({
    private: true,
    endPoint: 'api/v1/my-cart',
  })
  order.loading = false
  if(!ok) {
    return
  }
  order.items = data.data.items?.map(item => {
    return {
      ...item,
      cartItem: {
        quantity: item.quantity,
        minQuantity: item.product?.minOrder,
        maxQuantity: item.product?.maxOrder,
        stocktQty: 6
      },
      errorMsg: '',
      loadingMinus: false,
      loadingAdd: false
    }
  })
}
const fetchComputePrice = async () => {
  summary.loading = true
  const { ok, data, error } = await API.call({
    private: true,
    method: 'POST',
    endPoint: 'api/v1/my-cart/compute-prices',
    data: {
      activeOnly: true,
      discountCode: cart.discountCode.value
    }
  })
  summary.loading = false
  if(!ok) {
    cart.discountCode.msg = error.data.data.discountResult.discountMessage
    summary.data = error.data.data.total
  }
  summary.data = data.data.total
}
const closeProducts = () => {
  showProducts.value = false
  fetchAllCartItems()
  fetchComputePrice()
}
/**
 * Will update the profile info first, then update address if delivery option is selected
 * then finally submit the checkout request
 */
const placeOrder = async() => {
  checkout.loading = true
  const {ok, error } = await API.call({
    private: true,
    method: 'PUT',
    endPoint: 'api/v1/my-info',
    data: {
      firstName: form.firstName.value,
      lastName: form.lastName.value,
      email: form.email.value,
      crNumber: form.crNumber.value,
      businessName: form.businessName.value,
      businessNameTranslation: {
        sa: form.arabicName.value
      },
      industry: form.industry.value,
      nationalId: form.nationalId.value,
      iban: form.iban.value,
      freelanceId: form.freelanceId.value,
      mobileNumber: `${form.mobile.dialCode}-${form.mobile.value}`,
      withOrderUpdate: false
    }
  })
  if(!ok) {
    checkout.errorMsg = error.data.message
    checkout.loading = false
    return
  }
  updateAddress()
}
const updateAddress = async () => {
  const endPoint = !formAddress.id ? '' : `/${formAddress.id}`
  const { ok, error } = await API.call({
    private: true,
    method: formAddress.id ? 'put' : 'post',
    endPoint: `api/v1/my-info/addresses${endPoint}`,
    data: {
      label: formAddress.addressType.value?.id,
      countryCode: formAddress.country.value?.code,
      provinceCode: formAddress.province.value,
      cityCode: formAddress.city.value,
      addressLine1: formAddress.street.value,
      addressLine2: formAddress.nationalAddress.value,
      zipCode: '000'
    }
  })
  if(!ok) {
    checkout.errorMsg = error.data.message
    checkout.loading = false
    return
  }
  submitCheckout()
}
const submitCheckout = async () => {
  const payload = {
    splitOrdersByCategory: false,
    businessName: form.businessName.value,
    businessStyle: form.industry.value,
    firstName: form.firstName.value,
    lastName: form.lastName.value,
    email: form.email.value,
    customerEmail: form.email.value,
    mobileNumber: `${form.mobile.dialCode}-${form.mobile.value}`,
    billedTo: form.email.value,
    fulfillmentType: paymentForm.method.value?.name,
    paymentType: paymentForm.method.value?.name,
    paymentId: paymentForm.method.value?.id,
    serviceType: formStore.deliveryOption.value?.id,
    discountCode: cart.discountCode.value
  }
  if(formStore.deliveryOption.value?.id === 'delivery') {
      Object.assign(payload, {
        shippingDetails: {
          country: formAddress.country.value?.name,
          province: formAddress.province.value,
          city: formAddress.city.value,
          addressLine1: formAddress.street.value,
          addressLine2: formAddress.nationalAddress.value,
          mobileNumber: `${form.mobile.dialCode}-${form.mobile.value}`
      }
    })
  }
  const store = formStore.store.value
  const nationalAddress = `${store?.address}, ${store?.city}, ${store.province}, ${store.country}`
  if(formStore.deliveryOption.value?.id === 'pickup') {
    Object.assign(payload, {
      pickupAddress: nationalAddress,
      shippingDetails: {
        country: store?.country,
        province: store.province || '--',
        city: store.city,
        addressLine1: store.address,
        addressLine2: nationalAddress,
        mobileNumber: `${form.mobile.dialCode} ${form.mobile.value}`
      }
    })
  }
  Object.assign(payload, {
    billingDetails: {
      country: formAddress.country.value?.name || store?.country,
      province: formAddress.province.value || store.province || '--',
      city: formAddress.city.value || store.city,
      addressLine1: formAddress.street.value || store.address,
      addressLine2: formAddress.nationalAddress.value || nationalAddress,
      mobileNumber: `${form.mobile.dialCode} ${form.mobile.value}`
    }
  })
  const { ok, error, data } = await API.call({
    private: true,
    method: 'post',
    endPoint: 'api/v1/my-cart/checkout',
    data: payload
  })
  checkout.loading = false
  if(!ok) {
    const msg = error.data.message
    checkout.errorMsg = msg.charAt(0).toUpperCase() + msg.slice(1)
    return
  }
  if(paymentForm.method.value?.name === 'Paytabs' && data.data.redirectUrl) {
    window.location.href = data.data.redirectUrl
    return
  }
  account.profile.email = form.email.value
  success.show = true
  success.trackingNumber = data.data.trackingNumber
  cart.count = 0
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
<style scoped lang="scss">
.product-items {
  // max-height: 30vh;
  // min-height: 30vh;
  overflow-y: auto;
}
</style>