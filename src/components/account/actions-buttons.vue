<template>
  <div
    :class="{ 'px-10': $vuetify.display.mdAndUp }"
    class="d-flex justify-space-between mb-2 mt-5">
    <div class="size-19 w-700">{{ title }}</div>
    <div v-if="!isEdit">
      <img
        class="pointer"
        @click="isEdit = true"
        src="/order-form/edit.svg" />
    </div>
    <div
      data-aos="flip-right"
      data-aos-duration="1000"
      data-aos-once="true"
      v-else>
      <BaseButton
        @click="$emit('cancel')"
        color="black"
        variant="text">
        <template #default>
          <div class="size-15 text-capitalize">{{ $lang(cancelText) }}</div>
        </template>
      </BaseButton>
    <BaseInlineError
      class="inline-error"
      v-model="error"/>
      <BaseButton
        v-if="saveText"
        variant="text"
        :loading="loading"
        :disabled="disabled"
        @click="$emit('save')">
        <template #default>
          <div class="size-15 text-capitalize">{{ saveText }}</div>
        </template>
      </BaseButton>
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import BaseInlineError from '@/components/reusables/BaseInlineError.vue'
const props = defineProps({
  modelValue: Boolean,
  title: {
    type: String,
    default: ''
  },
  saveText: {
    type: String,
    default: ''
  },
  cancelText: {
    type: String,
    default: 'Cancel'
  },
  loading: Boolean,
  disabled: Boolean,
  errorMsg: String
})
const emit = defineEmits(['update:model-value'])
const isEdit = computed({
  get: () => props.modelValue,
  set: (args) => emit('update:model-value', args) 
})
const error = computed(() => props.errorMsg)
</script>
<style>
.inline-error {
  top: -15px;
  left: 60px;
  z-index: 11;
}
</style>