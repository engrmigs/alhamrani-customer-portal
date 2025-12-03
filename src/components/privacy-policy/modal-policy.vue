<template>
<BaseModal v-model="show">
  <template #content>
    <BaseButton
      color="default"
      class="float-right mt-2"
      variant="text"
      @click="show = false">
      <template #default>
        <v-icon>mdi-close-circle</v-icon>
      </template>
    </BaseButton>
    <Policy class="mt-n5"/>
  </template>
</BaseModal>
</template>
<script setup>
import { computed } from 'vue'
import BaseModal from '@/components/reusables/BaseModal.vue'
import BaseButton from '@/components/reusables/BaseButton.vue'
import Policy from './policy.vue'
const props = defineProps({
  modelValue: Boolean
})
const emit = defineEmits(['update:model-value'])
const show = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val)
})
</script>