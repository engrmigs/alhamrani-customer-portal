<template>
<v-container>
  <v-row class="mt-8 min-height">
    <v-col
      cols="12"
      md="12"
      lg="12"
      sm="12">
      <div
        class="size-24 w-600"
        data-aos="fade-up"
        data-aos-duration="2000"
        data-aos-once="true">
        {{ $lang('Orders') }}
      </div>
      <BaseTable
        data-aos="fade-up"
        data-aos-duration="2000"
        data-aos-once="true"
        data-aos-delay="400"
        :loading="orders.loading"
        :headers="headers"
        :data="orders.list"
        :actions="actions">
        <template #header-orderNumber>
          <div>{{ $lang('Order Number') }}</div>
        </template>
        <template #header-date>
          <div>{{ $lang('Date') }}</div>
        </template>
        <template #header-totalAmount>
          <div>{{ $lang('Total Amount') }}</div>
        </template>
        <template #header-status>
          <div>{{ $lang('Status') }}</div>
        </template>
        <template #header-actions>
          <div>{{ $lang('Actions') }}</div>
        </template>
        <template #totalAmount="item">
          <div v-html="item.props.totalAmount"></div>
        </template>
        <template #actions="item">
          <BaseButton
            color="#052674"
            @click="$router.push(`/my-orders/${item.props.orderNumber}`)">
            <template #default>
              <div class="size-12 w-700 mr-1 text-capitalize">{{ $lang('View Order') }}</div>
            </template>
          </BaseButton>
        </template>
      </BaseTable>
      <BasePagination
        class="mt-3"
        data-aos="fade-up"
        data-aos-duration="2000"
        data-aos-once="true"
        data-aos-delay="700"
        v-model="paging"
        @update:model-value="paginate"/>
    </v-col>
  </v-row>
</v-container>
</template>
<script setup>
import { onBeforeMount, reactive } from 'vue'
import { currency, formatDate } from '@/utility/helpers'
import BaseButton from '@/components/reusables/BaseButton.vue' 
import BaseTable from '@/components/reusables/BaseTable.vue'
import BasePagination from '@/components/reusables/BasePagination.vue'
import Api from '@/api'
const API = new Api()
const headers = [
  'Order Number',
  'Date',
  'Total Amount',
  'Status',
  'Actions'
]
const actions = [
  { label: 'edit', icon: 'edit' },
  { label: 'delete', icon: 'trash' },
  { label: 'print', icon: 'print' }
]
const paging = reactive({
  value: 1,
  limit: 9,
  total: 0,
  totalPage: 0,
})
const orders = reactive({
  loading: false,
  list: []
})
onBeforeMount(() => {
  fetchOrders()
})
const paginate = () => {
  fetchOrders()
  window.scrollTo({ top: 0 })
}
const fetchOrders = async () => {
  orders.loading = true
  const { ok, data } = await API.call({
    private: true,
    endPoint: 'api/v1/my-orders',
    params: {
      page: paging.value,
      limit: paging.limit
    }
  })
  orders.loading = false
  if(!ok) return
  orders.list = data.data?.map(item => {
    return {
      orderNumber: item.trackingNumber,
      date: formatDate(item.createdAt, 'MMM DD, YYYY'),
      totalAmount: currency(item.totalAmount, 'SAR'),
      status: item.status
    }
  })
  const pagination = data?.meta
  if(!pagination) return
  paging.value = pagination?.currentPage
  paging.total = pagination?.total
  paging.totalPage = pagination?.totalPages || 0
}
</script>
<style scoped>
.min-height {
  min-height: 60vh;
}
.title {
  font-size: 1.375em;
}
.value {
  font-size: 15px;
  font-weight: 600;
}
.price {
  font-size: 17px;
  font-weight: 600;
}
.bordered {
  border-bottom: 1px solid #eaeaea77;
}
.bordered:hover {
  background-color: #ffffff77;
  cursor: pointer;
  border-radius: 5px;
}
.image {
  border-radius: 15px;
}
.btn-label {
  font-size: 0.8em;
}
</style>