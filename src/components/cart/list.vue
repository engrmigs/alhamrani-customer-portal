<template>
<v-container
  :fluid="$vuetify.display.mdAndDown"
  class="my-8 container">
  <v-row v-if="lang.code === 'ar'">
    <v-col
      cols="12"
      sm="12"
      md="5"
      lg="5"
      :class="{'pl-12': $vuetify.display.mdAndUp}">
      <BaseCard
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-once="true"
        data-aos-delay="200"
        class="radius-10">
        <v-card-item>
          <div class="size-18 w-700 mb-4 text-right">{{ $lang('Order Summary') }}</div>
          <div v-if="summary.availableDiscounts > 0">
            <div class="size-15 mb-1">{{ $lang('Discount Code') }}</div>
            <v-row>
              <v-col
                cols="9"
                sm="9"
                md="9"
                lg="9">
                <BaseInput
                  :placeholder="$lang('Input Discount Code')"
                  reg-ex="alpha-num"
                  v-model="cart.discountCode.value"
                  @update:model-value="resetDiscount" />
                <div
                  v-if="cart.discountCode.msg && cart.discountCode.value"
                  class="mt-n5 mb-4 size-14 text-error">
                  {{ cart.discountCode.msg }}
                </div>
                <div
                  v-if="cart.discountCode.name"
                  class="mt-n4 mb-4 size-14 text-grey">
                  {{ $lang('Discount Name') }}: {{ cart.discountCode.name }}
                </div>
              </v-col>
              <v-col
                cols="3"
                sm="3"
                md="3"
                lg="3">
                <BaseButton
                  height="46px"
                  color="black"
                  :loading="summary.discountLoading"
                  :disabled="!cart.discountCode.value"
                  @click="fetchComputePrice">
                  <template #default>
                    <div class="text-white size-14 w-700">{{ $lang('Apply') }}</div>
                  </template>
                </BaseButton>
              </v-col>
            </v-row>
          </div>
          <KeyValue
            class="my-2"
            :loading="summary.loading"
            :label="$lang('Order Discount')"
            :value="currency(summary.data.discount || 0, 'SAR')"/>
          <KeyValue
            class="my-2"
            :loading="summary.loading"
            :label="$lang('Subtotal')"
            :value="currency(summary.data.subtotal || 0, 'SAR')"/>
          <KeyValue
            class="my-2"
            :loading="summary.loading"
            :label="$lang('VAT')"
            :value="currency(summary.data.tax || 0, 'SAR')"/>
          <KeyValue
            class="my-2"
            :loading="summary.loading"
            :label="$lang('Shipping Charges')"
            :value="currency(0, 'SAR')"/>
          <KeyValue
            class="my-2"
            :loading="summary.loading">
            <template #label>
              <div class="w-700">{{ $lang('Total') }}</div>
            </template>
            <template #value>
              <div
                class="w-700"
                v-html="currency(summary.data.total || 0, 'SAR')" />
            </template>
          </KeyValue>
        </v-card-item>
        <v-card-actions>
          <BaseButton
            block
            height="45px"
            color="black"
            :disabled="!order.items?.length"
            @click="router.push('/checkout')">
            <template #default>
              <div class="text-white size-16">{{ $lang('Checkout') }}</div>
            </template>
          </BaseButton>
        </v-card-actions>
      </BaseCard>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="7"
      lg="7">
      <BaseCard
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-once="true"
        data-aos-delay="200"
        class="radius-10 py-2 text-right">
        <div
          class="size-22 w-700 mb-7"
          data-aos="fade-up"
          data-aos-duration="500"
          data-aos-once="true">
          {{ $lang('Shopping Cart') }} {{ `(${order.items?.length || 0})` }}
        </div>
        <div
          v-if="!order.loading && !order.items?.length"
          class="size-17 text-grey">
          {{ $lang('Your Cart is Empty.') }}
        </div>
        <div
          v-if="order.loading"
          class="mt-n3 ml-n5">
          <v-skeleton-loader
            v-for="i in 2"
            :key="i"
            type="sentences, paragraph" />
        </div>
        <v-row
          v-else
          v-for="(item, i) in order.items"
          :key="i"
          data-aos="fade-up"
          data-aos-duration="2000"
          data-aos-once="true"
          :data-aos-delay="300 * i + 200">
          <v-col
            cols="12"
            sm="12"
            md="12"
            lg="12"
            class="d-flex">
            <div class="ellepsis ml-3">
              <div class="size-15 ellepsis w-700">
                {{ item.product?.translation?.sa || item.product?.name}}
              </div>
              <div>{{ variantName(item.product?.variants) }}</div>
              <div class="size-15 ellepsis my-1">{{ item.descriptionTranslation?.sa }}</div>
              <div class="d-flex justify-space-between align-center mt-2">
                <BaseButton
                  size="small"
                  variant="tonal"
                  color="error"
                  @click="deleteItem(item)">
                  <v-icon>mdi-delete</v-icon>
                </BaseButton>
                <div
                  class="size-15 w-700 mt-2"
                  v-html="currency(item?.product?.price || 0, 'SAR')" />
              </div>
            </div>
            <div class="px-4">
              <v-img
                width="60px"
                :src="item.product?.images?.[0]?.thumbUrl"/>
            </div>
          </v-col>
          <v-col
            cols="11"
            sm="11"
            md="11"
            lg="11">
            <div class="d-flex align-center justify-space-between">
              <div>
                <div
                  class="size-15 w-700 mt-5"
                  v-html="currency(item.package?.price || 0, 'SAR')" />
              </div>
              <div>
                <div class="size-15 w-700">{{ $lang('Package') }}:</div>
                <div class="size-15 ellepsis mt-1">
                  {{ item.package?.translation?.name?.sa }}
                </div>
              </div>
            </div>
          </v-col>
          <v-col
            cols="11"
            sm="11"
            md="11"
            lg="11"
            v-if="item.addOns?.length">
            <div>
              <div class="size-15 w-600">{{ $lang('Add Ons') }}</div>
              <div
                v-for="(addOns, key) in item.addOns"
                :key="key"
                class="d-flex justify-space-between my-1">
                <div
                  class="size-15 w-700"
                  v-html="currency(addOns.price || 0, 'SAR')" />
                <div class="size-15">{{ addOns.name }}</div>
            </div>
            </div>
          </v-col>
        </v-row>
      </BaseCard>
    </v-col>
  </v-row>
  <v-row v-else>
    <v-col
      cols="12"
      sm="12"
      md="7"
      lg="7">
      <BaseCard
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-once="true"
        data-aos-delay="200"
        class="radius-10 py-3">
        <div
          class="size-22 w-700 mb-7"
          data-aos="fade-up"
          data-aos-duration="500"
          data-aos-once="true">
          {{ $lang('Shopping Cart') }} {{ `(${order.items?.length || 0})` }}
        </div>
        <div
          v-if="!order.loading && !order.items?.length"
          class="size-17 text-grey">
          {{ $lang('Your Cart is Empty.') }}
        </div>
        <div
          v-if="order.loading"
          class="mt-n3 ml-n5">
          <v-skeleton-loader
            v-for="i in 2"
            :key="i"
            type="sentences, paragraph" />
        </div>
        <v-row
          v-else
          v-for="(item, i) in order.items"
          :key="i"
          data-aos="fade-up"
          data-aos-duration="2000"
          data-aos-once="true"
          :data-aos-delay="300 * i + 200"
          class="align-center">
          <v-col
            cols="9"
            sm="9"
            md="9"
            lg="9"
            class="d-flex">
            <div>
              <v-img
                width="60px"
                :src="item.product?.images?.[0]?.thumbUrl" />
            </div>
            <div class="ellepsis ml-3">
              <div class="size-15 ellepsis w-700">{{ item.product?.name }}</div>
              <div>{{ variantName(item.product?.variants) }}</div>
              <div class="size-15 ellepsis my-1">{{ item.product?.description?.replace(/(<([^>]+)>)/g, "") }}</div>
            </div>
          </v-col>
          <v-col
            cols="1"
            sm="1"
            md="1"
            lg="1"
            class="text-right">
            <div class="size-14">x{{ item.quantity }}</div>
          </v-col>
          <v-col
            cols="2"
            sm="2"
            md="2"
            lg="2"
            class="d-flex justify-end align-center">
            <div class="text-right">
              <BaseButton
                size="small"
                variant="tonal"
                color="error"
                @click="deleteItem(item)">
                <v-icon>mdi-delete</v-icon>
              </BaseButton>
              <div
                class="size-15 w-700 mt-2"
                v-html="currency(item?.product?.price || 0, 'SAR')" />
            </div>
          </v-col>
          <v-col
            cols="11"
            sm="11"
            md="11"
            lg="11"
            offset="1">
            <div class="d-flex align-center justify-space-between ml-3">
              <div>
                <div class="size-15 w-700">{{ $lang('Package') }}:</div>
                <div class="size-15 ellepsis mt-1">{{ item.package?.name }}</div>
              </div>
              <div>
                <div
                  class="size-15 w-700 mt-5"
                  v-html="currency(item.package?.price || 0, 'SAR')" />
              </div>
            </div>
          </v-col>
          <v-col
            cols="11"
            sm="11"
            md="11"
            lg="11"
            offset="1"
            v-if="item.addOns?.length">
            <div class="ml-3">
              <div class="size-15 w-600">{{ $lang('Add Ons') }}</div>
              <div
                v-for="(addOns, key) in item.addOns"
                :key="key"
                class="d-flex justify-space-between my-1">
                <div class="size-15">{{ addOns.name }}</div>
                <div
                  class="size-15 w-700"
                  v-html="currency(addOns.price || 0, 'SAR')" />
            </div>
            </div>
          </v-col>
        </v-row>
      </BaseCard>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="5"
      lg="5"
      :class="{'pl-12': $vuetify.display.mdAndUp}">
      <BaseCard
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-once="true"
        data-aos-delay="200"
        class="radius-10">
        <v-card-item>
          <div class="size-18 w-700 mb-2">{{ $lang('Order Summary') }}</div>
          <div v-if="summary.availableDiscounts > 0">
            <div class="size-15 mb-1">{{ $lang('Discount Code') }}</div>
            <v-row>
              <v-col
                cols="8"
                sm="8"
                md="8"
                lg="8">
                <BaseInput
                  placeholder="Input Discount Code"
                  reg-ex="alpha-num"
                  v-model="cart.discountCode.value"
                  @update:model-value="resetDiscount" />
                <div
                  v-if="cart.discountCode.msg && cart.discountCode.value"
                  class="mt-n5 mb-4 size-14 text-error">
                  {{ cart.discountCode.msg }}
                </div>
                <div
                  v-if="cart.discountCode.name"
                  class="mt-n4 mb-4 size-14 text-grey">
                  Discount Name: {{ cart.discountCode.name }}
                </div>
              </v-col>
              <v-col
                cols="4"
                sm="4"
                md="4"
                lg="4">
                <BaseButton
                  block
                  height="47px"
                  color="black"
                  :loading="summary.discountLoading"
                  :disabled="!cart.discountCode.value"
                  @click="fetchComputePrice">
                  <template #default>
                    <div class="text-white size-15 w-700">{{ $lang('Apply') }}</div>
                  </template>
                </BaseButton>
              </v-col>
            </v-row>
          </div>
          <!-- <BaseKeyValue
            class="my-2"
            :loading="summary.loading"
            :label="$lang('Discount Name')"
            :value="cart.discountCode.name"/> -->
          <BaseKeyValue
            class="my-2"
            :loading="summary.loading"
            :label="$lang('Discount')"
            :value="currency(summary.data.discount || 0, 'SAR')"/>
          <BaseKeyValue
            class="mb-2"
            :loading="summary.loading"
            :label="$lang('Subtotal')"
            :value="currency(summary.data.subtotal || 0, 'SAR')"/>
          <BaseKeyValue
            class="my-2"
            :loading="summary.loading"
            :label="$lang('VAT')"
            :value="currency(summary.data.tax || 0, 'SAR')"/>
          <BaseKeyValue
            class="my-2"
            :loading="summary.loading"
            :label="$lang('Shipping Charges')"
            :value="currency(0, 'SAR')"/>
          <BaseKeyValue
            class="my-2"
            :loading="summary.loading">
            <template #label>
              <div class="w-700">{{ $lang('Total') }}</div>
            </template>
            <template #value>
              <div
                class="w-700"
                v-html="currency(summary.data.total || 0, 'SAR')" />
            </template>
          </BaseKeyValue>
        </v-card-item>
        <v-card-actions>
          <BaseButton
            block
            height="45px"
            color="black"
            :disabled="!order.items?.length"
            @click="router.push('/checkout')">
            <template #default>
              <div class="text-white size-16">{{ $lang('Checkout') }}</div>
            </template>
          </BaseButton>
        </v-card-actions>
      </BaseCard>
    </v-col>
  </v-row>
</v-container>
</template>
<script setup>
import Api from '@/api'
import KeyValue from './key-value.vue'
import BaseKeyValue from '@/components/reusables/BaseKeyValue.vue'
import BaseCard from '@/components/reusables/BaseCard.vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import BaseInput from '@/components/reusables/BaseInput.vue'
import { currency } from '@/utility/helpers'
import { SnackbarStore } from '@/stores/snackbar'
import { onBeforeMount, reactive, watch } from 'vue'
import { LangStore } from '@/stores/language.js'
import { DialogStore } from '@/stores/dialog.js'
import { useRouter } from 'vue-router'
import { AccountStore } from '@/stores/account.js'
const { cart } = AccountStore()
const { setModalConfirm, closeDialog } = DialogStore()
const { showSnackbar } = SnackbarStore()
const API = new Api()
const router = useRouter()
const { lang } = LangStore()
const emit = defineEmits(['close'])
const props = defineProps({
  refresh: Boolean
})
const order = reactive({
  loading: false,
  items: []
})
const summary = reactive({
  loading: false,
  data: [],
  isAutomaticDiscount: false,
  availableDiscounts: 0,
  discountLoading: false
})
watch(() => props.refresh, (val) => {
  if(val) {
    fetchAllCartItems()
    fetchComputePrice()
  }
})
onBeforeMount(() => {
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
  if(!ok) return
  cart.count = data.data.numItems
  order.items = data.data.items?.map(item => {
    let variantName = []
    if(item.product?.hasVariants) {
      const variant = item?.variant?.details
      Object.keys(variant).map(i => {
        variantName.push(variant[i])
      })
    }
    return {
      ...item,
      variantName: variantName.toString(),
      cartItem: {
        quantity: item.quantity,
        minQuantity: item.product?.minOrder,
        maxQuantity: item.product?.maxOrder,
        stocktQty: 6
      },
      errorMsg: '',
      loadingMinus: false,
      loadingAdd: false,
      loading: false,
    }
  })
}
const resetDiscount = (args = '') => {
  if(!args) fetchComputePrice()
}
const fetchComputePrice = async () => {
  summary.discountLoading = true
  const { ok, data, error } = await API.call({
    private: true,
    method: 'POST',
    endPoint: 'api/v1/my-cart/compute-prices',
    data: {
      activeOnly: true,
      discountCode: cart.discountCode.value
    }
  })
  summary.discountLoading = false
  if(!ok) {
    cart.discountCode.msg = 'Discount code is invalid.' // error.data.data.discountResult.discountMessage
    cart.discountCode.name = ''
    summary.data = error.data.data.total
    return
  }
  const details = data.data
  cart.discountCode.msg = ''
  cart.discountCode.name = details.discountResult?.discountName || ''
  summary.data = details.total
  summary.isAutomaticDiscount = details.automaticDiscounts
  summary.availableDiscounts = details.availableDiscounts
}
const deleteItem = async (args) => {
  const confirm = await setModalConfirm({
    type: 'primary',
    title: 'Confirm',
    content: `<div>Are you sure you want to delete <b>${args.product?.name}</b>?</div>`
  })
  if(!confirm) return
  closeDialog()
  args.loading = true
  const { ok, error } = await API.call({
    private: true,
    method: 'DELETE',
    endPoint: `api/v1/my-cart/items/${args._id}`,
    data: {
      productId: args.productId,
      quantity: args.quantity,
      variantId: ''
    }
  })
  args.loading = false
  if(!ok) {
    showSnackbar({
      color: 'error',
      msg: error.data.message
    })
    return
  }
  order.items = []
  cart.count = 0
  fetchComputePrice()
  showSnackbar({ color: 'primary', msg: `${args.product?.name} successfully deleted from your cart!` })
}
const variantName = (variants) => {
  let name = []
  variants?.map(item => {
    Object.keys(item.details).map(i => {
      name.push(item.details[i])
    })
  })
  return name.toString()
}
</script>
<style scoped lang="scss">
.container {
  min-height: 60vh;
}
.card {
  height: 79vh;
  overflow-y: auto;
}
.close-btn {
  position: fixed;
  right: 2%;
  top: 2%;
}
.fixed {
  position: fixed;
  width: 36%;
  top: 19%;
  margin: auto;
}
</style>
