<template>
<v-overlay
  v-model="pageLoading.show"
  class="align-center justify-center"
  scroll-strategy="none">
  <v-card>
    <v-card-item class="pa-7">
      <div class="size-15 w-700">Loading...</div>
      <div class="mb-3 size-14">{{ pageLoading.message }}</div>
      <v-progress-linear
        color="primary"
        height="6"
        indeterminate />
    </v-card-item>
  </v-card>
</v-overlay>
</template>
<script setup>
import { DialogStore } from '@/stores/dialog.js'
const { pageLoading } = DialogStore()
</script>