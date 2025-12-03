<template>
  <v-card
    data-aos="fade-up"
    data-aos-duration="2000"
    data-aos-once="true"
    class="radius-10 px-6 pt-3 pb-12 mt-7">
    <ActionsButton
      :title="$lang('Requirements List')"
      v-model="isEdit"
      @cancel="isEdit = false" />
    <v-row>
      <v-col
        cols="12"
        sm="12"
        md="12"
        lg="12"
        :class="{'px-12': $vuetify.display.mdAndUp}">
        <div class="size-15 mt-1">
          {{ $lang('Requirements Subtitle') }}
        </div>
      </v-col>
      <v-col
        cols="12"
        sm="6"
        md="6"
        lg="6"
        :class="{'px-12': $vuetify.display.mdAndUp}"
        v-for="(item, index) in requirementsForm.list"
        :key="index">
        <v-skeleton-loader
          v-if="item.loading"
          type="list-item-two-line" />
        <div v-else>
          <div class="size-14 w-700">
            {{ $lang(item.label) }}
            <span
              v-if="item.required && isEdit"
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
                  v-if="item.value && !item.loading && isEdit"
                  icon
                  variant="text"
                  data-aos="flip-right"
                  data-aos-duration="1000"
                  data-aos-once="true"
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
              <span class="size-14 ml-1">{{ $lang(item?.status?.replace('_',' ')) }}</span>
            </div>
          </div>
        </div>
      </v-col>
    </v-row>
  </v-card>
</template>
<script setup>
import ActionsButton from './actions-buttons'
import BaseFileUpload from '@/components/reusables/BaseFileUpload.vue'
import { convertUrlToFile } from "@/utility/helpers"
import { requirementsStore } from '@/components/account/store/requirements.js'
import { ref, onMounted } from 'vue'
import Api from '@/api'
import { DialogStore } from '@/stores/dialog.js'
import { SnackbarStore } from '@/stores/snackbar'
import BaseButton from '@/components/reusables/BaseButton.vue'
const { showSnackbar } = SnackbarStore()
const { requirementsForm } = requirementsStore()
const API = new Api()
const { setModalConfirm, closeDialog } = DialogStore()
const isEdit = ref(false)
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
    if(!docs?.url) return
    item.loading = true
    const file = await convertUrlToFile(docs.url, docs.filename)
    item.loading = false
    item.id = docs._id
    item.name = docs.name
    item.status = docs.reviewStatus
    item.value = [file]
    item.progress = 0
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
  closeDialog()
  if(item.id && item.id !== 'new') {
    item.loading = true
    const { ok, error } = await  API.call({
      private: true,
      method: 'DELETE',

      endPoint: `api/v1/my-info/documents/${item.id}`
    })
    item.loading = false
    if(!ok) {
      showSnackbar({
        color: 'error',
        msg: error.data.message
      })
      return
    }
    showSnackbar({
      color: 'success',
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