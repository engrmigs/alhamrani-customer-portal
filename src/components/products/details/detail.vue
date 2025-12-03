<template>
<v-container class="mt-12">
  <div class="size-15">
    <div class="size-15">
      <span @click="$router.push('/products')" class="pointer">{{ $lang('Product') }}</span>
      → <span class="w-700 text-primary">{{ $lang('Package') }}</span>
      → <span>{{ $lang('Add Ons') }}</span>
    </div>
  </div>
  <v-row class="my-5">
    <v-col
      cols="12"
      md="6"
      sm="12">
      <SwipeImages
        :class="!details.loading ? 'mt-8' : ''"
        :loading="details.loading"
        v-model="images.current"
        :data="images.list"
        @update:model-value="changeImage"/>
    </v-col>
    <v-col
      cols="12"
      md="6"
      sm="12">
      <v-skeleton-loader
        v-if="details.loading"
        variant="text"
        type="card, article" />
      <div v-else>
        <DiscriptionAndOtherDetails
          class="mt-5"
          :description="details.data.description"
          :others="details.data.others">
          <template #product-name>
            <div class="size-22 w-700 elepsis mt-8 text-dark-blue">{{ details.data.name }}</div>
          </template>
        </DiscriptionAndOtherDetails>
        <div class="mt-7">
          <div
            v-if="productPrice"
            class="size-22 w-700 product-price"
            v-html="currency(productPrice, 'SAR')" />
        </div>
        <v-row
          class="mt-5">
          <v-col
            cols="12"
            md="6"
            sm="6"
            class="pa-1"
            v-if="item.hasVariant">
            <Variants
              v-model="order.variant"
              :error-msg="order.variant?.msg"
              @blur="validateVariant"
              :variants="details.data.variants"
              @update:model-value="setProduct" />
          </v-col>
        </v-row>
      </div>
    </v-col>
  </v-row>
  <Packages />
</v-container>
</template>
<script setup>
import Api from '@/api'
import { computed, onBeforeMount, reactive, watch } from 'vue'
import SwipeImages from './swipe-images.vue'
import Variants from './variant-list.vue'
import DiscriptionAndOtherDetails from './description.vue'
import Packages from './package-list.vue'
import { useRoute } from "vue-router"
import { LangStore } from '@/stores/language.js'
import { AccountStore, ScrollStore } from "@/stores/account"
import { currency } from '@/utility/helpers'
const { account } = AccountStore()
const { order } = ScrollStore()
const { lang } = LangStore()
const route = useRoute()
const API = new Api()
const item = reactive({
  loading: false,
  variantId: '',
  variant: '',
  quantity: 0,
  price: '',
  minQuantity: 0,
  maxQuantity: 0,
  stocktQty: 0,
  hasVariant: false,
  name: ''
});
const details = reactive({
  loading: false,
  data: {},
  isVariantChange: false
})
const images = reactive({
  current: 0,
  list: []
})
const productPrice = computed(() => {
  const price = !order.hasVariant && !order.variant?.price ? details.data.price : order.variant?.price
  order.productPrice = price
  return price
})
watch(() => lang.code, () => {
  fethcProductDetails()
})
onBeforeMount(() => {
  fethcProductDetails()
})
const fethcProductDetails = async () => {
  details.loading = true
  const endPoint = account.token
    ? 'api/v1/products'
    : 'api/v1/public/products'
  const { ok, data } = await API.call({
    private: true,
    endPoint: `${endPoint}/${route.params.id}`,
    params: { lang: lang.code === 'ar' ? 'sa' : lang.code }
  })
  details.loading = false
  if(!ok) return
  details.data = data.data
  const product = details.data
  images.list = product.medias
  details.data = product
  item.name = product.name
  item.quantity = product.minOrder
  item.price = product.price
  item.minQuantity = product.minOrder
  item.maxQuantity = product.maxOrder
  item.hasVariant = product.hasVariants
  order.productName = details.data.name
  order.hasVariant = product.hasVariants
  // item.stocktQty = 5
  // item.stocktQty = product.distribution?.length ? product.distribution.reduce((total, item) => total + (item.unallocated || 0), 0) : 0
}
const changeImage = (index, item) => {
  if(!item?.sku) {
    details.isVariantChange = false
    return
  }
}
const setProduct = (args) => {
  item.variantId = args._id;
  item.variant = args.name;
  item.price = args.price;
  item.quantity = args.quantity;
  item.minQuantity = args.minQuantity;
  item.maxQuantity = args.maxQuantity;
  item.stocktQty = args.stockQuantity;
  item.name = args.name;
  details.isVariantChange = true
  images.list?.map((value, i) => {
    if(value._id === args._id) images.current = i
  })
}
const validateVariant = () => {
  if(order.variant.name === 'None') {
    order.variant.msg = 'This field is required.'
  }
}
</script>
<style scoped lang="scss">
.product-price:deep(img) {
  width: 20px !important;
  margin-top: 3px;
}
</style>