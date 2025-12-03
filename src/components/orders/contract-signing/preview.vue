<template>
<v-dialog
  fullscreen
  v-model="show">
  <div class="wrapper">
    <div class="fixed">
      <div class="d-flex align-center justify-space-between w-100 px-16">
        <div class="size-19 w-700 pl-12">{{ $lang('Contract Signing') }}</div>
        <div>
          <BaseButton
            variant="flat"
            class="mx-1"
            :disabled="contract.loading"
            @click="downloadPdf">
            <div class="size-14 text-capitalize">
              <v-icon>mdi-download</v-icon>
              {{ $lang('Download') }}
            </div>
          </BaseButton>
          <BaseButton
            variant="text"
            icon="mdi-close"
            @click="emit('close')">
          </BaseButton>
        </div>
      </div>
      <v-divider class="mt-2" />
    </div>
    <div class="content px-16 mt-12">
      <div id="contract">
        <div class="text-center mb-6">
          <img
            width="140px"
            src="/icons/ateon.svg" />
          <div class="size-15 mt-2 w-500">AL-malaz District / Alahsaa St - Alhamrani Universal Co,</div>
          <div class="size-15 w-500">Riyadh, Saudi Arabia</div>
          <div class="size-15 mt-1 w-500">Tel. No. 418-46-38</div>
          <div class="mt-5">
            <v-divider width="87%" color="#7777" class="ma-auto"></v-divider>
          </div>
        </div>
        <MerchantInfo
          :loading="contract.loading"
          :data="contract.data" />
        <ContractPeriod
          :loading="contract.loading"
          :data="contract.data" />
        <OrdersReference
          :data="contract.data"
          :loading="contract.loading"/>
        <ContractDetails
          :data="contract.data"
          :loading="contract.loading"/>
        <SigneeDetails
          :data="contract.data"
          :loading="contract.loading"
          :loading-singature="contract.loadingSingature"
          @close="show = false"
          @save-signature="saveSignature" />
      </div>
      </div>
  </div>
</v-dialog>
</template>
<script setup>
import { onMounted, reactive } from 'vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import MerchantInfo from './merchant-info.vue'
import ContractPeriod from './contract-period.vue'
import SigneeDetails from './signee-details.vue'
import OrdersReference from './orders-reference.vue'
import ContractDetails from './contract-details.vue'
import html2pdf from 'html2pdf.js'
import { base64ToFile } from '@/utility/helpers'
import { SnackbarStore } from '@/stores/snackbar'
import { DialogStore } from '@/stores/dialog.js'
import API from '@/api'
const Api = new API()
const { showSnackbar } = SnackbarStore()
const { setModalConfirm } = DialogStore()
const props = defineProps({
  modelValue: Boolean,
  contractId: String
})
const emit = defineEmits(['update:model-value', 'update-contract'])
const contract = reactive({
  loading: false,
  loadingSingature: false,
  data: {}
})
const show = true
onMounted(() => fetchContract())
const fetchContract = async () => {
  contract.loading = true
  const { ok, data } = await  Api.call({
    private: true,
    endPoint: `api/v1/my-info/contracts/${props.contractId}`
  })
  contract.loading = false
  if(!ok) return
  contract.show = true
  contract.data = data.data
}
const saveSignature = async (base64) => {
  const payload = new FormData()
  const file = await base64ToFile(base64?.split(',')?.[1], 'signature.png')
  payload.append('name', file.name)
  payload.append('file', file)
  contract.loadingSingature = true
  const { ok } = await  Api.call({
    private: true,
    method: 'POST',
    endPoint: `api/v1/my-info/contracts/${contract.data._id}/sign`,
    data: payload,
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  contract.loadingSingature = false
  if(!ok) {
    showSnackbar({
      color: 'error',
      msg: error.data.message
    })
    return
  }
  fetchContract()
  await setModalConfirm({
    title: 'Signature Successfully Saved!',
    content: '<div>Signature saved successfully!</div>',
    actions: [
      {
        label: 'Ok',
        variant: 'flat',
        event: 'cancel',
        type: 'dark-blue',
      }
    ]
  })
}
const downloadPdf = () => {
  html2pdf()
    .set({
      margin: [10, 10],
      filename: `contract_${contract.data.orderNumber}.pdf`,
      jsPDF: {
        unit: 'mm',
        format: 'letter',
        orientation: 'portrait',
      },
      image: { type: 'jpeg', quality: 1 },
      pagebreak: {
        mode: ['avoid-all', 'legacy']
      },
      html2canvas: {
        dpi: 100,
        scale: 2
      }
    })
    .from(document.getElementById('contract'))
    .toPdf()
    .get('pdf')
    .then(pdf =>  {
      const blob = pdf.output('blob')
      const url = URL.createObjectURL(blob)
      window.open(url, '_blank')
    })
    .save()
}
</script>
<style scoped>
.wrapper {
  height: 100%;
  overflow-y: auto;
  background-color: white;
}
.fixed {
  position: fixed;
  z-index: 1;
  width: 100%;
  background-color: white;
  padding: 10px 40px;
}
.content {
  position: relative;
  z-index: 0;
  top: 50px;
}
</style>