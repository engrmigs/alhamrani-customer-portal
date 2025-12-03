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
    <div v-else>
      <v-row class="mt-3">
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="12"
          class="text-right px-6">
          <BaseButton @click="toggleSort">
            <v-icon size="27px">mdi-filter</v-icon>
          </BaseButton>
        </v-col>
        <Sort
          v-if="sort.show"
          v-model="sort"
          @apply="applyFilter"
          @close="toggleSort"/>
      </v-row>
      <v-row class="align-center">
        <v-col
          cols="12"
          md="12"
          sm="12"
          lg="12"
          class="d-flex align-center justify-center"
          v-if="!products.list?.length">
          <div class="size-15 bg-light-blue py-3 px-12 text-center radius-10">
            <v-icon>mdi-magnify</v-icon>
            No products available.
          </div>
        </v-col>
        <v-col
          cols="12"
          md="6"
          sm="6"
          lg="4"
          v-else
          v-for="(item, i) in products.list"
          :key="i"
          class="px-4">
          <v-card
            elevation="2"
            class="card px-2">
            <v-card-item class="mt-6">
              <v-img
                v-if="item?.medias?.length"
                contain
                :aspect-ratio="16/10"
                :src="item?.medias[0]?.url"  />
              <div class="size-20 w-700 mt-6">
                {{ 
                  lang.code === 'ar' && item.translation?.sa
                  ? item.translation?.sa 
                  : item.name
                }}
               </div>
              <div class="size-16 mt-2 elepsis">
                <div v-if="item.descriptionTranslation?.sa && lang.code === 'ar'">
                  {{ item.descriptionTranslation?.sa }}
                </div>
                <div
                  v-else
                  class="size-16 mt-2 elepsis"
                  v-html="item.description" />
              </div>
            </v-card-item>
            <v-card-actions class="actions px-5 pb-6">
              <BaseButton
                v-if="item.hasVariants"
                color="primary-yellow"
                @click="goToDetails(item)">
                <div class="size-15 w-700">{{ $lang('See Options') }}</div>
              </BaseButton>
              <div v-else>
                <div
                  class="size-19 w-700 mb-2"
                  v-html="currency(item.price, 'SAR')" />
                <BaseButton
                  color="primary-yellow"
                  @click="goToDetails(item)">
                  <v-icon>mdi-cart</v-icon>
                  <div class="size-15 w-700">{{ $lang('Add to Cart') }}</div>
                </BaseButton>
              </div>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </div>
  </div>
</template>
<script setup>
import Api from '@/api'
import BaseButton from '@/components/reusables/BaseButton'
import { onMounted, reactive } from "vue"
import { AccountStore } from '@/stores/account'
import { currency } from '@/utility/helpers'
import Sort from './sort.vue'
import { LangStore } from '@/stores/language.js'
const { account } = AccountStore()
const API = new Api()
const { lang } = LangStore()
const props = defineProps({
  modelValue: Boolean
})
const products = reactive({
  loading: false,
  list: [],
  cartId: '',
  search: '',
})
const sort = reactive({
  show: false,
  sortBy: 'createdAt',
  sortOrder: 'desc',
  categoryIds: []
})
const emit = defineEmits(['update:model-value', 'close'])
onMounted(() => {
  fetchProducts()
})
const applyFilter = () => {
  toggleSort()
  fetchProducts()
}
const fetchProducts = async () => {
  products.loading = true
  products.list = []
  const sorting = sort.sort
  const { ok, data } = await API.call({
    private: true,
    endPoint: 'api/v1/public/products',
    params: {
      sortBy: sorting?.sortBy || sort.sortBy,
      sortOrder: sorting?.sortOrder || sort.sortOrder,
      categoryIds: sort.categoryIds?.id,
      projectId: account.projectId,
      lang: lang.code === 'ar' ? 'sa' : lang.code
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
const goToDetails = (args) => {
  window.location.href = `${document.location.origin}/product/${args._id}`
}
const toggleSort = () => sort.show = !sort.show
</script>
<style lang="scss" scoped>
.card {
  min-height: 70vh;
}
.card:hover {
  border-radius: 7px;
  cursor: pointer;
  transition: .2s ease-in-out;
  background-color: #DBDFFF;
  outline: 2px solid #3C4FF8;
}
.actions {
  width: 100%;
  position: absolute;
  bottom: 0;
}
.search {
  height: 45px;
  position: relative;
  left: 10px;
}
</style>
