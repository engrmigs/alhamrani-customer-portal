<template>
<v-container>
  <div class="size-16 w-700">{{ $lang('Signatories') }}</div>
  <div
    v-if="loading"
    class="d-flex w-100 px-4">
    <div class="w-50">
      <v-skeleton-loader type="list-item-two-line" />
    </div>
    <div class="w-50">
      <v-skeleton-loader type="list-item-two-line" />
    </div>
  </div>
  <div
    v-else
    class="d-flex align-center justify-space-between w-100 mt-5">
    <div class="w-50 text-center">
      <div v-if="form.customerSignature.value">
        <img
          width="140px"
          class="mt-n2"
          :src="form.customerSignature.value" />
      </div>
      <div
        v-else
        class="d-flex align-center justify-center">
        <div v-if="loadingSingature">
          <div class="size-13 mb-1 text-grey">{{ $lang('Please wait while attaching your signature.') }}</div>
          <v-progress-linear
            color="primary"
            indeterminate
            model-value="15" />
        </div>
        <div v-else>
          <BaseButton
            v-if="['FOR_SIGNATURE', 'SIGNED'].includes(data.status)"
            variant="outlined"
            class="border-radius mt-5"
            @click="showDrawSignature = true">
            <div class="size-14 w-600 text-capitalize">
              {{ $lang('Signature') }}
              <v-icon class="ml-1">mdi-draw</v-icon>
            </div>
          </BaseButton>
          <BaseButton
            v-else
            variant="text"
            color="grey"
            readonly
            class="border-radius">
            <div class="size-12">{{ $lang('Signature will be placed here') }}</div>
          </BaseButton>
        </div>
      </div>
      <v-divider class="my-3 mx-12"/>
      <div class="size-15">{{ `${account.profile.firstName} ${account.profile.lastName}` }}</div>
      <div class="size-14 w-700 my-1">{{ $lang('Customer Signature') }}</div>
      <div class="size-14 mb-1">
        <span class="w-700 mr-1">{{ $lang('Date Signed:') }}</span>
        <span
          v-if="form.customerSignature.dateSigned"
          class="size-15">
          {{ formatDate(form.customerSignature.dateSigned) }}
        </span>
      </div>
    </div>
    <div class="w-50 text-center">
      <div>
        <div v-if="form.approverSignature && ['ACTIVE', 'PENDING_CANCELLATION', 'PRETERMINATED'].includes(data.status)">
          <img
            width="140px"
            class="mt-n2"
            :src="form.approverSignature" />
        </div>
        <div
          v-else
          class="d-flex align-center justify-center">
          <BaseButton
            variant="text"
            color="grey"
            readonly
            class="border-radius">
            <div class="size-12">{{ $lang('Signature will be placed here') }}</div>
          </BaseButton>
        </div>
        <v-divider class="my-3 mx-12"/>
        <div class="size-15">{{ data.signee || '--' }}</div>
        <div class="size-14 w-700 my-1">{{ $lang('Approver Signature') }}</div>
        <div class="size-14 mb-1">
          <span class="w-700 mr-1">{{ $lang('Date Signed:') }}</span>
          <span
            v-if="data.signedOn"
            class="size-15">
            {{ formatDate(data.signedOn) }}
          </span>
        </div>
      </div>
    </div>
  </div>
  <SignaturePad
    v-model="showDrawSignature"
    @save-signature="emit('save-signature', $event)"/>
</v-container>
</template>
<script setup>
import { reactive, ref, watch } from "vue"
import BaseButton from "@/components/reusables/BaseButton.vue"
import { formatDate, convertUrlToBase64 } from "@/utility/helpers"
import SignaturePad from "./signature-pad.vue"
import { AccountStore } from '@/stores/account'
const { account } = AccountStore()
const emit = defineEmits(['save-signature'])
const props = defineProps({
  data: {
    type: Object,
    default: () => {}
  },
  loadingSingature: Boolean,
  loading: Boolean
})
const showDrawSignature = ref(false)
const form = reactive({
  customerSignature: {
    value: '',
    required: true,
    dateSigned: ''
  },
  approverSignature: ''
})
watch(() => props.data.uploadedFiles, async (val) => {
  if(props.data.signeeSignature) {
    form.approverSignature = await convertUrlToBase64(props.data.signeeSignature)
  }
  val?.map(async(item) => {
    if(item.description === 'Customer Signature') {
      form.customerSignature.value = await convertUrlToBase64(item.url)
      form.customerSignature.dateSigned = new Date()
    }
  })
}, { deep: true, immediate: true})
</script>
<style scoped lang="scss">
.border-radius {
  border: 1px dashed #dadada;
}
</style>