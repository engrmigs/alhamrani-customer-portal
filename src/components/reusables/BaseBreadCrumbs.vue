<template>
<v-container
  v-if="data?.length"
  class="mb-10">
  <v-row
    class="breadcrumbs osward mt-n4">
    <v-col
      cols="12"
      md="12"
      sm="12"
      class="pa-0">
      <v-breadcrumbs
        density="compact"
        divider="/"
        tile
        :items="data"
        class="w-300 size-15">
        <template v-slot:prepend>
        <BaseButton
          icon
          class="pa-0"
          variant="text"
          color="#000"
          @click="$router.push('/')">
        <v-icon>mdi-home</v-icon>
        </BaseButton>
        <span class="mr-2">/</span>
        </template>
      </v-breadcrumbs>
    </v-col>
  </v-row>
</v-container>
</template>
<script setup>
import BaseButton from '@/components/reusables/BaseButton.vue'
defineProps({
  data: Array
})
</script>
<style scoped>
.breadcrumbs {
  position: fixed;
  z-index: 11;
  background-color: #FCFCFC;
  width: 100%;
}
:deep(.text-text-error) {
  color: #cc444b;
}
</style>