<template>
  <v-col
    cols="12"
    sm="12"
    md="12"
    lg="12"
    class="d-flex justify-center">
    <BaseButton
      v-if="stepper.current > 1"
      variant="text"
      color="default"
      @click="previous">
      <template #default>
        <img src="/order-form/left.svg" />
        <div class="label w-700 ml-2">{{ $lang('Previous') }}</div>
      </template>
    </BaseButton>
    <slot name="next">
      <BaseButton
        variant="text"
        color="default"
        :disabled="!validateInput(form)"
        :loading="loading"
        @click="nextStep">
        <template #default>
          <div class="label w-700 mr-2">{{ $lang('Next') }}</div>
          <img src="/order-form/right.svg" />
        </template>
      </BaseButton>
    </slot>
  </v-col>
</template>
<script setup>
import BaseButton from '@/components/reusables/BaseButton.vue'
import { validateInput } from "@/utility/helpers"
import { formStepper } from './store/stepper.js'
const { previous, next, stepper } = formStepper()
const props = defineProps({
  form: Object,
  loading: Boolean,
  current: Number
})
const emit = defineEmits(['next'])
const nextStep = () => {
  if(props.current) {
    next(props.current)
    return
  }
  emit('next')
}
</script>
<style scoped lang="scss">
.label {
  font-size: 0.938em;
}
</style>