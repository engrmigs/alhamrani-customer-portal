<template>
<v-container
  fluid
  class="bg-dark-blue py-10">
  <v-row class="justify-center">
    <v-col
      cols="3"
      sm="3"
      md="1"
      lg="1"
      class="pa-0">
      <v-img
        contain
        src="/order-form/ateon.png" />
    </v-col>
  </v-row>
  <v-row class="justify-center mt-12">
    <v-col
      cols="12"
      sm="12"
      md="4"
      lg="4"
      class="bg-white px-7 py-5 wrapper">
      <div>
        <div class="text-body-3 font-weight-bold my-1">{{ $lang('Order ID') }}</div>
        <BaseInput
          class="ml-n1"
          placeholder="e.g. 552-9116472-6696158"
          variant="outlined"
          :error-messages="form.orderId.msg"
          @blur="validateInput(form, 'orderId')"
          @update:model-value="validateInput(form, 'orderId')"
          v-model="form.orderId.value" />
      </div>
      <div>
        <div class="text-body-3 font-weight-bold my-1">{{ $lang('Email Address') }}</div>
        <BaseInput
          class="ml-n1"
          placeholder="e.g. bo@alhamrani.com"
          variant="outlined"
          :error-messages="form.email.msg"
          @blur="validateInput(form, 'email')"
          @update:model-value="validateInput(form, 'email')"
          v-model="form.email.value" />
      </div>
      <div>
        <div class="text-body-3 font-weight-bold my-1">{{ $lang('Complete Name') }}</div>
        <BaseInput
          class="ml-n1"
          reg-ex="alpha-num"
          placeholder="e.g Jose Cruz"
          variant="outlined"
          :error-messages="form.completeName.msg"
          @blur="validateInput(form, 'completeName')"
          @update:model-value="validateInput(form, 'completeName')"
          v-model="form.completeName.value" />
      </div>
      <div>
        <div class="text-body-3 font-weight-bold my-1">{{ $lang('Business Permit') }}</div>
        <BaseFileUpload
          accept=".pdf, .jpeg, .png, .docx, .doc"
          char-limit="27"
          v-model="form.file.value"
          :progress="form.file.progress"
          :error-messages="form.file.msg"
          :disable="form.file.value?.length > 0"
          @update:model-value="saveFiles">
          <template #placeholder>
            <v-icon
              color="grey-1"
              size="40px">
              mdi-cloud-upload-outline
            </v-icon>
            <div class="mt-2">
              <div>{{ $lang('Drag and drop files here') }}</div>
              <div class="my-1">- or -</div>
              <div class="size-14 pointer ml-1">{{ $lang('Browse for files') }}</div>
              <div class="mt-3 text-grey">{{ $lang('Size limit: 1.5 mb') }}</div>
            </div>
          </template>
          <template #remove>
            <div
              v-if="form.file.value.length"
              @click.stop="removeDocument"
              class="mt-3">
              <v-icon
                color="#DBDBDC"
                size="30px">
                mdi-trash-can-outline
              </v-icon>
            </div>
          </template>
        </BaseFileUpload>
      </div>
      <div>
        <div class="text-body-3 font-weight-bold my-2">{{ $lang('CR Number') }}</div>
        <BaseInput
          class="ml-n1"
          reg-ex="alpha-num"
          placeholder="e.g 123456"
          variant="outlined"
          :error-messages="form.crNumber.msg"
          @blur="validateInput(form, 'crNumber')"
          @update:model-value="validateInput(form, 'crNumber')"
          v-model="form.crNumber.value" />
      </div>
      <div>
        <BaseButton
          color="black"
          block
          height="45px"
          :disabled="!validateInput(form)"
          @click="$router.push(`/track-order/${form.orderId.value}`)">
          <template #default>
            <div>{{ $lang('View Your Order') }}</div>
          </template>
        </BaseButton>
      </div>
    </v-col>
  </v-row>
</v-container>
</template>
<script setup>
import BaseButton from '@/components/reusables/BaseButton.vue';
import BaseInput from '@/components/reusables/BaseTextField.vue'
import BaseFileUpload from '@/components/reusables/BaseFileUpload.vue'
import { validateInput } from '@/utility/helpers'
import Api from '@/api'
const FilesApi = new Api()
import { reactive } from 'vue'
const form = reactive({
  orderId: {
    value: '',
    required: true
  },
  email: {
    value: '',
    email: true
  },
  completeName: {
    value: ''
  },
  file: {
    value: [],
    progress: 0,
    loading: false,
    thumbnails: []
  },
  crNumber: {
    value: ''
  }
})
const saveFiles = async () => {
  const file = form.file.value[0]
  const { ok } = await  FilesApi.api({
    method: 'POST',
    endPoint: 'api/v1/my-info/documents',
    data: {
      name: file.name,
      file: file
    },
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (event) => {
      if (event.lengthComputable) {
        form.file.progress = Math.round((event.loaded / event.total) * 100)
      }
    }
  })
  if(!ok) {
    form.file.loading = false
    form.file.progress = 100
    return
  }
  form.file.loading = false
  form.file.progress = 100
}
const removeDocument =  () => {
  form.file.value = []
  form.file.progress = 0
  form.file.loading = []
  form.file.thumbnails = []
  form.file.required = []
}
</script>
<style scoped>
.wrapper {
  border-radius: 12px;
}
</style>
