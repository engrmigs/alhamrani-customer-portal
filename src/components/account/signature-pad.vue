<template>
  <BaseModal
    v-model="signature.show"
    :is-actions="false"
    :width="$vuetify.display.mdAndUp ? '45%' : '100%'">
    <template #content>
      <div class="size-28 w-600 mb-4">{{ $lang('Draw Signature') }}</div>
      <div class="signature">
        <VueSignaturePad
          ref="signatory"
          height="300px"
          width="100%"
          :max-width="options.maxWidth"
          :min-width="options.minWidth"
          :options="{
            penColor: options.penColor,
            backgroundColor: '#ffff',
        }" />
      </div>
      <div class="d-flex justify-space-between mt-4">
        <div>
          <BaseButton
            size="small"
            @click="signatory?.undo()"
            icon="mdi-undo">
          </BaseButton>
          <BaseButton
            size="small"
            class="mx-1"
            @click="signatory?.clearCanvas()"
            icon="mdi-eraser">
          </BaseButton>
        </div>
        <div>
          <BaseButton
            variant="text"
            @click="close">
            <div class="size-15 w-500 text-capitalize">{{ $lang('Cancel') }}</div>
          </BaseButton>
          <BaseButton
            :loading="signature.loading"
            @click="saveSignature">
            <div class="size-15 w-500 text-capitalize">{{ $lang('Apply') }}</div>
          </BaseButton>
        </div>
      </div>
    </template>
  </BaseModal>
</template>
<script setup>
import BaseModal from "@/components/reusables/BaseModal.vue"
import BaseButton from "@/components/reusables/BaseButton.vue"
import { VueSignaturePad } from '@selemondev/vue3-signature-pad'
import { base64ToFile } from '@/utility/helpers.js'
import { reactive, ref } from "vue"
import Api from '@/api'
const API = new Api()
const emit = defineEmits(['success', 'close'])
const props = defineProps({
  contractId: String
})
const signatory = ref('')
const signature = reactive({
  show: true,
  loading: false,
  progress: 0,
  file: '',
  base64: ''
})
const options = ref({
  penColor: 'rgb(0,0,0)',
  backgroundColor: 'rgb(255, 255, 255)',
  maxWidth: 2,
  minWidth: 2,
})
const saveSignature = async () => {
  const payload = new FormData()
  const file = await base64ToFile(signatory.value?.saveSignature().split(',')?.[1], 'signature.png')
  payload.append('name', file.name)
  payload.append('file', file)
  signature.loading = true
  const { ok, data} = await  API.call({
    private: true,
    method: 'POST',
    endPoint: `api/v1/my-info/contracts/${props.contractId}/sign`,
    data: payload,
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (event) => {
      if (event.lengthComputable) {
        signature.progress = Math.round((event.loaded / event.total) * 100)
      }
    }
  })
  signature.loading = false
  if(!ok) {
    return
  }
  close()
  emit('success')
}
const close = () => {
  signatory.value?.clearCanvas()
  emit('close')
}
</script>
<style scoped>
.signature {
  border: 1px solid #7777;
  border-radius: 5px;
  padding: 10px;
}
</style>