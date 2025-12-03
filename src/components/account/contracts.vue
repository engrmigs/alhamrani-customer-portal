<template>
<v-card
  data-aos="fade-up"
  data-aos-duration="2000"
  class="px-5 py-6 mt-6 card"
  v-if="formData?.length">
  <div :class="{'px-9': $vuetify.display.mdAndUp}">
    <div class="size-19 w-700 mt-5">{{ $lang('Partnership Contract') }}</div>
  </div>
  <div class="mt-5 mb-5">
    <v-row
      v-for="(item, index) in formData"
      :key="index">
      <v-col
        cols="12"
        sm="12"
        md="6"
        lg="6"
        :class="{'px-12': $vuetify.display.mdAndUp}">
        <div class="d-flex">
          <div class="size-16 w-700">{{ $lang('Contract') }}</div>
        </div>
        <div class="mt-2">
          <v-skeleton-loader
            v-if="item.loading"
            type="list-item-two-line" />
          <BaseButton
            v-else
            class="pdf py-7"
            variant="outlined"
            @click="showPDF(item.file.value)">
            <div class="d-flex align-center jsutify-start mt-n4">
              <img
                width="20px"
                src="/icons/picture.png">
              <div class="text-left ml-2">
                <div class="text-black size-15 w-600 text-capitalize">{{ item.file?.name }}</div>
                <div class="text-grey text-lowercase mt-1 size-14">{{ $lang('Size:') }} 500kb</div>
              </div>
            </div>
          </BaseButton>
        </div>
      </v-col>
      <v-col
        cols="12"
        sm="12"
        md="6"
        lg="6"
        :class="{'px-12': $vuetify.display.mdAndUp}">
        <div class="size-16 w-700">{{ $lang('Order Number') }}</div>
        <BaseInput
          class="mt-2 tracking-number"
          variant="outlined"
          :label="$lang('Order Number')"
          v-model="item.orderNumber.value"
          :disabled="true" />
      </v-col>
    </v-row>
  </div>
  <div
    class="my-8"
    :class="{'px-8': $vuetify.display.mdAndUp}">
    <div class="size-16 w-700">
      {{ $lang('Signature') }}:
      <span class="text-red" v-if="!signature?.signature">*</span>
    </div>
    <div
      v-if="!signature?.signature"
      class="mt-2">
      <BaseButton
        density="comfortable"
        class="py-5"
        @click="showSignaturePad = true">
        <div class="mt-n2 text-capitalize">
          {{ $lang('Signature') }}
          <v-icon>mdi-draw</v-icon>
        </div>
      </BaseButton>
    </div>
    <div>
      <v-img
        width="100px"
        :src="signature.signature" />
    </div>
    <Signature
      v-if="showSignaturePad"
      :contractId="signature?.contractId"
      @close="showSignaturePad = false"
      @success="fetchContracts"/>
    <PreviewDocument
      v-if="pdf.show"
      :selectedDocument="pdf.data"
      @close="pdf.show = false" />
  </div>
</v-card>
</template>
<script setup>
import { onBeforeMount, ref, reactive } from 'vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import BaseInput from '@/components/reusables/BaseInput.vue'
import Signature from './signature-pad.vue'
import PreviewDocument from './preview-document.vue'
import Api from '@/api'
const API = new Api()
const emit = defineEmits(['update:model-value'])
const props = defineProps({
  contractById: String
})
const loading = ref(false)
const formData = ref([])
const showSignaturePad = ref(false)
const signature = reactive({
  signature: '',
  contractId: ''
})
const pdf = reactive({
  show: false,
  loading: false,
  data: ''
})
onBeforeMount(() => {
  fetchContracts()
})
const fetchContracts = async () =>{
  loading.value = true
  const { ok, data } = await API.call({
    private: true,
    endPoint: 'api/v1/my-info/contracts',
  })
  if(!ok || !data.data) {
   loading.value = false
    return
  }
  let contract = data.data
  if(props.contractById) {
    contract = data.data.filter(item => props.contractById === item.orderNumber)
  }
  formData.value = contract?.map(item => {
    return {
      file: {
        value: [],
        required: true
      },
      id: item._id,
      orderNumber: {
        value: item.orderNumber
      },
      status: item.status,
      signeeSignature: item.signeeSignature,
      errorMsg: '',
      progress: 0,
      loading: true,
    }
  })
  formData.value.map(async(value) => {
    const file = await getContractById(value)
    value.loading = false
    value.file = {
      value: file.url,
      name: file.name,
      required: true
    }
  })
}
const getContractById = async (args) =>{
  signature.contractId = args.id
  const { data } = await  API.call({
    private: true,
    endPoint: `api/v1/my-info/contracts/${args.id}`
  })
  if(!data.data?.uploadedFiles) return []
  let file = {}
  data.data?.uploadedFiles?.map(item => {
    if(item.description === 'Customer Signature') signature.signature = item
    if(item.description === 'Contract Pdf') file = item
  })
  loading.value = false
  return file
}
const showPDF = (args) => {
  pdf.show = true
  pdf.data = {
    url: args
  }
}
</script>
<style scoped>
.card {
  border-radius: 10px;
}
.tracking-number :deep(input) {
  padding-top: 15px;
  padding-bottom: 15px;
}
.pdf {
  border: 1px dashed #7777;
}
</style>