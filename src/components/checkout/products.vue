<template>
<v-dialog v-model="showProducts">
  <BaseCard>
    <v-card-item>
      <BaseButton
        class="float-right"
        icon="mdi-close"
        size="40px"
        @click="emit('close')" />
      <div class="text-center mt-2">
        <div class="size-24">Grow Your Business with Ateon ECR </div>
        <div class="size-39 w-700 text-primary mt-2">Simple and easy to use Electronic Cash Register</div>
      </div>
      <ProductList />
    </v-card-item>
  </BaseCard>
</v-dialog>
</template>
<script setup>
import { computed } from "vue"
import BaseButton from "@/components/reusables/BaseButton.vue"
import ProductList from './product-list.vue'
import BaseCard from '@/components/reusables/BaseCard.vue'
const props = defineProps({
  modelValue: Boolean
})
const emit = defineEmits(['update:model-value', 'close'])
const showProducts = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:model-value', val)
})
</script>
