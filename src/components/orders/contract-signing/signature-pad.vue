<template>
 <BaseModal
    v-model="show"
    :is-actions="false"
    title="title"
    width="45%">
  <template #title>
    <v-tabs
      class="tab mt-1"
      v-model="tab">
      <v-tab
        :value="1"
        hide-slider
        class="tab-item"
        :class="{'active': tab === 1}"
        :variant="tab === 1 ? 'flat' : 'outlined'"
        :color="tab === 1 ? 'primary' : 'red'"
        @click="tab = 1">
        <div class="size-16 text-capitalize"
          :class="{'w-600 text-white': tab === 1}">
          {{ $lang('Draw Signature') }}
        </div>
      </v-tab>
      <v-tab
        :value="2"
        hide-slider
        class="tab-item"
        :class="{'active': tab === 2}"
        :variant="tab === 2 ? 'flat' : 'outlined'"
        :color="tab === 2 ? 'primary' : 'red'"
        @click="tab = 2">
        <div class="size-16 text-capitalize"
          :class="{'w-600 text-white': tab === 2}">
          {{ $lang('Upload Signature') }}
        </div>
      </v-tab>
    </v-tabs>
  </template>
  <template #content>
    <v-tabs-window v-model="tab">
      <v-tabs-window-item :value="1">
        <div class="d-flex justify-space-between mt-3">
          <div>
            <BaseButton
              size="small"
              @click="signature?.undo()">
              <v-icon>mdi-undo</v-icon>
            </BaseButton>
            <BaseButton
              size="small"
              class="mx-1"
              @click="clearSignature">
              <v-icon>mdi-eraser</v-icon>
            </BaseButton>
          </div>
        </div>
        <div class="signature mt-3">
          <VueSignaturePad
            ref="signature"
            height="25vh"
            width="100%"
            :max-width="options.maxWidth"
            :min-width="options.minWidth"
            :options="{
              penColor: options.penColor,
              backgroundColor: '#ffff'
            }" />
        </div>
        <div class="mt-3 text-right">
          <BaseButton
            class="mx-1"
            variant="text"
            color="dark"
            @click="close">
            <div class="size-15 w-500 text-capitalize">{{ $lang('Cancel') }}</div>
          </BaseButton>
          <BaseButton
            class="ml-1"
            :loading="loading"
            @click="saveSignature">
            <div class="size-15 w-500 text-capitalize">{{ $lang('Apply') }}</div>
          </BaseButton>
        </div>
      </v-tabs-window-item>
      <v-tabs-window-item :value="2">
        <div class="mt-3">
          <BaseFileUpload
            accept=".jpeg, .png, .jpg"
            :allowTypes="[
              'image/png',
              'image/jpeg',
              'image/jpg'
            ]"
            v-model="form.file.value"
            :error-messages="form.file.msg"
            :disable="form.file.value?.length > 0"
            @update:model-value="generateThumbnails">
            <template #placeholder>
              <div class="my-3">
                <v-icon size="35px">mdi-cloud-upload-outline</v-icon>
                <div class="mt-2">
                  <div class="size-15">{{ $lang('Drop your .jpg or .png files here') }}</div>
                  <div class="size-15 my-1">- or -</div>
                  <div class="size-14 pointer ml-1">{{ $lang('Browse for files') }}</div>
                  <div class="my-2 size-12 text-grey">{{ $lang('Size limit: 1.5 mb') }}</div>
                </div>
              </div>
            </template>
            <template #value="props">
              <v-row
                v-if="form.file.thumbnails?.length"
                class="justify-center mt-1">
                <v-col cols="6">
                  <v-img :src="form.file.thumbnails" />
                </v-col>
                <v-col
                  cols="12"
                  class="px-6">
                  <v-divider class="mb-2"/>
                  <div class="d-flex justify-space-between align-center">
                    <div>
                      <div class="browse-text elepsis">{{ props.props?.name }}</div>
                      <div class="text-grey drag-text">{{ props.props?.size }}</div>
                    </div>
                    <v-icon
                      color="#DBDBDC"
                      size="30px"
                      @click="resetFile">
                      mdi-trash-can-outline
                    </v-icon>
                  </div>
                </v-col>
                <v-col
                  cols="2"
                  class="text-center pa-1">
                  <slot name="remove"></slot>
                </v-col>
              </v-row>
            </template>
          </BaseFileUpload>
        </div>
      </v-tabs-window-item>
    </v-tabs-window>
  </template>
 </BaseModal>
</template>
<script setup>
import BaseModal from "@/components/reusables/BaseModal.vue"
import BaseButton from "@/components/reusables/BaseButton.vue"
import BaseFileUpload from "@/components/reusables/BaseFileUpload.vue"
import { VueSignaturePad } from '@selemondev/vue3-signature-pad'
import { computed, reactive, ref } from "vue"
const props = defineProps({
  modelValue: Boolean,
  contractId: String
})
const emit = defineEmits(['update:model-value', 'save-signature'])
const tab = ref(1)
const signatureFile = ref('')
const signature = ref('')
const form = reactive({
  file: {
    value: [],
    id: '',
    loading: false,
    required: false,
    thumbnails: []
  }
})
const loading = ref(false)
const show = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val)
})
const options = ref({
  penColor: '#000',
  backgroundColor: '#ffff',
  maxWidth: 2,
  minWidth: 2,
})
const clearSignature = () => {
  signature.value?.clearCanvas()
  signatureFile.value = ''
}
const saveSignature = () => {
  emit('save-signature', signature.value?.saveSignature())
  show.value = false
}
const close = () => {
  signature.value?.clearCanvas()
  show.value = false
}
const generateThumbnails = (args) => {
  const reader = new FileReader()
  reader.onload = (e) => {
    signatureFile.value = e.target.result
    form.file.thumbnails = e.target.result
  }
  reader.readAsDataURL(args)
}
const resetFile = () => {
  signatureFile.value = ''
  form.file = {
    value: [],
    progress: 0,
    loading: false,
    required: true,
    thumbnails: []
  }
}
</script>
<style scoped>
.signature {
  border: 1px dashed #7777;
  border-radius: 5px;
  padding: 10px;
}
.tab {
  border: thin solid #e0e0e0;
  width: 100% !important;
  height: 45px;
  background-color: rgb(var(--v-theme-grey-brown));
  border-radius: 10px !important;
}
.tab-item {
  width: 50%;
  border: none;
  position: relative;
  top: -3px;
  margin: auto;
}
.active {
  border-radius: 10px !important;
}
</style>