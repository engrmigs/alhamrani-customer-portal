<template>
<v-container
  fluid
  elevation="2"
  v-if="order.productName && $route.name === 'Products Details Version 2'"
  class="footer py-5 px-4">
  <v-row v-if="$vuetify.display.smAndDown">
    <v-col
      cols="12"
      sm="12"
      md="6"
      lg="6">
      <div class=" text-dark-blue">
        <span class="size-22 w-700">{{ order.productName }}</span>
        <span
          v-if="order.variant?.name !== 'None'"
          class="size-15">
          - {{ order.variant?.name }}
        </span>
      </div>
      <div
        class="size-15"
        v-if="order.item?.name">
        + {{ order.item?.name }}
      </div>
      <div
        class="d-flex"
        v-if="order.addOns?.length">
        <div class="size-15 w-600">+ {{ $lang('Add Ons') }}</div>
        <div class="size-13 w-400">({{`${order.addOns?.map(item => item.name)}`}})</div>
      </div>
      <div
        v-if="order.productName"
        class="d-flex justify-space-between w-700 size-20 my-2">
        <div>{{ $lang('Total') }}</div>
        <div
          class="w-700 size-15"
          v-html="currency(total, 'SAR')" />
      </div>
            <BaseButton
        block
        color="primary"
        :disabled="canContinue"
        :loading="loading"
        @click="addToCart">
        <div class="size-14 w-600">{{ $lang('Proceed to Payment') }}</div>
      </BaseButton>
    </v-col>
  </v-row>
  <div
    v-else
    :class="{'d-flex justify-space-between': $vuetify.display.mdAndUp}">
    <div class="w-700">
      <div class=" text-dark-blue">
        <span class="size-22">{{ order.productName }}</span>
        <span
          v-if="order.variant?.name !== 'None'"
          class="size-17">
          - {{ order.variant?.name }}
        </span>
      </div>
      <div
        class="size-18"
        v-if="order.item?.name">
        + {{ order.item?.name }}
      </div>
      <div
      class="d-flex"
      v-if="order.addOns?.length">
      <div class="ml-1 size-18">+ {{ $lang('Add Ons') }}</div>
      <div class="size-13 ml-1 mt-1 w-400">({{`${order.addOns?.map(item => item.name)}`}})</div>
      </div>
    </div>
    <div
      v-if="order.productName"
      :class="{'mt-3': $vuetify.display.smAndDown}"
      class="d-flex align-center w-700 size-25">
      <div>{{ $lang('Total') }}</div>
      <div
        class="w-700 pricing ml-4"
        v-html="currency(total, 'SAR')" />
      <BaseButton
        class="ml-5"
        color="primary"
        :disabled="canContinue"
        :loading="loading"
        @click="addToCart">
        <div class="size-14 w-600">{{ $lang('Proceed to Payment') }}</div>
      </BaseButton>
    </div>
  </div>
</v-container>
</template>
<script setup>
import Api from '@/api'
import { SnackbarStore } from '@/stores/snackbar'
import { ScrollStore } from "@/stores/account"
import BaseButton from "@/components/reusables/BaseButton.vue"
import { AccountStore } from "@/stores/account"
import { useRouter, useRoute } from 'vue-router'
import { computed, ref } from 'vue'
const { account, cart } = AccountStore()
const { order } = ScrollStore()
const router = useRouter()
const route = useRoute()
const API = new Api()
const { showSnackbar } = SnackbarStore()
const loading = ref(false)
const currency = (amount, currency = 'PHP') => {
  var formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
  })
  if(currency === 'SAR') {
    const value = formatter.format(amount).trim()
    return `
      <div class="d-flex">
        <div>
          <img width='13px' class='sar' src='/icons/sar.svg' />
        </div>
        <div>${value.replace("SAR", "").replace(/\.00$/, '')}</div>
      </div>
    `
  }
}
const total = computed(() => {
  const addOnsTotal = order.addOns.reduce((n, {basePrice}) => n + basePrice, 0)
  return parseFloat(order.item?.price || 0) + addOnsTotal + parseFloat(order.productPrice || 0)
})
const canContinue = computed(() => {
  if(order.hasVariant) {
    if(!order.item.id || !order.variant?._id) return true
  } else {
    if(!order.item.id) return true
  }
})
const addToCart = async () => {
  if(!account.token) {
    router.push('/login')
    return
  }
  loading.value = true
  let payload = {
    productId: route.params.id,
    quantity: 1,
    packageId: order.item?.id,
    addOnsIds: order.addOns.map(item => item._id)
  }
  if(order.variant?._id) Object.assign(payload, { variantId: order.variant?._id })
  const { ok, error } = await API.call({
    private: true,
    method: 'post',
    endPoint: 'api/v1/my-cart/items',
    data: payload
  })
  loading.value = false
  if(!ok) {
    showSnackbar({
      color: 'error',
      msg: error.data.message
    })
    return
  }
  showSnackbar({
    color: 'primary',
    msg: `<b>${order.item?.name}</b> successfully added to your cart`
  })
  order.item = ''
  order.addOns = []
  cart.count = 1
  router.push('/cart')
}
</script>
<style scoped lang="scss">
.footer {
  position: fixed;
  bottom: -10px;
  margin: auto;
  background-color: white;
  box-shadow: 2px -6px 13px -8px rgba(0,0,0,0.41);
  -webkit-box-shadow: 2px -6px 13px -8px rgba(0,0,0,0.41);
  -moz-box-shadow: 2px -6px 13px -8px rgba(0,0,0,0.41);
  z-index: 1;
}
.pricing:deep(img) {
  width: 21px !important;
  margin-top: 5px;
}
</style>