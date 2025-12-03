<template>
<v-container>
  <BaseBreadCrumbs
    class="ml-n4"
    :data="data"/>
  <slot></slot>
</v-container>
</template>
<script setup>
import BaseBreadCrumbs from '@/components/reusables/BaseBreadCrumbs.vue'
defineProps({
  data: Array
})
</script>
