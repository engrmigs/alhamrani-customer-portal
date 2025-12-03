<template>
<v-dialog
  v-model="toggle"
  v-bind="$attrs"
  persistent>
  <v-card flat>
    <v-card-item>
      <slot
        v-if="title"
        name="title"
        :title="title">
        <div class="title w-700">{{ title }}</div>
      </slot>
      <slot name="content"/>
    </v-card-item>
    <v-card-item
      v-if="isActions"
      class="pa-5 text-right">
      <v-spacer />
      <slot name="actions">
        <div v-if="loading">
          <v-progress-circular
            color="primary"
            :indeterminate="true"
            size="40" />
        </div>
        <div v-else>
          <BaseButton
            color="default"
            variant="text"
            @click="$emit('actions', cancelText)">
            <div class="size-14 text-capitalize">{{ cancelText }}</div>
          </BaseButton>
          <BaseButton
            color="dark-blue"
            @click="$emit('actions', saveText)">
            <div class="size-14 text-capitalize">{{ saveText }}</div>
          </BaseButton>
        </div>
      </slot>
    </v-card-item>
  </v-card>
</v-dialog>
</template>
<script setup>
import { computed } from 'vue';
import BaseButton from './BaseButton.vue'
const props = defineProps({
  modelValue: Boolean,
  title: String,
  isActions: Boolean,
  loading: {
    type: Boolean,
    default: false
  },
  saveText: {
    type: String,
    default: 'Save'
  },
  cancelText: {
    type: String,
    default: 'Cancel'
  }
})
const toggle = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val)
})
</script>
<style scoped>
.title {
  padding: 10px 5px;
  font-size: 1.25em;
}
</style>