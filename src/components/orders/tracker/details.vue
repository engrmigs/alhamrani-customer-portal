<template>
<v-container
  fluid
  class="bg-dark-blue container mt-n1">
  <v-row v-if="!order.loading && !order.details?._id"
    class="justify-center">
    <v-col
      cols="12"
      sm="12"
      md="6"
      lg="6">
      <v-alert
        color="white"
        class="mt-2"
        density="compact"
        height="30vh"
        variant="tonal">
        <div class="text text-center">{{ $lang('Order ID is invalid.') }}</div>
      </v-alert>
    </v-col>
  </v-row>
  <v-row
    v-else
    class="justify-center mt-12">
    <v-col
      cols="11"
      sm="11"
      md="10"
      lg="10"
      class="bg-white py-7 radius-10">
      <div
        class="px-2 d-flex"
        :class="{'px-8': $vuetify.display.smAndUp }"
        data-aos="fade-up"
        data-aos-duration="2000"
        data-aos-once="true">
        <div class="size-24 w-700">{{ $lang('Order Details') }}</div>
        <BaseStatus
          v-if="order.details?.status"
          class="mt-1 mx-3"
          variant="tonal"
          size="small"
          :color="storefrontStatusColor(order.details.status)">
          <template #default>
            <div class="size-17 w-700">{{ $lang(order.details?.storefrontStatus) }}</div>
          </template>
        </BaseStatus>
      </div>
      <div>
      <BaseLineStepper
        class="mt-6"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-once="true"
        :data="stepper"
        :loading="order.loading"/>
      </div>
      <v-row
        data-aos="fade-up"
        data-aos-duration="2000"
        data-aos-once="true"
        data-aos-delay="500"
        :class="{'px-8': $vuetify.display.smAndUp }"
        class="justify-center mt-8 px-2">
        <v-col
          cols="12"
          sm="12"
          md="12"
          lg="12">
          <div class="size-19 w-700">{{ $lang('Ordered Item(s)') }}</div>
        </v-col>
        <v-col
          v-if="order.loading"
          cols="12"
          sm="7"
          md="7"
          lg="7"
          class="mt-n3 px-2"
          :class="{'px-10': $vuetify.display.smAndUp }">
          <v-skeleton-loader type="paragraph, paragraph" />
        </v-col>
        <v-col
          v-else
          cols="12"
          sm="12"
          md="7"
          lg="7">
          <v-row
            v-for="(item, i) in order.details.productDetails"
            :key="i">
            <v-col
              cols="3"
              sm="2"
              md="3"
              lg="2">
              <v-img
                contain
                :aspect-ration="12/12"
                :src="item.imageUrl" />
            </v-col>
            <v-col
              cols="6"
              sm="7"
              md="6"
              lg="5">
              <div class="size-15 w-700 ellepsis">{{ item.productName }}</div>
              <div class="size-14 ellepsis my-1">{{ item.description?.replace(/(<([^>]+)>)/g, "") }}</div>
              <div class="hidden-lg-and-up">
                <div class="size-15 ellepsis">X{{ item.quantity }}</div>
                <div
                  class="size-15"
                  v-html="currency(item.unitPrice, 'SAR')" />
              </div>
            </v-col>
            <v-col
              cols="8"
              sm="2"
              md="2"
              lg="2"
              class="hidden-md-and-down">
              <div class="size-15 ellepsis">X{{ item.quantity }}</div>
              <div
                class="size-15"
                v-html="currency(item.unitPrice, 'SAR')" />
            </v-col>
            <v-col
              cols="3"
              sm="3"
              md="3"
              lg="3"
              class="text-right">
              <div
                class="size-15 w-700"
                v-html="currency(item?.totalPrice, 'SAR')" />
            </v-col>
          </v-row>
        </v-col>
         <v-col
          cols="12"
          sm="12"
          md="5"
          lg="5"
          :class="{'px-8': $vuetify.display.mdAndUp}"
          data-aos="fade-up"
          data-aos-duration="2000"
          data-aos-once="true"
          data-aos-delay="700">
          <BaseCard
            class="radius-10"
            elevation="2">
            <v-card-item>
              <div class="size-19 w-700 mb-4">{{ $lang('Order Summary') }}</div>
              <BaseKeyValue
                class="my-3"
                :loading="order.loading"
                label="VAT"
                :value="currency(order.details.taxAmount || 0, 'SAR')"/>
              <BaseKeyValue
                class="my-3"
                :loading="order.loading"
                :label="$lang('Shipping Charges')"
                :value="currency(order.details.shippingAmount, 'SAR')"/>
              <BaseKeyValue
                class="my-3"
                :loading="order.loading">
                <template #label>
                  <div class="w-700">{{ $lang('Total') }}</div>
                </template>
                <template #value>
                  <div class="w-700 text-black" v-html="currency(order.details.totalAmount || 0, 'SAR')" />
                </template>
              </BaseKeyValue>
            </v-card-item>
          </BaseCard>
          <BaseCard
            class="radius-10 mt-4"
            elevation="2">
            <v-card-item>
              <BaseKeyValue
                :loading="order.loading"
                :value="order.details.fulfillmentType">
                <template #label>
                  <div class="w-700">{{ $lang('Payment Method') }}</div>
                </template>
              </BaseKeyValue>
            </v-card-item>
          </BaseCard>
        </v-col>
      </v-row>
      <v-row
        data-aos="fade-up"
        data-aos-duration="2000"
        data-aos-once="true"
        class="px-2"
        :class="{'px-8': $vuetify.display.smAndUp }">
        <v-col cols="12">
          <v-divider class="my-6" />
          <div class="size-19 w-700">{{ $lang('Delivery Information') }}</div>
          <div v-if="order.details.serviceType === 'delivery'">
            <div class="d-flex my-3">
              <div class="size-16 width-20 w-700">{{ $lang('Delivery Address') }}</div>
              <div>
                {{ address?.addressLine1 }},
                {{ address?.city }},
                {{ address?.province }},
                {{ address?.country }}
              </div>
            </div>
            <div class="d-flex">
              <div class="size-16 width-20 w-700">{{ $lang('Delivery Date') }}</div>
              <div class="size-16">
                {{ formatDate(order.details.createdAt, 'MMMM D, YYYY') }}
                ({{ formatDate(order.details.createdAt, 'dddd') }})
              </div>
            </div>
          </div>
          <div v-if="order.details.serviceType === 'pickup'">
            <div class="d-flex my-3">
              <div class="size-16 width-20 w-700">{{ $lang('Pickup Address') }}</div>
              <div>{{ order.details.pickupAddress }}</div>
            </div>
          </div>
        </v-col>
      </v-row>
      <Requirements
        class="mt-8"
        data-aos="fade-up"
        data-aos-duration="2000"
        data-aos-once="true"/>
    </v-col>
  </v-row>
</v-container>
</template>
<script setup>
import BaseLineStepper from '@/components/reusables/BaseLineStepper.vue'
import BaseCard from '@/components/reusables/BaseCard.vue'
import BaseStatus from '@/components/reusables/BaseStatus.vue'
import BaseKeyValue from '@/components/reusables/BaseKeyValue.vue'
import Requirements from '../requirements.vue'
import { currency, storefrontStatusColor, formatDate } from '@/utility/helpers'
import { computed, onMounted, reactive } from 'vue'
import Api from '@/api'
import { useRoute } from 'vue-router'
const route = useRoute()
const API = new Api()
const order = reactive({
  loading: false,
  details: {}
})
const address = computed(() => order.details?.shippingDetails)
const stepper = computed(() => {
  const isVerified = order.details.kycVerified
  let statusStepper =  [
    {  name: 'Created', status: 'done', orderStatus: ['created'] },
    {  name: 'Order Placed', status: '', orderStatus: ['order_placed'] },
    {  name: isVerified ? 'Processing' : 'Ongoing KYC', status: '', orderStatus: ['ongoing_kyc', 'processing'] }
  ]
  if(!isVerified) {
    statusStepper.splice(4, 0, {
      name: 'Verified',
      status: '',
      orderStatus: ['verified']
    })
  }
  if(order.details.serviceType === 'pickup') {
    statusStepper.splice(5, 0, {
      name: 'Pick Up',
      status: '',
      orderStatus: ['processed']
    })
    statusStepper.push({ name: 'Picked Up', status: '', orderStatus: ['order_received'] })
  }
  if(order.details.serviceType === 'delivery') {
    statusStepper.push({ name: 'For Delivery', status: '', orderStatus: ['order_prepared', 'processed']})
    statusStepper.push({ name: 'Delivered', status: '', orderStatus: ['order_received'] })
  }
  const positiveStatus = [{  name: 'Order Completed', status: '', orderStatus: ['order_complete'] }]
  positiveStatus.map(item => { statusStepper.push(item) })
  const statusList = order.details.statusLogs?.map(item => item.status)
  statusStepper?.map(item => {
    if(item.name !== 'Created') item.status = statusList?.some(val => item.orderStatus.includes(val)) ? 'done' : ''
  })
  return statusStepper
})
onMounted(() => {
  fetchOrderDetails()
})
const fetchOrderDetails = async () => {
  order.loading = true
  const { ok, data } = await API.call({
    private: true,
    endPoint: `api/v1/my-orders/${route.params.id}`,
    params: {
      withStatusLogs: 1,
      projectId: '6dc984b9668b4b69a49ee2d280eb5d27'
    }
  })
  order.loading = false
  if(!ok) {
    return
  }
  order.details = data.data
}
</script>
<style scoped lang="scss">
.container {
  min-height: 70vh;
  padding-bottom: 50px;
}
.width-20 {
  width: 20%;
}
</style>
