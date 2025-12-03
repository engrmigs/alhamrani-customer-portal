<template>
<div>
  <div class="size-17 w-600 mb-2">{{ $lang('Options') }}</div>
  <v-menu>
    <template v-slot:activator="{ props }">
      <slot
        :props="{...props, ...{ name: variant.name || variant }}"
        name="button">
        <BaseInput
          block
          readonly
          v-bind="props"
          :model-value="$lang(variant.name)"
          :error-messages="errorMsg"
          @blur="$emit('blur')"
          base-color="dark-blue"
          color="dark-blue"
          append-inner-icon="mdi-chevron-down" />
      </slot>
    </template>
    <slot
      :props="variantOptions"
      name="selection">
      <v-list
        class="mt-n5"
        width="280px">
        <v-list-item
          v-for="(item, index) in variantOptions"
          :key="index"
          v-ripple
          link
          :active="variant === item.name"
          @click="changeValue(item)">
          <v-list-item-title class="d-flex justify-space-between size-14 w-400">
            <div>{{ item.name }}</div>
            <div>{{ currency(item.price) }}</div>
          </v-list-item-title>
        </v-list-item>
      </v-list>
    </slot>
  </v-menu>
</div>
</template>
<script setup>
import BaseInput from '@/components/reusables/BaseInput.vue'
import { currency } from "@/utility/helpers"
import { computed } from "vue";
const props = defineProps({
  modelValue: [String, Object],
  variants: Array,
  errorMsg: String
})
const emit = defineEmits(['update:model-value'])
const variant = computed(() => props.modelValue)
const variantOptions = computed(() => {
  return props.variants.map(item => {
    return {
      _id: item._id,
      name: Object.values(item.details).join('-'),
      price: item.price,
      quantity: item.min_qty,
      minQuantity: item.min_qty, 
      maxQuantity: item.max_qty,
      stockQuantity: item.quantity,
    }
  }).sort((a, b) => parseFloat(a.price) - parseFloat(b.price))
})
const changeValue = (args) => emit('update:model-value', args)
</script>
