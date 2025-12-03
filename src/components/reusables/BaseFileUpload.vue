<template>
  <div
    class="drop-zone"
    :class="{
      'file-error': errorMsg || error,
      'py-3': !fileDetails.name
    }">
    <div
      class="text-center"
      v-if="!fileDetails.name">
      <slot name="placeholder">
        <v-icon class="mt-n1">mdi-upload</v-icon>
        <span class="drag-text">Drag and drop file or </span>
        <span class="browse-text">BROWSE</span>
      </slot>
    </div>
    <slot
      :props="fileDetails"
      name="value">
      <v-row v-if="fileDetails.name">
        <v-col
          cols="10"
          class="d-flex">
          <img
            width="25px"
            height="25px"
            class="mt-1"
            src="/icons/picture.png" />
          <div class="ml-3">
            <div class="browse-text">{{ stringLimit(fileDetails.name, charLimit) }}</div>
            <div class="text-grey drag-text">{{ fileDetails.size }}</div>
          </div>
        </v-col>
        <v-col
          cols="2"
          class="text-center pa-1">
          <slot name="remove"></slot>
        </v-col>
      </v-row>
    </slot>
    <v-file-input
      variant="outlined"
      :class="{'prevent-browse': disable}"
      class="input-file"
      v-model="file"
      v-bind="$attrs"/>
  </div>
  <v-row
    v-if="errorMsg || error"
    class="mt-n3">
    <v-col cols="12">
      <div class="mt-1 error-msg">{{ error || errorMsg }}</div>
    </v-col>
  </v-row>
  <v-row
    v-if="uploadProgress"
    class="mt-n2">
    <v-col cols="10">
      <div class="loading-wrapper">
        <div 
          :style="{ width: `${uploadProgress}%` }"
          class="gradiant-loading">
        </div>
      </div>
    </v-col>
    <v-col cols="2" class="text-right">{{ uploadProgress }}%</v-col>
  </v-row>
</template>
<script setup>
import { computed, onMounted, ref } from 'vue'
import { stringLimit, readableFileSize, formatBytes } from '@/utility/static'
const props = defineProps({
  modelValue: {
    type: [String, Number, Object, Array],
    default: ''
  },
  charLimit: {
    type: [Number, String],
    default: 30
  },
  disable: {
    type: Boolean,
    default: 0
  },
  progress: {
    type: Number,
    default: 0
  },
  errorMsg: {
    type: String,
    default: ''
  },
  allowTypes: {
    type: Array,
    default: () => {
      return [
        'image/png',
        'image/jpeg',
        'image/jpg',
        'application/pdf',
        'application/ms-doc',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ]
    }
  },
  file: {
    type: [Object],
    default: () => {
      return {
        size: 1572864, // 1.5mb in binary format
        error: 'File not supported. Try renaming the file and upload it again.'
      }
    }
  }
})
const emit = defineEmits(['update:model-value'])
const error = ref('')
const file = computed({
  get: () => props.modelValue,
  set: (file) => {
    if(!validateFile(file)) return
    error.value = ''
    emit('update:model-value', file)
  }
})
const uploadProgress = computed(() => props.progress)
const fileDetails = computed(() => {
  return {
    name: stringLimit(file.value?.name || '', 47),
    size: readableFileSize(file.value?.size)
  }
})
onMounted(() => {
  const loading = document.getElementById('progress')
  if(loading) loading.removeAttribute('style')
})
const validateFile = (file) => {
  const isTypeAccepted = props.allowTypes.includes(file.type)
  if(!isTypeAccepted) {
    error.value = props.file.error //'You have entered invalid file format. Please try uploading again.'
    return false
  }
  if(file.size > props.file.size) {
    error.value = props.file.error // `You have exceeded ${formatBytes(props.file.size)} file size. Please try uploading again.`
    return false
  }
  return true
}
</script>
<style scoped lang="scss">
.drop-zone {
  width: 100%;
  padding: 5px 10px;
  position: relative;
  border-radius: 5px;
  cursor: pointer;
  border: 1.5px dashed rgb(var(--v-theme-light-gray));;
}
.error-msg {
  color: #ed2d2d;
  font-size: 0.8em;
  position: relative;
  left: -45px;
}
.file-error {
  border: 1.5px dashed rgb(var(--v-theme-skin-red));
  background: linear-gradient(#fcf1f2 0 0);
}
.drag-text {
  font-size: 0.938em;
}
.browse-text {
  font-size: 0.875em;
  font-weight: 600;
  cursor: pointer;
}
.prevent-browse {
  pointer-events: none;
}
.input-file :deep(.v-field){
  margin-top: -19px;
}
.drop-zone .input-file {
  position: absolute;
  top: 0px;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
}
.gradiant-loading {
  background-color: rgb(var(--v-theme-dark-blue));
  border-radius: 8px;
  color: #ffff;
  padding: 5px 0px;
}
.loading-wrapper {
  border-radius: 8px;
  background-color: rgb(var(--v-theme-grey));
  width: 100%;
  margin-top: 5px;
}
</style>