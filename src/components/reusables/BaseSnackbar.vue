<template>
<v-snackbar
  class="snack osward"
  data-aos="fade-left"
  data-aos-duration="1000"
  v-model="snackbar.show"
  :location="snackbar.position"
  position="fixed"
  :color="snackbar.color">
  <div
    class="size-15 w-400 text-white"
    v-html=snackbar.msg />
  <template v-slot:actions>
    <BaseButton
      variant="text"
      color="white"
      @click="closeSnackbar"
      icon="mdi-close-circle"/>
  </template>
</v-snackbar>
</template>
<script setup>
import BaseButton from './BaseButton.vue'
import { SnackbarStore } from '@/stores/snackbar'
const { snackbar } = SnackbarStore()
const closeSnackbar = () => {
  snackbar.show = false
  snackbar.msg = ''
}
</script>
<style scoped>
.snack :deep(.v-snackbar__wrapper) {
  top: 60px !important;
}
</style>