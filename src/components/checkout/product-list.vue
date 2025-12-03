<template>
  <div>
    <v-row
      v-if="products.loading"
      class="mt-5 justify-center">
      <v-col
        cols="12"
        sm="4"
        md="4"
        lg="4"
        v-for="item in 3"
        :key="item">
        <v-skeleton-loader type="image, paragraph, paragraph" />
      </v-col>
    </v-row>
    <v-row
      v-else
      class="mt-12">
      <v-col
        cols="12"
        md="6"
        sm="6"
        lg="4"
        v-for="(item, i) in products.list"
        :key="i">
        <v-card
          flat
          class="card">
          <v-card-item>
            <v-img
              v-if="item?.medias?.length"
              contain
              :aspect-ratio="16/10"
              :src="item?.medias[0]?.url"  />
            <div class="size-24 w-700 mt-6">{{ item.name }}</div>
            <div class="size-16 my-2 px-2">{{ stringLimit(item.description.replace(/(<([^>]+)>)/g, ""), 70) }}</div>
          </v-card-item>
          <v-card-item>
            <v-row
              :class="{'pt-16': item.cartItem.stocktQty <= 0}"
              class="justify-center">
              <v-col
                cols="12"
                md="12"
                sm="12"
                lg="12"
                class="actions">
                <BaseInlineError
                  v-if="item.cartItem.stocktQty <= 0"
                  v-model="outOfStockError"/>
                <BaseQuantityButton
                  v-if="item.showQtyAdjuster"
                  class="quantity-adjuster"
                  v-model="item.cartItem"
                  :loading-minus="item.loadingMinus"
                  :loading-add="item.loadingAdd"
                  @plus="incrementQuantity(item)"
                  @minus="decrementQuantity(i, item)"/>
                <BaseInlineError v-model="item.errorMsg"/>
                <BaseButton
                  v-if="!item.showQtyAdjuster"
                  :disabled="item.cartItem.stocktQty <= 0"
                  :loading="item.loading"
                  @click="orderNow(item)">
                  <template #default>
                    <div class="size-16 text-capitalize">Order Now</div>
                  </template>
                </BaseButton>
              </v-col>
            </v-row>
          </v-card-item>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>
<script setup>
import Api from '@/api'
import BaseButton from "@/components/reusables/BaseButton.vue"
import BaseQuantityButton from "@/components/reusables/BaseQuantityButton.vue"
import BaseInlineError from '@/components/reusables/BaseInlineError.vue'
import { onMounted, reactive } from "vue"
import { AccountStore } from '@/stores/account'
import { fetchItemCart } from '@/hooks/cart'
import { stringLimit } from '@/utility/static'
const { account } = AccountStore()
const API = new Api()
const props = defineProps({
  modelValue: Boolean
})
const outOfStockError = 'This item is out of stock!'
const products = reactive({
  loading: false,
  list: [],
  cartId: ''
})
const emit = defineEmits(['update:model-value', 'close'])
onMounted(() => {
  fetchProducts()
})
const fetchProducts = async () => {
  products.loading = true
  const { ok, data } = await API.call({
    private: false,
    endPoint: 'api/v1/public/products',
    params: {
      sort_order: "asc",
      sort_by: "name",
      projectId: account.projectId
    }
  })
  products.loading = false
  if(!ok) return
  products.list = data.data.map((item) => {
    return {
      ...item,
      cartItem: {
        quantity: item.minOrder,
        minQuantity: item.minOrder,
        maxQuantity: item.maxOrder,
        stocktQty: 6
      },
      showQtyAdjuster: false,
      errorMsg: '',
      loadingMinus: false,
      loadingAdd: false,
      loading: false,
    }
  })
}
const orderNow = async (args) => {
  args.loading = true
  const isAdded = await addToCart(args)
  if(isAdded.success) args.showQtyAdjuster = true
  else args.errorMsg = isAdded.msg
  args.loading = false
}
const decrementQuantity = async (i, args) => {
  args.loadingMinus = true
  if (args.cartIem?.quantity <= args.cartIem?.minQuantity) return
  await updateCart(args)
  args.loadingMinus = false
}
const incrementQuantity = async (args) => {
  args.loadingAdd = true
  await updateCart(args)
  args.loadingAdd = false
}
const addToCart = async (args) => {
  const { ok, error, data } = await API.call({
    private: true,
    method: 'POST',
    url: '/dynamic/aapi/active-call-csas.json',
    endPoint: 'api/v1/my-cart/items',
    data: {
      productId: args._id,
      quantity: args.cartItem.quantity,
      variantId: ''
    }
  })
  if(!ok) {
    return {
      success: false,
      msg: error.data.message
    }
  }
  fetchItemCart()
  products.cartId = data.data._id
  return { success: true }
}
const updateCart = async (args) => {
  const { ok, error } = await API.call({
    private: true,
    method: 'PUT',
    url: '/dynamic/aapi/active-call-csas.json',
    endPoint: `api/v1/my-cart/items/${products.cartId}`,
    data: {
      productId: args._id,
      quantity: args.cartItem.quantity,
      variantId: ''
    }
  })
  if(!ok) {
    args.errorMsg = error.data.message
    setTimeout(() => {
      args.errorMsg = ''
    }, 3000)
    return false
  }
  fetchItemCart()
  return true
}
</script>
<style lang="scss" scoped>
.card {
  text-align: center;
  padding-bottom: 70px;
  height: 100%;
}
.card:hover {
  background: linear-gradient(white, white) padding-box,
  linear-gradient(to right, darkblue, darkorchid) border-box;
  border-radius: 10px;
  border: 3px solid transparent;
  cursor: pointer;
  transition: .2s ease-in-out;
}
.image {
  aspect-ratio: 12/12;
  width: 80%;
  margin: auto;
}
.actions {
  position: absolute;
  bottom: 0;
  padding: 50px;
}
.quantity-adjuster {
  position: relative;
  top: 10px;
}
</style>