<template>
  <BaseModal
    :title="$lang('Send Invoice via Email')"
    :width="$vuetify.display.mdAndUp ? '40%' : '100%'"
    :is-actions="true"
    v-model="show">
    <template #title="props">
      <div class="my-2 size-17 w-700">{{ $lang(props.title) }}</div>
      <v-divider class="mt-2"/>
    </template>
    <template #content>
      <div class="mt-5">
      <BaseInput
        required
        :title="$lang('Email Address')"
        v-model="form.email.value"
        :error-messages="form.email.msg"
        @blur="validateInput(form, 'email')"
        @keyup="validateInput(form, 'email')">
      </BaseInput>
      </div>
    </template>
    <template #actions>
      <BaseButton
        color="default"
        variant="text"
        @click="closeModal">
        <div class="size-14 text-capitalize">{{ $lang('Cancel') }}</div>
      </BaseButton>
      <BaseButton
        color="dark-blue"
        :disabled="!validateInput(form)"
        :loading="form.loading"
        @click="emailInvoice">
        <div class="size-14 text-capitalize">{{ $lang('Send') }}</div>
      </BaseButton>
    </template>
  </BaseModal>
</template>
<script setup>
import BaseModal from '@/components/reusables/BaseModal.vue'
import BaseInput from '@/components/reusables/BaseInput.vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import { validateInput } from '@/utility/helpers'
import Api from '@/api'
import { reactive } from 'vue'
import { DialogStore } from '@/stores/dialog.js'
import { SnackbarStore } from '@/stores/snackbar'
import { useRoute } from 'vue-router'
const route = useRoute()
const API = new Api()
const { setModalConfirm, closeDialog } = DialogStore()
const { showSnackbar } = SnackbarStore()
const emit = defineEmits(['close'])
const show = true
const form = reactive({
  loading: false,
  email: {
    value: '',
    required: true,
    email: true
  }
})
const emailInvoice = async () => {
  form.loading = true
  const { ok, error } = await API.call({
    private: true,
    method: 'POST',
    endPoint: `api/v1/my-orders/send-email`,
    data: {
      email: form.email.value,
      trackingNumber: route.params.id
    }
  })
  form.loading = false
  if(!ok) {
    showSnackbar({
      color: 'error',
      msg: error.data.data.description
    })
    return
  }
  closeModal()
  setTimeout(() => closeDialog(), 3000)
  await setModalConfirm({
    title: 'Success',
    content: '<div>Invoice was sent to email successfully!</div>',
    actions: [
      {
        label: 'Ok',
        variant: 'flat',
        event: 'cancel',
        type: 'dark-blue',
      }
    ]
  })
}
const closeModal = () => {
  emit('close')
  form.email = {
    value: '',
    required: true,
    email: true
  }
}
</script>