<template>
<v-container
  fluid
  class="bg-light-blue container mt-n1">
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
      class="bg-white py-5 radius-10">
      <div
        class="d-flex justify-space-between"
        :class="{'px-8': $vuetify.display.smAndUp }"
        data-aos="fade-up"
        data-aos-duration="2000"
        data-aos-once="true">
        <div class="d-flex flex-wrap">
          <div class="w-700">
            <div class="size-24">{{ $lang('Order Details') }}</div>
            <div class="size-15 text-primary mt-1">{{ $route.params.id }}</div>
          </div>
          <BaseStatus
            v-if="order.details?.status"
            class="mt-1"
            variant="tonal"
            size="small"
            :color="storefrontStatusColor(order.details.status)">
            <template #default>
              <div class="size-17 w-700">{{ $lang(order.details?.storefrontStatus) }}</div>
            </template>
          </BaseStatus>
        </div>
        <v-menu :close-on-content-click="false">
          <template v-slot:activator="{ props }">
            <v-btn
              v-if="$vuetify.display.smAndDown"
              color="primary"
              v-bind="props"
              variant="text"
              icon="mdi-dots-vertical" />
          </template>
          <v-list width="300px">
            <v-list-item @click="generateFile('loadingDownload')">
              <v-skeleton-loader
                v-if="show?.loadingDownload"
                type="list-item-two-line" />
              <div
                v-else
                class="d-flex align-center">
                <div class="mt-1">
                  <img
                    width="25px"
                    src="/order-form/download.png" />
                </div>
                <div class="size-15 ml-1">{{ $lang('Download') }}</div>
              </div>
            </v-list-item>
            <v-list-item @click="generateFile('loadingPrint')">
              <v-skeleton-loader
                v-if="show?.loadingPrint"
                type="list-item-two-line" />
              <div
                v-else
                class="d-flex align-center">
                <div class="mt-1">
                  <img
                    width="25px"
                    src="/order-form/print.png" />
                </div>
                <div class="size-15 ml-1">{{ $lang('Print') }}</div>
              </div>
            </v-list-item>
            <v-list-item @click="showEmailDialog">
              <div class="d-flex align-center">
                <div class="mt-1">
                  <img
                    width="25px"
                    src="/order-form/email.png" />
                </div>
                <div class="size-15 ml-1">{{ $lang('Email Address') }}</div>
              </div>
            </v-list-item>
            <v-list-item @click="showSmsDialog">
              <div class="d-flex align-center">
                <div class="mt-2">
                  <img
                    width="25px"
                    src="/order-form/chat.png" />
                </div>
                <div class="size-15 ml-1">{{ $lang('Message') }}</div>
              </div>
            </v-list-item>
          </v-list>
        </v-menu>
        <div
          v-if="$vuetify.display.mdAndUp"
          class="mt-n2 d-flex flex-wrap">
          <BaseButton
            variant="text"
            color="dark-blue"
            icon
            :loading="show?.loadingDownload"
            @click="generateFile('loadingDownload')">
            <template #default>
              <img
                width="25px"
                src="/order-form/download.png" />
            </template>
          </BaseButton>
          <BaseButton
            variant="text"
            color="dark-blue"
            icon
            :loading="show?.loadingPrint"
            @click="generateFile('loadingPrint')">
            <template #default>
              <img
                width="25px"
                src="/order-form/print.png" />
            </template>
          </BaseButton>
          <BaseButton
            variant="text"
            color="dark-blue"
            icon
            @click="showEmailDialog">
            <template #default>
              <img
                width="25px"
                src="/order-form/email.png" />
            </template>
          </BaseButton>
          <BaseButton
            variant="text"
            color="dark-blue"
            icon
            @click="showSmsDialog">
            <template #default>
              <img
                width="25px"
                src="/order-form/chat.png" />
            </template>
          </BaseButton>
        </div>
      </div>
      <div>
      <BaseLineStepper
        class="mt-8"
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
        class="justify-center mt-4 px-2">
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
            :key="i"
            class="pr-2">
            <v-col
              cols="2"
              sm="2"
              md="2"
              lg="2">
              <v-img
                contain
                :aspect-ration="12/12"
                :src="item.imageUrl" />
            </v-col>
            <v-col
              cols="7"
              sm="8"
              md="5"
              lg="6">
              <div class="size-15 w-700 ellepsis">{{ item.productName }}</div>
              <!-- <div class="size-15 ellepsis my-1">{{ item.description?.replace(/(<([^>]+)>)/g, "") }}</div> -->
              <!-- <div class="size-16 mt-2 elepsis">
                <div v-if="item.descriptionTranslation?.sa && lang.code === 'ar'">
                  {{ item.descriptionTranslation?.sa }}
                </div>
                <div
                  v-else
                  class="size-16 mt-2 elepsis"
                  v-html="item.description?.replace(/(<([^>]+)>)/g, "")" />
              </div> -->
            </v-col>
            <v-col
              cols="2"
              sm="2"
              md="2"
              lg="2"
              class="hidden-sm-and-down">
              <div class="size-15 ellepsis">x{{ item.quantity }}</div>
            </v-col>
            <v-col
              cols="3"
              sm="2"
              md="3"
              lg="2"
              class="d-flex justify-end">
              <div
                class="size-15 w-700"
                v-html="currency(item?.totalPrice, 'SAR')" />
            </v-col>
            <v-col
              cols="10"
              sm="10"
              md="10"
              lg="10"
              offset="2"
              :class="{'mt-n10': $vuetify.display.mdAndUp}"
              class="mt-n6">
              <div>
                <div class="w-600">{{ $lang('Package') }}</div>
                <div class="d-flex justify-space-between py-1">
                  <div class="size-15">{{ item.package?.name }}</div>
                  <div
                    class="size-15 w-700 float-right"
                    v-html="currency(item.package?.price || 0, 'SAR')"/>
                </div>
              </div>
              <div
                v-if="item.addOns?.length"
                class="mt-2">
                <div class="size-15 w-700">{{ $lang('Add Ons') }}</div>
                <div
                  v-for="(value, key) in item.addOns"
                  :key="key"
                  class="d-flex justify-space-between py-1">
                  <div class="size-15">{{ value.name }}</div>
                  <div
                    class="size-15 w-700 float-right"
                    v-html="currency(value.basePrice, 'SAR')"/>
                </div>
              </div>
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
            elevation="1">
            <v-card-item class="px-0">
              <div class="size-19 w-700 mb-4">{{ $lang('Order Summary') }}</div>
              <!-- <BaseKeyValue
                class="my-2"
                :loading="order.loading"
                :label="$lang('Discount Name')"
                :value="`Test`"/> -->
              <BaseKeyValue
                class="my-2"
                :loading="order.loading"
                :label="$lang('Discount')"
                :value="currency(order.details.discountAmount || 0, 'SAR')"/>
              <BaseKeyValue
                class="my-2"
                :loading="order.loading"
                :label="$lang('Subtotal')"
                :value="currency(order.details.subTotal || 0, 'SAR')"/>
              <BaseKeyValue
                class="my-2"
                :loading="order.loading"
                :label="$lang('VAT')"
                :value="currency(order.details.taxAmount || 0, 'SAR')"/>
              <BaseKeyValue
                class="my-2"
                :loading="order.loading"
                :label="$lang('Shipping Charges')"
                :value="currency(order.details.shippingAmount, 'SAR')"/>
              <BaseKeyValue
                class="my-2"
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
            elevation="1">
            <v-card-item>
              <BaseKeyValue
                :loading="order.loading"
                :value="$lang(order.details.fulfillmentType)">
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
          <v-divider class="mt-10"></v-divider>
          <div class="size-19 w-700 mt-9">{{ $lang('Delivery Information') }}</div>
          <div v-if="order.details.serviceType === 'delivery'">
            <div class="d-flex my-3 flex-wrap">
              <div
                :class="{'width-20': $vuetify.display.mdAndUp}"
                class="size-15 w-700">{{ $lang('Delivery Address') }}:</div>
              <div class="size-15">
                {{ address?.addressLine1 }},
                {{ address?.city }},
                {{ address?.province }},
                {{ address?.country }}
              </div>
            </div>
            <div class="d-flex flex-wrap mb-6">
              <div
                :class="!$vuetify.display.mdAndUp ? 'w-100' : 'width-20'"  
                class="size-15 w-700">
                {{ $lang('Delivery Date') }}:
              </div>
              <div class="size-15">
                {{ formatDate(order.details.createdAt, 'MMMM D, YYYY') }}
                ({{ formatDate(order.details.createdAt, 'dddd') }})
              </div>
            </div>
          </div>
          <div v-if="order.details.serviceType === 'pickup'">
            <div class="d-flex my-3">
              <div class="size-15 width-20 w-700">{{ $lang('Pickup Address') }}:</div>
              <div class="size-15 ml-3">{{ order.details.pickupAddress }}</div>
            </div>
          </div>
        </v-col>
      </v-row>
      <Requirements class="requirements"/>
      <div class="px-2 contract">
        <Contracts />
      </div>
    </v-col>
  </v-row>
  <BasePreviewDocs
    v-if="show.preview"
    :url="show.url"
    :message="show.message"
    @close="closePreview"/>
  <EmailInvoice
    v-if="show?.emailModal"
    @close="showEmailDialog"/>
  <SmsInvoice
    v-if="show?.smsModal"
    @close="showSmsDialog"/>
</v-container>
</template>
<script setup>
import BaseLineStepper from '@/components/reusables/BaseLineStepper.vue'
import BaseCard from '@/components/reusables/BaseCard.vue'
import BaseStatus from '@/components/reusables/BaseStatus.vue'
import BaseKeyValue from '@/components/reusables/BaseKeyValue.vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import BasePreviewDocs from '@/components/reusables/BasePreviewDocs.vue'
import Requirements from './requirements.vue'
import EmailInvoice from './email-invoice.vue'
import SmsInvoice from './sms-invoice.vue'
import Contracts from './contracts.vue'
import {
  currency,
  storefrontStatusColor,
  formatDate,
  downloadFileUrl
} from '@/utility/helpers'
import { computed, onMounted, reactive } from 'vue'
import Api from '@/api'
import { useRoute } from 'vue-router'
const route = useRoute()
const API = new Api()
const order = reactive({
  loading: false,
  details: {}
})
const show = reactive({
  preview: false,
  message: {},
  docs: {}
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
    endPoint: `api/v1/my-orders/${route.params.id}?lang=sa`,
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
  console.log(order.details)
}
const showEmailDialog = () => show.emailModal = !show.emailModal
const showSmsDialog = () => show.smsModal = !show.smsModal
const closePreview = () => show.preview = false
const generateFile = async (args) => {
  show[args] = true
  const { ok, data } = await API.call({
    private: true,
    endPoint: `api/v1/my-orders/${route.params.id}/invoice`
  })
  show[args] = false
  if(!ok) {
    return
  }
  const isPrint = args === 'loadingPrint'
  show.message = {
    title: isPrint ? 'Invoice print successful' : 'Invoice download successful',
    content: isPrint ? 'Invoice was printed successfully!' : '<div>Invoice was downloaded successfully!</div>'
  }
  if(args === 'loadingPrint') {
    show.preview = true
    show.url = data.data.fileUrl
  }
  if(args === 'loadingDownload') downloadFileUrl(data.data.fileUrl, route.params.id, show.message)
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
.requirements :deep(.size-19) {
  margin-top: 40px !important;
}
.contract:deep(.card) {
  padding: 0px 2px !important;
}
</style>
