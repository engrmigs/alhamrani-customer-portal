<template>
<v-container
  fluid
  class="mt-12 px-12">
  <BaseButton
    variant="outlined"
    color="black"
    @click="$router.go(-1)">
    <template #default>
      <div class="d-flex">
        <v-icon>mdi-arrow-left</v-icon>
        <div class="ml-1 text-capitalize">Back</div>
      </div>
    </template>
  </BaseButton>
  <Policy />
</v-container>
</template>
<script setup>
import Policy from './policy'
import BaseButton from '@/components/reusables/BaseButton.vue'
</script>
<style scoped>
.paragraph {
  font-size: var(--15px);
  line-height: 26px;
}
hr {
  background: linear-gradient(to right, #3C4FF8, #FFFFFF);
  height: 3px;
  border: 0;
}
</style>