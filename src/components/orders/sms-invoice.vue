<template>
  <BaseModal
    :title="$lang('Send Invoice via SMS')"
    :width="$vuetify.display.mdAndUp ? '40%' : '100%'"
    :is-actions="true"
    v-model="show">
    <template #title="props">
      <div class="my-2 size-17 w-700">{{ $lang(props.title) }}</div>
      <v-divider class="mt-2"/>
    </template>
    <template #content>
      <v-row class="mt-5">
        <v-col
          cols="4"
          sm="4"
          md="4"
          lg="4">
          <BaseSelect
            class="mt-7"
            item-value="dialCodes"
            item-title="name"
            variant="underlined"
            :clearable="false"
            :return-object="false"
            v-model="form.mobile.dialCode"
            :items="countryCodes"
            @blur="changeNumber('mobile')"
            @keyup="changeNumber('mobile')">
            <template #prepend>
              <img src="/order-form/mobile.svg" />
            </template>
            <template #item="{props, item}">
              <v-list-item
                width="300px"
                class="country-item py-2"
                v-bind="props">
                <div class="d-flex">
                  <img
                    width="30px"
                    :src="item.raw.image" />
                  <div class="size-15 ml-2">{{ item.raw.dialCodes }}</div>
                </div>
              </v-list-item>
            </template>
            <template #selection="{item}">
              <img
                class="flag mt-n2"
                :src="item.raw.image" />
              <span class="ml-12 mt-n2 size-15">{{ item.raw.dialCodes }}</span>
            </template>
          </BaseSelect>
        </v-col>
        <v-col>
          <BaseInput
            reg-ex="numbers"
            :title="$lang('Mobile Number')"
            max="10"
            :error-messages="form.mobile.msg"
            @blur="validateInput(form, 'mobile')"
            @keyup="validateInput(form, 'mobile')"
            v-model="form.mobile.value"
            variant="outlined"
            :loading="form.mobile.loading" />
        </v-col>
      </v-row>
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
        @click="sendInvoice">
        <div class="size-14 text-capitalize">{{ $lang('Send') }}</div>
      </BaseButton>
    </template>
  </BaseModal>
</template>
<script setup>
import BaseModal from '@/components/reusables/BaseModal.vue'
import BaseInput from '@/components/reusables/BaseInput.vue'
import BaseSelect from '@/components/reusables/BaseSelect.vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import { validateInput } from '@/utility/helpers'
import { countryCodes } from '@/utility/country-code'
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
  mobile: {
    value: '',
    required: true,
    dialCode: '+966'
  }
})
const sendInvoice = async () => {
  form.loading = true
  const { ok, error } = await API.call({
    private: true,
    method: 'POST',
    endPoint: `api/v1/my-orders/send-sms`,
    data: {
      mobileNumber: `${form.mobile.dialCode}${form.mobile.value}`,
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
    content: '<div>Invoice was sent to SMS successfully!</div>',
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
  form.mobile = {
    value: '',
    required: true,
    dialCode: '+966'
  }
}
</script>