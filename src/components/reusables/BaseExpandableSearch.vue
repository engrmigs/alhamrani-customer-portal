<template>
  <BaseInput
    variant="solo"
    density="compact"
    :style="{
      width: expand ? '250px' : '53px',
      transition: 'width 0.3s ease',
    }"
    hide-details
    v-bind="$attrs">
    <template #append-inner>
      <BaseButton
        size="small"
        variant="text"
        color="white"
        @click="expand = !expand">
        <template #default>
          <v-icon>mdi-shopping-search</v-icon>
        </template>
      </BaseButton>
    </template>
  </BaseInput>
</template>
<script setup>
import BaseInput from './BaseInput.vue'
import BaseButton from './BaseButton.vue'
import { ref } from 'vue'
const expand = ref(false)
</script>