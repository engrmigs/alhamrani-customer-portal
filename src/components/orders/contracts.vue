<template>
<v-card
  v-if="form.data.length"
  data-aos="fade-up"
  data-aos-duration="2000"
  class="mt-6 px-4">
  <div :class="{'px-9': $vuetify.display.smAndUp}">
    <div class="size-19 w-700 mt-5">{{ $lang('Partnership Contract') }}</div>
    <div
      v-if="!form.data.length && !form.loading"
      class="size-14 text-grey mt-2 mb-5">
      No contract available.
    </div>
  </div>
  <div
    v-if="form.loading"
    class="d-flex w-100 px-4">
    <div class="w-50">
      <v-skeleton-loader type="list-item-two-line" />
    </div>
    <div class="w-50">
      <v-skeleton-loader type="list-item-two-line" />
    </div>
  </div>
  <v-row
    v-else
    v-for="(item, index) in form.data"
    :key="index">
    <v-col
      cols="12"
      sm="6"
      md="6"
      lg="6"
      :class="{'px-12': $vuetify.display.smAndUp}">
      <div class="d-flex">
        <div class="size-15 w-600 mb-2 mt-1">{{ $lang('Contract') }}</div>
      </div>
      <div
        class="pdf d-flex align-center px-6 pointer py-3"
        @click="form.showContract = true">
        <PreviewContractSigning
          v-if="form.showContract"
          @close="form.showContract = false"
          :contract-id="item.id" />
        <img
          width="20px"
          class="mt-1"
          src="/icons/picture.png">
        <div class="ml-3">
          <div class="size-15 elepsis">{{ $lang('Customer Contract') }}</div>
          <!-- <div class="text-grey size-14">Size: 500kb</div> -->
        </div>
      </div>
      <!-- <div class="mb-5 mt-1">
        <v-chip
          label
          :class="`text-${getDocumentStatus(item?.status).color}`"
          size="small">
          <v-icon>{{ `mdi-${getDocumentStatus(item?.status).status}` }}</v-icon>
          <span class="ml-1 size-18 text-capitalize">{{ item.status?.replace('_',' ').toLowerCase()  }}</span>
        </v-chip>
      </div> -->
    </v-col>
    <v-col
      cols="12"
      sm="6"
      md="6"
      lg="6"
      :class="{'px-12': $vuetify.display.smAndUp}">
      <div class="size-15 w-600">Order Number</div>
      <BaseInput
        class="mt-2 tracking-number"
        variant="outlined"
        label="Order Number"
        v-model="item.orderNumber"
        :disabled="true" />
    </v-col>
  </v-row>
</v-card>
</template>
<script setup>
import { onBeforeMount, reactive } from 'vue'
import BaseInput from '@/components/reusables/BaseInput.vue'
import PreviewContractSigning from './contract-signing/preview.vue'
import Api from '@/api'
const API = new Api()
const emit = defineEmits(['update:model-value'])
const form = reactive({
  loading: false,
  data: [],
  showContract: false
})
onBeforeMount(() => {
  fetchContracts()
})
const fetchContracts = async () =>{
  form.loading = true
  const { ok, data } = await API.call({
    private: true,
    endPoint: 'api/v1/my-info/contracts',
  })
  if(!ok || !data.data) {
    form.loading = false
    return
  }
  let contract = data.data
  const statuses = [
    'ACTIVE',
    'SIGNED',
    'FOR_SIGNATURE',
    'PENDING_CANCELLATION'
  ]
  contract?.map(async(item) => {
    if(statuses.includes(item.status)) {
      const file = await getContractById(item)
      form.data.push({
        file: {
          value: file.url,
          name: file.name,
        },
        id: item._id,
        orderNumber: item.orderNumber,
        status: item.status.toLowerCase(),
        signeeSignature: item.signeeSignature
      })
    } else form.loading = false
  })
}
const getContractById = async (args) =>{
  console.log(args._id)
  const { ok, data } = await  API.call({
    private: true,
    endPoint: `api/v1/my-info/contracts/${args._id}`
  })
  form.loading = false
  if(!data.data?.uploadedFiles || !ok) return []
  let file = {}
  data.data?.uploadedFiles?.map(item => {
    if(item.description === 'Contract Pdf') file = item
  })
  return file
}
const getDocumentStatus = (status = '') => {
  status = status.toUpperCase()
  const isPending = status === 'ACTIVE'
  const isVerified = status === 'SIGNED' || status === 'APPROVED'
  const isSignature = status === 'FOR_SIGNATURE'
  return {
    color: isPending
      ? 'purple'
      : isVerified
        ? 'success'
        : isSignature
          ? 'primary'
          : 'error',
    status: isPending
      ? 'timer-sand-complete'
      : isVerified
        ? 'check-circle'
        : isSignature
          ? 'draw'
          : 'file-document-remove'
  }
}
</script>
<style scoped>
.tracking-number :deep(input) {
  padding-top: 15px;
  padding-bottom: 15px;
}
.pdf {
  border: 1px dashed #7777;
  border-radius: 5px;
}
</style>