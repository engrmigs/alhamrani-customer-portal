<template>
  <v-row>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12">
      <div class="summary-divider mb-7" />
      <div class="d-flex justify-space-between">
        <div class="size-16 w-700">{{ $lang('Requirements') }}</div>
        <BaseButton
          class="pointer mt-n2"
          variant="text"
          color="default"
          @click="next(3)">
          <template #default>
            <img src="/order-form/edit.svg" />
          </template>
        </BaseButton>
      </div>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      v-for="(item, index) in requirementsForm.list"
      :key="index">
      <v-skeleton-loader
        v-if="item.loading"
        type="list-item-two-line" />
      <div v-else>
        <div class="size-14 w-700">
          {{ $lang(item.label) }}
          <span
            v-if="item.required"
            class="text-red">
            *
          </span>
        </div>
        <div class="mt-3">
          <BaseFileUpload
            accept=".pdf, .jpeg, .png, .docx, .doc"
            class="mt-2"
            char-limit="27"
            readonly
            v-model="item.value"
            :progress="item.progress"
          :errorMsg="item.error"
          :disable="item.value?.length > 0" />
          <div
            v-if="item?.status"
            class="mt-2">
            <v-icon
              class="mt-n1"
              :class="`text-${getDocumentStatus(item?.status).color}`">
              {{ `mdi-${getDocumentStatus(item?.status).status}` }}
            </v-icon>
            <span class="status-label ml-1">{{ $lang(item.status?.replace('_',' ')) }}</span>
          </div>
        </div>
      </div>
    </v-col>
  </v-row>
</template>
<script setup>
import BaseFileUpload from '@/components/reusables/BaseFileUpload.vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import { convertUrlToFile } from "@/utility/helpers"
import { requirementsStore } from '@/components/account/store/requirements.js'
import { formStepper } from '../store/stepper.js'
import { onMounted } from 'vue'
import Api from '@/api'
const API = new Api()
const { next } = formStepper()
const { requirementsForm } = requirementsStore()
onMounted(() => fetchDocuments())
const fetchDocuments = async () => {
  const { ok, data } = await  API.call({
    private: true,
    url: `/dynamic/aapi/active-call-csas.json`,
    endPoint: 'api/v1/my-info/documents'
  })
  if(!ok) return
  requirementsForm.list.map(async(item) => {
    let docs = {}
    data.data?.filter(elem => {
      if(elem.description === item.description) docs = {...docs, ...elem}
    })
    if(docs.url) {
      item.loading = true
      const file = await convertUrlToFile(docs.url, docs.filename)
      item.value = file
      item.progress = 0
      item.id = docs._id
      item.name = docs.name
      item.status = docs.reviewStatus
    }
    item.loading = false
  })
}
const getDocumentStatus = (status = '') => {
  const isPending = status === 'REVIEW_PENDING'
  const isVerified = status === 'VERIFIED'
  const isReplacement = status === 'FOR_REPLACEMENT'
  return {
    color: isPending
      ? 'yellow'
      : isVerified
        ? 'success'
        : isReplacement
          ? 'orange'
          : 'error',
    status: isPending
      ? 'timer-sand-complete'
      : isVerified
        ? 'check-circle'
        : isReplacement
          ? 'file-replace'
          : 'file-document-remove'
  }
}
</script>
<style lang="scss" scoped>
.next {
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
}
</style>