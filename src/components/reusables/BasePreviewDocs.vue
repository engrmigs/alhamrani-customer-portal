<template>
<v-dialog
  v-model="data.showDialog"
  width="100%"
  fullscreen
  persistent
  class="dialog">
  <v-card>
    <v-row class="justify-center mt-2 px-5">
      <v-col
        cols="12"
        md="12"
        lg="12"
        class="d-flex justify-space-between">
        <div class="text-h5">Print Preview</div>
        <v-btn
          color="primary"
          variant="tonal"
          icon="mdi-close"
          size="35px"
          @click="$emit('close')" />
      </v-col>
    </v-row>
    <v-card-text>
      <iframe
        v-if="data.type == 'application/pdf'"
        :src="data.pdfUrl"
        frameborder="0"
        class="i-frame" />
      <v-row
        v-else-if="data.type == 'image/webp'"
        class="justify-center">
        <v-col
          cols="12"
          md="9"
          lg="5">
          <v-img
            containt
            :src="data.src" />
        </v-col>
      </v-row>
      <iframe
        v-else
        :src="`https://view.officeapps.live.com/op/embed.aspx?src=${data.src}`"
        frameborder="0"
        class="i-frame" />
    </v-card-text>
  </v-card>
</v-dialog>
</template>
<script setup>
import axios from "axios"
import { onMounted, reactive } from "vue"
import { DialogStore } from '@/stores/dialog.js'
const { setModalConfirm, closeDialog } = DialogStore()
const props = defineProps({
  modelValue: Boolean,
  url: String,
  message: Object
})
const data = reactive({
  showDialog: true,
  type: '',
  src: '',
  pdfUrl: ''
})
onMounted(() => {
  fetchDocument()
})
const fetchDocument = async () => {
  await axios
    .get(props.url, { responseType: "blob" })
    .then((res) => {
      const blob = res.data
      data.type = blob?.type
      let file = new File([blob], blob.filename, { type: blob.type })
      data.pdfUrl = URL.createObjectURL(file)
    })
  data.src = props.url
  if(props.message?.title) {
    setTimeout(async () => {
      await setModalConfirm({
        ...props.message,
        actions: [
          {
            label: 'Ok',
            variant: 'flat',
            event: 'cancel',
            type: 'dark-blue',
          }
        ]
      })
    }, 500)
    setTimeout(() => closeDialog(), 3500)
  }
}
</script>
<style>
.i-frame {
  width: 100%;
  height: 100vh;
}
.dialog {
  z-index: 0;
}
</style>