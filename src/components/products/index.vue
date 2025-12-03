<template>
<v-container
  data-aos="fade-up"
  data-aos-duration="1500"
  data-aos-once="true"
  class="mt-10">
  <div class="size-25 w-700">{{ $lang('Select your Product') }}</div>
  <div class="size-15 mt-3">
    <span class="w-700 text-primary">{{ $lang('Product') }}</span>
    → {{ $lang('Package') }} →  {{ $lang('Add Ons') }}
  </div>
  <ProductList />
</v-container>
</template>
<script setup>
import ProductList from './list.vue'
</script>
