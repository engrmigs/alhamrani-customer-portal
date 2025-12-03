<template>
  <v-row class="mt-4">
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12">
      <div class="w-700 size-16">{{ $lang('Requirements') }}</div>
    </v-col>
    <v-col
      cols="12"
      sm="12"
      md="12"
      lg="12"
      class="mt-n2"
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
        <div class="mt-1">
          <BaseFileUpload
            accept=".pdf, .jpeg, .png, .jpg, .webp"
            :allowTypes="[
              'image/png',
              'image/jpeg',
              'image/jpg',
              'image/webp',
              'application/pdf'
            ]"
            class="mt-2"
            char-limit="27"
            v-model="item.value[0]"
            :progress="item.progress"
            :errorMsg="item.error"
            :disable="item.value?.length > 0"
            @update:model-value="setDocumentStatus(item, $event)">
            <template #placeholder>
              <div class="mt-2">
                <v-icon>mdi-upload</v-icon>
                <span class="drag-text">Drag and drop file or </span>
                <span class="link">Browse</span>
                <div class="size-12 text-grey mt-2">Only accepts in pdf, .jpg, .png or .jpeg</div>
              </div>
            </template>
            <template #remove>
              <BaseButton
                v-if="item.value && !item.loading"
                variant="text"
                icon
                @click="removeDocument(index, item)"
                class="mt-1">
                <v-icon
                  color="#DBDBDC"
                  size="25px">
                  mdi-trash-can-outline
                </v-icon>
              </BaseButton>
            </template>
          </BaseFileUpload>
          <div
            v-if="item?.status"
            class="mt-2">
            <v-icon
              class="mt-n1"
              :class="`text-${getDocumentStatus(item?.status).color}`">
              {{ `mdi-${getDocumentStatus(item?.status).status}` }}
            </v-icon>
            <span class="size-14 ml-1">{{ item?.status?.replace('_',' ') }}</span>
          </div>
        </div>
      </div>
    </v-col>
    <Actions class="mt-12">
      <template #next>
        <BaseButton
          :disabled="!validateInput(requirementsForm.list)"
          variant="text"
          color="default"
          @click="next(4)">
          <template #default>
            <div class="d-flex">
              <div class="size-15 w-700 mr-2">{{ $lang('Next') }}</div>
              <img src="/order-form/right.svg" />
            </div>
          </template>
        </BaseButton>
      </template>
    </Actions>
  </v-row>
</template>
<script setup>
import BaseFileUpload from '@/components/reusables/BaseFileUpload.vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import Actions from './actions.vue'
import { validateInput, convertUrlToFile } from "@/utility/helpers"
import { formStepper } from '@/components/checkout/store/stepper.js'
import { requirementsStore } from '@/components/account/store/requirements.js'
import { onMounted } from 'vue'
import Api from '@/api'
import { DialogStore } from '@/stores/dialog.js'
import { SnackbarStore } from '@/stores/snackbar'
const { showSnackbar } = SnackbarStore()
const { next } = formStepper()
const { requirementsForm } = requirementsStore()
const API = new Api()
const { setModalConfirm, modalLoading } = DialogStore()
onMounted(() => fetchDocuments())
const fetchDocuments = async () => {
  const { ok, data } = await  API.call({
    private: true,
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
      item.id = docs._id
      item.name = docs.name
      item.status = docs.reviewStatus
      item.value = [file]
      item.progress = 0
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
/**
 * Will delete the file from the server
 * If success will remove the file from the @form
 * @param index specific requirement to delete
 * @param item requirement information
 */
const removeDocument = async (index, item) => {
  const confirm = await setModalConfirm({
    title: 'Confirm',
    content: `
      <div>Are you sure you want to delete ${item.description} document?</div>
      <div class="mt-4">Please note that if you proceed, the document you've provided will be permanently deleted.</div>
    `
  })
  if(!confirm) return
  if(item.id && item.id !== 'new') {
    modalLoading(true)
    const { ok, error } = await  API.call({
      private: true,
      method: 'DELETE',
      endPoint: `api/v1/my-info/documents/${item.id}`
    })
    if(!ok) {
      showSnackbar({
        color: 'error',
        msg: error.data.message
      })
      return
    }
    showSnackbar({
      color: 'primary',
      msg: `${item.description} successfully deleted!`
    })
  }
  requirementsForm.list[index] = {
    ...item,
    status: '',
    error: item.required ? 'This field is required' : '',
    id: null,
    value: []
  }
  modalLoading()
}
const setDocumentStatus = async (item) => {
  item.error = ''
  item.id = 'new'
  const { ok, error } = await saveFiles(item, item.value[0])
  if(!ok) {
    item.error = error.data.message
    return
  }
  item.progress = 100
  setTimeout(() => {
    fetchDocuments()
  }, 100)
}
const saveFiles = async (item, file) => {
  const response = await  API.call({
    private: true,
    method: 'POST',
    endPoint: 'api/v1/my-info/documents',
    data: {
      name: file.name,
      description: item.description,
      file: file
    },
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (event) => {
      if (event.lengthComputable) {
        item.progress = Math.round((event.loaded / event.total) * 100)
      }
    }
  })
  return response
}
</script>
