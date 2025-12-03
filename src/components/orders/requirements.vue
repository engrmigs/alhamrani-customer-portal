<template>
<v-card class="mx-2 pb-8">
  <v-row
    class="px-4"
    :class="{'px-8': $vuetify.display.smAndUp}">
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12">
      <div class="size-19 w-700">{{ $lang('Requirements List') }}</div>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      v-if="form.loading">
      <v-skeleton-loader
        v-for="i in 4"
        :key="i"
        type="paragraph" />
    </v-col>
    <v-col
      cols="12"
      sm="6"
      md="6"
      lg="6"
      v-else
      v-for="(item, index) in form.list"
      :key="index">
      <v-skeleton-loader
        v-if="form.loading"
        type="list-item-two-line" />
      <div v-else>
        <div class="d-flex">
          <div class="size-15 w-700">{{ $lang(item.description) }}</div>
        </div>
        <div
          v-if="!item.id"
          class="no-document">
          <div class="ml-2 size-14 text-grey">{{ $lang('No document available') }}</div>
        </div>
        <div
          v-else
          class="mt-1">
          <BaseFileUpload
            accept=".pdf, .jpeg, .png, .docx, .doc"
            char-limit="27"
            readonly
            v-model="item.value"
            :progress="item.progress"
            :errorMsg="item.error"
            :disable="item.value?.length > 0" />
          <div
            v-if="item?.status"
            class="mt-1">
            <v-chip
              label
              :class="`text-${getDocumentStatus(item?.status).color}`"
              size="small">
              <v-icon>{{ `mdi-${getDocumentStatus(item?.status).status}` }}</v-icon>
              <span class="ml-1 size-18 text-capitalize">{{ $lang(item.status?.replace('_',' ')) }}</span>
            </v-chip>
          </div>
        </div>
      </div>
    </v-col>
  </v-row>
</v-card>
</template>
<script setup>
import BaseFileUpload from '@/components/reusables/BaseFileUpload.vue'
import { convertUrlToFile } from "@/utility/helpers"
import { onMounted, reactive } from 'vue'
import Api from '@/api'
const API = new Api()
const form = reactive({
  loading: false,
  list: [
    { 
      key: 'cr',
      id: '',
      value: [],
      required: true,
      error: '',
      description: 'Commercial Registration',
    },
    { 
      key: 'iban',
      id: '',
      value: [],
      required: true,
      error: '',
      description: 'IBAN Certificate',
    },
    { 
      key: 'cal',
      id: '',
      value: [],
      required: true,
      error: '',
      description: 'CAL',
    },
    { 
      key: 'ownerId',
      id: '',
      value: [],
      required: true,
      error: '',
      description: "Owner's ID",
    },
    { 
      key: 'signage',
      id: '',
      value: [],
      required: true,
      error: '',
      description: 'Picture of Business Signage',
    }
  ]
})
onMounted(() => fetchDocuments())
const fetchDocuments = async () => {
  form.loading = true
  const { ok, data } = await  API.call({
    private: true,
    url: `/dynamic/aapi/active-call-csas.json`,
    endPoint: 'api/v1/my-info/documents'
  })
  if(!ok) return
  form.list.map(async(item) => {
    let docs = {}
    data.data?.filter(elem => {
      if(elem.description === item.description) docs = {...docs, ...elem}
    })
    if(!docs?.url) return
    const file = await convertUrlToFile(docs.url, docs.filename)
    item.id = docs._id
    item.name = docs.name
    item.status = docs.reviewStatus
    item.value = file
    item.progress = 0
  })
  form.loading = false
}
const getDocumentStatus = (status = '') => {
  const isPending = status === 'REVIEW_PENDING'
  const isVerified = status === 'VERIFIED'
  const isReplacement = status === 'FOR_REPLACEMENT'
  return {
    color: isPending
      ? 'purple'
      : isVerified
        ? 'success'
        : isReplacement
          ? 'warning'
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
<style scoped>
.no-document {
  padding: 16px 10px;
  margin-top: 5px;
  border-radius: 5px;
  border: 1.5px dashed #7777;
}
</style>